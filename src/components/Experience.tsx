const TIMELINE = [
  {
    year: "2026",
    role: "Generalist, AI Training Projects",
    company: "Mercor · Glowstone",
    type: "Contract",
    detail:
      "Worked on structured, project-based AI training tasks, following detailed requirements and quality guidelines.",
    highlights: [
      "Prepared and organized project deliverables",
      "Documented workflows for task review",
      "Followed detailed project requirements and quality standards",
    ],
  },
  {
    year: "2024",
    role: "Mobile Developer / Industrial Attachment",
    company: "Andela Rwanda",
    type: "Professional experience",
    detail:
      "Contributed to mobile applications within a collaborative software development team using React Native, TypeScript, GraphQL, and Apollo Client.",
    highlights: [
      "Built authentication and profile features",
      "Contributed to dashboards, localization, and scheduling workflows",
      "Participated in professional software engineering practices",
    ],
  },
  {
    year: "2026",
    role: "Advanced Backend Trainee",
    company: "SheCanCode",
    type: "Training",
    detail:
      "Completed advanced backend training focused on Java, Spring Boot, Spring MVC, Spring Data JPA, Spring Security, PostgreSQL, REST APIs, and Docker.",
    highlights: [
      "Built database-driven backend services",
      "Implemented authentication and authorization",
      "Applied software engineering practices to real-world projects",
      "Practiced containerized development with Docker",
    ],
  },
];

const TYPE_STYLES: Record<string, string> = {
  "Professional experience": "bg-leaf/10 text-leaf border-leaf/20",
  Training: "bg-gold/10 text-gold border-gold/30",
  Contract: "bg-gold/10 text-gold border-gold/30",
};

export default function Experience() {
  return (
    <section id="experience" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* ── Left: heading + intro ── */}
          <div>
            <p className="font-syne text-sm tracking-[0.2em] uppercase text-muted mb-3">
              My journey
            </p>
            <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-ink mb-6">
              Experience &amp;{" "}
              <span className="italic text-leaf">growth.</span>
            </h2>
            <p className="font-syne text-muted leading-relaxed">
              A growing record of professional software development and
              advanced backend training, with practical experience across
              mobile applications, APIs, databases, security, and
              containerization.
            </p>
          </div>

          {/* ── Right: timeline ── */}
          <div className="relative">
            {/* Vertical spine */}
            <div className="absolute left-[88px] top-2 bottom-4 w-px bg-[var(--border2)]" />

            {TIMELINE.map((entry, i) => (
              <div
                key={i}
                className={`flex gap-0 ${i < TIMELINE.length - 1 ? "mb-14" : ""}`}
              >
                {/* Year column */}
                <div className="w-[88px] shrink-0 text-right pr-6 pt-0.5">
                  <span className="font-mono text-xs text-muted">
                    {entry.year}
                  </span>
                </div>

                {/* Content column */}
                <div className="relative pl-8">
                  {/* Dot on spine */}
                  <div className="absolute -left-[5px] top-[5px] w-[10px] h-[10px] rounded-full bg-leaf border-2 border-paper2" />

                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="font-syne font-semibold text-ink">
                      {entry.role}
                    </p>
                    <span
                      className={`text-[10px] font-syne px-2 py-0.5 rounded-full border ${
                        TYPE_STYLES[entry.type] ?? ""
                      }`}
                    >
                      {entry.type}
                    </span>
                  </div>
                  <p className="font-syne text-sm text-leaf mt-0.5 mb-3">
                    {entry.company}
                  </p>
                  <p className="font-syne text-sm text-muted leading-relaxed mb-4">
                    {entry.detail}
                  </p>
                  <ul className="space-y-1.5">
                    {entry.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 font-syne text-xs text-muted"
                      >
                        <span className="text-leaf mt-0.5 shrink-0">→</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
