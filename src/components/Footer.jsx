const Footer = () => (
  <footer className="border-t border-slate-900 mt-10">
    <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
      <p>© {new Date().getFullYear()} Sana Parvin. All rights reserved.</p>
      <p>Built with React, Vite, and Tailwind CSS.</p>
    </div>
  </footer>
);

export default Footer;
