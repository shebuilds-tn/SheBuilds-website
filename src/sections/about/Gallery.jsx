import { useEffect, useRef, useState } from 'react'
import './Gallery.css'

// Fill in a short description per photo, e.g. 'Attendees at the 2022 conference'.
// An empty string marks the image as decorative. Index-matched to the images sorted by file name.
const ALTS = ['', '', '', '', '', '', '', '', '', '']

// Every image in src/assets/gallery/, sorted by file name, at most 10. The photos there are
// WebP made by scripts/optimize-gallery.mjs (longest side 1200px); run it after adding a JPG or
// PNG. Upper-case extensions are listed because the glob is case-sensitive. HEIC is left out
// on purpose: most browsers can't display it.
const modules = import.meta.glob(
  '/src/assets/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' },
)
const IMAGES = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src)
  .slice(0, 10)

// The list is rendered twice so the track can loop from 0 to -50% without a jump.
// The second copy is hidden from screen readers and has empty alt text.
function Cards({ duplicate = false, onSelect }) {
  return (
    <ul className="gallery__list" aria-hidden={duplicate ? 'true' : undefined}>
      {IMAGES.map((src, i) => (
        <li key={src} className="gallery__card">
          <button
            type="button"
            className="gallery__trigger"
            tabIndex={duplicate ? -1 : undefined}
            aria-label={duplicate ? undefined : `View community moment ${i + 1} of ${IMAGES.length}`}
            aria-haspopup={duplicate ? undefined : 'dialog'}
            onClick={(e) => onSelect(i, e.currentTarget)}
          >
            <img
              className="gallery__img"
              src={src}
              alt={duplicate ? '' : (ALTS[i] || `Community moment ${i + 1}`)}
              width="400"
              height="300"
              loading="lazy"
              decoding="async"
            />
          </button>
        </li>
      ))}
    </ul>
  )
}

export default function Gallery() {
  // modalMode: null (closed) | 'grid' (all moments) | number (zoomed index)
  const [modalView, setModalView] = useState(null)
  const triggerRef = useRef(null)
  const closeBtnRef = useRef(null)

  const openGrid = (el) => {
    triggerRef.current = el
    setModalView('grid')
  }

  const openZoom = (index, el) => {
    if (el) triggerRef.current = el
    setModalView(index)
  }

  const closeModal = () => {
    setModalView(null)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (modalView === null) return
    closeBtnRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeModal()
      } else if (typeof modalView === 'number') {
        if (e.key === 'ArrowLeft') {
          setModalView((i) => (typeof i === 'number' ? (i - 1 + IMAGES.length) % IMAGES.length : i))
        } else if (e.key === 'ArrowRight') {
          setModalView((i) => (typeof i === 'number' ? (i + 1) % IMAGES.length : i))
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [modalView])

  if (IMAGES.length === 0) return null

  const zoomedIndex = typeof modalView === 'number' ? modalView : null

  return (
    <section
      className="gallery"
      aria-label="Photo gallery"
      style={{ '--gallery-count': IMAGES.length }}
    >
      {/* Optional sub-heading + button to open all community moments */}
      <div className="gallery__head">
        <h3 className="about__heading">Community moments</h3>
        <button
          type="button"
          className="gallery__all-btn"
          aria-haspopup="dialog"
          onClick={(e) => openGrid(e.currentTarget)}
        >
          View all moments <span aria-hidden="true">↗</span>
        </button>
      </div>

      <div className="gallery__viewport">
        <div className="gallery__track">
          <Cards onSelect={openZoom} />
          <Cards duplicate onSelect={openZoom} />
        </div>
      </div>

      {modalView !== null && (
        <div
          className="gallery__modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal()
          }}
        >
          <div
            className={`gallery__modal${zoomedIndex !== null ? ' gallery__modal--zoom' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <div className="gallery__modal-header">
              <div className="gallery__modal-meta">
                {zoomedIndex !== null && (
                  <button
                    type="button"
                    className="gallery__modal-back"
                    onClick={() => setModalView('grid')}
                  >
                    ← All moments
                  </button>
                )}
                <h4 id="gallery-modal-title" className="gallery__modal-title">
                  {zoomedIndex !== null
                    ? `Community Moment ${zoomedIndex + 1} of ${IMAGES.length}`
                    : `Community Moments (${IMAGES.length})`}
                </h4>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="gallery__modal-close"
                aria-label="Close community moments"
                onClick={closeModal}
              >
                ×
              </button>
            </div>

            {modalView === 'grid' ? (
              <div className="gallery__modal-grid-wrap">
                <p className="gallery__modal-hint">Click any photo to zoom in</p>
                <ul className="gallery__modal-grid">
                  {IMAGES.map((src, i) => (
                    <li key={src} className="gallery__modal-tile">
                      <button
                        type="button"
                        className="gallery__modal-tile-btn"
                        aria-label={`Zoom community moment ${i + 1}`}
                        onClick={() => setModalView(i)}
                      >
                        <img
                          src={src}
                          alt={ALTS[i] || `Community moment ${i + 1}`}
                          className="gallery__modal-tile-img"
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="gallery__modal-tile-num">#{i + 1}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="gallery__zoom">
                <div className="gallery__zoom-stage">
                  <button
                    type="button"
                    className="gallery__zoom-arrow"
                    aria-label="Previous moment"
                    onClick={() => setModalView((zoomedIndex - 1 + IMAGES.length) % IMAGES.length)}
                  >
                    ←
                  </button>

                  <div key={zoomedIndex} className="gallery__zoom-frame">
                    <img
                      src={IMAGES[zoomedIndex]}
                      alt={ALTS[zoomedIndex] || `Community moment ${zoomedIndex + 1}`}
                      className="gallery__zoom-img"
                    />
                  </div>

                  <button
                    type="button"
                    className="gallery__zoom-arrow"
                    aria-label="Next moment"
                    onClick={() => setModalView((zoomedIndex + 1) % IMAGES.length)}
                  >
                    →
                  </button>
                </div>

                <ul className="gallery__thumbs" aria-label="Jump to moment">
                  {IMAGES.map((src, i) => (
                    <li key={src}>
                      <button
                        type="button"
                        className={`gallery__thumb${i === zoomedIndex ? ' is-active' : ''}`}
                        aria-label={`View moment ${i + 1}`}
                        aria-current={i === zoomedIndex ? 'true' : undefined}
                        onClick={() => setModalView(i)}
                      >
                        <img src={src} alt="" className="gallery__thumb-img" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
