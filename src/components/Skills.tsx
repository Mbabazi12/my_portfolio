"use client";

import { useState } from "react";

type Category = {
  id: string;
  title: string;
  skills: { name: string; level: "Expert" | "Advanced" | "Proficient" }[];
};

const CATEGORIES: Category[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "React", level: "Advanced" },
      { name: "Next.js", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "JavaScript", level: "Advanced" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "HTML / CSS", level: "Expert" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    skills: [
      { name: "React Native", level: "Expert" },
      { name: "Expo & Expo Router", level: "Advanced" },
      { name: "Mobile UI/UX", level: "Advanced" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    skills: [
      { name: "Java + Spring Boot", level: "Expert" },
      { name: "Node.js / NestJS", level: "Advanced" },
      { name: "REST APIs", level: "Expert" },
      { name: "GraphQL", level: "Advanced" },
      { name: "Spring Security", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "Prisma", level: "Advanced" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: [
      { name: "Git / GitHub", level: "Expert" },
      { name: "Docker", level: "Advanced" },
      { name: "Postman", level: "Expert" },
      { name: "Figma", level: "Advanced" },
      { name: "CI/CD", level: "Proficient" },
      { name: "Authentication & Authorization", level: "Advanced" },
      { name: "Database Design", level: "Advanced" },
    ],
  },
];

const LEVEL_DOT: Record<string, string> = {
  Expert: "bg-leaf",
  Advanced: "bg-gold",
  Proficient: "bg-muted",
};

const LEVEL_TEXT: Record<string, string> = {
  Expert: "text-leaf",
  Advanced: "text-gold",
  Proficient: "text-muted",
};

export default function Skills() {
  const [active, setActive] = useState("frontend");

  const current = CATEGORIES.find((c) => c.id === active)!;

  return (
    <section id="skills" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Heading */}
        <div className="mb-14">
          <p className="font-syne text-sm tracking-[0.2em] uppercase text-muted mb-3">
            What I work with
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-ink">
            Skills &amp; <span className="italic text-leaf">expertise.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-16">

          {/* ── Left: category tabs ── */}
          <div className="flex lg:flex-col gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`text-left px-4 py-3 rounded-lg font-syne text-sm transition-all duration-150 ${
                  active === cat.id
                    ? "bg-leaf text-white font-semibold"
                    : "text-muted hover:text-ink hover:bg-paper3"
                }`}
              >
                {cat.title}
              </button>
            ))}

            {/* Legend */}
            <div className="hidden lg:flex flex-col gap-2 mt-8 pt-8 border-t border-[var(--border)]">
              {(["Expert", "Advanced", "Proficient"] as const).map((lvl) => (
                <div key={lvl} className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${LEVEL_DOT[lvl]}`} />
                  <span className="font-syne text-xs text-muted">{lvl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: skill list ── */}
          <div>
            <p className="font-syne text-xs uppercase tracking-[0.2em] text-muted mb-6">
              {current.title}
            </p>
            <div className="divide-y divide-[var(--border)]">
              {current.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between py-4"
                >
                  <span className="font-syne text-sm text-ink">
                    {skill.name}
                  </span>
                  <span
                    className={`flex items-center gap-1.5 font-syne text-xs ${LEVEL_TEXT[skill.level]}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${LEVEL_DOT[skill.level]}`} />
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
