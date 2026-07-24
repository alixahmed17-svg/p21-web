"use client";

import { useEffect, useState } from "react";
import { eras } from "@/data/eras";
import { paletteColors } from "@/lib/palette";

export default function TimelineSpine() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sections = eras
      .map((era) => document.getElementById(era.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = eras.findIndex((e) => e.id === entry.target.id);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="History timeline"
      className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col items-start gap-0"
    >
      <div className="relative flex flex-col">
        {eras.map((era, i) => {
          const colors = paletteColors[era.palette];
          const isActive = i === activeIndex;
          return (
            <a
              key={era.id}
              href={`#${era.id}`}
              className="group relative flex items-center py-2.5 pl-5"
              aria-current={isActive ? "true" : undefined}
            >
              {/* strata segment */}
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-[3px] transition-all duration-300"
                style={{
                  backgroundColor: colors.bg,
                  opacity: isActive ? 1 : 0.35,
                  width: isActive ? "5px" : "3px",
                }}
              />
              {/* marker */}
              <span
                aria-hidden
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[calc(50%-1.5px)] rounded-full border transition-all duration-300"
                style={{
                  width: isActive ? "11px" : "7px",
                  height: isActive ? "11px" : "7px",
                  backgroundColor: isActive ? colors.accent : "#EFE6D0",
                  borderColor: colors.bg,
                  opacity: isActive ? 1 : 0.5,
                }}
              />
              <span
                className="font-mono text-[11px] tracking-wide transition-all duration-300 whitespace-nowrap"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateX(0)" : "translateX(-4px)",
                  color: "#EFE6D0",
                }}
              >
                {era.range}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
