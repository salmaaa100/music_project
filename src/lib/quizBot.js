import earTrainingData from '../data/earTraining.json'
import readNotesData from '../data/readNotes.json'

const GENRE_QUESTIONS = [
  {
    id: 'bot-genre-1',
    kind: 'text',
    lesson: 'Genres',
    question: 'Which genre puts the main weight on beat 3 (the "one-drop")?',
    options: ['Reggae', 'House', 'Jazz', 'Rock'],
    answer: 'Reggae',
    clue: 'Born in Jamaica, reggae leaves beat 1 open and drops the kick and snare together on beat 3.',
  },
  {
    id: 'bot-genre-2',
    kind: 'text',
    lesson: 'Genres',
    question: 'What keeps a House track pulsing around 120 to 130 BPM?',
    options: [
      'A steady kick on every beat',
      'Off-beat guitar chops',
      'No drums at all',
      'Only a brass band',
    ],
    answer: 'A steady kick on every beat',
    clue: 'House is famous for "four-on-the-floor" — kick drum on beats 1, 2, 3, and 4.',
  },
  {
    id: 'bot-genre-3',
    kind: 'text',
    lesson: 'Genres',
    question: 'Which two elements define the feel of classic Jazz?',
    options: [
      'Swing and improvisation',
      'Heavy distortion and power chords',
      'Auto-tune and 808s',
      'One-drop drums and organ',
    ],
    answer: 'Swing and improvisation',
    clue: 'Jazz bends the straight pulse into a bouncing swing and invites musicians to invent melodies live.',
  },
  {
    id: 'bot-genre-4',
    kind: 'text',
    lesson: 'Genres',
    question: 'Where did House music begin in the early 1980s?',
    options: ['Chicago', 'Kingston', 'New Orleans', 'London'],
    answer: 'Chicago',
    clue: 'Chicago DJs blended disco grooves with drum machines and synths to create House.',
  },
  {
    id: 'bot-genre-5',
    kind: 'text',
    lesson: 'Genres',
    question: 'Which genre grew out of ska and rocksteady in late 1960s Jamaica?',
    options: ['Reggae', 'Blues', 'Funk', 'Classical'],
    answer: 'Reggae',
    clue: 'Reggae slowed down rocksteady and kept a deep bass line with lots of breathing room.',
  },
  {
    id: 'bot-genre-6',
    kind: 'text',
    lesson: 'Genres',
    question: 'Which cymbal commonly carries the bouncing pulse in a Jazz band?',
    options: ['Ride cymbal', 'Triangle', 'Cowbell', 'Tambourine'],
    answer: 'Ride cymbal',
    clue: 'The ride cymbal plays that classic swinging "ding, ding-a, ding" groove.',
  },
  {
    id: 'bot-genre-7',
    kind: 'text',
    lesson: 'Genres',
    question: 'What happens if you move the guitar in Reggae onto the beat?',
    options: [
      'The relaxed reggae feel disappears',
      'It becomes louder Classical music',
      'The tempo drops to 40 BPM',
      'It turns into a piano solo',
    ],
    answer: 'The relaxed reggae feel disappears',
    clue: 'Those crisp off-beat guitar chops are what give reggae its signature bounce.',
  },
]

const BASS_NOTE_QUESTIONS = [
  {
    id: 'bot-bass-1',
    kind: 'staff',
    clef: 'bass',
    lesson: 'Bass clef',
    question: 'Which bass clef note is this?',
    note: 'G2',
    vexKey: 'g/2',
    options: ['G', 'B', 'D', 'F'],
    answer: 'G',
    clue: 'Bottom line of the bass clef. Lines from bottom to top are G, B, D, F, A.',
  },
  {
    id: 'bot-bass-2',
    kind: 'staff',
    clef: 'bass',
    lesson: 'Bass clef',
    question: 'Which bass clef note is this?',
    note: 'A2',
    vexKey: 'a/2',
    options: ['A', 'C', 'E', 'G'],
    answer: 'A',
    clue: 'First space of the bass clef: All Cows Eat Grass (A, C, E, G).',
  },
  {
    id: 'bot-bass-3',
    kind: 'staff',
    clef: 'bass',
    lesson: 'Bass clef',
    question: 'Which bass clef note is this?',
    note: 'D3',
    vexKey: 'd/3',
    options: ['B', 'C', 'D', 'F'],
    answer: 'D',
    clue: 'Middle line of the bass clef (line 3): G, B, D, F, A.',
  },
  {
    id: 'bot-bass-4',
    kind: 'staff',
    clef: 'bass',
    lesson: 'Bass clef',
    question: 'Which bass clef note is this?',
    note: 'F3',
    vexKey: 'f/3',
    options: ['D', 'E', 'F', 'G'],
    answer: 'F',
    clue: 'Fourth line from the bottom — right between the two dots of the bass clef!',
  },
  {
    id: 'bot-bass-5',
    kind: 'staff',
    clef: 'bass',
    lesson: 'Bass clef',
    question: 'Which bass clef note is this?',
    note: 'G3',
    vexKey: 'g/3',
    options: ['E', 'F', 'G', 'A'],
    answer: 'G',
    clue: 'Top space of the bass clef — the G in A, C, E, G.',
  },
]

