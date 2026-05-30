const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "GitHub", href: "https://github.com/Mbabazi12" },
  { label: "Email", href: "mailto:mbabazi069@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-[var(--border)] py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-5">
        <p className="font-syne text-sm text-muted">
          © 2025 Mbabazi Diane — Kigali, Rwanda
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-syne text-sm text-muted hover:text-ink transition-colors"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
