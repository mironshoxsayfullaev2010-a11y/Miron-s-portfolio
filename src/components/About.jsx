import React from "react";

const stats = [
  { num: "15", label: "years old" },
  { num: "9", label: "technologies learned" },
  { num: "3+", label: "real projects shipped" },
  { num: "1", label: "internship completed" },
];

function About() {
  return (
    <div
      id="about"
      className="px-12 py-24 max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-16 items-start"
    >
      <div>
        <div className="flex items-center gap-4 font-mono text-xs text-violet-500 uppercase tracking-[0.15em] mb-10">
          about
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <div className="font-mono text-sm text-slate-500 leading-8 space-y-4">
          <p>
            I'm{" "}
            <span className="text-white font-bold">Mironshoh Sayfullayev</span>,
            a frontend developer from Tashkent, Uzbekistan.
          </p>
          <p>
            Born <span className="text-white font-bold">23.09.2010</span>. Yeah
            — I started early. By the time most people finish school, I already
            shipped real projects.
          </p>
          <p>
            Recently completed my internship at{" "}
            <span className="text-white font-bold">Coddycamp</span> where I
            built real apps and learned production-level frontend.
          </p>
          <p>
            I build fast, clean, and accessible UIs. Still learning — always
            building.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="p-5 border border-white/10 rounded-xl bg-white/5"
          >
            <div className="text-3xl font-extrabold text-cyan-400">{s.num}</div>
            <div className="font-mono text-xs text-slate-500 mt-1">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
