"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const cursor = useRef<HTMLDivElement | null>(null);
  const follower = useRef<HTMLDivElement | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      gsap.to(cursor.current, { x: e.clientX, y: e.clientY, duration: 0.08, ease: "power2.out" });
      gsap.to(follower.current, { x: e.clientX, y: e.clientY, duration: 0.35, ease: "power2.out" });
    };

    const onHover = () => {
      gsap.to(cursor.current, { scale: 2.5, duration: 0.2 });
      gsap.to(follower.current, { scale: 1.5, opacity: 0.5, duration: 0.2 });
    };

    const onLeave = () => {
      gsap.to(cursor.current, { scale: 1, duration: 0.2 });
      gsap.to(follower.current, { scale: 1, opacity: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove);

    const interactives = document.querySelectorAll("a, button");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onHover);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onHover);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={cursor}
        className="pointer-events-none fixed top-0 left-0 z-[10000] hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground mix-blend-difference lg:block"
      />
      <div
        ref={follower}
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/40 lg:block"
      />
    </>
  );
}
