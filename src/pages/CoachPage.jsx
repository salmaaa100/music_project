import { useRef, useState } from 'react'
import Mascot from '../components/Mascot'
import { ENCOURAGING_QUOTES } from '../components/PipBubble'
import Quiz from '../components/Quiz'
import StaffDisplay from '../components/StaffDisplay'
import WaveformPlayer from '../components/WaveformPlayer'
import { playInstrumentSample, playNote } from '../lib/audio'
import { QUICK_PROMPTS, generateCustomQuiz } from '../lib/quizBot'

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'bot',
  mood: 'happy',
  text: "Hey! I'm Pip, your music quiz coach. Tell me what you want to practice and I'll build a ready-to-go quiz right here — with real notes and sound!",
}

export default function CoachPage({ profile }) {
  const [messages, setMessages] = useState([WELCOME_MESSAGE])
  const [input, setInput] = useState('')
  const [botMood, setBotMood] = useState('happy')
  const [cheerCount, setCheerCount] = useState(0)
  const bottomRef = useRef(null)

  function handleCheerPip() {
    const line = ENCOURAGING_QUOTES[cheerCount % ENCOURAGING_QUOTES.length]
    setCheerCount((c) => c + 1)
    setBotMood('celebrate')
    setMessages((prev) => [
      ...prev,
      {
        id: `cheer-${Date.now()}`,
        role: 'bot',
        mood: 'celebrate',
        text: line,
      },
    ])
    scrollToBottom()
    window.setTimeout(() => setBotMood('happy'), 1400)
  }

  function scrollToBottom() {
    window.setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }, 60)
  }

  function handleSend(rawPrompt) {
    const text = (rawPrompt ?? input).trim()
    if (!text) return

    setInput('')
    setBotMood('thinking')

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
    }

    const generated = generateCustomQuiz(text)

    const botMsg = {
      id: `bot-${Date.now() + 1}`,
      role: 'bot',
      mood: 'happy',
      text: generated.reply,
      quiz: generated,
    }

    setMessages((prev) => [...prev, userMsg, botMsg])
    scrollToBottom()

    window.setTimeout(() => setBotMood('celebrate'), 250)
    window.setTimeout(() => setBotMood('happy'), 1800)
  }

  function handleSubmit(e) {
    e.preventDefault()
    handleSend(input)
  }

  function renderQuizPrompt(q) {
    if (q.kind === 'staff') {
      return (
        <>
          <StaffDisplay vexKey={q.vexKey} clef={q.clef || 'treble'} />
          <button
            type="button"
            className="btn-soft"
            onClick={() => playNote(q.note)}
          >
            <span aria-hidden="true">▶</span>
            Hear it
          </button>
        </>
      )
    }

    if (q.kind === 'ear') {
      return (
        <WaveformPlayer
          key={q.id}
          onPlay={() => playInstrumentSample(q.instrument)}
        />
      )
    }

    return (
      <div className="text-quiz-badge">
        <Mascot mood="listening" size={64} accessory={profile.accessory} />
        <span className="path-card-desc">Pick the best answer below</span>
      </div>
    )
  }

  return (
    <div>
      <div className="coach-header">
        <button
          type="button"
          className="pip-tap-btn"
          onClick={handleCheerPip}
          title="Tap Pip for encouragement!"
          aria-label="Tap Pip for an encouraging message"
        >
          <Mascot mood={botMood} size={68} accessory={profile.accessory} />
          <span className="pip-tap-hint">Tap for hype!</span>
        </button>
        <div>
          <h1 className="page-title" style={{ marginBottom: 2 }}>
            Pip&apos;s Quiz Coach
          </h1>
          <p className="page-subtitle" style={{ margin: 0 }}>
            Ask for any topic, number of questions, or instrument — get an instant quiz.
          </p>
        </div>
      </div>

      <div className="quick-prompts">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="pill-tab"
            onClick={() => handleSend(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="chat-feed">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-row ${msg.role === 'user' ? 'user' : 'bot'}`}
          >
            {msg.role === 'bot' && (
              <Mascot
                mood={msg.mood || 'happy'}
                size={40}
                accessory={profile.accessory}
                className="chat-avatar"
              />
            )}

            <div className={`chat-bubble ${msg.role}`}>
              <p style={{ margin: 0 }}>{msg.text}</p>

              {msg.quiz && (
                <div className="chat-quiz-card">
                  <div className="chat-quiz-tag">{msg.quiz.title}</div>
                  <Quiz
                    key={msg.quiz.id}
                    questions={msg.quiz.questions}
                    title={msg.quiz.title}
                    columns={msg.quiz.columns}
                    renderPrompt={renderQuizPrompt}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form className="chat-composer" onSubmit={handleSubmit}>
        <input
          type="text"
          className="field-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Try: "Give me a 5 question ear quiz with violin and cello"'
          aria-label="Ask Pip for a custom quiz"
        />
        <button type="submit" className="btn-primary">
          Generate quiz
        </button>
      </form>
    </div>
  )
}
