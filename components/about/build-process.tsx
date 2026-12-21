const steps = [
  { num: "01", label: "UNDERSTAND", desc: "Find the real problem and how people handle it today." },
  { num: "02", label: "DESIGN", desc: "Plan the screens and data around a small first version." },
  { num: "03", label: "BUILD", desc: "Write clean code and test it with real data." },
  { num: "04", label: "SHIP", desc: "Release it, listen to users and improve." },
] as const;

export function BuildProcess() {
  return (
    <section className="build-section" id="build" aria-labelledby="build-title">
      <div className="section-container">
        <header className="build-header">
          <p className="section-label">MY PROCESS</p>
          <h2 id="build-title">How I approach building.</h2>
          <p className="build-intro">
            I learn by creating real applications. Each build starts with understanding practical problems and ends with working, tested software.
          </p>
        </header>

        <ol className="build-steps-list" aria-label="Development process steps">
          {steps.map((step) => (
            <li key={step.label} className="build-step-card">
              <span className="build-step-number">{step.num}</span>
              <strong className="build-step-name">{step.label}</strong>
              <p className="build-step-text">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
