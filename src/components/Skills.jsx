import { motion } from "framer-motion";
import SpotlightCard from "./SpotlightCard";

const skills = {
  frontend: [
    "Flutter",
    "React",
    "HTML",
    "CSS",
    "JavaScript",
    "SCSS",
    "Bootstrap",
  ],
  backend: ["Python"],
  cms: ["Strapi", "WordPress"],
  api: ["REST APIs", "Authentication", "Role-Based Access Control"],
  tools: ["GitHub", "GitLab", "Postman", "Figma", "Storybook"],
  other: [
    "Responsive Design",
    "Cross-browser Compatibility",
    "Performance Optimization",
  ],
};

const Skills = () => {
  return (
    <section id="skills" className="py-16 border-t border-slate-900">
      {/* Heading */}
      <motion.h2
        className="text-2xl md:text-3xl font-semibold mb-6 
             bg-gradient-to-r from-sky-400 to-purple-400 
             bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>

      {/* Grid */}
      <motion.div
        className="grid md:grid-cols-2 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
      >
        {Object.entries(skills).map(([category, items]) => (
          <motion.div
            key={category}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <SpotlightCard spotlightColor="rgba(56,189,248,0.15)">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
                {category}
              </h3>

              <div className="flex flex-wrap gap-2 text-xs">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-slate-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
