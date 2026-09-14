const SKILLS = [
  "React Native",
  "Java",
  "Spring Boot",
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Docker",
  "Tailwind CSS",
  "GraphQL",
  "PHP",
  "MySQL",
  "Expo",
  "Apollo Client",
  "Figma",
];

// Duplicate content so the seamless loop works:
// animation moves the container by -50% (= one copy's width → loops perfectly)
const ITEMS = [...SKILLS, ...SKILLS];

export default function Ticker() {
  return (
    <div className="bg-leaf py-4 overflow-hidden" aria-hidden="true">
      <div className="animate-ticker flex whitespace-nowrap items-center">
        {ITEMS.map((skill, i) => (
          <span key={i} className="inline-flex items-center shrink-0">
            <span className="px-8 font-syne text-white/90 text-sm tracking-[0.18em] uppercase">
              {skill}
            </span>
            <span className="text-leaf-light/60 text-[10px]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
