from django.conf import settings
from django.db import models


def default_progress():
    return {
        "read": {"completed": 0, "total": 10, "bestScore": 0},
        "ear": {"completed": 0, "total": 10, "bestScore": 0},
        "genres": {"visited": [], "total": 3},
        "rhythm": {"tappedTempo": False, "markedParts": [], "total": 2},
    }


def default_profile():
    return {
        "displayName": "Music Lover",
        "bio": "Learning to read notes, spot instruments, and feel every groove.",
        "theme": "indigo",
        "accessory": "headphones",
        "dailyGoalMinutes": 5,
        "mascotMood": "happy",
    }


class UserProgress(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="soundbase_progress",
    )
    data = models.JSONField(default=default_progress)
    profile = models.JSONField(default=default_profile)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Progress for {self.user.username}"
