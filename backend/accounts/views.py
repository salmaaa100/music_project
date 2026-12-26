import json

from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_http_methods, require_POST

from .models import UserProgress, default_profile, default_progress

User = get_user_model()

VALID_THEMES = {"indigo", "teal", "coral", "amber"}
VALID_ACCESSORIES = {"headphones", "crown", "cap"}
VALID_GOALS = {5, 10, 15}


def _parse_json(request):
    try:
        return json.loads(request.body.decode("utf-8") or "{}")
    except (UnicodeDecodeError, json.JSONDecodeError):
        return None


def _serialize_user(user):
    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
    }


def _get_or_create_progress(user):
    progress, _ = UserProgress.objects.get_or_create(
        user=user,
        defaults={"data": default_progress(), "profile": default_profile()},
    )
    return progress


def _sanitize_progress(payload):
    base = default_progress()
    if not isinstance(payload, dict):
        return base

    read_in = payload.get("read") if isinstance(payload.get("read"), dict) else {}
    ear_in = payload.get("ear") if isinstance(payload.get("ear"), dict) else {}
    genres_in = (
        payload.get("genres") if isinstance(payload.get("genres"), dict) else {}
    )
    rhythm_in = (
        payload.get("rhythm") if isinstance(payload.get("rhythm"), dict) else {}
    )

    visited = genres_in.get("visited")
    marked = rhythm_in.get("markedParts")

    return {
        "read": {
            "completed": int(read_in.get("completed", 0) or 0),
            "total": base["read"]["total"],
            "bestScore": int(read_in.get("bestScore", 0) or 0),
        },
        "ear": {
            "completed": int(ear_in.get("completed", 0) or 0),
            "total": base["ear"]["total"],
            "bestScore": int(ear_in.get("bestScore", 0) or 0),
        },
        "genres": {
            "visited": [str(x) for x in visited] if isinstance(visited, list) else [],
            "total": base["genres"]["total"],
        },
        "rhythm": {
            "tappedTempo": bool(rhythm_in.get("tappedTempo", False)),
            "markedParts": [str(x) for x in marked] if isinstance(marked, list) else [],
            "total": base["rhythm"]["total"],
        },
    }


def _sanitize_profile(payload, fallback_name="Music Lover"):
    base = default_profile()
    base["displayName"] = fallback_name
    if not isinstance(payload, dict):
        return base

    display_name = str(payload.get("displayName") or fallback_name).strip()[:40]
    bio = str(payload.get("bio") if payload.get("bio") is not None else base["bio"]).strip()[:180]
    theme = payload.get("theme") if payload.get("theme") in VALID_THEMES else base["theme"]
    accessory = (
        payload.get("accessory")
        if payload.get("accessory") in VALID_ACCESSORIES
        else base["accessory"]
    )
    try:
        goal = int(payload.get("dailyGoalMinutes", base["dailyGoalMinutes"]))
    except (TypeError, ValueError):
        goal = base["dailyGoalMinutes"]
    if goal not in VALID_GOALS:
        goal = base["dailyGoalMinutes"]

    return {
        "displayName": display_name or fallback_name,
        "bio": bio,
        "theme": theme,
        "accessory": accessory,
        "dailyGoalMinutes": goal,
        "mascotMood": str(payload.get("mascotMood") or "happy"),
    }


@require_GET
@ensure_csrf_cookie
def csrf_view(request):
    return JsonResponse({"detail": "CSRF cookie set"})


@require_GET
@ensure_csrf_cookie
def me_view(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Not authenticated."}, status=401)
    progress = _get_or_create_progress(request.user)
    return JsonResponse(
        {
            "user": _serialize_user(request.user),
            "progress": progress.data,
            "profile": progress.profile or default_profile(),
        }
    )


@require_POST
def register_view(request):
    body = _parse_json(request)
    if body is None:
        return JsonResponse({"error": "Invalid JSON body."}, status=400)

    username = (body.get("username") or "").strip()
    email = (body.get("email") or "").strip()
    password = body.get("password") or ""
    initial_progress = body.get("progress")
    initial_profile = body.get("profile")

    if len(username) < 3:
        return JsonResponse(
            {"error": "Username must be at least 3 characters."}, status=400
        )

    if User.objects.filter(username__iexact=username).exists():
        return JsonResponse(
            {"error": "That username is already taken."}, status=400
        )

    if email and User.objects.filter(email__iexact=email).exists():
        return JsonResponse(
            {"error": "An account with that email already exists."}, status=400
        )

    try:
        validate_password(password)
    except ValidationError as exc:
        return JsonResponse({"error": " ".join(exc.messages)}, status=400)

    user = User.objects.create_user(
        username=username, email=email, password=password
    )
    progress_data = (
        _sanitize_progress(initial_progress)
        if initial_progress
        else default_progress()
    )
    profile_data = _sanitize_profile(initial_profile, fallback_name=username)
    progress = UserProgress.objects.create(
        user=user, data=progress_data, profile=profile_data
    )
    login(request, user)

    return JsonResponse(
        {
            "user": _serialize_user(user),
            "progress": progress.data,
            "profile": progress.profile,
        },
        status=201,
    )


@require_POST
def login_view(request):
    body = _parse_json(request)
    if body is None:
        return JsonResponse({"error": "Invalid JSON body."}, status=400)

    username = (body.get("username") or "").strip()
    password = body.get("password") or ""

    if not username or not password:
        return JsonResponse(
            {"error": "Please enter both username and password."}, status=400
        )

    user = authenticate(request, username=username, password=password)
    if user is None:
        return JsonResponse(
            {"error": "Invalid username or password."}, status=401
        )

    login(request, user)
    progress = _get_or_create_progress(user)
    return JsonResponse(
        {
            "user": _serialize_user(user),
            "progress": progress.data,
            "profile": progress.profile or default_profile(),
        }
    )


@require_POST
def logout_view(request):
    logout(request)
    return JsonResponse({"detail": "Logged out."})


@require_http_methods(["GET", "PUT"])
def progress_view(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Not authenticated."}, status=401)

    progress = _get_or_create_progress(request.user)

    if request.method == "GET":
        return JsonResponse({"progress": progress.data})

    body = _parse_json(request)
    if body is None:
        return JsonResponse({"error": "Invalid JSON body."}, status=400)

    raw_progress = body.get("progress", body)
    progress.data = _sanitize_progress(raw_progress)
    progress.save(update_fields=["data", "updated_at"])
    return JsonResponse({"progress": progress.data})


@require_http_methods(["GET", "PUT"])
def profile_view(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Not authenticated."}, status=401)

    progress = _get_or_create_progress(request.user)

    if request.method == "GET":
        return JsonResponse({"profile": progress.profile or default_profile()})

    body = _parse_json(request)
    if body is None:
        return JsonResponse({"error": "Invalid JSON body."}, status=400)

    raw_profile = body.get("profile", body)
    progress.profile = _sanitize_profile(raw_profile, fallback_name=request.user.username)
    progress.save(update_fields=["profile", "updated_at"])
    return JsonResponse({"profile": progress.profile})
