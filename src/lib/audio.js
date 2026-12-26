import * as Tone from 'tone'

async function ensureAudio() {
  if (Tone.getContext().state !== 'running') {
    await Tone.start()
  }
}

/**
 * Play a single musical note (used in Read Notes).
 */
export async function playNote(note = 'G4', duration = '2n') {
  await ensureAudio()
  const synth = new Tone.Synth({
    oscillator: { type: 'triangle' },
    envelope: { attack: 0.02, decay: 0.15, sustain: 0.4, release: 0.8 },
  }).toDestination()

  synth.volume.value = -6
  const now = Tone.now()
  synth.triggerAttackRelease(note, duration, now)

  window.setTimeout(() => {
    synth.dispose()
  }, 1600)
}

/**
 * Synthesize short, distinct phrases for instruments.
 * Returns duration in milliseconds so UI waveforms can animate accurately.
 */
export async function playInstrumentSample(instrument) {
  await ensureAudio()
  const now = Tone.now()
  let durationMs = 2000

  if (instrument === 'violin') {
    const reverb = new Tone.Reverb({ decay: 1.5, wet: 0.25 }).toDestination()
    const bodyEQ = new Tone.EQ3({ low: -4, mid: 3, high: 1, lowFrequency: 320, highFrequency: 2800 }).connect(reverb)
    const filter = new Tone.Filter({ frequency: 2400, type: 'lowpass', Q: 1.2 }).connect(bodyEQ)
    const vibrato = new Tone.Vibrato({ frequency: 5.4, depth: 0.08 }).connect(filter)

    // Layered warm bowed string (fat sawtooth + subtle triangle fundamental)
    const bow = new Tone.Synth({
      oscillator: { type: 'fatsawtooth', count: 3, spread: 14 },
      envelope: { attack: 0.22, decay: 0.2, sustain: 0.72, release: 0.52 },
    }).connect(vibrato)
    const core = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.2, decay: 0.2, sustain: 0.8, release: 0.5 },
    }).connect(vibrato)
    bow.volume.value = -16
    core.volume.value = -11

    const notes = ['G4', 'A4', 'B4', 'D5', 'G5']
    const times = [0, 0.42, 0.84, 1.26, 1.72]
    notes.forEach((n, i) => {
      const dur = i === notes.length - 1 ? 0.85 : 0.46
      bow.triggerAttackRelease(n, dur, now + times[i])
      core.triggerAttackRelease(n, dur, now + times[i])
    })
    durationMs = 2650

    window.setTimeout(() => {
      bow.dispose()
      core.dispose()
      vibrato.dispose()
      filter.dispose()
      bodyEQ.dispose()
      reverb.dispose()
    }, durationMs + 1600)
  } else if (instrument === 'cello') {
    const reverb = new Tone.Reverb({ decay: 1.9, wet: 0.28 }).toDestination()
    const bodyEQ = new Tone.EQ3({ low: 4, mid: 2, high: -6, lowFrequency: 180, highFrequency: 1400 }).connect(reverb)
    const filter = new Tone.Filter({ frequency: 680, type: 'lowpass', Q: 1.1 }).connect(bodyEQ)
    const vibrato = new Tone.Vibrato({ frequency: 4.3, depth: 0.06 }).connect(filter)

    // Deep resonant wood body (warm low triangle + soft bowed harmonics)
    const bow = new Tone.Synth({
      oscillator: { type: 'fatsawtooth', count: 3, spread: 10 },
      envelope: { attack: 0.26, decay: 0.28, sustain: 0.78, release: 0.65 },
    }).connect(vibrato)
    const core = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.22, decay: 0.25, sustain: 0.88, release: 0.62 },
    }).connect(vibrato)
    bow.volume.value = -13
    core.volume.value = -7

    // Warm Bach-inspired rising/falling cello phrase
    const notes = ['C2', 'G2', 'E3', 'D3', 'C3']
    const times = [0, 0.48, 0.96, 1.44, 1.92]
    notes.forEach((n, i) => {
      const dur = i === notes.length - 1 ? 0.95 : 0.52
      bow.triggerAttackRelease(n, dur, now + times[i])
      core.triggerAttackRelease(n, dur, now + times[i])
    })
    durationMs = 2950

    window.setTimeout(() => {
      bow.dispose()
      core.dispose()
      vibrato.dispose()
      filter.dispose()
      bodyEQ.dispose()
      reverb.dispose()
    }, durationMs + 1900)
  } else if (instrument === 'clarinet') {
    const filter = new Tone.Filter(1200, 'lowpass').toDestination()
    const synth = new Tone.Synth({
      oscillator: { type: 'square' },
      envelope: { attack: 0.06, decay: 0.12, sustain: 0.7, release: 0.22 },
    }).connect(filter)
    synth.volume.value = -11

    const notes = ['D3', 'F3', 'A3', 'Bb3']
    notes.forEach((n, i) => synth.triggerAttackRelease(n, '0.38', now + i * 0.42))
    durationMs = 1800

    window.setTimeout(() => {
      synth.dispose()
      filter.dispose()
    }, durationMs + 600)
  } else if (instrument === 'piano') {
    const synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.008, decay: 0.45, sustain: 0.25, release: 0.9 },
    }).toDestination()
    synth.volume.value = -6

    const chord = ['C4', 'E4', 'G4']
    synth.triggerAttackRelease(chord, '0.6', now)
    synth.triggerAttackRelease(['F4', 'A4', 'C5'], '0.6', now + 0.55)
    synth.triggerAttackRelease(['G4', 'B4', 'D5'], '0.7', now + 1.1)
    durationMs = 1950

    window.setTimeout(() => {
      synth.dispose()
    }, durationMs + 1000)
  } else if (instrument === 'electric-piano') {
    const synth = new Tone.PolySynth(Tone.FMSynth, {
      harmonicity: 2,
      modulationIndex: 3.2,
      envelope: { attack: 0.01, decay: 0.6, sustain: 0.2, release: 0.9 },
    }).toDestination()
    synth.volume.value = -10

    synth.triggerAttackRelease(['D4', 'F4', 'A4', 'C5'], '0.7', now)
    synth.triggerAttackRelease(['G4', 'B4', 'D5', 'F5'], '0.7', now + 0.75)
    durationMs = 1850

    window.setTimeout(() => {
      synth.dispose()
    }, durationMs + 1000)
  } else if (instrument === 'acoustic-guitar') {
    const synth = new Tone.PluckSynth({
      attackNoise: 1.2,
      dampening: 3200,
      resonance: 0.96,
    }).toDestination()
    synth.volume.value = -4

    const notes = ['E3', 'B3', 'E4', 'G#4', 'B4']
    notes.forEach((n, i) => synth.triggerAttack(n, now + i * 0.22))
    durationMs = 1750

    window.setTimeout(() => {
      synth.dispose()
    }, durationMs + 900)
  } else if (instrument === 'electric-guitar') {
    const dist = new Tone.Distortion(0.45).toDestination()
    const synth = new Tone.Synth({
      oscillator: { type: 'sawtooth' },
      envelope: { attack: 0.01, decay: 0.2, sustain: 0.65, release: 0.4 },
    }).connect(dist)
    synth.volume.value = -14

    const notes = ['E3', 'G3', 'A3', 'G3', 'E3']
    notes.forEach((n, i) => synth.triggerAttackRelease(n, '0.3', now + i * 0.34))
    durationMs = 1900

    window.setTimeout(() => {
      synth.dispose()
      dist.dispose()
    }, durationMs + 700)
  } else if (instrument === 'flute') {
    const filter = new Tone.Filter(2600, 'lowpass').toDestination()
    const noise = new Tone.NoiseSynth({
      noise: { type: 'pink' },
      envelope: { attack: 0.05, decay: 0.12, sustain: 0.06, release: 0.15 },
    }).toDestination()
    const synth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: { attack: 0.09, decay: 0.1, sustain: 0.85, release: 0.3 },
    }).connect(filter)
    synth.volume.value = -6
    noise.volume.value = -26

    const notes = ['G5', 'A5', 'B5', 'D6']
    notes.forEach((n, i) => {
      const t = now + i * 0.42
      synth.triggerAttackRelease(n, '0.36', t)
      noise.triggerAttackRelease('0.08', t)
    })
    durationMs = 1850

    window.setTimeout(() => {
      synth.dispose()
      noise.dispose()
      filter.dispose()
    }, durationMs + 600)
  } else if (instrument === 'trumpet') {
    const synth = new Tone.MonoSynth({
      oscillator: { type: 'sawtooth' },
      filter: { Q: 3, type: 'lowpass', rolloff: -12 },
      envelope: { attack: 0.04, decay: 0.15, sustain: 0.8, release: 0.2 },
      filterEnvelope: {
        attack: 0.04,
        decay: 0.12,
        sustain: 0.7,
        release: 0.2,
        baseFrequency: 700,
        octaves: 2.6,
      },
    }).toDestination()
    synth.volume.value = -8

    const notes = ['C4', 'G4', 'G4', 'C5']
    notes.forEach((n, i) => synth.triggerAttackRelease(n, '0.3', now + i * 0.36))
    durationMs = 1750

    window.setTimeout(() => {
      synth.dispose()
    }, durationMs + 600)
  } else {
    // Saxophone: warm reedy tone + subtle breath noise
    const filter = new Tone.Filter({ frequency: 1900, type: 'bandpass', Q: 1.1 }).toDestination()
    const synth = new Tone.MonoSynth({
      oscillator: { type: 'sawtooth' },
      filter: { Q: 2, type: 'lowpass', rolloff: -12 },
      envelope: { attack: 0.05, decay: 0.2, sustain: 0.75, release: 0.28 },
      filterEnvelope: {
        attack: 0.06,
        decay: 0.15,
        sustain: 0.5,
        release: 0.2,
        baseFrequency: 450,
        octaves: 2.2,
      },
    }).connect(filter)
    const noise = new Tone.NoiseSynth({
      noise: { type: 'pink' },
      envelope: { attack: 0.02, decay: 0.12, sustain: 0.05, release: 0.1 },
    }).toDestination()
    synth.volume.value = -6
    noise.volume.value = -24

    const notes = ['C4', 'Eb4', 'F4', 'G4']
    notes.forEach((n, i) => {
      const t = now + i * 0.46
      synth.triggerAttackRelease(n, '0.4', t)
      noise.triggerAttackRelease('0.08', t)
    })
    durationMs = 1950

    window.setTimeout(() => {
      synth.dispose()
      noise.dispose()
      filter.dispose()
    }, durationMs + 700)
  }

  return durationMs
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
