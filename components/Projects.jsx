import React from "react";
import { Map, ArrowUpRight, Skull } from "lucide-react";
import { projects } from "../mock";

const Projects = () => {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center gap-4 reveal">
          <span className="font-cinzel text-[11px] uppercase tracking-[0.35em] text-[#d4af37]">Chapter IV</span>
          <span className="h-px flex-1 bg-[#d4af37]/30" />
          <Map className="w-4 h-4 text-[#d4af37]" />
        </div>
        <h2 className="mt-4 font-pirata text-5xl md:text-6xl text-[#f1e8cf] reveal">
          The <span className="text-[#b8202e]">Voyages</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[#c9c2b4] reveal">
          Every project is a chapter sailed, a storm weathered. These posters are pinned to the wall of my log.
        </p>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className="group relative bounty-paper lift overflow-hidden reveal"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="relative z-10 p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-cinzel text-[10px] uppercase tracking-[0.35em] text-[#d4af37]">
                    {p.code}
                  </span>
                  <span className="font-elite text-[10px] uppercase tracking-widest text-[#b8202e]">
                    {p.status}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Skull className="w-4 h-4 text-[#b8202e]" />
                  <span className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#c9c2b4]">
                    Wanted
                  </span>
                </div>
                <h3 className="mt-1 font-pirata text-3xl md:text-[34px] leading-tight text-[#f1e8cf]">
                  {p.title}
                </h3>

                <div className="mt-5 relative">
                  <div className="h-px bg-[#d4af37]/40" />
                  <div className="absolute -left-1 -top-1 w-2 h-2 rotate-45 bg-[#d4af37]" />
                  <div className="absolute -right-1 -top-1 w-2 h-2 rotate-45 bg-[#d4af37]" />
                </div>

                <p className="mt-5 text-[13.5px] leading-relaxed text-[#c9c2b4] font-elite">
                  {p.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tools.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 border border-[#d4af37]/30 text-[10px] font-cinzel uppercase tracking-[0.25em] text-[#d4af37]/90 bg-[#0c0612]/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-[#d4af37]/20 flex items-center justify-between">
                  <div>
                    <div className="font-cinzel text-[9px] uppercase tracking-[0.3em] text-[#8f8876]">Bounty</div>
                    <div className="font-pirata text-xl text-[#d4af37]">
                      <span className="text-[#b8202e] mr-1">{"\u20BF"}</span>
                      {p.bounty}
                    </div>
                  </div>
                  <button className="btn-ghost rounded-sm px-3 py-2 font-cinzel text-[10px] uppercase tracking-[0.3em] inline-flex items-center gap-2">
                    Read Log <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
