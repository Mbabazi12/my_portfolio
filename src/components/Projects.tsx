const PROJECTS = [
  {
    number: "01",
    title: "Library Management System",
    description:
      "Full-stack web app with user and admin panels, book management, authentication, and reading access control.",
    tags: ["PHP", "PDO", "MySQL", "Auth"],
  },
  {
    number: "02",
    title: "React Native Mobile Suite",
    description:
      "Collection of mobile interfaces using Expo Router and TypeScript — profile management, ticket systems, scheduling dashboards. Integrated with GraphQL and Apollo Client.",
    tags: ["React Native", "Expo", "TypeScript", "GraphQL", "Apollo"],
  },
  {
    number: "03",
    title: "Next.js Appointment System",
    description:
      "Dynamic appointment management platform with Supabase integration, sortable table views, and TypeScript + Tailwind.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
  },
];

export default function Projects() {
  return (
    <section id="work" className="bg-paper2 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="mb-16">
          <p className="font-syne text-sm tracking-[0.2em] uppercase text-muted mb-3">
            Selected work
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-ink">
            Projects &amp; <span className="italic text-leaf">builds.</span>
          </h2>
        </div>

        {/* Project list */}
        <div className="border-t border-[var(--border2)]">
          {PROJECTS.map((project) => (
            <div
              key={project.number}
              className="group flex items-start justify-between gap-6 py-10 border-b border-[var(--border2)] px-4 -mx-4 rounded hover:bg-leaf/[0.04] transition-colors duration-300 cursor-pointer"
            >
              <div className="flex items-start gap-6 sm:gap-10 min-w-0">
                {/* Number */}
                <span className="font-mono text-muted text-sm shrink-0 mt-1">
                  {project.number}
                </span>

                {/* Content */}
                <div className="min-w-0">
                  <h3 className="font-playfair text-2xl font-bold text-ink mb-2 group-hover:text-leaf transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="font-syne text-sm text-muted leading-relaxed mb-5 max-w-2xl">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-syne text-xs px-3 py-1 border border-[var(--border2)] text-muted rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <span className="text-2xl text-muted group-hover:text-leaf group-hover:translate-x-1.5 transition-all duration-200 shrink-0 mt-0.5">
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
