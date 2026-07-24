import { eras } from "@/data/eras";
import { paletteColors } from "@/lib/palette";

export default function Hero() {
  return (
    <header className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink px-6 pb-10 pt-16 sm:px-10 lg:pl-32">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-1/3 h-[520px] w-[520px] rounded-full bg-terracotta/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-20 bottom-0 h-[420px] w-[420px] rounded-full bg-flag/10 blur-3xl" />

      <div className="relative flex flex-1 flex-col justify-center">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-gold-light/80">
          Four thousand six hundred years, one core sample
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-6xl font-medium leading-[0.98] text-parchment sm:text-8xl">
          Pakistan,
          <br />
          <span className="italic text-gold-light">layer by layer</span>
        </h1>
        <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-parchment/75">
          Every civilization that passed through this land left something behind —
          a brick, a script, a shrine, a border. Scroll down to read the strata,
          from the grid-planned streets of Mohenjo-daro to the republic of today.
        </p>
      </div>

      <div className="relative mt-16">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-parchment/50">
          Seven strata, oldest at the top
        </p>
        <div className="flex h-3 w-full overflow-hidden rounded-full sm:h-4">
          {eras.map((era) => (
            <div
              key={era.id}
              className="h-full flex-1"
              style={{ backgroundColor: paletteColors[era.palette].bg }}
              title={era.title}
            />
          ))}
        </div>
        <div className="mt-3 flex justify-between font-mono text-[10px] text-parchment/40">
          <span>c. 2500 BCE</span>
          <span>Present day</span>
        </div>
      </div>
    </header>
  );
}
