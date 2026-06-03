import React from "react";

const stack = [
  { icon: "📄", name: "HTML5" },
  { icon: "🎨", name: "CSS3" },
  { icon: "⚡", name: "JavaScript" },
  { icon: "⚛️", name: "React" },
  { icon: "▲", name: "Next.js" },
  { icon: "💨", name: "Tailwind" },
  { icon: "🔷", name: "TypeScript" },
  { icon: "🔌", name: "REST API" },
  { icon: "📦", name: "Git" },
];

function Skills() {
  return (
    <div id="skills" className="px-12 py-24 max-w-4xl">
      <div className="flex items-center gap-4 font-mono text-xs text-violet-500 uppercase tracking-[0.15em] mb-12">
        tech stack
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {stack.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center gap-2 p-4 border border-white/10 rounded-xl bg-white/5 hover:border-violet-500 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(124,58,237,0.15)] transition-all cursor-default"
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-mono text-xs text-slate-400">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
