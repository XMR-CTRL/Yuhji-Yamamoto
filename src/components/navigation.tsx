"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#collections", label: "Collections" },
  { href: "#lines", label: "Lines" },
  { href: "#artisans", label: "Atelier" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 50);
      setProgress(max > 0 ? window.scrollY / max : 0);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "bg-background/90 py-3 backdrop-blur-md" : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <a href="#" className="font-display text-xl font-bold tracking-tight">
            YOHJI YAMAMOTO
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-xs font-semibold uppercase tracking-widest text-foreground/70 transition-colors hover:text-foreground"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all group-hover:w-full" />
              </a>
            ))}
            <a
              href="https://www.yohjiyamamoto.co.jp"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground px-5 py-2 text-xs font-bold uppercase tracking-widest text-background transition-transform hover:scale-105"
            >
              Shop
            </a>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div
          className="absolute bottom-0 left-0 h-px bg-foreground"
          style={{ width: `${progress * 100}%` }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-background/95 backdrop-blur-lg md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-bold tracking-tight"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.yohjiyamamoto.co.jp"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-full bg-foreground px-8 py-3 text-sm font-bold uppercase tracking-widest text-background"
            >
              Shop Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
