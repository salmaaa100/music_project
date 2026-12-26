# SoundBase

A sound-first music learning web app built with React, Vite, VexFlow, Tone.js, and a Django backend for user authentication and synced progress.

## What's in the MVP

- **Home**: Overview of all four paths with progress bars and a smart **Continue** button.
- **Read notes**: 10 treble clef questions rendered with **VexFlow** and played with **Tone.js**, using a reusable JSON-driven quiz component.
- **Train your ear**: 10 questions across 4 synthesized instruments (Violin, Cello, Clarinet, Saxophone) with an animated waveform player and plain-word clues.
- **Explore genres**: **Reggae**, **Jazz**, and **House** pages with origin, key idea, listening tips, and an interactive 8-step Tone.js drum pattern you can play and edit.
- **Feel the rhythm**: Tap-tempo tool (click `TAP` or press `Space`) with an optional 90 BPM backing groove and song-part buttons (`Intro`, `Verse`, `Chorus`, `Bridge`, `Outro`).
- **Accounts (Django)**: Session-based authentication (`/api/auth/register/`, `/api/auth/login/`, `/api/auth/logout/`, `/api/auth/me/`, `/api/auth/csrf/`) and synced user progress (`/api/progress/`). Guests can still use the app with `localStorage`.

## Tech stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [VexFlow](https://www.vexflow.com/) for rendering sheet music
- [Tone.js](https://tonejs.github.io/) for audio synthesis and drum patterns
- [Django](https://www.djangoproject.com/) + SQLite for authentication and progress persistence
- JSON content files in `src/data/`

## Run locally

### 1. Start the Django backend

```powershell
cd backend
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver
```

### 2. Start the Vite frontend

In a second terminal from the project root:

```powershell
npm.cmd install
npm.cmd run dev
```

Vite proxies `/api` requests to `http://127.0.0.1:8000`.

### Run tests & build

```powershell
# Django auth & progress tests
cd backend
.\.venv\Scripts\python.exe manage.py test accounts

# Frontend lint & build
cd ..
npm.cmd run lint
npm.cmd run build
```

## Project structure

```text
backend/
  accounts/       UserProgress model, auth & progress API views, URLs, tests
  soundbase_api/  Django settings, URL routing, WSGI/ASGI
  requirements.txt
src/
  components/     Layout, Quiz, StaffDisplay, WaveformPlayer
  data/           readNotes.json, earTraining.json, genres.json
  lib/            api.js (Django auth/sync), audio.js (Tone.js), progress.js
  pages/          AuthPage, HomePage, ReadNotesPage, EarTrainingPage, GenresPage, RhythmPage
```

## Content editing

All quiz questions and genre patterns live in `src/data/*.json`, so you can add or edit questions without changing component code.
"# music_project" 
