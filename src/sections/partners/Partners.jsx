import { useEffect, useRef, useState } from 'react'
import './Partners.css'
import codeOnJvmChennai from '../../assets/community/code-on-jvm-chennai.png'
import aiGeeks from '../../assets/community/ai-geeks.png'
import nammaFlutter from '../../assets/community/namma-flutter.png'
import chennaiReactJs from '../../assets/community/chennai-reactjs.png'
import wyntrix from '../../assets/partners/wyntrix.png'
import mastra from '../../assets/partners/mastra.png'
import balsamiq from '../../assets/partners/balsamiq.png'
import navan from '../../assets/partners/navan.png'
import fossUnitedChennai from '../../assets/community/foss-united-chennai.png'
import googleDeveloperGroupsChennai from '../../assets/community/google developer groups chennai.png'
import sapiensCampus from '../../assets/community/sapiens-campus.png'
import elevenLabs from '../../assets/sponsors/elevenlabs.png'
import happyFox from '../../assets/sponsors/happyfox.png'
import kanniniSoftwareSolutions from '../../assets/sponsors/KANNINI software solutions.png'
import github from '../../assets/sponsors/github.png'
import azureDeveloperCommunity from '../../assets/community/azure-developer-community.png'
import friendsOfFigmaChennai from '../../assets/community/friends-of-figma-chennai.png'
import digitalDreamersDen from '../../assets/community/digital -dreamers-den(D3).png'
import notion from '../../assets/sponsors/notion.png'
import ccl from '../../assets/sponsors/ccl.png'
import zuntraDigital from '../../assets/sponsors/zuntra-digital.png'
import kottravai from '../../assets/sponsors/Kottravai.png'
import mako from '../../assets/sponsors/mako.png'
import xyzDomain from '../../assets/partners/xyz-domain.png'
import interviewBuddy from '../../assets/partners/interview-buddy.png'

const communityPartners = [
  { name: 'CODE ON JVM Chennai', logo: codeOnJvmChennai },
  { name: 'AI Geeks', logo: aiGeeks },
  { name: 'Namma Flutter', logo: nammaFlutter },
  { name: 'Chennai ReactJS', logo: chennaiReactJs },
  { name: 'FOSS United Chennai', logo: fossUnitedChennai },
  { name: 'Google Developer Groups Chennai', logo: googleDeveloperGroupsChennai },
  { name: 'Sapiens Campus', logo: sapiensCampus },
  { name: 'Azure Developer Community', logo: azureDeveloperCommunity },
  { name: 'Friends of Figma Chennai', logo: friendsOfFigmaChennai },
  { name: 'Digital Dreamers Den (D3)', logo: digitalDreamersDen },
]

const partners = [
  { name: 'Wyntrix', logo: wyntrix },
  { name: 'Mastra', logo: mastra },
  { name: 'Balsamiq', logo: balsamiq },
  { name: 'Navan', logo: navan },
  { name: '.xyz', logo: xyzDomain },
  { name: 'Interview Buddy', logo: interviewBuddy },
]

const sponsors = [
  { name: 'ElevenLabs', logo: elevenLabs },
  { name: 'HappyFox', logo: happyFox },
  { name: 'KANNINI Software Solutions', logo: kanniniSoftwareSolutions },
  { name: 'GitHub', logo: github },
  { name: 'Notion', logo: notion },
  { name: 'CCCL', logo: ccl },
  { name: 'Zuntra Digital', logo: zuntraDigital },
  { name: 'Kottravai', logo: kottravai },
  { name: 'MAKO', logo: mako },
]

const GROUPS = [
  {
    id: 'community',
    label: 'Community Partners',
    headingId: 'community-partners-heading',
    direction: 'forward',
    items: communityPartners,
  },
  {
    id: 'partners',
    label: 'Partners',
    headingId: 'partners-group-heading',
    direction: 'reverse',
    items: partners,
  },
  {
    id: 'sponsors',
    label: 'Sponsors',
    headingId: 'sponsors-heading',
    direction: 'forward',
    items: sponsors,
  },
]

const TOTAL_COUNT = GROUPS.reduce((sum, g) => sum + g.items.length, 0)

