import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Page | Portfolio",
  description: "Home page of Portfolio",
};

const page = () => {
  return (
    <section className="grid place-items-center">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </section>
  );
};

export default page;
