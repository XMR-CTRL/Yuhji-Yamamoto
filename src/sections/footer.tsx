"use client";

import { SplitText } from "@/components/split-text";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-foreground/10 px-6 py-24">
      <div className="absolute inset-0 z-0 opacity-20">
        <Image
          src="/image7.webp"
          alt="Yohji Yamamoto"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/60" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 lg:flex-row">
        <div className="max-w-xl">
          <SplitText
            className="font-display text-5xl font-bold leading-none tracking-tighter sm:text-6xl"
            animate="chars"
            stagger={0.02}
          >
            YOHJI YAMAMOTO
          </SplitText>
          <p className="mt-6 text-muted">
            Explore the official collections, archive, and stores.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="https://www.yohjiyamamoto.co.jp"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest text-background transition-transform hover:scale-105"
          >
            Official Store
          </a>
          <a
            href="https://en.wikipedia.org/wiki/Yohji_Yamamoto"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-foreground/30 px-8 py-4 text-center text-sm font-medium uppercase tracking-widest text-foreground transition-colors hover:bg-foreground/5"
          >
            Read History
          </a>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-20 flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-muted sm:flex-row">
        <p>Fan Archive 2026</p>
        <p className="uppercase tracking-widest">Tokyo / Paris</p>
      </div>
    </footer>
  );
}
