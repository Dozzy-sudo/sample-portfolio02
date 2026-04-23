import React from "react";
import { BookOpen, Scroll } from "lucide-react";
import { personal, journey, education } from "../mock";

const About = () => {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center gap-4 reveal">
          <span className="font-cinzel text-[11px] uppercase tracking-[0.35em] text-[#d4af37]">Chapter II</span>
          <span className="h-px flex-1 bg-[#d4af37]/30" />
          <BookOpen className="w-4 h-4 text-[#d4af37]" />
        </div>
        <h2 className="mt-4 font-pirata text-5xl md:text-6xl text-[#f1e8cf] reveal">
          The <span className="text-[#b8202e]">Story</span> Beneath The Tide
        </h2>

        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          {/* Narrative */}
          <div className="lg:col-span-7 reveal">
            <div className="relative p-8 md:p-10 rounded-sm bounty-paper">
              <div className="relative z-10">
                <p className="font-elite text-[15px] md:text-[16px] leading-[1.85] text-[#e7dfc7]">
                  {personal.bio}
                </p>
                <p className="mt-5 font-elite text-[15px] leading-[1.85] text-[#c9c2b4]">
                  I treat every dataset like an uncharted island &mdash; its coastline messy, its interior
                  rich with hidden patterns. I sharpen my tools, pack my instincts, and sail in. Every model
                  trained, every query optimized, every dashboard shipped is another mile closer to mastery.
                </p>
                <div className="mt-7 flex items-center gap-3">
                  <Scroll className="w-4 h-4 text-[#d4af37]" />
                  <span className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                    From the Captain&rsquo;s journal
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Journey timeline */}
          <div className="lg:col-span-5 reveal">
            <div className="relative pl-6 border-l border-[#d4af37]/30 space-y-7">
              {journey.map((j) => (
                <div key={j.chapter} className="relative">
                  <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#b8202e] shadow-[0_0_12px_2px_rgba(184,32,46,0.6)]" />
                  <div className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                    Chapter {j.chapter}
                  </div>
                  <div className="font-pirata text-2xl text-[#f1e8cf] mt-1">{j.title}</div>
                  <p className="text-[13.5px] text-[#c9c2b4] leading-relaxed mt-1">{j.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <div className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37] mb-3">
                Formal Training
              </div>
              <div className="space-y-3">
                {education.map((e, i) => (
                  <div key={i} className="p-4 rounded-sm border border-[#d4af37]/20 bg-[#0b0614]/60">
                    <div className="flex items-center justify-between">
                      <div className="font-cinzel text-sm text-[#f1e8cf]">{e.title}</div>
                      <span className="font-elite text-[11px] text-[#d4af37]">{e.period}</span>
                    </div>
                    <div className="text-[12.5px] text-[#8f8876] font-elite">{e.place}</div>
                    <p className="mt-1 text-[13px] text-[#c9c2b4]">{e.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
