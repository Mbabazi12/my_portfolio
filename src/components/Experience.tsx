const TIMELINE = [
  {
    year: "2024",
    role: "Mobile Developer Intern",
    company: "Andela Rwanda",
    type: "Internship",
    detail:
      "Collaborated in agile engineering workflows at one of Africa's leading software programs. Contributed to frontend implementation tasks, participated in code reviews, and supported debugging and project coordination alongside senior engineers.",
    highlights: [
      "Worked within structured sprint cycles and daily standups",
      "Contributed to React Native UI implementation tasks",
      "Gained hands-on experience with professional Git workflows and PR reviews",
      "Developed debugging skills in a team-based engineering environment",
    ],
  },
  {
    year: "2023 – Now",
    role: "Independent Developer & Freelancer",
    company: "Self-employed",
    type: "Freelance",
    detail:
      "Building and shipping full-stack web and mobile projects independently while completing a Bachelor's degree. Responsible for the full development lifecycle — from architecture decisions to deployment.",
    highlights: [
      "Delivered a full-stack Library Management System (PHP, MySQL, Auth)",
      "Built a Next.js appointment platform with Supabase and real-time data",
      "Developed multiple React Native mobile screens with GraphQL integration",
      "Managed deployments on Vercel with CI/CD via GitHub",
    ],
  },
];

const TYPE_STYLES: Record<string, string> = {
  Internship: "bg-leaf/10 text-leaf border-leaf/20",
  Freelance: "bg-gold/10 text-gold border-gold/30",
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
              A focused track record of real-world engineering experience —
              from structured internships at top African tech programs to
              independent project delivery. Every role has sharpened my
              ability to write better code, work in teams, and ship things
              that work.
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
