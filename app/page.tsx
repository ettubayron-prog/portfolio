import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Now from "@/components/Now";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Education />
      <Projects />
      <Experience />
      <About />
      <Now />
      <Contact />
    </main>
  );
}
