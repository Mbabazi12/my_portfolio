"use client";

const CONTACT_LINKS = [
  {
    icon: "✉",
    label: "Email",
    value: "mbabazi069@gmail.com",
    href: "mailto:mbabazi069@gmail.com",
  },
  {
    icon: "☎",
    label: "Phone",
    value: "+250 790 139 377",
    href: "tel:+250790139377",
  },
  {
    icon: "⌨",
    label: "GitHub",
    value: "github.com/Mbabazi12",
    href: "https://github.com/Mbabazi12",
  },
  {
    icon: "📍",
    label: "Location",
    value: "Kigali, Rwanda",
    href: "#",
  },
];

export default function Contact() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Message sent! I'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <section id="contact" className="bg-ink py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* ── Left: heading + contact links ── */}
          <div>
            <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-white mb-6">
              Got a project?{" "}
              <span className="italic text-leaf">Let&apos;s build it.</span>
            </h2>
            <p className="font-syne text-white/55 leading-relaxed mb-12">
              Whether you need a mobile app, a web platform, or just want to
              explore a collaboration — I&apos;m available and excited to hear
              about your project.
            </p>

            <div className="space-y-5">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-4 group"
                  target={
                    link.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <div className="w-11 h-11 border border-white/10 rounded flex items-center justify-center text-white/40 group-hover:border-leaf group-hover:text-leaf transition-colors shrink-0">
                    {link.icon}
                  </div>
                  <div>
                    <p className="font-syne text-[10px] text-white/35 uppercase tracking-widest mb-0.5">
                      {link.label}
                    </p>
                    <p className="font-syne text-sm text-white/70 group-hover:text-white transition-colors">
                      {link.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: form ── */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {(
              [
                {
                  id: "name",
                  label: "Your name",
                  type: "text",
                  placeholder: "Jane Doe",
                },
                {
                  id: "email",
                  label: "Email address",
                  type: "email",
                  placeholder: "jane@example.com",
                },
                {
                  id: "subject",
                  label: "Subject",
                  type: "text",
                  placeholder: "Project collaboration",
                },
              ] as const
            ).map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="block font-syne text-[10px] text-white/35 uppercase tracking-widest mb-2"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  required
                  placeholder={field.placeholder}
                  className="w-full bg-white/[0.05] border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-leaf transition-colors font-syne text-sm"
                />
              </div>
            ))}

            <div>
              <label
                htmlFor="message"
                className="block font-syne text-[10px] text-white/35 uppercase tracking-widest mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="w-full bg-white/[0.05] border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-leaf transition-colors font-syne text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-leaf text-white font-syne text-sm py-4 rounded hover:bg-[var(--accent)] transition-colors"
            >
              Send message →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
