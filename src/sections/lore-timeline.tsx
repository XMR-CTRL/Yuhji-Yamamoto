"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { collections } from "@/data/brand";
import { SplitText } from "@/components/split-text";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export function LoreTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll(".collection-item");
      if (!items) return;

      items.forEach((item, i) => {
        const image = item.querySelector(".collection-image");
        const text = item.querySelector(".collection-text");

        gsap.fromTo(
          item,
          { opacity: 0, y: 100, rotateX: 8 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        if (image) {
          gsap.fromTo(
            image,
            { clipPath: "inset(0 0 100% 0)", scale: 1.2 },
            {
              clipPath: "inset(0 0 0% 0)",
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );

          gsap.to(image, {
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (text) {
          gsap.fromTo(
            text,
            { x: i % 2 === 0 ? 40 : -40, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              end: "bottom 80%",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const collectionImages = ["/image3.jpg", "/image4.jpg", "/image6.png", "/image7.webp"];

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="relative mx-auto w-full max-w-7xl px-6 py-32"
    >
      <div className="mb-24 text-center">
        <SplitText
          className="font-display text-[clamp(2.5rem,8vw,7rem)] font-bold leading-none tracking-tighter"
          animate="chars"
          stagger={0.015}
        >
          COLLECTIONS
        </SplitText>
        <p className="mx-auto mt-6 max-w-2xl text-muted">
          Real milestones from Yohji Yamamoto's career. Each one shifted fashion.
        </p>
      </div>

      <div className="relative">
        <div
          ref={lineRef}
          className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-foreground/20 to-transparent lg:block"
        />

        <div className="flex flex-col gap-28">
          {collections.map((collection, index) => (
            <div
              key={collection.id}
              className={`collection-item relative flex flex-col gap-8 lg:flex-row lg:items-center ${
                index % 2 === 0 ? "" : "lg:flex-row-reverse"
              }`}
            >
              <div className="lg:w-1/2 lg:px-16">
                <div className="collection-image relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-foreground/10">
                  <Image
                    src={collectionImages[index]}
                    alt={collection.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                  <span className="absolute bottom-6 left-6 font-display text-6xl font-bold text-foreground/90 lg:text-8xl">
                    {collection.year}
                  </span>
                </div>
              </div>

              <div className="absolute left-1/2 top-8 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-foreground lg:block" />

              <div className={`collection-text lg:w-1/2 lg:px-16 ${index % 2 === 0 ? "lg:text-left" : "lg:text-right"}`}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted">
                  {collection.subtitle}
                </p>
                <h3 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  {collection.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-foreground/90">
                  {collection.description}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {collection.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
