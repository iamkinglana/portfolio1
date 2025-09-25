import { motion } from "framer-motion";
import Badge from "./ui/Badge";

export default function Projects({
  allTags,
  selectedTag,
  setSelectedTag,
  query,
  setQuery,
  filtered,
  openProject,
}) {
  return (
    <section id="projects" className="py-16">
      <h2 className="text-2xl font-bold mb-8">Projects</h2>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1 rounded-full text-sm transition ${
              selectedTag === tag
                ? "bg-teal-500 text-white"
                : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
        className="w-full mb-8 px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none"
      />

      {/* Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <motion.div
            key={p.id}
            layout
            whileHover={{ scale: 1.02 }}
            className="rounded-xl overflow-hidden bg-white/5 border border-white/10 shadow hover:shadow-lg cursor-pointer"
            onClick={() => openProject(p)}
          >
            <img
              src={p.cover}
              alt={p.title}
              className="h-40 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-slate-400 text-sm mb-3">{p.short}</p>
              <div className="flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
