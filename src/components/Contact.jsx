const socialLinks = [
  {
    label: "Email",
    href: "mailto:sanaparveenin@gmail.com",
    handle: "sanaparveenin@gmail.com",
    description: "Reach out with project ideas, opportunities, or questions.",
    accent: "from-emerald-400/40 to-emerald-500/10",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sana-parvin-tv/",
    handle: "@sana-parvin-tv",
    description: "Connect for roles, collaborations, and networking.",
    accent: "from-sky-400/40 to-sky-500/10",
  },
  {
    label: "GitHub",
    href: "https://github.com/sanaparvin",
    handle: "@sanaparvin",
    description: "Explore my projects, experiments, and contributions.",
    accent: "from-purple-400/40 to-purple-500/10",
  },
];

const Contact = () => (
  <section
    id="contact"
    className="text-2xl md:text-3xl font-semibold mb-6 
             bg-gradient-to-r from-sky-400 to-purple-400 
             bg-clip-text text-transparent"
  >
    <h2 className="text-2xl md:text-3xl font-semibold mb-3">Contact</h2>
    <p className="text-sm md:text-base text-slate-400 mb-8 max-w-xl">
      Feel free to reach out - always open to opportunities, collaborations, or
      just a good tech conversation.
    </p>

    {/* Social cards */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {socialLinks.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.label === "Email" ? "_self" : "_blank"}
          rel={item.label === "Email" ? undefined : "noreferrer"}
          className={`
            group relative overflow-hidden
            rounded-2xl border border-slate-800 bg-slate-900/60
            p-4 flex flex-col justify-between
            hover:border-sky-400/70 hover:-translate-y-1
            transition-all duration-200
          `}
        >
          <div
            className={`
              pointer-events-none absolute inset-0 opacity-0
              group-hover:opacity-100 transition-opacity
              bg-gradient-to-br ${item.accent}
            `}
          />
          <div className="relative z-10">
            <p className="text-[11px] uppercase tracking-wide text-slate-400 mb-1">
              {item.label}
            </p>
            <p className="text-sm font-semibold text-slate-50 mb-1">
              {item.handle}
            </p>
            <p className="text-xs text-slate-400">{item.description}</p>
          </div>
          <div className="relative z-10 mt-4 flex items-center justify-between text-[11px] text-slate-400">
            <span className="group-hover:text-sky-300 transition-colors">
              Open {item.label}
            </span>
            <span className="group-hover:translate-x-1 transition-transform">
              ↗
            </span>
          </div>
        </a>
      ))}
    </div>
  </section>
);

export default Contact;
