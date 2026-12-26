import * as Tone from 'tone'

const SOUNDFONT_BASE = 'https://gleitz.github.io/midi-js-soundfonts/FluidR3_GM'

const INSTRUMENT_CONFIG = {
  violin: {
    folder: 'violin-mp3',
    urls: { G4: 'G4.mp3', A4: 'A4.mp3', B4: 'B4.mp3', D5: 'D5.mp3', G5: 'G5.mp3' },
    phrase: [
      { note: 'G4', dur: 0.48, time: 0 },
      { note: 'A4', dur: 0.48, time: 0.44 },
      { note: 'B4', dur: 0.48, time: 0.88 },
      { note: 'D5', dur: 0.48, time: 1.32 },
      { note: 'G5', dur: 0.95, time: 1.76 },
    ],
    volume: -2,
    durationMs: 2800,
  },
  cello: {
    folder: 'cello-mp3',
    urls: { G2: 'G2.mp3', D3: 'D3.mp3', B3: 'B3.mp3', A3: 'A3.mp3', C3: 'C3.mp3' },
    // Iconic warm cello arpeggio feel
    phrase: [
      { note: 'G2', dur: 0.52, time: 0 },
      { note: 'D3', dur: 0.52, time: 0.45 },
      { note: 'B3', dur: 0.52, time: 0.9 },
      { note: 'A3', dur: 0.48, time: 1.35 },
      { note: 'B3', dur: 0.48, time: 1.8 },
      { note: 'D3', dur: 0.95, time: 2.25 },
    ],
    volume: -1,
    durationMs: 3200,
  },
  piano: {
    folder: 'acoustic_grand_piano-mp3',
    urls: {
      C4: 'C4.mp3',
      E4: 'E4.mp3',
      G4: 'G4.mp3',
      A4: 'A4.mp3',
      C5: 'C5.mp3',
      D5: 'D5.mp3',
      F4: 'F4.mp3',
      B4: 'B4.mp3',
    },
    phrase: [
      { note: ['C4', 'E4', 'G4'], dur: 0.7, time: 0 },
      { note: ['F4', 'A4', 'C5'], dur: 0.7, time: 0.65 },
      { note: ['G4', 'B4', 'D5'], dur: 0.85, time: 1.3 },
    ],
    volume: -2,
    durationMs: 2250,
  },
  'electric-piano': {
    folder: 'electric_piano_1-mp3',
    urls: {
      D4: 'D4.mp3',
      F4: 'F4.mp3',
      A4: 'A4.mp3',
      C5: 'C5.mp3',
      G4: 'G4.mp3',
      B4: 'B4.mp3',
      D5: 'D5.mp3',
    },
    phrase: [
      { note: ['D4', 'F4', 'A4', 'C5'], dur: 0.85, time: 0 },
      { note: ['G4', 'B4', 'D5'], dur: 0.95, time: 0.85 },
    ],
    volume: -2,
    durationMs: 1950,
  },
  'acoustic-guitar': {
    folder: 'acoustic_guitar_nylon-mp3',
    urls: { E3: 'E3.mp3', B3: 'B3.mp3', E4: 'E4.mp3', 'G#4': 'Ab4.mp3', B4: 'B4.mp3' },
    phrase: [
      { note: 'E3', dur: 1.1, time: 0 },
      { note: 'B3', dur: 1.0, time: 0.2 },
      { note: 'E4', dur: 0.9, time: 0.4 },
      { note: 'G#4', dur: 0.9, time: 0.6 },
      { note: 'B4', dur: 1.1, time: 0.85 },
    ],
    volume: 0,
    durationMs: 2050,
  },
  'electric-guitar': {
    folder: 'electric_guitar_clean-mp3',
    urls: { E3: 'E3.mp3', G3: 'G3.mp3', A3: 'A3.mp3', B3: 'B3.mp3', E4: 'E4.mp3' },
    phrase: [
      { note: 'E3', dur: 0.42, time: 0 },
      { note: 'G3', dur: 0.38, time: 0.36 },
      { note: 'A3', dur: 0.42, time: 0.7 },
      { note: 'B3', dur: 0.42, time: 1.08 },
      { note: 'E4', dur: 0.8, time: 1.44 },
    ],
    volume: 0,
    durationMs: 2300,
  },
  flute: {
    folder: 'flute-mp3',
    urls: { G5: 'G5.mp3', A5: 'A5.mp3', B5: 'B5.mp3', D6: 'D6.mp3' },
    phrase: [
      { note: 'G5', dur: 0.45, time: 0 },
      { note: 'A5', dur: 0.45, time: 0.42 },
      { note: 'B5', dur: 0.48, time: 0.84 },
      { note: 'D6', dur: 0.8, time: 1.28 },
    ],
    volume: -1,
    durationMs: 2150,
  },
  clarinet: {
    folder: 'clarinet-mp3',
    urls: { D3: 'D3.mp3', F3: 'F3.mp3', A3: 'A3.mp3', Bb3: 'Bb3.mp3' },
    phrase: [
      { note: 'D3', dur: 0.46, time: 0 },
      { note: 'F3', dur: 0.46, time: 0.42 },
      { note: 'A3', dur: 0.46, time: 0.84 },
      { note: 'Bb3', dur: 0.8, time: 1.28 },
    ],
    volume: -1,
    durationMs: 2150,
  },
  saxophone: {
    folder: 'alto_sax-mp3',
    urls: { C4: 'C4.mp3', Eb4: 'Eb4.mp3', F4: 'F4.mp3', G4: 'G4.mp3', Bb4: 'Bb4.mp3' },
    phrase: [
      { note: 'C4', dur: 0.45, time: 0 },
      { note: 'Eb4', dur: 0.42, time: 0.4 },
      { note: 'F4', dur: 0.42, time: 0.78 },
      { note: 'G4', dur: 0.45, time: 1.18 },
      { note: 'Bb4', dur: 0.78, time: 1.6 },
    ],
    volume: -2,
    durationMs: 2450,
  },
  trumpet: {
    folder: 'trumpet-mp3',
    urls: { C4: 'C4.mp3', G4: 'G4.mp3', C5: 'C5.mp3' },
    phrase: [
      { note: 'C4', dur: 0.34, time: 0 },
      { note: 'G4', dur: 0.28, time: 0.34 },
      { note: 'G4', dur: 0.28, time: 0.64 },
      { note: 'C5', dur: 0.78, time: 0.96 },
    ],
    volume: -2,
    durationMs: 1850,
  },
}

