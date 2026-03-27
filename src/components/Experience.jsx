const timeline = [
  {
    role: "Software Engineer",
    company: "Tarento Technologies",
    location: "Bangalore, India",
    period: "Apr 2024 – Present",
    status: "current",
    description:
      "Integrated AI capabilities into a grant proposal generation platform, enabling automated content drafting, intelligent recommendations, and structured document workflows while optimizing system performance.",
  },
  {
    role: "Associate Software Engineer",
    company: "Tarento Technologies",
    location: "Bangalore, India",
    period: "Jan 2024 – Mar 2024",
    status: "completed",
    description:
      "Developed responsive front‑end interfaces in React and Flutter for student management and intranet platforms, implemented role‑based authentication, integrated REST APIs, and enhanced UI performance and access control mechanisms.",
  },
  {
    role: "IT Support Specialist",
    company: "Safetech Global WLL",
    location: "Manama, Bahrain",
    period: "Jun 2023 – Dec 2023",
    status: "completed",
    description:
      "Provided first‑line IT support, handled system installations and maintenance, resolved network issues, and maintained the company website with a focus on responsiveness and reliability.",
  },
];

const dotColor = (status) => {
  if (status === "current") return "bg-sky-400 border-sky-300";
  if (status === "completed") return "bg-emerald-400 border-emerald-300";
  return "bg-slate-500 border-slate-400";
};

const Experience = () => (
  <section id="experience" className="py-16 border-t border-slate-900">
    <h2
      className="text-2xl md:text-3xl font-semibold mb-6 
             bg-gradient-to-r from-sky-400 to-purple-400 
             bg-clip-text text-transparent"
    >
      Experience
    </h2>

    <ol className="relative border-l border-slate-800 ml-2 md:ml-4 space-y-10">
      {timeline.map((item) => (
        <li key={item.role + item.period} className="ml-6 md:ml-8">
          <span
            className={`
              absolute -left-[9px] md:-left-[11px]
              h-3.5 w-3.5 rounded-full border-2
              ${dotColor(item.status)}
            `}
          />

          <div className="flex flex-col gap-1">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
              <h3 className="text-sm md:text-base font-semibold text-slate-100">
                {item.role}{" "}
                <span className="text-slate-400">@ {item.company}</span>
              </h3>
              <p className="text-[11px] md:text-xs text-slate-400">
                {item.period}
                {item.status === "current" && (
                  <span className="ml-2 rounded-full bg-sky-500/10 px-2 py-[2px] text-[10px] text-sky-300">
                    Current
                  </span>
                )}
              </p>
            </div>

            <p className="text-[11px] md:text-xs text-slate-500">
              {item.location}
            </p>

            <p className="mt-1 text-xs md:text-sm text-slate-300 leading-relaxed">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
