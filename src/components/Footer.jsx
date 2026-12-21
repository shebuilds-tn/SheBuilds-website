
import { useLocation } from 'react-router'
import CommunityWall from './CommunityWall.jsx'
import SocialLinks from './SocialLinks.jsx'
import Partners from '../sections/partners/Partners.jsx'

const contactLinkClass =
  'font-body font-bold text-ink underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink'

function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className="border-t-2 border-ink bg-background">
      {pathname === '/' && <Partners />}

      <div className="site-container py-10">
        <CommunityWall />

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Follow Us */}
          <section
            aria-labelledby="footer-follow-heading"
            className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-ink bg-sky p-6 shadow-brutal"
          >
            <div>
              <p className="font-body text-xs font-bold tracking-widest text-ink uppercase">
                Stay Connected
              </p>
              <h3
                id="footer-follow-heading"
                className="mt-1 font-display text-xl font-bold text-ink"
              >
                Follow Us
              </h3>
              <p className="mt-2 font-body text-sm font-medium text-ink/90">
                Follow SheBuilds Tamil Nadu for upcoming meetups, hackathons, and community highlights.
              </p>
            </div>

            <SocialLinks lift />
          </section>

          {/* Contact Us */}
          <section
            aria-labelledby="footer-contact-heading"
            className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-ink bg-brown p-6 shadow-brutal"
          >
            <div>
              <p className="font-body text-xs font-bold tracking-widest text-ink uppercase">
                Get in Touch
              </p>
              <h3
                id="footer-contact-heading"
                className="mt-1 font-display text-xl font-bold text-ink"
              >
                Contact Us
              </h3>
              <p className="mt-2 font-body text-sm font-medium text-ink/90">
                Reach out for speaking, sponsorships, chapter collaborations, or general inquiries.
              </p>
            </div>

            <ul className="flex flex-col gap-2 font-body text-sm text-ink">
              <li>
                <span className="font-semibold text-ink/80">General &amp; Chapters: </span>
                <a href="mailto:team@shebuildschennai.in" className={contactLinkClass}>
                  team@shebuildschennai.in
                </a>
              </li>
              <li>
                <span className="font-semibold text-ink/80">Sponsorships &amp; Partnerships: </span>
                <a href="mailto:connect@shebuildschennai.in" className={contactLinkClass}>
                  connect@shebuildschennai.in
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="https://chat.whatsapp.com/HIMc0a2cYliIEDqTgmETOX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border-2 border-ink bg-primary px-5 py-2 font-body text-sm font-semibold text-surface shadow-brutal-sm transition-all duration-200 ease-out motion-reduce:transition-none hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-ink active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Message on WhatsApp <span aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
          </section>
        </div>

        <p className="mt-8 border-t border-muted/30 pt-4 font-body text-sm text-muted">
          © SheBuilds Tamil Nadu
        </p>
      </div>
    </footer>
  )
}

export default Footer