const samplerCache = new Map()
const loadingPromises = new Map()

async function ensureAudio() {
  if (Tone.getContext().state !== 'running') {
    await Tone.start()
  }
}

async function getSampler(instrument) {
  const cfg = INSTRUMENT_CONFIG[instrument] || INSTRUMENT_CONFIG.saxophone
  if (samplerCache.has(instrument)) {
    return samplerCache.get(instrument)
  }
  if (loadingPromises.has(instrument)) {
    return loadingPromises.get(instrument)
  }

  const promise = new Promise((resolve, reject) => {
    const sampler = new Tone.Sampler({
      urls: cfg.urls,
      baseUrl: `${SOUNDFONT_BASE}/${cfg.folder}/`,
      onload: () => {
        sampler.volume.value = cfg.volume ?? -2
        samplerCache.set(instrument, sampler)
        loadingPromises.delete(instrument)
        resolve(sampler)
      },
      onerror: (err) => {
        loadingPromises.delete(instrument)
        reject(err)
      },
    }).toDestination()
  })

  loadingPromises.set(instrument, promise)
  return promise
}

/**
 * Play a single real grand piano note (used in Read Notes).
 */
export async function playNote(note = 'G4', duration = '2n') {
  await ensureAudio()
  try {
    const piano = await getSampler('piano')
    piano.triggerAttackRelease(note, duration, Tone.now())
  } catch {
    const synth = new Tone.Synth({ oscillator: { type: 'triangle' } }).toDestination()
    synth.volume.value = -6
    synth.triggerAttackRelease(note, duration, Tone.now())
    window.setTimeout(() => synth.dispose(), 1400)
  }
}

/**
 * Play real studio-recorded instrument samples (FluidR3_GM SoundFonts via Tone.Sampler).
 * Falls back cleanly to a simple synth if completely offline.
 */
export async function playInstrumentSample(instrument) {
  await ensureAudio()
  const cfg = INSTRUMENT_CONFIG[instrument] || INSTRUMENT_CONFIG.saxophone

  try {
    const sampler = await getSampler(instrument)
    const now = Tone.now()
    cfg.phrase.forEach((step) => {
      sampler.triggerAttackRelease(step.note, step.dur, now + step.time)
    })
    return cfg.durationMs
  } catch {
    // Graceful offline fallback
    const synth = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.08, decay: 0.2, sustain: 0.6, release: 0.4 },
    }).toDestination()
    synth.volume.value = -8
    const now = Tone.now()
    cfg.phrase.forEach((step) => {
      const n = Array.isArray(step.note) ? step.note[0] : step.note
      synth.triggerAttackRelease(n, step.dur, now + step.time)
    })
    window.setTimeout(() => synth.dispose(), cfg.durationMs + 800)
    return cfg.durationMs
  }
}

/**
 * Create a lightweight drum kit for genre patterns and the rhythm backing beat.
 */
export function createDrumKit() {
  const kick = new Tone.MembraneSynth({
    pitchDecay: 0.05,
    octaves: 6,
    oscillator: { type: 'sine' },
    envelope: { attack: 0.002, decay: 0.28, sustain: 0, release: 0.2 },
  }).toDestination()
  kick.volume.value = -4

  const snare = new Tone.NoiseSynth({
    noise: { type: 'white' },
    envelope: { attack: 0.001, decay: 0.16, sustain: 0, release: 0.08 },
  }).toDestination()
  snare.volume.value = -10

  const hihat = new Tone.MetalSynth({
    frequency: 260,
    envelope: { attack: 0.001, decay: 0.07, release: 0.02 },
    harmonicity: 5.1,
    modulationIndex: 32,
    resonance: 4000,
    octaves: 1.5,
  }).toDestination()
  hihat.volume.value = -18

  return {
    trigger(id, time) {
      if (id === 'kick') {
        kick.triggerAttackRelease('C1', '8n', time)
      } else if (id === 'snare') {
        snare.triggerAttackRelease('16n', time)
      } else if (id === 'hihat') {
        hihat.triggerAttackRelease('C6', '32n', time)
      }
    },
    dispose() {
      kick.dispose()
      snare.dispose()
      hihat.dispose()
    },
  }
}

export async function startAudioContext() {
  await ensureAudio()
}
