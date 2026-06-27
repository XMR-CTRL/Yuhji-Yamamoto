"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroScene } from "@/components/hero-scene";
import { SplitText } from "@/components/split-text";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = titleRef.current?.querySelectorAll(".char");
      if (chars) {
        gsap.set(chars, { y: 150, opacity: 0, rotateX: -90, skewY: 15 });
        gsap.to(chars, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          skewY: 0,
          duration: 1.4,
          stagger: 0.04,
          ease: "power4.out",
          delay: 0.3,
        });
      }

      gsap.fromTo(
        tagRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1 }
      );

      gsap.fromTo(
        subRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 1.1 }
      );

      gsap.fromTo(
        ctaRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.5 }
      );

      gsap.fromTo(
        imageRef.current,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.6, ease: "power3.out", delay: 0.6 }
      );

      gsap.to(overlayRef.current, {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(titleRef.current, {
        y: -180,
        filter: "blur(6px)",
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "40% top",
          scrub: true,
        },
      });

      gsap.to(imageRef.current, {
        y: -60,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[160vh] w-full flex-col items-center"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
        <HeroScene />

        <div
          ref={imageRef}
          className="pointer-events-none absolute inset-0 z-0 opacity-25"
        >
          <Image
            src="/image5.jpg"
            alt="Yohji Yamamoto fashion"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        </div>

        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 z-10 bg-white/0 opacity-0"
        />

        <div className="relative z-20 flex max-w-6xl flex-col items-center">
          <p
            ref={tagRef}
            className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-muted"
          >
            Tokyo, Since 1972
          </p>

          <h1
            ref={titleRef}
            className="font-display text-[clamp(3rem,12vw,12rem)] font-bold leading-[0.8] tracking-tighter text-foreground"
          >
            {"YOHJI".split("").map((char, i) => (
              <span
                key={i}
                className="char inline-block will-change-transform"
                style={{ transformOrigin: "center bottom" }}
              >
                {char}
              </span>
            ))}
          </h1>
          <h1 className="font-display text-[clamp(3rem,12vw,12rem)] font-bold leading-[0.8] tracking-tighter text-foreground">
            {"YAMAMOTO".split("").map((char, i) => (
              <span
                key={i}
                className="char inline-block will-change-transform"
                style={{ transformOrigin: "center bottom" }}
              >
                {char}
              </span>
            ))}
          </h1>

          <p className="mt-2 font-display text-sm uppercase tracking-[0.5em] text-muted">
            ヨウジヤマモト
          </p>

          <div ref={ctaRef} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#collections"
                            className="group relative overflow-hidden rounded-full bg-foreground px-8 py-4 text-sm font-semibold uppercase tracking-widest text-background transition-transform hover:scale-105"
            >
              <span className="relative z-10">View Collections</span>
              <span className="absolute inset-0 -translate-x-full bg-muted/30 transition-transform group-hover:translate-x-0" />
            </a>
            <a
              href="#lines"
                            className="rounded-full border border-foreground/30 px-8 py-4 text-sm font-medium uppercase tracking-widest text-foreground transition-colors hover:border-foreground hover:bg-foreground/5"
            >
              Explore Lines
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 text-muted">
          <ChevronDown size={24} className="animate-bounce" />
        </div>
      </div>

      <div className="relative z-30 w-full px-6 pb-24 pt-[90vh]">
        <SplitText
          className="mx-auto max-w-5xl text-center font-display text-[clamp(1.4rem,4vw,3.2rem)] font-bold leading-none tracking-tight"
          animate="words"
          stagger={0.08}
          start="top 95%"
        >
          I think perfection is ugly. Somewhere in the things humans make, I want to see scars, failure, disorder, distortion.
        </SplitText>
        <p className="mt-6 text-center text-xs uppercase tracking-widest text-muted">
          Yohji Yamamoto
        </p>
      </div>
    </section>
  );
}
