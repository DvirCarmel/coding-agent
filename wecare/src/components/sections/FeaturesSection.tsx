export function FeaturesSection() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <h2 data-animate>What we build</h2>
        <div className="grid">
          {[
            {
              title: 'Compassionate AI',
              desc: 'Intelligent systems designed with empathy and privacy at the core.',
            },
            {
              title: 'Human-centered UX',
              desc: 'Interfaces that feel natural, delightful, and universally accessible.',
            },
            {
              title: 'Responsible Tech',
              desc: 'Transparent, ethical, and sustainable engineering practices.',
            },
          ].map((f, i) => (
            <div className="card" key={i} data-animate data-animate-delay={`${i * 0.06}`}>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
