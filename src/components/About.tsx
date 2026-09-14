const INFO_ROWS = [
  { label: "Location", value: "Kigali, Rwanda" },
  { label: "Email", value: "mbabazi069@gmail.com" },
  { label: "Phone", value: "+250 790 139 377" },
  { label: "GitHub", value: "github.com/Mbabazi12" },
  { label: "Status", value: "Available" },
  { label: "Remote", value: "Open" },
];

const EDUCATION = [
  {
    school: "University of Kigali",
    degree: "A0 / Bachelor Level in Information Technology",
    status: "Ongoing — Expected Jan 2027",
  },
  {
    school: "Tumba College of Technology",
    degree: "A1 Diploma",
    status: "Completed",
  },
];

const CERTS = [
  "Andela Program Certificate",
  "FreeCodeCamp Certificates",
  "SheCanCode Advanced Backend Development",
];

export default function About() {
  return (
    <section id="about" className="bg-paper2 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-16 xl:gap-24">
          {/* ── Left card (sticky on desktop) ── */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-[var(--border2)] rounded-xl p-8 bg-paper">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-leaf-light flex items-center justify-center mb-6 mx-auto">
                <span className="font-playfair text-3xl font-bold text-leaf">
                  D
                </span>
              </div>

              <div className="text-center mb-8">
                <p className="font-playfair text-xl font-bold text-ink">
                  Mbabazi Diane
                </p>
                <p className="font-syne text-sm text-muted mt-1">
                  Frontend &amp; Mobile Developer
                </p>
              </div>

              {/* Info table */}
              <div className="space-y-0 text-sm font-syne">
                {INFO_ROWS.map(({ label, value }, i) => (
                  <div
                    key={label}
                    className={`flex justify-between py-3 ${
                      i < INFO_ROWS.length - 1
                        ? "border-b border-[var(--border)]"
                        : ""
                    }`}
                  >
                    <span className="text-muted">{label}</span>
                    <span className="text-ink font-medium text-right ml-4 break-all">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right content ── */}
          <div>
            <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-ink mb-8">
              About <span className="italic text-leaf">me.</span>
            </h2>

            <div className="space-y-5 text-muted font-syne leading-relaxed mb-12">
              <p>
                I&apos;m a Software Developer who enjoys turning complex
                requirements into practical, maintainable digital solutions.
                My experience spans backend services, web platforms, and
                cross-platform mobile applications.
              </p>
              <p>
                I care about the details that make software feel right: smooth
                navigation flows, responsive layouts that hold up on any screen,
                authentication that doesn&apos;t frustrate users, and API
                integrations that are reliable and well-structured. I&apos;ve
                worked across the stack — from Java and Spring Boot backend
                services to GraphQL APIs, PostgreSQL, Docker, and React Native
                applications — which gives me a practical understanding of how
                the full system fits together.
              </p>
              <p>
                Through Andela Rwanda, I gained professional software
                development experience contributing to mobile applications and
                collaborative engineering projects. I also completed advanced
                backend training at SheCanCode, covering Java, Spring Boot,
                security, databases, REST APIs, and Docker.
              </p>
              <p>
                I&apos;m currently pursuing an A0 / Bachelor-level Information
                Technology degree at the University of Kigali, expected in
                January 2027. I learn fast, take ownership of my work, and I&apos;m
                always looking for the next problem worth solving.
              </p>
            </div>

            {/* Education */}
            <div className="mb-10">
              <h3 className="font-playfair text-2xl font-bold text-ink mb-6">
                Education
              </h3>
              <div className="space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.school}
                    className="border border-[var(--border2)] rounded-lg p-5 bg-paper"
                  >
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <p className="font-syne font-semibold text-ink">
                          {edu.school}
                        </p>
                        <p className="font-syne text-sm text-muted mt-1">
                          {edu.degree}
                        </p>
                      </div>
                      <span className="text-xs font-syne text-muted border border-[var(--border)] px-2 py-1 rounded shrink-0">
                        {edu.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-playfair text-2xl font-bold text-ink mb-6">
                Certifications
              </h3>
              <div className="flex flex-wrap gap-3">
                {CERTS.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center px-4 py-2 bg-gold-light text-gold text-sm font-syne border border-gold/30 rounded-full"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
