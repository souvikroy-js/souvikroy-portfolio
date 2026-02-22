"use client";

import { motion } from "motion/react";

const SKILLS = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "shadcn/ui",
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-background relative w-full overflow-hidden py-24 sm:py-32">
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.12)_1px,transparent_1px)] [bg-size:28px_28px]"
      />

      {/* Glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24">
        {/* Left: Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0 }}
          className="flex justify-center lg:justify-start">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
            className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-linear-to-br from-blue-500/30 via-violet-500/20 to-pink-500/30 blur-md" />

            <div className="from-muted/60 to-muted relative h-72 w-64 overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br shadow-2xl sm:h-80 sm:w-72">
              <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-blue-500 via-violet-500 to-pink-500 text-3xl font-extrabold text-white shadow-lg">
                  SR1
                </div>

                <span className="text-muted-foreground text-sm tracking-widest uppercase">
                  Souvik Roy
                </span>
              </div>

              <div
                aria-hidden="true"
                className="absolute top-0 right-0 h-16 w-16 rounded-bl-3xl bg-linear-to-bl from-violet-500/20 to-transparent"
              />

              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-16 w-16 rounded-tr-3xl bg-linear-to-tr from-blue-500/20 to-transparent"
              />
            </div>

            <div className="bg-background/80 absolute -right-4 -bottom-4 rounded-2xl border border-white/10 px-4 py-2 shadow-xl backdrop-blur-sm">
              <div className="flex items-center gap-2 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                Open to work
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <div className="flex flex-col">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-muted-foreground mb-4 inline-block text-xs font-semibold tracking-[0.25em] uppercase">
            About Me
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.18 }}
            className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Crafting{" "}
            <span className="relative inline-block">
              <span className="from-foreground to-foreground/50 bg-linear-to-br bg-clip-text text-transparent">
                digital
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-0.75 w-full rounded-full bg-linear-to-r from-blue-500 via-violet-500 to-pink-500"
              />
            </span>{" "}
            experiences
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.26 }}
            className="mb-6">
            <p className="text-muted-foreground mb-3 text-base leading-relaxed font-light sm:text-lg">
              I’m a Full-Stack Developer based in Kolkata, India, focused on
              building scalable, secure, and production-grade web applications
              with modern technologies.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed font-light sm:text-lg">
              I build production-ready, performance-optimized applications with
              a strong emphasis on clean architecture, composability, and
              scalability. I focus on code quality, testability, and
              maintainable abstractions, ensuring systems remain efficient,
              extensible, and resilient as they evolve.
            </p>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.34 }}
            className="mb-8">
            <p className="text-muted-foreground mb-3 text-xs font-semibold tracking-[0.2em] uppercase">
              Tech I work with
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{
                    duration: 0.35,
                    ease: "easeOut",
                    delay: 0.38 + i * 0.05,
                  }}
                  whileHover={{ y: -2 }}
                  className="bg-muted text-muted-foreground cursor-default rounded-full border border-white/10 px-3 py-1 text-xs font-medium">
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
