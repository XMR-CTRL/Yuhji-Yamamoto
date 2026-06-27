"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  start?: string;
  scrub?: boolean | number;
  markers?: boolean;
};

const defaults: Required<RevealOptions> = {
  from: { y: 80, opacity: 0 },
  to: { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
  start: "top 80%",
  scrub: false,
  markers: false,
};

export function useScrollReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const from = { ...defaults.from, ...options.from };
    const to = { ...defaults.to, ...options.to };

    const tween = gsap.fromTo(
      el,
      from,
      {
        ...to,
        scrollTrigger: {
          trigger: el,
          start: options.start ?? defaults.start,
          scrub: options.scrub ?? defaults.scrub,
          markers: options.markers ?? defaults.markers,
          toggleActions: options.scrub ? undefined : "play none none reverse",
        },
      }
    );

    return () => {
      tween.kill();
      const st = ScrollTrigger.getById(el.id);
      if (st) st.kill();
    };
  }, [options.from, options.to, options.start, options.scrub, options.markers]);

  return ref;
}

export function useStaggerReveal<T extends HTMLElement>(childSelector: string, options: RevealOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll(childSelector);
    if (!targets.length) return;

    const from = { ...defaults.from, ...options.from };
    const to = { ...defaults.to, ...options.to };

    gsap.set(targets, from);

    const tween = gsap.to(targets, {
      ...to,
      stagger: 0.1,
      scrollTrigger: {
        trigger: el,
        start: options.start ?? defaults.start,
        scrub: options.scrub ?? defaults.scrub,
        toggleActions: options.scrub ? undefined : "play none none reverse",
      },
    });

    return () => {
      tween.kill();
    };
  }, [childSelector, options.from, options.to, options.start, options.scrub]);

  return ref;
}
