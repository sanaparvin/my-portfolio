const sections = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
];

const Navbar = () => (
  <header className="sticky top-0 z-50">
    <nav
      className="
        max-w-6xl mx-auto mt-3 px-4 py-2
        rounded-full border border-slate-800/70
        bg-slate-950/70 backdrop-blur-xl
        shadow-[0_0_35px_rgba(15,23,42,0.85)]
        flex items-center justify-between
      "
    >
      {/* Name */}
      <a
        href="#home"
        className="text-sm md:text-base font-semibold tracking-tight text-slate-50"
      >
        <span className="bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
          Sana Parvin
        </span>
      </a>

      {/* Links */}
      <div className="hidden md:flex gap-6 text-xs md:text-sm">
        {sections.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="
    relative group capitalize text-slate-300
    transition-colors duration-300 hover:text-white
  "
          >
            {id}

            {/* underline */}
            <span
              className="
      absolute left-0 -bottom-1 h-[2px] w-0
      bg-gradient-to-r from-sky-400 to-purple-400
      transition-all duration-300 group-hover:w-full
    "
            />

            {/* glow */}
            <span
              className="
      absolute inset-0 rounded-md opacity-0
      group-hover:opacity-100 transition duration-300
      bg-gradient-to-r from-sky-400/10 to-purple-400/10 blur-md
    "
            />
          </a>
        ))}
      </div>

      {/* Contact */}
      <a
        href="#contact"
        className="
          hidden md:inline-flex items-center text-xs md:text-sm font-medium
          rounded-full px-[1px] py-[1px]
          bg-gradient-to-r from-sky-400 to-purple-400
        "
      >
        <span
          className="
            flex items-center gap-1 rounded-full
            bg-slate-950 px-4 py-1.5 text-slate-100
            hover:bg-transparent hover:text-slate-950
            transition-colors
          "
        >
          Let&apos;s connect
        </span>
      </a>
    </nav>
  </header>
);

export default Navbar;
