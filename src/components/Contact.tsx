"use client";

import { useState } from "react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnjwgyry";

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

const FIELDS = [
  { id: "name", label: "Your name", type: "text", placeholder: "Ex: Mbabazi" },
  {
    id: "email",
    label: "Email address",
    type: "email",
    placeholder: "Ex: mbabazi@gmail.com",
  },
  {
    id: "subject",
    label: "Subject",
    type: "text",
    placeholder: "Ex: Project collaboration",
  },
] as const;

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full bg-white/[0.05] border border-white/10 rounded px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-leaf transition-colors font-syne text-sm";
  const labelClass =
    "block font-syne text-[10px] text-white/35 uppercase tracking-widest mb-2";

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
                  target={link.href.startsWith("http") ? "_blank" : undefined}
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
          <div>
            {status === "success" ? (
              /* Success state */
              <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-5">
                <div className="w-14 h-14 rounded-full bg-leaf/20 border border-leaf/40 flex items-center justify-center text-2xl">
                  ✓
                </div>
                <h3 className="font-playfair text-2xl font-bold text-white">
                  Message sent!
                </h3>
                <p className="font-syne text-sm text-white/50 max-w-xs">
                  Thanks for reaching out. I&apos;ll get back to you at{" "}
                  <span className="text-white/70">mbabazi069@gmail.com</span>{" "}
                  as soon as possible.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-2 font-syne text-sm text-leaf underline underline-offset-4 hover:text-leaf/70 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {FIELDS.map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className={labelClass}>
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      name={field.id}
                      type={field.type}
                      required
                      placeholder={field.placeholder}
                      disabled={status === "loading"}
                      className={inputClass}
                    />
                  </div>
                ))}

                <div>
                  <label htmlFor="message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    disabled={status === "loading"}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {status === "error" && (
                  <p className="font-syne text-sm text-red-400">
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-leaf text-white font-syne text-sm py-4 rounded hover:bg-[var(--accent)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Send message →"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
