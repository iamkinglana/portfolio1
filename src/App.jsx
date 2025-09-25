import { useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { PROJECTS } from "./data/projects";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Modal from "./components/Modal";
import Toast from "./components/Toast";


export default function App() {
  const [theme, setTheme] = useState("dark");
  const [selectedTag, setSelectedTag] = useState("All");
  const [query, setQuery] = useState("");
  const [modalProject, setModalProject] = useState(null);
  const [toast, setToast] = useState(null);

  const allTags = useMemo(() => {
    const s = new Set();
    PROJECTS.forEach((p) => p.tags.forEach((t) => s.add(t)));
    return ["All", ...Array.from(s)];
  }, []);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesTag = selectedTag === "All" || p.tags.includes(selectedTag);
      const matchesQuery = (p.title + p.short + p.description)
        .toLowerCase()
        .includes(query.toLowerCase());
      return matchesTag && matchesQuery;
    });
  }, [selectedTag, query]);

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
    if (document?.documentElement) {
      document.documentElement.classList.toggle("light", theme === "dark");
      document.documentElement.classList.toggle("dark", theme === "light");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#061013] to-[#08121a] text-slate-100 font-inter">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="max-w-6xl mx-auto px-6 pb-20">
        <Hero />
        <Projects
          allTags={allTags}
          selectedTag={selectedTag}
          setSelectedTag={setSelectedTag}
          query={query}
          setQuery={setQuery}
          filtered={filtered}
          openProject={setModalProject}
        />
        <About />
        <Contact setToast={setToast} />
      </main>
      <Footer />

      {/* Modals & Toasts */}
      <AnimatePresence>
        {modalProject && (
          <Modal project={modalProject} close={() => setModalProject(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <Toast
            type={toast.type}
            message={toast.message}
            clear={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
