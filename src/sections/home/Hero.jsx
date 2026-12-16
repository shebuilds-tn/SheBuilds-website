import HeroBadges from './HeroBadges.jsx'
import SocialLinks from '../../components/SocialLinks.jsx'
import heroVideo from '../../../hero_final.mp4'

function Hero() {
  return (
    // Outer padding leaves room for badges to overhang the frame without clipping
    <section aria-labelledby="hero-heading" className="site-container py-10 md:py-12">
      <div className="hero-frame grid grid-cols-1 lg:grid-cols-2 gap-x-8 items-center p-6 md:p-10 lg:p-14">
        <div className="flex flex-col items-start gap-4">
          <h1 id="hero-heading" className="flex flex-col gap-1" data-reveal>
            <span className="text-crimson font-bold leading-none text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              SheBuilds
            </span>
            <span className="text-ink font-normal uppercase leading-tight text-2xl md:text-3xl lg:text-4xl">
              Tamilnadu
            </span>
          </h1>

          <div className="flex flex-col gap-1.5 max-w-lg my-1" data-reveal>
            <p className="font-display font-bold text-primary text-lg sm:text-xl md:text-2xl leading-snug tracking-tight">
              Where women build. Where ideas grow.
            </p>
            <p className="font-body text-muted text-sm sm:text-base md:text-lg leading-relaxed">
              A community where women in technology connect, learn, collaborate and grow together.
            </p>
          </div>

          <div data-reveal>
            <a
              href="https://chat.whatsapp.com/HIMc0a2cYliIEDqTgmETOX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-body font-semibold text-surface bg-primary border-2 border-ink rounded-full px-6 py-3 shadow-brutal transition-all duration-200 ease-out motion-reduce:transition-none hover:bg-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-brutal-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Join the community <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Same links as the footer. mt-4 + the column's gap-4 = the 32px between the headline
              and the button (which has two gap-4s around the empty paragraph) */}
          <SocialLinks nav className="mt-4" />
        </div>

        {/* Right column: 16:9 framed video region (matches 1280x720) + caption below */}
        <figure className="mt-8 flex w-full max-w-xl flex-col items-center gap-4 justify-self-center lg:mt-0" data-reveal>
          <div className="aspect-video w-full overflow-hidden rounded-2xl border-2 border-ink bg-accent-alt shadow-brutal">
            <video
              src={heroVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-label="Animated illustration of a woman's journey across education, career, family, and motherhood"
              className="h-full w-full object-contain"
            />
          </div>
          <figcaption className="w-fit max-w-lg rounded-2xl border-2 border-ink bg-transparent px-5 py-3 text-center shadow-brutal sm:px-6 sm:py-3.5">
            <span className="block font-display text-base font-extrabold leading-snug tracking-tight text-crimson sm:text-lg">
              A woman&apos;s journey changes through education, career, family and motherhood, but her dreams and ambitions never stop.
            </span>
          </figcaption>
        </figure>

        <HeroBadges />
      </div>
    </section>
  )
}

export default Hero