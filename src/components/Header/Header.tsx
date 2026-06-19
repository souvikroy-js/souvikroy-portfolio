"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { AlignJustify, X } from "lucide-react";
import ThemeToggleButton from "../ThemeToggleButton";

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [active, setActive] = useState<string>("");

  // Shadow/border on scroll

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll(); // sync initial state with current scroll position
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight active section
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visible = new Set<string>();
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            visible.add(id);
            setActive(id);
          } else {
            visible.delete(id);
            if (visible.size === 0) setActive("");
          }
        },
        { threshold: 0.4 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const scrollToTop = () => {
    setMenuOpen(false);
    setActive("");
    const hero = document.getElementById("hero");
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.history.replaceState(null, "", "/");
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        aria-label="app-header"
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ?
            "bg-background/80 border-b shadow-sm backdrop-blur-md"
          : "bg-transparent"
        }`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <button
            onClick={scrollToTop}
            className="cursor-pointer">
            <span className="text-xl font-extrabold tracking-tight">
              Souvik
              <span className="bg-linear-to-r from-blue-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">
                .dev
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 sm:flex">
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  active === id ? "text-foreground" : (
                    "text-muted-foreground hover:text-foreground"
                  )
                }`}>
                {active === id && (
                  <motion.span
                    layoutId="active-pill"
                    className="bg-muted absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
            <div className="ml-2">
              <ThemeToggleButton />
            </div>
          </nav>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex items-center gap-3 sm:hidden">
            <ThemeToggleButton />
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
              {menuOpen ?
                <X size={22} />
              : <AlignJustify size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown — CSS transition so clicks always work */}
        <div
          className={`transition-all duration-300 ease-in-out sm:hidden ${
            menuOpen ?
              "max-h-64 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
          } overflow-hidden`}>
          <nav className="bg-background/95 border-t px-6 py-4 backdrop-blur-md">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className={`w-full cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                      active === id ?
                        "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    }`}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </motion.header>
    </>
  );
};

export default Header;
