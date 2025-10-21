import HeroCanvas from '../hero/HeroCanvas'

export function HeroSection() {
  return (
    <section className="section hero" id="home">
      <div className="hero-content">
        <div data-animate data-animate-y="60">
          <h1 className="brand">wecare</h1>
          <p className="tagline">Building human-first technology that cares.</p>
          <div className="cta" data-animate data-animate-delay="0.1">
            <a className="btn primary" href="#features">
              Explore
            </a>
            <a className="btn ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </div>
      <HeroCanvas />
    </section>
  )
}

export default HeroSection
