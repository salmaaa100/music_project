import json

from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_http_methods, require_POST

from .models import UserProgress, default_progress

User = get_user_model()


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
        user=user, defaults={"data": default_progress()}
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
    progress = UserProgress.objects.create(user=user, data=progress_data)
    login(request, user)

    return JsonResponse(
        {
            "user": _serialize_user(user),
            "progress": progress.data,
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
