"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "./shadcnui/card";
import Image from "next/image";

const SKILL_CATEGORIES = [
  {
    label: "Frontend",
    skills: [
      {
        name: "React",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "TypeScript",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "JavaScript",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "Tailwind",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "HTML5",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "shadcn UI",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9GEsbJiw1BDVb3qj40SgtXE85fwEVThP3EA5UFv06aw&s",
      },
      {
        name: "RHF",
        img: "https://cdn.simpleicons.org/reacthookform/EC5990",
      },
      {
        name: "Zod",
        img: "https://cdn.simpleicons.org/zod",
      },
    ],
  },
  {
    label: "Backend",
    skills: [
      {
        name: "Node.js",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Fastify",
        img: "https://cdn.jsdelivr.net/gh/callback-io/allogo@main/public/logos/fastify/icon.svg",
      },
      {
        name: "GraphQL",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
      },
      {
        name: "Directus",
        img: "https://cdn.simpleicons.org/directus",
      },
      {
        name: "BetterAuth",
        img: "https://cdn.simpleicons.org/betterauth",
      },
      {
        name: "Argon2",
        img: "https://argon2.online/images/argon2-esse-tools-logo-square.svg",
      },
    ],
  },
  {
    label: "Database & DevOps",
    skills: [
      {
        name: "PostgreSQL",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MySQL",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "Prisma",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
      },
      {
        name: "Docker",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "Git",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "Github",
        img: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg",
      },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-background relative w-full overflow-hidden py-24 sm:py-32">
      {/* Glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-pink-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0 }}
            className="text-muted-foreground mb-4 inline-block text-xs font-semibold tracking-[0.25em] uppercase">
            What I Know
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            My{" "}
            <span className="relative inline-block">
              <span className="from-foreground to-foreground/50 bg-linear-to-br bg-clip-text text-transparent">
                Skills
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-0.75 w-full rounded-full bg-linear-to-r from-blue-500 via-violet-500 to-pink-500"
              />
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.16 }}
            className="text-muted-foreground mt-4 max-w-md text-base leading-relaxed font-light">
            Technologies and tools I use to bring ideas to life — from design
            systems to deployment pipelines.
          </motion.p>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-14">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: ci * 0.1 }}>
              {/* Category label + divider */}
              <div className="mb-5 flex items-center gap-3">
                <span className="text-sm font-semibold tracking-wide">
                  {cat.label}
                </span>
                <div className="from-border h-px flex-1 bg-linear-to-r to-transparent" />
              </div>

              {/* Skill cards */}
              <div className="flex flex-wrap justify-center gap-4 sm:justify-start">
                {cat.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.1 }}
                    transition={{
                      duration: 0.35,
                      ease: "easeOut",
                      delay: si * 0.05,
                    }}
                    whileHover={{ scale: 1.1 }}>
                    <Card className="w-25 rounded-2xl py-3 drop-shadow-md">
                      <CardContent className="flex flex-col items-center justify-center">
                        <div className="h-14 w-14">
                          <Image
                            src={skill.img}
                            alt={skill.name}
                            width={100}
                            height={100}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <p className="mt-2 text-center text-sm font-light">
                          {skill.name}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
