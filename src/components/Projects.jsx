const projects = [
  {
    title: "Crochet Diary",
    description:
      "A mobile app to organize crochet projects, track progress, and manage patterns and materials in one simple, easy-to-use place.",
    tech: ["Flutter", "Dart"],
    repo: "https://github.com/sanaparvin/Crochet-diary",
  },
  {
    title: "My Portfolio",
    description:
      "Responsive portfolio template focused on performance, accessibility, and clean component architecture.",
    tech: ["React", "Vite", "Tailwind"],
    repo: "#",
  },
  {
    title: "To do App",
    description:
      "A simple and efficient to-do app that helps users organize tasks, track progress, and stay productive with a clean and intuitive interface.",
    tech: ["Flutter", "Dart"],
    repo: "https://github.com/sanaparvin/flutter-todo",
  },
];

const Projects = () => (
  <section id="projects" className="py-16 border-t border-slate-900">
    <div className="flex items-center justify-between mb-6">
      <h2
        className="text-2xl md:text-3xl font-semibold mb-6 
             bg-gradient-to-r from-sky-400 to-purple-400 
             bg-clip-text text-transparent"
      >
        Projects
      </h2>
      <a
        href="https://github.com/sanaparvin"
        target="_blank"
        rel="noreferrer"
        className="text-xs text-accent hover:underline"
      >
        View all on GitHub
      </a>
    </div>

    <div className="grid md:grid-cols-3 gap-6">
      {projects.map((project) => (
        <article
          key={project.title}
          className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:border-accent/70 hover:-translate-y-1 transition-all"
        >
          <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
          <p className="text-xs text-slate-300 mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2 text-[11px] mb-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-slate-800 px-2.5 py-1 text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex gap-3 text-xs">
            {project.repo && (
              <a
                href={project.repo}
                className="text-slate-400 hover:text-accent hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Source
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
