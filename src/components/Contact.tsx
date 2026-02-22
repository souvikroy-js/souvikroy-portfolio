"use client";

import { motion } from "motion/react";
import { Phone, Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "./shadcnui/card";

const CONTACT_ITEMS = [
  {
    label: "Phone",
    value: "+91 8777567617",
    href: "tel:+918777567617",
    icon: <Phone size={22} />,
    color: "from-emerald-500 to-teal-500",
    glow: "group-hover:shadow-emerald-500/20",
  },
  {
    label: "Email",
    value: "dev.souvikroy@gmail.com",
    href: "mailto:dev.souvikroy@gmail.com",
    icon: <Mail size={22} />,
    color: "from-blue-500 to-cyan-500",
    glow: "group-hover:shadow-blue-500/20",
  },
  {
    label: "GitHub",
    value: "github.com/souvikroy-js",
    href: "https://github.com/souvikroy-js",
    icon: <Github size={22} />,
    color: "from-violet-500 to-purple-500",
    glow: "group-hover:shadow-violet-500/20",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/souvikroy-js/",
    href: "https://www.linkedin.com/in/souvikroy-js/",
    icon: <Linkedin size={22} />,
    color: "from-blue-600 to-blue-400",
    glow: "group-hover:shadow-blue-500/20",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-background relative w-full overflow-hidden py-24 sm:py-32">
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(hsl(var(--muted-foreground)/0.12)_1px,transparent_1px)] [bg-size:28px_28px]"
      />

      {/* Glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/3 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0 }}
            className="text-muted-foreground mb-4 inline-block text-xs font-semibold tracking-[0.25em] uppercase">
            Get In Touch
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Contact{" "}
            <span className="relative inline-block">
              <span className="from-foreground to-foreground/50 bg-linear-to-br bg-clip-text text-transparent">
                Me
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
            Have a project in mind or just want to say hi? Feel free to reach
            out through any of the channels below.
          </motion.p>
        </div>

        {/* Contact Cards */}
        <div className="flex flex-col gap-4">
          {CONTACT_ITEMS.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
              className="group block">
              <Card
                className={`rounded-2xl drop-shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item.glow}`}>
                <CardContent className="flex items-center gap-4 p-5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${item.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}>
                    {item.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-muted-foreground mb-0.5 text-xs font-semibold tracking-[0.15em] uppercase">
                      {item.label}
                    </p>
                    <p className="truncate text-sm font-medium">{item.value}</p>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="text-muted-foreground group-hover:text-foreground shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </CardContent>
              </Card>
            </motion.a>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
          className="text-muted-foreground mt-12 text-center text-sm font-light">
          I usually respond within{" "}
          <span className="text-foreground font-medium">24 hours</span> ✦
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;