function LogoBelt({ group, onSelect }) {
  const renderItems = (duplicate = false) =>
    group.items.map((item) => (
      <button
        key={item.name}
        type="button"
        tabIndex={duplicate ? -1 : undefined}
        aria-label={duplicate ? undefined : `${item.name} — view all ${group.label.toLowerCase()}`}
        aria-haspopup={duplicate ? undefined : 'dialog'}
        onClick={(e) => onSelect(group.id, item.name, e.currentTarget)}
        className="partners__logo-slot partners__logo-slot--partner partners__logo-btn"
      >
        <img src={item.logo} alt={duplicate ? '' : `${item.name} logo`} className="partners__logo" />
        <span className="partners__name">{item.name}</span>
      </button>
    ))

  return (
    <div className="partners__belt" data-reveal>
      <div className={`partners__track partners__track--${group.direction}`}>
        <div className="partners__belt-group">{renderItems(false)}</div>
        <div className="partners__belt-group" aria-hidden="true">
          {renderItems(true)}
        </div>
      </div>
    </div>
  )
}

export default function Partners() {
  // activeTab: null (closed) | 'all' | 'community' | 'partners' | 'sponsors'
  const [activeTab, setActiveTab] = useState(null)
  const [highlightedName, setHighlightedName] = useState(null)
  const triggerRef = useRef(null)
  const closeBtnRef = useRef(null)

  const openModal = (tabId, itemName = null, el = null) => {
    if (el) triggerRef.current = el
    setHighlightedName(itemName)
    setActiveTab(tabId)
  }

  const closeModal = () => {
    setActiveTab(null)
    setHighlightedName(null)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (activeTab === null) return
    closeBtnRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeModal()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [activeTab])

  const visibleGroups = activeTab === 'all' ? GROUPS : GROUPS.filter((g) => g.id === activeTab)

  return (
    <section className="partners" aria-labelledby="partners-heading">
      <div className="partners__head" data-reveal>
        <h2 id="partners-heading" className="about__heading partners__heading">
          Partners
        </h2>
        <button
          type="button"
          className="partners__view-all"
          aria-haspopup="dialog"
          onClick={(e) => openModal('all', null, e.currentTarget)}
        >
          View all ({TOTAL_COUNT}) <span aria-hidden="true">↗</span>
        </button>
      </div>

      <div className="partners__groups">
        {GROUPS.map((group) => (
          <section key={group.id} className="partners__group" aria-labelledby={group.headingId}>
            <div className="partners__group-head" data-reveal>
              <h3 id={group.headingId} className="partners__group-heading">
                {group.label}
              </h3>
              <button
                type="button"
                className="partners__group-btn"
                aria-haspopup="dialog"
                onClick={(e) => openModal(group.id, null, e.currentTarget)}
              >
                See all ({group.items.length}) <span aria-hidden="true">↗</span>
              </button>
            </div>
            <LogoBelt group={group} onSelect={openModal} />
          </section>
        ))}
      </div>

      {activeTab !== null && (
        <div
          className="partners__modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal()
          }}
        >
          <div
            className="partners__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="partners-modal-title"
          >
            <div className="partners__modal-header">
              <div className="partners__modal-head-text">
                <h4 id="partners-modal-title" className="partners__modal-title">
                  Our Community Partners, Partners &amp; Sponsors
                </h4>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="partners__modal-close"
                aria-label="Close partners and sponsors dialog"
                onClick={closeModal}
              >
                ×
              </button>
            </div>

            <div className="partners__modal-tabs" role="tablist" aria-label="Filter partner category">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                className={`partners__modal-tab${activeTab === 'all' ? ' is-active' : ''}`}
                onClick={() => {
                  setHighlightedName(null)
                  setActiveTab('all')
                }}
              >
                All ({TOTAL_COUNT})
              </button>
              {GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === g.id}
                  className={`partners__modal-tab${activeTab === g.id ? ' is-active' : ''}`}
                  onClick={() => {
                    setHighlightedName(null)
                    setActiveTab(g.id)
                  }}
                >
                  {g.label} ({g.items.length})
                </button>
              ))}
            </div>

            <div className="partners__modal-body">
              {visibleGroups.map((group) => (
                <div key={group.id} className="partners__modal-section">
                  <h5 className="partners__modal-section-title">
                    {group.label} <span>({group.items.length})</span>
                  </h5>
                  <ul className="partners__modal-grid">
                    {group.items.map((item) => {
                      const isHighlighted = highlightedName === item.name
                      return (
                        <li
                          key={item.name}
                          className={`partners__modal-card${isHighlighted ? ' is-highlighted' : ''}`}
                        >
                          <img src={item.logo} alt={`${item.name} logo`} className="partners__modal-logo" />
                          <span className="partners__modal-name">{item.name}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
