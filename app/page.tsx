import About from "@/components/About";
import AIChatWidget from "@/components/AIChatWidget";
import ArchitectureSection from "@/components/ArchitectureSection";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] overflow-hidden selection:bg-[var(--accent)] selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <ArchitectureSection />
      <Skills />
      <Experience />
      <Education />
      <Contact />
      <AIChatWidget />
    </main>
  );
}
