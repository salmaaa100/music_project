# SoundBase

A sound-first music learning web app built with React, Vite, VexFlow, and Tone.js. It teaches three core skills plus rhythm — no backend, no accounts, and all progress saved locally in the browser.

## What's in the MVP

- **Home**: Overview of all four paths with `localStorage` progress bars and a smart **Continue** button.
- **Read notes**: 10 treble clef questions rendered with **VexFlow** and played with **Tone.js**, using a reusable JSON-driven quiz component.
- **Train your ear**: 10 questions across 4 synthesized instruments (Violin, Cello, Clarinet, Saxophone) with an animated waveform player and plain-word clues.
- **Explore genres**: **Reggae**, **Jazz**, and **House** pages with origin, key idea, listening tips, and an interactive 8-step Tone.js drum pattern you can play and edit.
- **Feel the rhythm**: Tap-tempo tool (click `TAP` or press `Space`) with an optional 90 BPM backing groove and song-part buttons (`Intro`, `Verse`, `Chorus`, `Bridge`, `Outro`).

## Tech stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [VexFlow](https://www.vexflow.com/) for rendering sheet music
- [Tone.js](https://tonejs.github.io/) for audio synthesis and drum patterns
- JSON content files in `src/data/`
- `localStorage` for progress persistence

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/   Layout, Quiz, StaffDisplay, WaveformPlayer
  data/         readNotes.json, earTraining.json, genres.json
  lib/          audio.js (Tone.js), progress.js (localStorage)
  pages/        HomePage, ReadNotesPage, EarTrainingPage, GenresPage, RhythmPage
```

## Content editing

All quiz questions and genre patterns live in `src/data/*.json`, so you can add or edit questions without changing component code.
