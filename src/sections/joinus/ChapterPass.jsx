import { useEffect, useMemo, useRef, useState } from 'react'
import './ChapterPass.css'

const ROLES = ['Builder', 'Speaker', 'Mentor', 'Volunteer']

const TRACKS = [
  'AI & Data',
  'Full-Stack & Cloud',
  'UI/UX & Design',
  'Open Source',
  'First-Time Builder',
]

const FINISHES = [
  { id: 'berry', label: 'Rouge Fandango' },
  { id: 'rose', label: 'Pink Pearl' },
  { id: 'lotus', label: 'Sunny Lotus' },
]

const FINISH_PALETTE = {
  berry: {
    bg: '#A94064',
    sheen: '#B53389',
    text: '#FFD8F0',
    city: '#FFB3DE',
    muted: '#FFCFF1',
    badgeBg: '#915F6D',
    badgeBorder: '#FFD8F0',
    badgeText: '#FFD8F0',
    roleBg: '#915F6D',
    roleText: '#FFD8F0',
  },
  rose: {
    bg: '#E7ACCF',
    sheen: '#FFCFF1',
    text: '#29212A',
    city: '#A94064',
    muted: '#54414D',
    badgeBg: '#FFD8F0',
    badgeBorder: '#29212A',
    badgeText: '#A94064',
    roleBg: '#FFD8F0',
    roleText: '#29212A',
  },
  lotus: {
    bg: '#F7D560',
    sheen: '#FFD8F0',
    text: '#29212A',
    city: '#A94064',
    muted: '#29212A',
    badgeBg: '#FFD8F0',
    badgeBorder: '#A94064',
    badgeText: '#A94064',
    roleBg: '#FFD8F0',
    roleText: '#29212A',
  },
}

function computePassNumber(name) {
  const trimmed = name.trim()
  if (!trimmed) return 'SBC-CHN-2518'
  let hash = 2518
  for (let i = 0; i < trimmed.length; i += 1) {
    hash = (hash * 31 + trimmed.charCodeAt(i)) % 9000
  }
  return `SBC-CHN-${1000 + hash}`
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.closePath()
}

