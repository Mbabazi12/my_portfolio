"use client";

import { useState } from "react";

type Project = {
  number: string;
  title: string;
  description: string;
  challenge: string;
  features: string[];
  tags: string[];
  github?: string;
  demo?: string;
  status: "Live" | "In Progress" | "Completed";
};

const PROJECTS: Project[] = [
  {
    number: "01",
    title: "Library Management System",
    description:
      "Full-stack web application with separate user and admin panels, complete book catalogue management, and role-based access control.",
    challenge:
      "Designing a secure multi-role auth system where admins manage inventory while users browse and request books — all within a single PHP/MySQL backend.",
    features: [
      "Session-based authentication with role separation",
      "Admin CRUD for books, users, and borrowing records",
      "Search and filter across the full catalogue",
      "Borrowing history and due-date tracking",
      "Responsive UI with clean table layouts",
    ],
    tags: ["PHP", "PDO", "MySQL", "Auth", "HTML/CSS"],
    github: "https://github.com/Mbabazi12",
    status: "Completed",
  },
  {
    number: "02",
    title: "React Native Mobile Suite",
    description:
      "A set of production-quality mobile screens built with Expo Router and TypeScript — covering profile management, event ticketing, and scheduling dashboards.",
    challenge:
      "Integrating a GraphQL API via Apollo Client in a React Native environment while keeping navigation smooth and state predictable across multiple screens.",
    features: [
      "File-based navigation with Expo Router",
      "GraphQL queries & mutations via Apollo Client",
      "Profile management with form validation",
      "Ticket booking UI with real-time status updates",
      "Scheduling dashboard with date/time pickers",
      "TypeScript throughout for type-safe data flow",
    ],
    tags: ["React Native", "Expo", "TypeScript", "GraphQL", "Apollo"],
    github: "https://github.com/Mbabazi12",
    status: "Completed",
  },
  {
    number: "03",
    title: "Appointment Management Platform",
    description:
      "Dynamic web platform for scheduling and managing appointments, built with Next.js, Supabase, and TypeScript — deployed on Vercel.",
    challenge:
      "Building real-time sortable table views with Supabase subscriptions while keeping the UI responsive and the data layer type-safe end-to-end.",
    features: [
      "Supabase Auth with protected routes",
      "Real-time appointment updates via Supabase subscriptions",
      "Sortable, filterable data tables",
      "Form validation with error feedback",
      "Responsive layout for desktop and mobile",
      "Vercel deployment with environment variable management",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    github: "https://github.com/Mbabazi12",
    demo: "https://my-portfolio-nine-sage-74.vercel.app/",
    status: "Live",
  },
];

const ALL_TAGS = Array.from(new Set(PROJECTS.flatMap((p) => p.tags)));

const STATUS_STYLES: Record<Project["status"], string> = {
  Live: "bg-leaf/10 text-leaf border-leaf/20",
  "In Progress": "bg-gold/10 text-gold border-gold/30",
  Completed: "bg-muted/10 text-muted border-muted/20",
};

export default function Projects() {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = activeTag
    ? PROJECTS.filter((p) => p.tags.includes(activeTag))
    : PROJECTS;

  return (
    <section id="work" className="bg-paper2 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="mb-10">
          <p className="font-syne text-sm tracking-[0.2em] uppercase text-muted mb-3">
            Selected work
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-ink">
            Projects &amp; <span className="italic text-leaf">builds.</span>
          </h2>
        </div>

        {/* Tag filter */}
        <div className="flex flex-wrap gap-2 mb-12">
          <button
            onClick={() => setActiveTag(null)}
            className={`font-syne text-xs px-4 py-1.5 rounded-full border transition-colors ${
              activeTag === null
                ? "bg-leaf text-white border-leaf"
                : "border-[var(--border2)] text-muted hover:border-leaf hover:text-leaf"
            }`}
          >
            All
          </button>
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`font-syne text-xs px-4 py-1.5 rounded-full border transition-colors ${
                activeTag === tag
                  ? "bg-leaf text-white border-leaf"
                  : "border-[var(--border2)] text-muted hover:border-leaf hover:text-leaf"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Project list */}
        <div className="border-t border-[var(--border2)]">
          {filtered.map((project) => {
            const isOpen = expanded === project.number;
            return (
              <div
                key={project.number}
                className="border-b border-[var(--border2)]"
              >
                {/* Row header — always visible */}
                <button
                  onClick={() =>
                    setExpanded(isOpen ? null : project.number)
                  }
                  className="group w-full flex items-start justify-between gap-6 py-10 px-4 -mx-4 rounded hover:bg-leaf/[0.04] transition-colors duration-300 text-left"
                >
                  <div className="flex items-start gap-6 sm:gap-10 min-w-0">
                    <span className="font-mono text-muted text-sm shrink-0 mt-1">
                      {project.number}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3 flex-wrap mb-2">
                        <h3 className="font-playfair text-2xl font-bold text-ink group-hover:text-leaf transition-colors duration-200">
                          {project.title}
                        </h3>
                        <span
                          className={`text-[10px] font-syne px-2 py-0.5 rounded-full border ${
                            STATUS_STYLES[project.status]
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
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
                  <span
                    className={`text-xl text-muted group-hover:text-leaf transition-all duration-200 shrink-0 mt-1 ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  >
                    →
                  </span>
                </button>

                {/* Expanded detail */}
                {isOpen && (
                  <div className="px-4 pb-10 grid grid-cols-1 md:grid-cols-2 gap-8 -mt-2">
                    {/* Challenge */}
                    <div className="bg-paper border border-[var(--border2)] rounded-xl p-6">
                      <p className="font-syne text-[10px] uppercase tracking-widest text-muted mb-3">
                        Engineering challenge
                      </p>
                      <p className="font-syne text-sm text-ink leading-relaxed">
                        {project.challenge}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="bg-paper border border-[var(--border2)] rounded-xl p-6">
                      <p className="font-syne text-[10px] uppercase tracking-widest text-muted mb-3">
                        Key features
                      </p>
                      <ul className="space-y-2">
                        {project.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2 font-syne text-sm text-ink"
                          >
                            <span className="text-leaf mt-0.5 shrink-0">✓</span>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3 md:col-span-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--border2)] text-ink font-syne text-sm rounded hover:border-leaf hover:text-leaf transition-colors"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
                          View on GitHub
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-leaf text-white font-syne text-sm rounded hover:bg-[var(--accent)] transition-colors"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
