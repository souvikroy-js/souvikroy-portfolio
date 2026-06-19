"use client";
import { motion } from "motion/react";
import { Badge, ExternalLink, Github } from "lucide-react";
import { Card, CardContent } from "./shadcnui/card";
import { Button } from "./shadcnui/button";
import Image from "next/image";

const PROJECTS = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce app with cart, auth, and payment integration built with Next.js and Prisma.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "AI Chat Application",
    description:
      "Real-time AI chat interface with streaming responses, conversation history, and markdown rendering.",
    tags: ["React", "Node.js", "OpenAI", "Socket.io", "MongoDB"],
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Dev Dashboard",
    description:
      "A personal developer dashboard with GitHub stats, task tracking, and bookmarks — all in one place.",
    tags: ["Next.js", "Tailwind CSS", "shadcn/ui", "GitHub API"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Blog CMS",
    description:
      "A headless CMS-powered blog with MDX support, tag filtering, and dark mode built on Next.js App Router.",
    tags: ["Next.js", "MDX", "Contentlayer", "Tailwind CSS"],
    img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Task Manager",
    description:
      "Kanban-style task manager with drag-and-drop, labels, due dates, and team collaboration features.",
    tags: ["React", "TypeScript", "dnd-kit", "Zustand", "Supabase"],
    img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Weather App",
    description:
      "Clean weather dashboard with location search, 7-day forecast, and animated weather conditions.",
    tags: ["React", "TypeScript", "OpenWeather API", "Tailwind CSS"],
    img: "https://images.unsplash.com/photo-1504608524841-42584120d146?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-background relative w-full overflow-hidden py-24 sm:py-32">
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.12)_1px,transparent_1px)] [bg-size:28px_28px]"
      />

      {/* Glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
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
            What I&apos;ve Built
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
                Projects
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
            A selection of things I&apos;ve designed and shipped — from side
            projects to production apps.
          </motion.p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}>
              <Card className="group overflow-hidden rounded-2xl p-0 drop-shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    src={project.img}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer">
                      <Button
                        size="sm"
                        className="gap-1.5 rounded-full shadow-lg">
                        <ExternalLink size={13} /> Live
                      </Button>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer">
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-background/80 gap-1.5 rounded-full shadow-lg backdrop-blur-sm">
                        <Github size={13} /> Code
                      </Button>
                    </a>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="mb-1.5 text-base font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-3 text-sm leading-relaxed font-light">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