function downloadPassPng({ displayName, role, track, finish, passId }) {
  const w = 1000
  const h = 632
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const palette = FINISH_PALETTE[finish] || FINISH_PALETTE.berry

  drawRoundedRect(ctx, 0, 0, w, h, 44)
  ctx.fillStyle = palette.bg
  ctx.fill()

  ctx.save()
  drawRoundedRect(ctx, 0, 0, w, h, 44)
  ctx.clip()
  ctx.beginPath()
  ctx.arc(w * 0.85, h * 0.5, h * 0.82, 0, Math.PI * 2)
  ctx.fillStyle = palette.sheen
  ctx.globalAlpha = 0.45
  ctx.fill()
  ctx.restore()

  ctx.lineWidth = 6
  ctx.strokeStyle = '#29212A'
  drawRoundedRect(ctx, 3, 3, w - 6, h - 6, 42)
  ctx.stroke()

  ctx.font = 'bold 42px Georgia, serif'
  ctx.fillStyle = palette.text
  const prefix = 'SheBuilds '
  ctx.fillText(prefix, 58, 92)
  const prefixW = ctx.measureText(prefix).width
  ctx.fillStyle = palette.city
  ctx.fillText('Chennai', 58 + prefixW, 92)

  ctx.font = 'bold 20px "Space Grotesk Variable", sans-serif'
  ctx.fillStyle = palette.muted
  ctx.fillText('2026 CHAPTER PASS', 58, 128)

  ctx.font = 'bold 21px monospace'
  const idW = ctx.measureText(passId).width + 44
  drawRoundedRect(ctx, w - 58 - idW, 56, idW, 46, 23)
  ctx.fillStyle = palette.badgeBg
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = palette.badgeBorder
  ctx.stroke()
  ctx.fillStyle = palette.badgeText
  ctx.fillText(passId, w - 58 - idW + 22, 87)

  drawRoundedRect(ctx, 58, 250, 86, 64, 12)
  ctx.fillStyle = '#FFB3DE'
  ctx.fill()
  ctx.lineWidth = 2.5
  ctx.strokeStyle = '#A94064'
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(58, 272)
  ctx.lineTo(144, 272)
  ctx.moveTo(58, 292)
  ctx.lineTo(144, 292)
  ctx.moveTo(88, 250)
  ctx.lineTo(88, 314)
  ctx.moveTo(114, 250)
  ctx.lineTo(114, 314)
  ctx.stroke()

  ctx.font = 'bold 54px Georgia, serif'
  ctx.fillStyle = palette.text
  ctx.fillText(displayName.slice(0, 26), 58, 470)

  ctx.font = 'bold 24px sans-serif'
  const roleW = ctx.measureText(role).width + 44
  drawRoundedRect(ctx, 58, 505, roleW, 52, 26)
  ctx.fillStyle = palette.roleBg
  ctx.fill()
  ctx.fillStyle = palette.roleText
  ctx.fillText(role, 80, 539)

  const trackW = ctx.measureText(track).width + 44
  const trackX = 58 + roleW + 16
  drawRoundedRect(ctx, trackX, 505, trackW, 52, 26)
  ctx.fillStyle = '#E0218A'
  ctx.fill()
  ctx.fillStyle = '#FFD8F0'
  ctx.fillText(track, trackX + 22, 539)

  const link = document.createElement('a')
  link.download = `shebuilds-chennai-pass-${passId.toLowerCase()}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

function PassCard({ displayName, role, track, finish, passId, flipped, hint, ariaLabel, onClick }) {
  return (
    <div className="cpass__scene">
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={`cpass__card cpass__card--${finish}${flipped ? ' is-flipped' : ''}`}
      >
        {/* Front Face */}
        <div className="cpass__face cpass__face--front">
          <span className="cpass__sheen" aria-hidden="true" />

          <div className="cpass__top">
            <div>
              <div className="cpass__brand">
                SheBuilds <span className="cpass__brand-city">Chennai</span>
              </div>
              <div className="cpass__sub">2026 CHAPTER PASS</div>
            </div>
            <span className="cpass__id-badge">{passId}</span>
          </div>

          <div className="cpass__mid">
            <svg viewBox="0 0 46 34" className="cpass__chip" aria-hidden="true">
              <rect x="1" y="1" width="44" height="32" rx="6" fill="#FFB3DE" stroke="#A94064" strokeWidth="2" />
              <path d="M1 12h44M1 22h44M16 1v32M30 1v32" stroke="#A94064" strokeWidth="1.5" fill="none" />
            </svg>
            <span className="cpass__flip-hint">{hint}</span>
          </div>

          <div className="cpass__bottom">
            <div className="cpass__holder">{displayName}</div>
            <div className="cpass__tags">
              <span className="cpass__role-tag">{role}</span>
              <span className="cpass__track-tag">{track}</span>
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div className="cpass__face cpass__face--back">
          <span className="cpass__sheen" aria-hidden="true" />
          <div className="cpass__stripe" aria-hidden="true" />
          <div className="cpass__back-body">
            <dl className="cpass__back-grid">
              <div>
                <dt>Member</dt>
                <dd>{displayName}</dd>
              </div>
              <div>
                <dt>Pass ID</dt>
                <dd>{passId}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{role}</dd>
              </div>
              <div>
                <dt>Track</dt>
                <dd>{track}</dd>
              </div>
            </dl>
            <div className="cpass__back-foot">
              <span>Where women build. Where ideas grow.</span>
              <span>2026 PASS</span>
            </div>
          </div>
        </div>
      </button>
    </div>
  )
}

export default function ChapterPass() {
  const [name, setName] = useState('')
  const [role, setRole] = useState('Builder')
  const [track, setTrack] = useState('AI & Data')
  const [finish, setFinish] = useState('berry')
  const [flipped, setFlipped] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const triggerRef = useRef(null)
  const nameInputRef = useRef(null)

  const displayName = name.trim() || 'Your Name'
  const passId = useMemo(() => computePassNumber(name), [name])

  const linkedInUrl = useMemo(() => {
    const shareText = `Excited to join SheBuilds Chennai as a ${role} on the ${track} track! Pass ID: ${passId} #SheBuilds #SheBuildsChennai #WomenInTech`
    return `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(shareText)}`
  }, [role, track, passId])

  const closeMenu = () => {
    setMenuOpen(false)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!menuOpen) return
    nameInputRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeMenu()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const actionButtons = (
    <div className="cpass__actions">
      <button type="button" className="cpass__btn" onClick={() => setFlipped((f) => !f)}>
        <svg viewBox="0 0 24 24" className="cpass__btn-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <polyline points="21 3 21 9 15 9" />
        </svg>
        Flip Card
      </button>

      <button
        type="button"
        className="cpass__btn cpass__btn--primary"
        onClick={() => downloadPassPng({ displayName, role, track, finish, passId })}
      >
        <svg viewBox="0 0 24 24" className="cpass__btn-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download Pass
      </button>

      <a
        href={linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="cpass__btn"
      >
        <svg viewBox="0 0 24 24" className="cpass__btn-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
          <path d="M10 21v-7a6 6 0 0 1 12 0v7h-4v-7a2 2 0 0 0-4 0v7Z" />
        </svg>
        Tag SheBuilds
      </a>
    </div>
  )

  return (
    <div className="cpass">
      {/* On the page: only the Chapter Pass card + action buttons */}
      <div className="cpass__preview">
        <PassCard
          displayName={displayName}
          role={role}
          track={track}
          finish={finish}
          passId={passId}
          flipped={flipped}
          hint="CLICK TO CUSTOMIZE"
          ariaLabel={`SheBuilds Chennai 2026 Chapter Pass for ${displayName}. Click to customize pass`}
          onClick={(e) => {
            triggerRef.current = e.currentTarget
            setMenuOpen(true)
          }}
        />
        {actionButtons}
      </div>

      {/* Customization menu popup — appears only when clicking the card */}
      {menuOpen && (
        <div
          className="cpass__modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu()
          }}
        >
          <div
            className="cpass__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cpass-modal-title"
          >
            <div className="cpass__modal-header">
              <h3 id="cpass-modal-title" className="cpass__modal-title">
                Customize Your 2026 Chapter Pass
              </h3>
              <button
                type="button"
                className="cpass__modal-close"
                aria-label="Close pass customizer"
                onClick={closeMenu}
              >
                ×
              </button>
            </div>

            <div className="cpass__modal-grid">
              <div className="cpass__form">
                <div className="cpass__field">
                  <label htmlFor="chapter-pass-name" className="cpass__label">
                    Your name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="chapter-pass-name"
                    type="text"
                    maxLength={32}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aanya Sharma"
                    className="cpass__input"
                  />
                </div>

                <div className="cpass__field">
                  <span id="cpass-role-label" className="cpass__label">
                    Choose your role
                  </span>
                  <div className="cpass__pills" role="group" aria-labelledby="cpass-role-label">
                    {ROLES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={role === item}
                        onClick={() => setRole(item)}
                        className={`cpass__pill cpass__pill--role${role === item ? ' is-active' : ''}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cpass__field">
                  <span id="cpass-track-label" className="cpass__label">
                    Builder track
                  </span>
                  <div className="cpass__pills" role="group" aria-labelledby="cpass-track-label">
                    {TRACKS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={track === item}
                        onClick={() => setTrack(item)}
                        className={`cpass__pill cpass__pill--track${track === item ? ' is-active' : ''}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cpass__field">
                  <span id="cpass-finish-label" className="cpass__label">
                    Card finish
                  </span>
                  <div className="cpass__pills" role="group" aria-labelledby="cpass-finish-label">
                    {FINISHES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={finish === item.id}
                        onClick={() => setFinish(item.id)}
                        className={`cpass__pill cpass__pill--finish${finish === item.id ? ' is-active' : ''}`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="cpass__preview">
                <PassCard
                  displayName={displayName}
                  role={role}
                  track={track}
                  finish={finish}
                  passId={passId}
                  flipped={flipped}
                  hint="TAP CARD TO FLIP"
                  ariaLabel={`Preview of SheBuilds Chennai 2026 Chapter Pass for ${displayName}. Tap to flip`}
                  onClick={() => setFlipped((f) => !f)}
                />
                {actionButtons}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
