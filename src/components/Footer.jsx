import React from "react";

function Footer() {
  return (
    <footer className="border-t border-white/10 px-12 py-6 flex justify-between items-center font-mono text-xs text-slate-500">
      <span>© 2026 Mironshoh Sayfullayev / Helped by Claude.AI</span>
      <div className="flex gap-6">
        <a
          href="https://github.com/mironshoxsayfullaev2010-a11y"
          className="hover:text-cyan-400 transition-colors"
        >
          GitHub
        </a>
        <a href="#" className="hover:text-cyan-400 transition-colors">
          Telegram
        </a>
        <a href="#" className="hover:text-cyan-400 transition-colors">
          Phone number:+998 95 616 70 74
        </a>
      </div>
    </footer>
  );
}

export default Footer;
