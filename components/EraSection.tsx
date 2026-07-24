import { Era } from "@/data/eras";
import { paletteColors } from "@/lib/palette";
import Reveal from "./Reveal";

function Motif({ palette }: { palette: Era["palette"] }) {
  // Each era gets a motif drawn from its own material culture.
  switch (palette) {
    case "terracotta":
      // stamped seal grid, evoking Indus Valley trade seals
      return (
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.14]" preserveAspectRatio="xMidYMid slice">
          <pattern id="seals" width="72" height="72" patternUnits="userSpaceOnUse">
            <rect x="14" y="14" width="30" height="30" rx="2" fill="none" stroke="#EFE6D0" strokeWidth="1.5" />
            <circle cx="29" cy="29" r="4" fill="#EFE6D0" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#seals)" />
        </svg>
      );
    case "indigo":
      // lotus-wheel motif, Gandhara / early Islamic geometry
      return (
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="xMidYMid slice">
          <pattern id="wheel" width="96" height="96" patternUnits="userSpaceOnUse">
            <circle cx="48" cy="48" r="30" fill="none" stroke="#E4C878" strokeWidth="1" />
            <circle cx="48" cy="48" r="3" fill="#E4C878" />
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * Math.PI) / 4;
              const x2 = 48 + 30 * Math.cos(angle);
              const y2 = 48 + 30 * Math.sin(angle);
              return <line key={i} x1="48" y1="48" x2={x2} y2={y2} stroke="#E4C878" strokeWidth="0.75" />;
            })}
          </pattern>
          <rect width="100%" height="100%" fill="url(#wheel)" />
        </svg>
      );
    case "indigoGold":
      // jaali lattice, Mughal stone screens
      return (
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.16]" preserveAspectRatio="xMidYMid slice">
          <pattern id="jaali" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M28 0 L56 28 L28 56 L0 28 Z" fill="none" stroke="#C89B3C" strokeWidth="1" />
            <path d="M28 14 L42 28 L28 42 L14 28 Z" fill="none" stroke="#C89B3C" strokeWidth="0.75" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#jaali)" />
        </svg>
      );
    case "sepia":
      // engraved ledger lines, colonial administration / cartography
      return (
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.14]" preserveAspectRatio="xMidYMid slice">
          <pattern id="ledger" width="100%" height="40" patternUnits="userSpaceOnUse">
            <line x1="0" y1="39.5" x2="100%" y2="39.5" stroke="#EFE6D0" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#ledger)" />
        </svg>
      );
    case "flag":
      // single dividing stripe, the moment of the border
      return (
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.9]" preserveAspectRatio="none">
          <rect x="0%" y="0" width="22%" height="100%" fill="#F6EFE3" opacity="0.06" />
        </svg>
      );
    case "flagDeep":
      // skyline / grid, the built modern nation
      return (
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.14]" preserveAspectRatio="xMidYMid slice">
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0 L0 0 0 48" fill="none" stroke="#EFE6D0" strokeWidth="0.6" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      );
  }
}

export default function EraSection({ era, index }: { era: Era; index: number }) {
  const colors = paletteColors[era.palette];
  const ordinal = String(index + 1).padStart(2, "0");

  return (
    <section
      id={era.id}
      className="relative overflow-hidden border-b border-black/10 px-6 py-24 sm:px-10 sm:py-32 lg:pl-32"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${colors.bgDeep}55 0%, transparent 18%, transparent 82%, ${colors.bgDeep}88 100%)`,
        }}
      />
      <Motif palette={era.palette} />

      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <div className="mb-6 flex items-baseline gap-4 font-mono text-sm" style={{ color: colors.accent }}>
            <span className="era-number text-xs tracking-[0.2em] opacity-80">{ordinal}</span>
            <span className="tracking-[0.2em] uppercase opacity-90">{era.eyebrow}</span>
            <span className="opacity-60">{era.range}</span>
          </div>

          <h2 className="font-display text-4xl font-medium leading-[1.1] sm:text-5xl">
            {era.title}
          </h2>
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-8 space-y-5 font-body text-[17px] leading-relaxed opacity-95 sm:text-lg">
            {era.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={180}>
          <dl className="mt-10 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-3" style={{ borderColor: `${colors.accent}33` }}>
            {era.facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.15em] opacity-70">{f.label}</dt>
                <dd className="mt-1 font-display text-lg" style={{ color: colors.accent }}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
