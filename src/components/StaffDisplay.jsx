import { useEffect, useRef } from 'react'
import { Formatter, Renderer, Stave, StaveNote, Voice } from 'vexflow'

export default function StaffDisplay({ vexKey = 'g/4', clef = 'treble' }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    el.innerHTML = ''

    const width = 420
    const height = 136
    const renderer = new Renderer(el, Renderer.Backends.SVG)
    renderer.resize(width, height)
    const context = renderer.getContext()

    const stave = new Stave(10, 14, width - 20)
    stave.addClef(clef)
    stave.setContext(context).draw()

    const note = new StaveNote({
      keys: [vexKey],
      duration: 'q',
      clef,
    })
    note.setStyle({ fillStyle: '#4c42d9', strokeStyle: '#4c42d9' })

    const voice = new Voice({ numBeats: 1, beatValue: 4 })
    voice.addTickables([note])

    new Formatter().joinVoices([voice]).format([voice], width - 160)
    voice.draw(context, stave)
  }, [vexKey, clef])

  return (
    <div
      ref={containerRef}
      className="staff-container"
      aria-label={`Musical staff showing a note on the ${clef} clef`}
    />
  )
}
