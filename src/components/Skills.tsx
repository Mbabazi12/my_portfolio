type Skill = { name: string; level: number };

const CATEGORIES: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React Native", level: 5 },
      { name: "Next.js", level: 4 },
      { name: "React", level: 4 },
      { name: "TypeScript", level: 4 },
      { name: "Tailwind CSS", level: 5 },
      { name: "JavaScript", level: 4 },
      { name: "HTML / CSS", level: 5 },
      { name: "Expo Router", level: 4 },
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      { name: "PHP + PDO", level: 4 },
      { name: "MySQL", level: 4 },
      { name: "GraphQL", level: 4 },
      { name: "Apollo Client", level: 3 },
      { name: "Supabase", level: 4 },
      { name: "REST API Integration", level: 5 },
    ],
  },
  {
    title: "Tools & Practices",
    skills: [
      { name: "Git / GitHub", level: 5 },
      { name: "Figma", level: 3 },
      { name: "VS Code", level: 5 },
      { name: "Responsive Design", level: 5 },
      { name: "Mobile App Dev", level: 4 },
      { name: "Debugging", level: 5 },
    ],
  },
];

function Dots({ level }: { level: number }) {
  return (
    <div className="flex gap-1.5 shrink-0">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full ${
            i < level
              ? "bg-leaf"
              : "bg-paper3 border border-[var(--border2)]"
          }`}
        />
      ))}
    </div>
  );
}

function SkillRow({ name, level }: Skill) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[var(--border)] last:border-none gap-4">
      <span className="font-syne text-sm text-ink">{name}</span>
      <Dots level={level} />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="mb-16">
          <p className="font-syne text-sm tracking-[0.2em] uppercase text-muted mb-3">
            What I work with
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-ink">
            Skills &amp; <span className="italic text-leaf">expertise.</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[var(--border2)] rounded-xl overflow-hidden">
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.title}
              className={`p-8 ${
                i < CATEGORIES.length - 1
                  ? "border-b md:border-b-0 md:border-r border-[var(--border2)]"
                  : ""
              }`}
            >
              <h3 className="font-playfair text-xl font-bold text-ink mb-6 pb-5 border-b border-[var(--border2)]">
                {cat.title}
              </h3>
              {cat.skills.map((skill) => (
                <SkillRow key={skill.name} {...skill} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
