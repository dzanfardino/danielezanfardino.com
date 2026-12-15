import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[var(--paper)] text-[var(--ink)]">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <SiteFooter />
    </main>
  );
}
