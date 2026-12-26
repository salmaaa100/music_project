import json

from django.test import TestCase
from django.urls import reverse


class AuthAndProgressTests(TestCase):
    def _post_json(self, url, payload):
        return self.client.post(
            url,
            data=json.dumps(payload),
            content_type="application/json",
        )

    def _put_json(self, url, payload):
        return self.client.put(
            url,
            data=json.dumps(payload),
            content_type="application/json",
        )

    def test_register_me_progress_profile_logout_login_flow(self):
        # Unauthenticated /me returns 401
        res = self.client.get(reverse("auth-me"))
        self.assertEqual(res.status_code, 401)

        # Register creates user, logs in, and seeds progress & profile
        initial_progress = {
            "read": {"completed": 10, "total": 10, "bestScore": 8},
            "ear": {"completed": 0, "total": 10, "bestScore": 0},
            "genres": {"visited": ["reggae"], "total": 3},
            "rhythm": {"tappedTempo": True, "markedParts": ["Chorus"], "total": 2},
        }
        res = self._post_json(
            reverse("auth-register"),
            {
                "username": "rayen",
                "email": "rayen@example.com",
                "password": "StrongMusicPassword!42",
                "progress": initial_progress,
                "profile": {
                    "displayName": "Rayen",
                    "theme": "teal",
                    "accessory": "crown",
                    "dailyGoalMinutes": 10,
                },
            },
        )
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.json()["user"]["username"], "rayen")
        self.assertEqual(res.json()["progress"]["read"]["bestScore"], 8)
        self.assertEqual(res.json()["profile"]["theme"], "teal")

        # Update profile customizations
        res = self._put_json(
            reverse("profile"),
            {
                "profile": {
                    "displayName": "DJ Rayen",
                    "bio": "Loves house grooves",
                    "theme": "coral",
                    "accessory": "cap",
                    "dailyGoalMinutes": 15,
                }
            },
        )
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["profile"]["displayName"], "DJ Rayen")
        self.assertEqual(res.json()["profile"]["theme"], "coral")
        self.assertEqual(res.json()["profile"]["accessory"], "cap")

        # PUT /progress updates saved progress
        updated_progress = {
            **initial_progress,
            "ear": {"completed": 10, "total": 10, "bestScore": 9},
        }
        res = self._put_json(reverse("progress"), {"progress": updated_progress})
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["progress"]["ear"]["bestScore"], 9)

        # Logout clears session
        res = self.client.post(reverse("auth-logout"))
        self.assertEqual(res.status_code, 200)
        self.assertEqual(self.client.get(reverse("auth-me")).status_code, 401)

        # Good login restores persisted progress & profile
        res = self._post_json(
            reverse("auth-login"),
            {"username": "rayen", "password": "StrongMusicPassword!42"},
        )
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["progress"]["ear"]["bestScore"], 9)
        self.assertEqual(res.json()["profile"]["displayName"], "DJ Rayen")

    def test_duplicate_username_rejected(self):
        payload = {
            "username": "sam",
            "email": "sam@example.com",
            "password": "StrongMusicPassword!42",
        }
        self.assertEqual(
            self._post_json(reverse("auth-register"), payload).status_code, 201
        )
        res = self._post_json(reverse("auth-register"), payload)
        self.assertEqual(res.status_code, 400)
