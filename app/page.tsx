import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import AIChatWidget from "@/components/AIChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] overflow-hidden selection:bg-[var(--accent)] selection:text-black">
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <AIChatWidget />
    </main>
  );
}