const NOTE_LENGTH_QUESTIONS = [
  {
    id: 'bot-len-1',
    kind: 'text',
    lesson: 'Note lengths',
    question: 'In 4/4 time, how many beats does a whole note last?',
    options: ['4 beats', '2 beats', '1 beat', 'Half a beat'],
    answer: '4 beats',
    clue: 'A whole note fills the whole 4/4 bar — four steady beats.',
  },
  {
    id: 'bot-len-2',
    kind: 'text',
    lesson: 'Note lengths',
    question: 'How many quarter notes fit inside one bar of 3/4 time?',
    options: ['3', '4', '2', '6'],
    answer: '3',
    clue: 'The top number (3) tells you there are 3 beats per bar; the bottom (4) means quarter note gets one beat.',
  },
  {
    id: 'bot-len-3',
    kind: 'text',
    lesson: 'Note lengths',
    question: 'Which note lasts twice as long as a quarter note?',
    options: ['Half note', 'Eighth note', 'Sixteenth note', 'Quarter rest'],
    answer: 'Half note',
    clue: 'Two quarter notes equal one half note (2 beats in 4/4).',
  },
]

function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function parseCount(text, fallback = 4) {
  const match = text.match(/\b([2-9]|10)\b/)
  if (!match) return fallback
  return Number(match[1])
}

export const QUICK_PROMPTS = [
  '5 question treble clef quiz',
  'Violin vs cello ear quiz',
  'Quiz me on Reggae, Jazz & House',
  'Bass clef starter quiz (4 questions)',
  'Mixed music challenge',
]

/**
 * Generates a ready-to-go custom quiz from a natural-language prompt.
 * Works 100% locally — no external API key needed.
 */
export function generateCustomQuiz(prompt) {
  const text = prompt.toLowerCase()
  const count = parseCount(text, 4)

  const treblePool = readNotesData.map((q, idx) => ({
    ...q,
    id: `bot-treble-${idx}-${Date.now()}`,
    kind: 'staff',
    clef: 'treble',
  }))

  const earPool = earTrainingData.map((q, idx) => ({
    ...q,
    id: `bot-ear-${idx}-${Date.now()}`,
    kind: 'ear',
  }))

  let pool = []
  let topicLabel = 'Mixed music quiz'
  let reply = ''
  let columns = 2

  const wantsBass = text.includes('bass')
  const wantsTreble = text.includes('treble') || text.includes('staff') || text.includes('read')
  const wantsEar =
    text.includes('ear') ||
    text.includes('instrument') ||
    text.includes('violin') ||
    text.includes('cello') ||
    text.includes('clarinet') ||
    text.includes('sax')
  const wantsGenre =
    text.includes('genre') ||
    text.includes('reggae') ||
    text.includes('jazz') ||
    text.includes('house')
  const wantsRhythm =
    text.includes('rhythm') ||
    text.includes('length') ||
    text.includes('beat') ||
    text.includes('time signature') ||
    text.includes('4/4') ||
    text.includes('3/4')

  if (wantsBass && !wantsTreble) {
    pool = BASS_NOTE_QUESTIONS
    topicLabel = 'Bass clef notes'
    columns = 4
    reply = `Ooh, low notes! I built a ${Math.min(count, pool.length)}-question bass clef quiz with real audio. Tap "Hear it" on each one!`
  } else if (wantsEar) {
    const requestedInstruments = ['violin', 'cello', 'clarinet', 'saxophone'].filter(
      (name) => text.includes(name) || (name === 'saxophone' && text.includes('sax')),
    )
    const filtered =
      requestedInstruments.length > 0
        ? earPool.filter((q) => requestedInstruments.includes(q.instrument))
        : earPool
    pool = filtered.length >= 2 ? filtered : earPool
    topicLabel =
      requestedInstruments.length > 0
        ? `${requestedInstruments.join(' vs ')} ear quiz`
        : 'Ear training quiz'
    columns = 2
    reply = `Ears ready! Here's a ${Math.min(count, pool.length)}-question ${topicLabel.toLowerCase()}. Hit Play to listen first.`
  } else if (wantsGenre) {
    const matched = GENRE_QUESTIONS.filter((q) => {
      const qText = `${q.question} ${q.answer} ${q.clue}`.toLowerCase()
      return (
        (text.includes('reggae') && qText.includes('reggae')) ||
        (text.includes('jazz') && qText.includes('jazz')) ||
        (text.includes('house') && qText.includes('house'))
      )
    })
    pool = matched.length >= 2 ? matched : GENRE_QUESTIONS
    topicLabel = 'Genre mastery quiz'
    columns = 2
    reply = `Let's test your groove knowledge! Here's a ${Math.min(count, pool.length)}-question quiz ready to play.`
  } else if (wantsRhythm) {
    pool = [...NOTE_LENGTH_QUESTIONS, ...GENRE_QUESTIONS.slice(0, 2)]
    topicLabel = 'Rhythm & note lengths'
    columns = 2
    reply = `Counting time! I put together ${Math.min(count, pool.length)} quick rhythm and note-length questions.`
  } else if (wantsTreble) {
    pool = treblePool
    topicLabel = 'Treble clef quiz'
    columns = 4
    reply = `Staff time! Here's a ready-to-go ${Math.min(count, pool.length)}-question treble clef quiz with sound.`
  } else {
    pool = [
      ...shuffle(treblePool).slice(0, 2),
      ...shuffle(earPool).slice(0, 2),
      ...shuffle(GENRE_QUESTIONS).slice(0, 2),
      ...shuffle(BASS_NOTE_QUESTIONS).slice(0, 1),
      ...shuffle(NOTE_LENGTH_QUESTIONS).slice(0, 1),
    ]
    topicLabel = 'Mixed music challenge'
    columns = 2
    reply = `I mixed notes, ears, and genres into a ${Math.min(count, pool.length)}-question challenge. Let's jam!`
  }

  const questions = shuffle(pool).slice(0, Math.min(count, pool.length))

  return {
    id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: topicLabel,
    reply,
    columns,
    questions,
  }
}
