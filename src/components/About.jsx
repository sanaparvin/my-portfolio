import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-16 border-t border-slate-900">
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
        About me
      </motion.h2>

      <div className="grid md:grid-cols-[2fr,1fr] gap-10 items-start">
        {/* Paragraph */}
        <motion.p
          className="text-sm md:text-base text-slate-300 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          I’m a frontend developer who enjoys turning ideas into simple,
          intuitive, and smooth user experiences. I like building interfaces
          that don’t just look good, but also feel easy and natural to use. I’m
          especially interested in the balance between design and logic, where
          small details can really change how a product feels. I care about
          writing clean, easy-to-understand code and building things in a way
          that can grow over time without becoming messy. I enjoy refining
          layouts, improving performance, and simplifying user flows—basically
          making things work better and feel better. I’m always learning and
          trying to improve how I build. For me, it’s not just about adding
          features, but about creating experiences that feel thoughtful,
          reliable, and genuinely enjoyable to use.
        </motion.p>

        {/* Right side details */}
        <motion.div
          className="space-y-2 text-sm text-slate-300"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {[
            { label: "Location", value: "Bengaluru, India" },
            { label: "Current role", value: "Software Engineer" },
            { label: "Company", value: "Tarento Technologies" },
            {
              label: "Focus areas",
              value: "Frontend, Flutter, React, AI integrations",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="flex justify-between border-b border-slate-800 pb-1"
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              <span>{item.label}</span>
              <span className="text-slate-100 text-right">{item.value}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
