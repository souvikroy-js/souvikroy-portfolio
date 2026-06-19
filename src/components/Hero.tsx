"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "./shadcnui/button";

// ─── Constants (module-level = stable, no lint warnings) ──────────────────────

const ROLES = [
  "Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
];

const TYPEWRITER = {
  typingSpeed: 60, // ms per character while typing
  deletingSpeed: 35, // ms per character while deleting
  pauseAfterWord: 1800, // ms to pause when the full word is visible
} as const;

// Shared motion props — spread with {...FADE_UP} to avoid repetition
const FADE_UP = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.1 },
} as const;

// ─── Custom Hook ──────────────────────────────────────────────────────────────

function useTypewriter(roles: string[]) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const activeRole = roles[roleIndex];
    const isFullyTyped = displayed.length === activeRole.length;
    const isFullyDeleted = displayed.length === 0;

    // Clear any previous timer before scheduling a new one
    if (timer.current) clearTimeout(timer.current);

    // ── Step 1: Fully deleted → move to next role ──
    // setTimeout(0) defers setState outside the effect body (avoids cascading renders)
    if (deleting && isFullyDeleted) {
      timer.current = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 0);
      return;
    }

    // ── Step 2: Fully typed → pause, then start deleting ──
    if (!deleting && isFullyTyped) {
      timer.current = setTimeout(
        () => setDeleting(true),
        TYPEWRITER.pauseAfterWord,
      );
      return;
    }

    // ── Step 3: Still typing → reveal next character ──
    if (!deleting) {
      timer.current = setTimeout(
        () => setDisplayed(activeRole.slice(0, displayed.length + 1)),
        TYPEWRITER.typingSpeed,
      );
      return;
    }

    // ── Step 4: Still deleting → remove last character ──
    timer.current = setTimeout(
      () => setDisplayed((prev) => prev.slice(0, -1)),
      TYPEWRITER.deletingSpeed,
    );

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [displayed, deleting, roleIndex, roles]);

  return displayed; // only expose what the component needs
}

// ─── Sub-components ───────────────────────────────────────────────────────────

// Blinking cursor rendered next to the typewriter text
function Cursor() {
  return (
    <span
      aria-hidden
      className="bg-foreground ml-0.5 inline-block h-[1em] w-0.5 translate-y-0.5 align-middle"
      style={{ animation: "blink 1s step-end infinite" }}
    />
  );
}

// Animated scroll hint pinned to the bottom of the section
function ScrollIndicator() {
  return (
    <motion.div
      {...FADE_UP}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.62 }}
      className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1"
      aria-hidden>
      <span className="text-muted-foreground text-[9px] tracking-[0.22em] uppercase">
        Scroll
      </span>
      <svg
        width="16"
        height="24"
        viewBox="0 0 16 24"
        fill="none"
        className="text-muted-foreground">
        <rect
          x="1"
          y="1"
          width="14"
          height="22"
          rx="7"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="8"
          cy="7"
          r="2"
          fill="currentColor">
          <animate
            attributeName="cy"
            values="7;15;7"
            dur="1.5s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="1;0;1"
            dur="1.5s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </motion.div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

export default function Hero() {
  const displayed = useTypewriter(ROLES);

  return (
    <section
      id="hero"
      className="bg-background relative grid h-[90dvh] w-full place-items-center overflow-hidden">
      {/* Dot grid background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.12)_1px,transparent_1px)] [bg-size:28px_28px]"
      />

      {/* Ambient glow blobs (decorative only) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 -left-24 h-125 w-125 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 bottom-10 h-87.5 w-87.5 rounded-full bg-pink-500/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-1/3 left-1/3 h-62.5 w-62.5 rounded-full bg-emerald-500/10 blur-3xl"
      />

      {/* ── Main Content ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
        {/* Name + gradient underline accent */}
        <motion.div
          {...FADE_UP}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="mb-3">
          <h1 className="text-5xl leading-[1.06] font-extrabold tracking-tight sm:text-6xl lg:text-[5.5rem]">
            Hi, I&apos;m{" "}
            <span className="relative inline-block">
              <span className="from-foreground to-foreground/50 bg-linear-to-br bg-clip-text text-transparent">
                Souvik Roy
              </span>
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-0.75 w-full rounded-full bg-linear-to-r from-blue-500 via-violet-500 to-pink-500"
              />
            </span>
          </h1>
        </motion.div>

        {/* Typewriter text + blinking cursor */}
        <motion.div
          {...FADE_UP}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="mb-5 min-h-10">
          <p className="text-muted-foreground text-xl font-semibold sm:text-2xl lg:text-3xl">
            {displayed}
            <Cursor />
          </p>
        </motion.div>

        {/* Short bio */}
        <motion.p
          {...FADE_UP}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="text-muted-foreground mb-8 max-w-lg text-base leading-relaxed font-light sm:text-lg">
          I build performant, accessible web apps with clean architecture and
          pixel-perfect UIs. Passionate about great developer experience and
          elegant solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...FADE_UP}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
          className="mb-10 flex flex-wrap justify-center gap-3">
          <Button
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            size="lg"
            className="rounded-full px-8 font-medium tracking-wide shadow-md">
            View Projects
            <ArrowRight
              size={14}
              className="ml-2"
            />
          </Button>
          <Button
            onClick={() =>
              window.open("/cv.pdf", "_blank", "noopener,noreferrer")
            }
            size="lg"
            variant="outline"
            className="rounded-full px-8 font-medium tracking-wide">
            Download CV
          </Button>
        </motion.div>
      </div>

      <ScrollIndicator />

      {/* Blink keyframe for the cursor — scoped to this component */}
      <style>{`@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }`}</style>
    </section>
  );
}
