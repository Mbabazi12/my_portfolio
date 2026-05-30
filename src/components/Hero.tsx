export default function Hero() {
  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-[1fr_380px] pt-16 bg-paper">
      {/* ── Left column ── */}
      <div className="flex flex-col justify-center px-6 lg:px-16 xl:px-24 py-20 lg:py-0">
        {/* Availability badge */}
        <div className="animate-fade-up mb-6" style={{ animationDelay: "0s" }}>
          <div className="inline-flex items-center gap-2 bg-leaf-light/40 text-leaf text-sm px-4 py-2 rounded-full border border-leaf/20 font-syne">
            <span className="w-2 h-2 rounded-full bg-leaf animate-pulse-dot" />
            Open to internships &amp; freelance work
          </div>
        </div>

        {/* Eyebrow */}
        <p
          className="animate-fade-up font-syne text-sm tracking-[0.2em] uppercase text-muted mb-4"
          style={{ animationDelay: "0.05s" }}
        >
          Frontend &amp; Mobile Developer
        </p>

        {/* Main heading */}
        <h1
          className="animate-fade-up font-playfair font-bold leading-tight mb-6 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
          style={{ animationDelay: "0.1s" }}
        >
          Mbabazi
          <br />
          <span className="italic text-leaf">Diane.</span>
        </h1>

        {/* Mono subtitle */}
        <p
          className="animate-fade-up font-mono text-muted text-sm tracking-widest mb-6"
          style={{ animationDelay: "0.15s" }}
        >
          React Native · Next.js · TypeScript · Flutter
        </p>

        {/* Bio */}
        <p
          className="animate-fade-up font-syne text-muted leading-relaxed max-w-md mb-10"
          style={{ animationDelay: "0.2s" }}
        >
          I design and build performant mobile apps and web platforms — from
          pixel-perfect UIs to REST &amp; GraphQL integrations. Currently
          completing my Bachelor&apos;s at the University of Kigali while
          shipping real-world projects independently.
        </p>

        {/* CTA row */}
        <div
          className="animate-fade-up flex flex-wrap gap-4"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="#work"
            className="inline-flex items-center px-7 py-3 bg-leaf text-white font-syne text-sm rounded hover:bg-[var(--accent)] transition-colors"
          >
            View my work
          </a>
          <a
            href="/Mbabazi_Diane_CV.pdf"
            download
            className="inline-flex items-center gap-2 px-7 py-3 border border-[var(--border2)] text-ink font-syne text-sm rounded hover:border-leaf hover:text-leaf transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-7 py-3 border border-[var(--border2)] text-ink font-syne text-sm rounded hover:border-leaf hover:text-leaf transition-colors"
          >
            Get in touch →
          </a>
        </div>
      </div>

      {/* ── Right column ── */}
      <div className="relative flex flex-col justify-center bg-paper2 border-t lg:border-t-0 lg:border-l border-[var(--border)] px-10 py-16 lg:py-0 overflow-hidden">
        {/* Decorative letter */}
        <span
          className="absolute -bottom-10 -right-6 font-playfair font-bold leading-none select-none pointer-events-none text-[280px] text-ink/[0.06]"
          aria-hidden="true"
        >
          D
        </span>

        {/* Stats */}
        <div
          className="animate-fade-up relative z-10 space-y-0"
          style={{ animationDelay: "0.15s" }}
        >
          {[
            { number: "5+", label: "Apps & Platforms Built" },
            { number: "8+", label: "APIs Integrated" },
            { number: "3+", label: "Client Projects Delivered" },
          ].map(({ number, label }, i) => (
            <div
              key={label}
              className={`py-8 ${i < 2 ? "border-b border-[var(--border)]" : ""}`}
            >
              <p className="font-playfair text-5xl font-bold text-ink mb-1">
                {number}
              </p>
              <p className="font-syne text-sm text-muted">{label}</p>
            </div>
          ))}
        </div>

        {/* Location */}
        <div className="relative z-10 mt-10 flex items-center gap-2 text-sm text-muted font-syne">
          <span aria-hidden="true">📍</span>
          <span>Kigali, Rwanda — Open to Remote</span>
        </div>
      </div>
    </section>
  );
}
