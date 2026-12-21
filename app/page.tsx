import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <main>
      <Hero />
      <Projects />
      <Experience />
      <Education />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}
