export default function Projects() {
  const projects = [
    { title: "Portfolio Website", description: "A personal portfolio built with React & Tailwind." },
    { title: "E-commerce Store", description: "Full-featured online shop with cart & checkout." },
    { title: "Real Estate App", description: "Browse properties and connect with agents." },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
