export function ContactSection() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <h2 data-animate>Let’s talk</h2>
        <p data-animate data-animate-delay="0.05">
          Tell us about the problems you want to solve. We’re listening.
        </p>
        <a className="btn primary" href="mailto:hello@wecare.tech" data-animate data-animate-delay="0.1">
          hello@wecare.tech
        </a>
      </div>
    </section>
  )
}

export default ContactSection
