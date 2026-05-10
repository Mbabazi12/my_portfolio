const TIMELINE = [
  {
    year: "2024",
    role: "Mobile Developer Intern",
    company: "Andela Rwanda",
    detail:
      "Participated in technical team activities and professional engineering workflows at one of Africa's top software programs.",
  },
  {
    year: "Ongoing",
    role: "Student Developer & Freelancer",
    company: "Independent",
    detail:
      "Building full-stack and mobile projects while completing a Bachelor's at the University of Kigali.",
  },
];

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
              A focused track record of real-world engineering experience,
              continuous learning, and hands-on project delivery — from
              structured internships to independent freelance work.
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
                  <div className="absolute -left-[5px] top-[5px] w-[10px] h-[10px] rounded-full bg-leaf border-2 border-paper" />

                  <p className="font-syne font-semibold text-ink">
                    {entry.role}
                  </p>
                  <p className="font-syne text-sm text-leaf mt-0.5 mb-2">
                    {entry.company}
                  </p>
                  <p className="font-syne text-sm text-muted leading-relaxed">
                    {entry.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
