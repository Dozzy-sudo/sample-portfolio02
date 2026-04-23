import React, { useEffect, useState } from "react";
import { Compass, Skull, Flame, Moon } from "lucide-react";
import { Switch } from "./ui/switch";

const NAV = [
  { id: "home", label: "I \u00B7 Home" },
  { id: "about", label: "II \u00B7 About" },
  { id: "skills", label: "III \u00B7 Arsenal" },
  { id: "projects", label: "IV \u00B7 Voyages" },
  { id: "bounty", label: "V \u00B7 Bounty" },
  { id: "contact", label: "VI \u00B7 Hail" },
];

const Header = ({ pirateMode, setPirateMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 140 && r.bottom >= 140) { setActive(n.id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "backdrop-blur-md bg-[#05030a]/80 border-b border-[#d4af37]/15" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <button onClick={() => go("home")} className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-full border border-[#d4af37]/60 flex items-center justify-center bg-[#0a0510] group-hover:border-[#d4af37] transition-colors">
            <Compass className="w-5 h-5 text-[#d4af37] compass" />
          </div>
          <div className="flex flex-col leading-tight text-left">
            <span className="font-pirata text-xl tracking-wider text-[#f6d98b]">Aditya Biswas</span>
            <span className="font-cinzel text-[10px] uppercase text-[#d4af37]/70">Captain&rsquo;s Log</span>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className={`font-cinzel text-[11px] uppercase tracking-[0.2em] transition-colors ${
                active === n.id ? "text-[#d4af37]" : "text-[#c9c2b4] hover:text-[#f6d98b]"
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#8b0a1a]/50 bg-[#120409]">
            <Flame className={`w-4 h-4 ${pirateMode ? "text-[#b8202e]" : "text-[#6b5a3a]"}`} />
            <span className="font-cinzel text-[10px] uppercase tracking-widest text-[#c9c2b4]">Pirate Mode</span>
            <Switch checked={pirateMode} onCheckedChange={setPirateMode} />
          </div>
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden btn-ghost rounded-md px-3 py-2 font-cinzel text-xs uppercase"
            aria-label="Toggle menu"
          >
            <Skull className="w-4 h-4" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#d4af37]/10 bg-[#05030a]/95 backdrop-blur-md">
          <div className="px-6 py-4 grid gap-3">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="text-left font-cinzel text-sm uppercase tracking-widest text-[#c9c2b4] hover:text-[#d4af37]"
              >
                {n.label}
              </button>
            ))}
            <div className="flex items-center justify-between pt-2 border-t border-[#d4af37]/10">
              <span className="font-cinzel text-[10px] uppercase tracking-widest text-[#c9c2b4] flex items-center gap-2">
                <Moon className="w-4 h-4 text-[#d4af37]" /> Pirate Mode
              </span>
              <Switch checked={pirateMode} onCheckedChange={setPirateMode} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
