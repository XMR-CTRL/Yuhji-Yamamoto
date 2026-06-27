"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { artisans } from "@/data/brand";
import { SplitText } from "@/components/split-text";
import { MagneticCard } from "@/components/magnetic-card";
import { Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Characters() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll(".artisan-card");
      if (!cards) return;

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 80, opacity: 0, rotateY: i % 2 === 0 ? -15 : 15 },
          {
            y: 0,
            opacity: 1,
            rotateY: 0,
            duration: 1,
            delay: i * 0.1,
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
    <section ref={sectionRef} id="artisans" className="w-full px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 text-center">
          <SplitText
            className="font-display text-[clamp(2.5rem,8vw,7rem)] font-bold leading-none tracking-tighter"
            animate="chars"
            stagger={0.015}
          >
            ATELIER
          </SplitText>
          <p className="mx-auto mt-6 max-w-2xl text-muted">
            The people and philosophy behind the clothes.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {artisans.map((artisan) => (
            <div key={artisan.id} className="artisan-card perspective-[1000px]">
              <MagneticCard intensity={10}>
                <div
                  onMouseEnter={() => setActive(artisan.id)}
                  onMouseLeave={() => setActive(null)}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-foreground/10 bg-cream p-6 transition-all duration-500 hover:-translate-y-2 hover:border-foreground/30"
                  style={{
                    boxShadow:
                      active === artisan.id ? `0 25px 60px -20px ${artisan.color}` : "none",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-10"
                    style={{
                      background: `linear-gradient(135deg, ${artisan.color}, transparent)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div
                      className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 text-xl font-bold"
                      style={{ borderColor: artisan.color, color: artisan.color }}
                    >
                      {artisan.name[0]}
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                      {artisan.alias}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold">{artisan.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted">
                      {artisan.role}
                    </p>
                  </div>

                  <div className="relative z-10 mt-8">
                    <Quote size={16} className="mb-2 text-foreground/30" />
                    <p className="text-sm italic leading-relaxed text-foreground/80">
                      "{artisan.quote}"
                    </p>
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
