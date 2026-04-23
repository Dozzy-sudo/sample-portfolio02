import React from "react";
import { Swords, Sparkles } from "lucide-react";
import { Progress } from "./ui/progress";
import { skills } from "../mock";

const Skills = () => {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center gap-4 reveal">
          <span className="font-cinzel text-[11px] uppercase tracking-[0.35em] text-[#d4af37]">Chapter III</span>
          <span className="h-px flex-1 bg-[#d4af37]/30" />
          <Swords className="w-4 h-4 text-[#d4af37]" />
        </div>
        <h2 className="mt-4 font-pirata text-5xl md:text-6xl text-[#f1e8cf] reveal">
          The <span className="text-[#b8202e]">Arsenal</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[#c9c2b4] reveal">
          Four weapons sharpened through countless battles with messy data &mdash; each one carrying its own
          haki, its own rhythm, its own scar.
        </p>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {skills.map((s, i) => (
            <div
              key={s.name}
              className="relative p-6 md:p-7 rounded-sm border border-[#d4af37]/20 bg-[#0b0614]/70 lift reveal"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute -top-3 left-6 px-2 py-0.5 bg-[#05030a] border border-[#d4af37]/40">
                <span className="font-cinzel text-[9px] uppercase tracking-[0.3em] text-[#d4af37]">
                  {s.hakiTier}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="font-pirata text-3xl text-[#f1e8cf]">{s.name}</div>
                <div className="font-elite text-[#d4af37]">{s.level}%</div>
              </div>
              <p className="mt-1 text-[13px] text-[#8f8876] font-elite">{s.note}</p>

              <div className="mt-5 relative">
                <Progress value={s.level} className="h-1.5 bg-[#1a0a26]" />
                <div
                  className="absolute inset-y-0 left-0 h-1.5 rounded-full pointer-events-none"
                  style={{
                    width: `${s.level}%`,
                    background: "linear-gradient(90deg,#4a1a5c,#8b0a1a 60%,#d4af37)",
                    boxShadow: "0 0 16px rgba(212,175,55,0.35)",
                  }}
                />
              </div>

              <div className="mt-5 flex items-center gap-2 text-[11px] font-cinzel uppercase tracking-[0.25em] text-[#6b5a3a]">
                <Sparkles className="w-3 h-3 text-[#d4af37]" />
                Forged through practice
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
