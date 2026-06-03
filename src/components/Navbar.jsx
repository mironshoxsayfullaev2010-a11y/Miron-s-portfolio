import React from "react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-12 py-5 border-b border-white/10 bg-[#0a0a0f]/85 backdrop-blur-md">
      <span className="font-mono text-sm text-cyan-400 tracking-widest">
        miron
      </span>
      <div className="flex gap-8">
        <a
          href="#skills"
          className="font-mono text-sm text-slate-500 hover:text-white transition-colors"
        >
          skills
        </a>
        <a
          href="#projects"
          className="font-mono text-sm text-slate-500 hover:text-white transition-colors"
        >
          projects
        </a>
        <a
          href="#about"
          className="font-mono text-sm text-slate-500 hover:text-white transition-colors"
        >
          about
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
