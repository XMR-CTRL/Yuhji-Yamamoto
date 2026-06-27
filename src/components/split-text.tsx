"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  children: string;
  className?: string;
  animate?: "chars" | "words";
  stagger?: number;
  delay?: number;
  start?: string;
}

export function SplitText({
  children,
  className = "",
  animate = "chars",
  stagger = 0.02,
  delay = 0,
  start = "top 85%",
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll(animate === "chars" ? ".char" : ".word");

    gsap.set(targets, { y: 120, opacity: 0, rotateX: -90, skewY: 10 });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start, toggleActions: "play none none reverse" },
    });

    tl.to(targets, {
      y: 0,
      opacity: 1,
      rotateX: 0,
      skewY: 0,
      duration: 1.4,
      stagger,
      ease: "power3.out",
      delay,
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [animate, stagger, delay, start]);

  const split =
    animate === "chars"
      ? children.split("").map((char, i) => (
          <span
            key={i}
            className="char inline-block will-change-transform"
            style={{ transformOrigin: "center bottom" }}
          >
            {char === " " ? " " : char}
          </span>
        ))
      : children.split(" ").map((word, i) => (
          <span
            key={i}
            className="word mr-[0.25em] inline-block will-change-transform"
            style={{ transformOrigin: "center bottom" }}
          >
            {word}
          </span>
        ));

  return (
    <span ref={ref} className={`inline-block overflow-hidden ${className}`}>
      {split}
    </span>
  );
}
