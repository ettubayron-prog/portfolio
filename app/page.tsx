import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Testimonial from "@/components/Testimonial";
import StickyEmail from "@/components/StickyEmail";

export default function Page() {
  return (
    <main>
      <Hero />
      <Projects />
      <Experience />
      <Testimonial />
      <Education />
      <Skills />
      <About />
      <Contact />
      <StickyEmail />
    </main>
  );
}
