"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lines } from "@/data/brand";
import { SplitText } from "@/components/split-text";
import { MagneticCard } from "@/components/magnetic-card";
import { MapPin, Scissors } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Factions() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll(".line-card");
      if (!cards) return;

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 120, opacity: 0, rotateX: 15 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1,
            delay: i * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="lines" className="relative w-full px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 text-center">
          <SplitText
            className="font-display text-[clamp(2.5rem,8vw,7rem)] font-bold leading-none tracking-tighter"
            animate="chars"
            stagger={0.015}
          >
            LINES
          </SplitText>
          <p className="mx-auto mt-6 max-w-2xl text-muted">
            Four labels under the Yohji Yamamoto group. Each has its own purpose.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {lines.map((line) => (
            <div key={line.id} className="line-card perspective-[1000px]">
              <MagneticCard intensity={8}>
                <div
                  onMouseEnter={() => setHovered(line.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="group relative overflow-hidden rounded-2xl border border-foreground/10 bg-cream p-8 transition-colors hover:border-foreground/30"
                  style={{
                    boxShadow:
                      hovered === line.id ? `0 0 60px -25px ${line.color}` : "none",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-10"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${line.color}, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="mb-6 flex items-center gap-4">
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-full border-2 font-display text-lg font-bold"
                        style={{ borderColor: line.color, color: line.color }}
                      >
                        {line.crest}
                      </div>
                      <div>
                        <h3
                          className="font-display text-2xl font-bold"
                          style={{ color: line.color }}
                        >
                          {line.name}
                        </h3>
                        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                          {line.tagline}
                        </p>
                      </div>
                      <Scissors size={18} className="ml-auto text-muted" />
                    </div>

                    <p className="mb-8 text-foreground/80">{line.description}</p>

                    <div className="flex flex-wrap gap-4 text-xs uppercase tracking-wider text-muted">
                      <span className="flex items-center gap-2">
                        <MapPin size={14} /> {line.origin}
                      </span>
                      <span>{line.craft}</span>
                    </div>
                  </div>
                </div>
              </MagneticCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
