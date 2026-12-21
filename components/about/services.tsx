const services = [
  { name: "Business websites", text: "Phone-friendly sites for small businesses." },
  { name: "Booking systems", text: "Simple online booking with a page to manage requests." },
  { name: "Portfolios", text: "Personal sites for students and job seekers." },
];

export function Services() {
  return (
    <section className="build-section" id="services" aria-labelledby="services-title">
      <div className="section-container">
        <header className="build-header">
          <p className="section-label">SERVICES</p>
          <h2 id="services-title">What I can build for you.</h2>
          <p className="build-intro">
            I work fully remotely. Tell me what you need and I&apos;ll reply within two days.
          </p>
        </header>
        <ul className="build-steps-list">
          {services.map((s) => (
            <li key={s.name} className="build-step-card">
              <strong className="build-step-name">{s.name}</strong>
              <p className="build-step-text">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
