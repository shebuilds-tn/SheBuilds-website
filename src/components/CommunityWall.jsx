import { useEffect, useRef, useState } from 'react'
import './CommunityWall.css'

const STORAGE_KEY = 'shebuilds-community-wall-notes-v1'

const NOTE_TONES = [
  { id: 'soft', label: 'Light green' },
  { id: 'pale', label: 'Warm orange' },
  { id: 'brown', label: 'Sunny yellow' },
  { id: 'sky', label: 'Sky blue' },
  { id: 'plum', label: 'Pink' },
]

// Starter sample notes so the wall looks welcoming on first visit
const STARTER_NOTES = [
  {
    id: 'starter-1',
    message: 'Keep shipping even when it feels imperfect — every line of code moves you forward.',
    author: 'Community Note',
    tone: 'soft',
  },
  {
    id: 'starter-2',
    message: 'Ask questions boldly in every room you walk into. You belong in tech.',
    author: 'Fellow Builder',
    tone: 'pale',
  },
  {
    id: 'starter-3',
    message: 'Lift another woman up as you climb — together we build stronger communities.',
    author: 'Mentor Note',
    tone: 'brown',
  },
  {
    id: 'starter-4',
    message: 'Your ideas matter. Start small, stay curious, and never stop building.',
    author: 'Community Note',
    tone: 'sky',
  },
]

function loadUserNotes() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function CommunityWall() {
  const [userNotes, setUserNotes] = useState(loadUserNotes)
  const [message, setMessage] = useState('')
  const [author, setAuthor] = useState('')
  const [tone, setTone] = useState('soft')
  const [wallOpen, setWallOpen] = useState(false)

  const triggerRef = useRef(null)
  const closeBtnRef = useRef(null)

  const allNotes = [...userNotes, ...STARTER_NOTES]
  const visibleNotes = allNotes.slice(0, 4)

  const saveUserNotes = (next) => {
    setUserNotes(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage quota errors
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanMsg = message.trim()
    if (!cleanMsg) return
    const nextNote = {
      id: `note-${Date.now()}`,
      message: cleanMsg,
      author: author.trim() || 'A Fellow Builder',
      tone,
      removable: true,
    }
    saveUserNotes([nextNote, ...userNotes])
    setMessage('')
    setAuthor('')
  }

  const handleRemove = (id) => {
    saveUserNotes(userNotes.filter((n) => n.id !== id))
  }

  const closeWall = () => {
    setWallOpen(false)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!wallOpen) return
    closeBtnRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeWall()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [wallOpen])

  const renderNoteCard = (note) => (
    <li key={note.id} className={`cwall__note cwall__note--${note.tone}`}>
      <span className="cwall__pin" aria-hidden="true" />
      {note.removable && (
        <button
          type="button"
          className="cwall__remove"
          aria-label="Remove your sticky note"
          onClick={() => handleRemove(note.id)}
        >
          ×
        </button>
      )}
      <p className="cwall__note-msg">&ldquo;{note.message}&rdquo;</p>
      <p className="cwall__note-author">— {note.author}</p>
    </li>
  )

  return (
    <section className="cwall" aria-labelledby="community-wall-prompt">
      <div className="cwall__panel cwall__panel--compose">
        <div className="cwall__banner">
          <div className="cwall__banner-text">
            <p className="cwall__eyebrow">Share a Thought</p>
            <h3 id="community-wall-prompt" className="cwall__prompt">
              What one message do you want to tell fellow women in this community?
            </h3>
          </div>
        </div>

        <form className="cwall__form" onSubmit={handleSubmit}>
          <label htmlFor="cwall-message" className="sr-only">
            Your message for fellow women in tech
          </label>
          <textarea
            id="cwall-message"
            maxLength={140}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your thought or encouragement for fellow women builders..."
            className="cwall__textarea"
          />

          <div className="cwall__controls">
            <label htmlFor="cwall-author" className="sr-only">
              Your name (optional)
            </label>
            <input
              id="cwall-author"
              type="text"
              maxLength={28}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name (optional)"
              className="cwall__name"
            />

            <div className="cwall__swatches" role="group" aria-label="Sticky note colour">
              {NOTE_TONES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={t.label}
                  aria-pressed={tone === t.id}
                  onClick={() => setTone(t.id)}
                  className={`cwall__swatch cwall__swatch--${t.id}${tone === t.id ? ' is-active' : ''}`}
                />
              ))}
            </div>

            <button type="submit" disabled={!message.trim()} className="cwall__submit">
              Pin Note →
            </button>
          </div>
        </form>
      </div>

      <div className="cwall__panel cwall__panel--wall">
        <div className="cwall__wall-header">
          <div>
            <p className="cwall__wall-eyebrow">Community Notes</p>
            <h3 className="cwall__wall-title">Community Sticky Wall</h3>
          </div>
          <button
            type="button"
            className="cwall__all-btn"
            aria-haspopup="dialog"
            onClick={(e) => {
              triggerRef.current = e.currentTarget
              setWallOpen(true)
            }}
          >
            View wall ({allNotes.length}) ↗
          </button>
        </div>

        <div className="cwall__wall">
          <ul className="cwall__notes" aria-label="Pinned community messages">
            {visibleNotes.map(renderNoteCard)}
          </ul>
        </div>
      </div>

      {wallOpen && (
        <div
          className="cwall__modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeWall()
          }}
        >
          <div
            className="cwall__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cwall-modal-title"
          >
            <div className="cwall__modal-header">
              <h4 id="cwall-modal-title" className="cwall__modal-title">
                Community Sticky-Note Wall ({allNotes.length})
              </h4>
              <button
                ref={closeBtnRef}
                type="button"
                className="cwall__modal-close"
                aria-label="Close community wall"
                onClick={closeWall}
              >
                ×
              </button>
            </div>
            <div className="cwall__modal-body">
              <ul className="cwall__modal-notes">
                {allNotes.map(renderNoteCard)}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
