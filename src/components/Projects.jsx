import React from "react";

const projects = [
  {
    num: "01",
    title: "Avtosalon — Car Catalog",
    desc: "// modern car catalog with filtering and detail pages\n// built with Next.js, deployed on Vercel",
    tags: ["Next.js", "Tailwind", "Vercel"],
    link: "https://avtosalon-next-js.vercel.app/",
  },
  {
    num: "02",
    title: "Task Manager App",
    desc: "// full-featured task manager with add, delete, complete\n// built with React + useState",
    tags: ["React", "JavaScript", "Tailwind"],
    link: "https://task-meneger.vercel.app/",
  },
  {
    num: "03",
    title: "Comfy Store",
    desc: "// e-commerce style UI with product listing and cart\n// built with React, clean modern design",
    tags: ["React", "JavaScript", "CSS"],
    link: "https://comfy-delta.vercel.app/",
  },
];

function Projects() {
  return (
    <div id="projects" className="px-12 py-24 max-w-4xl">
      <div className="flex items-center gap-4 font-mono text-xs text-violet-500 uppercase tracking-[0.15em] mb-12">
        projects
        <div className="flex-1 h-px bg-white/10" />
      </div>
      <div className="flex flex-col gap-6">
        {projects.map((p) => (
          <a
            key={p.num}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative p-8 border border-white/10 rounded-2xl bg-white/5 hover:border-violet-500 hover:-translate-y-1 transition-all group overflow-hidden block"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="font-mono text-xs text-violet-500 mb-3">
              {p.num} /
            </div>
            <h3 className="text-xl font-bold mb-3">{p.title}</h3>
            <p className="font-mono text-sm text-slate-500 leading-6 mb-6 whitespace-pre-line">
              {p.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full font-mono text-xs bg-violet-500/10 text-violet-400 border border-violet-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="absolute top-8 right-8 font-mono text-xs text-slate-600 group-hover:text-violet-400 transition-colors">
              visit →
            </div>
          </a>
        ))}
        <div className="p-8 border border-dashed border-white/10 rounded-2xl">
          <div className="font-mono text-xs text-slate-600 mb-2">// note</div>
          <p className="font-mono text-sm text-slate-500 leading-7">
            I've built many more React projects during my learning journey —{" "}
            <span className="text-slate-300">
              unfortunately lost access to my old GitHub account
            </span>{" "}
            and can't recover them. These three above are my most recent and
            best work.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Projects;
