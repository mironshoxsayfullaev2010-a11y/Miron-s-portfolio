import React from "react";

function Hero() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-12 pt-32 pb-16 max-w-4xl">
      <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 border border-cyan-400/20 rounded-full px-4 py-1.5 w-fit mb-8">
        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
        available for work
      </div>

      <h1 className="text-[clamp(2.8rem,6vw,5.5rem)] font-extrabold leading-[1.05] mb-6">
        Hi, I'm
        <br />
        <span className="bg-gradient-to-br from-violet-500 to-cyan-400 bg-clip-text text-transparent">
          Mironshoh
        </span>
        <br />
        Sayfullayev
      </h1>

      <p className="font-mono text-sm text-slate-500 max-w-xl leading-7 mb-10">
        // frontend developer
        <br />
        // building interfaces with React, Next.js & TypeScript
        <br />
        // coddycamp intern → junior dev
      </p>

      <div className="flex gap-4 flex-wrap">
        <a
          href="#projects"
          className="px-7 py-3 bg-violet-600 hover:bg-violet-700 text-white font-mono text-sm font-bold rounded-lg transition-all hover:-translate-y-0.5"
        >
          view my work →
        </a>
        <a
          href="#about"
          className="px-7 py-3 border border-white/10 hover:border-violet-500 hover:text-violet-400 text-white font-mono text-sm font-bold rounded-lg transition-all hover:-translate-y-0.5"
        >
          about me
        </a>
      </div>

      <div className="flex items-center gap-3 mt-16 font-mono text-xs text-slate-600">
        <div className="w-10 h-px bg-slate-600" />
        scroll
      </div>
    </div>
  );
}

export default Hero;
