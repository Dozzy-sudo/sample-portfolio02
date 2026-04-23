import React from "react";
import { Anchor, Compass, Github, Instagram } from "lucide-react";
import { contact } from "../mock";

const Footer = () => {
  return (
    <footer className="relative z-10 mt-20 border-t border-[#d4af37]/15 bg-[#05030a]/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-[#d4af37] compass" />
              <span className="font-pirata text-2xl text-[#f1e8cf]">Aditya Biswas</span>
            </div>
            <p className="mt-3 text-sm text-[#8f8876] max-w-xs">
              A voyage through data, shipped one insight at a time. May the winds always be at your back.
            </p>
          </div>
          <div>
            <div className="font-cinzel text-[10px] uppercase tracking-[0.35em] text-[#d4af37]">Nav</div>
            <ul className="mt-3 space-y-2 text-sm text-[#c9c2b4]">
              <li><a href="#home" className="hover:text-[#f6d98b] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#f6d98b] transition-colors">About</a></li>
              <li><a href="#projects" className="hover:text-[#f6d98b] transition-colors">Voyages</a></li>
              <li><a href="#bounty" className="hover:text-[#f6d98b] transition-colors">Bounty</a></li>
            </ul>
          </div>
          <div>
            <div className="font-cinzel text-[10px] uppercase tracking-[0.35em] text-[#d4af37]">Hail</div>
            <div className="mt-3 flex items-center gap-3">
              <a href={contact.github} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href={contact.instagram} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <span className="ml-2 flex items-center gap-1 text-[11px] font-cinzel uppercase tracking-widest text-[#6b5a3a]">
                <Anchor className="w-3.5 h-3.5" /> East Blue
              </span>
            </div>
          </div>
        </div>
        <div className="divider-sea mt-10" />
        <div className="mt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#6b5a3a] font-elite tracking-wider">
          <span>&copy; {new Date().getFullYear()} Aditya Biswas &middot; Data Voyager</span>
          <span>Set sail. Stay curious. Chart the unknown.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
