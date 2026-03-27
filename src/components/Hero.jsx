import profileImg from "./../assets/sana-photo.jpg";
import { motion } from "framer-motion";
import LiquidEther from "./LiquidEther.jsx";
import resume from "./../assets/Resume_sana.pdf";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[75vh] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <LiquidEther
          colors={["#38bdf8", "#8b5cf6", "#0f172a"]}
          mouseForce={15}
          cursorSize={40}
          isViscous
          viscous={25}
          resolution={0.4}
          autoDemo
          autoSpeed={0.2}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-[75vh] flex flex-col md:flex-row items-center justify-center gap-12 px-4">
        {/* Left */}
        <div className="flex-1 text-center md:text-left overflow-hidden">
          {/* Name */}
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Sana <span className="text-accent">Parvin</span>
          </motion.h1>

          {/* Designation */}
          <motion.p
            className="text-xl md:text-2xl text-slate-200 font-semibold mb-4"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            Software Engineer
          </motion.p>

          {/* Description */}
          <motion.p
            className="text-sm md:text-lg text-slate-400 max-w-xl mx-auto md:mx-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Frontend developer focused on clean, intuitive, and high-performing
            user experiences, with a sharp eye for detail and a constant drive
            to build better, more scalable digital products.
          </motion.p>
          <motion.a
            href={resume}
            download
            className="
    inline-flex mt-6 rounded-full p-[1px]
    bg-gradient-to-r from-sky-400 to-purple-400
  "
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <span
              className="
      flex items-center gap-2
      rounded-full px-5 py-2 text-sm font-medium
      bg-slate-950 text-slate-200
      hover:bg-transparent hover:text-slate-950
      transition-all duration-300
    "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 transition-transform group-hover:translate-y-[2px]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"
                />
              </svg>
              Resume
            </span>
          </motion.a>
        </div>

        {/* Right */}
        <div className="flex-1 flex justify-center">
          <motion.div
            className="relative h-56 w-56 md:h-72 md:w-72 lg:h-80 lg:w-80"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-400/40 via-slate-900 to-purple-500/40 blur-2xl" />

            {/* Image */}
            <motion.div
              className="relative h-full w-full rounded-full border border-slate-700 bg-slate-900 overflow-hidden flex items-center justify-center shadow-[0_0_40px_rgba(56,189,248,0.35)]"
              whileHover={{
                scale: 1.08,
                rotate: 2,
              }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img
                src={profileImg}
                alt="Sana Parvin"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
