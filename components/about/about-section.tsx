import { personal, educationHistory } from "@/data/personal";

export function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="section-container">
        {/* Story */}
        <div className="about-grid">
          <div className="about-intro-col">
            <p className="section-label">ABOUT ME</p>
            <h2 id="about-title" className="about-statement">
              Curious about how systems work. Driven by building practical software.
            </h2>
          </div>

          <div className="about-story-col">
            <p className="lead-paragraph">
              I&apos;m an IT student and trainee software engineer based in Sri Lanka, focused on mobile application development, backend systems, and modern web software.
            </p>
            <p>
              I learn best by building real projects from scratch. Rather than relying solely on tutorials, I like taking everyday problems, figuring out the architecture needed, and turning ideas into working, usable software.
            </p>
            <p>
              My recent work includes <strong>EkataYan</strong>, a native Android group travel app built with Kotlin, Flask, and Supabase that was recognized as 1st Runner-Up at the IIT InfoSchol Demo Day, as well as <strong>LearnIT</strong>, an educational platform for school students.
            </p>
            <p>
              Right now, I&apos;m continuing to deepen my skills across native Android architecture, REST API design, and databases, and taking on small website projects.
            </p>
          </div>
        </div>

        <p><strong>Achievement:</strong> Champions, INQUEST 2025 Quiz Competition, St. Paul’s Girls’ School.</p>
        <p><strong>Societies:</strong> ICT, Science, Aeronautical, Sinhala Oratory &amp; Debating, School Quiz Club.</p>
        <p><strong>Sports and games:</strong> Hockey, Swimming, Chess.</p>

        {/* Education & Experience Details */}
        <div className="background-grid">
          <div className="edu-col">
            <div className="sub-section-header">
              <span className="section-sublabel">EDUCATION</span>
            </div>

            <div className="edu-timeline">
              {educationHistory.map((edu) => (
                <div key={edu.qualification} className="edu-item">
                  <div className="edu-item-top">
                    <span className="edu-year">{edu.year}</span>
                    <h3 className="edu-qualification">{edu.qualification}</h3>
                  </div>
                  {edu.stream && (
                    <p className="edu-stream">
                      {edu.stream}
                      {edu.medium ? ` · ${edu.medium}` : ""}
                    </p>
                  )}
                  {!edu.stream && edu.medium && (
                    <p className="edu-stream">{edu.medium}</p>
                  )}
                  <p className="edu-institution">
                    {edu.institution} — {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="exp-col">
            <div className="sub-section-header">
              <span className="section-sublabel">EXPERIENCE</span>
            </div>

            <div className="exp-timeline">
              {personal.experience.map((exp) => (
                <div key={exp.role} className="exp-entry">
                  <span className="exp-detail">{exp.detail}</span>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-desc">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Achievements and activities */}
        <div className="mt-16 grid gap-10 border-t border-[var(--color-border)] pt-12 md:grid-cols-3">
          {[
            { title: "Achievement", items: ["Champions, INQUEST 2025 Quiz Competition, St. Paul’s Girls’ School"] },
            { title: "Societies", items: ["ICT", "Science", "Aeronautical", "Sinhala Oratory & Debating", "School Quiz Club"] },
            { title: "Sports and games", items: ["Hockey", "Swimming", "Chess"] },
          ].map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-lg font-semibold">{group.title}</h3>
              <ul className="space-y-2 leading-relaxed text-[var(--color-text-secondary)]">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
