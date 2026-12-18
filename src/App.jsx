import { useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import CVModal from "./components/CVModal";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-obsidian text-ink font-sans selection:bg-accent selection:text-white">
      <Nav onOpenCv={() => setCvOpen(true)} />
      <main>
        <Hero />
        <Work onOpenProject={setSelectedProject} />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />

      <ProjectModal index={selectedProject} onClose={() => setSelectedProject(null)} />
      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
