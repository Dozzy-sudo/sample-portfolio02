import React, { useState } from "react";
import { Skull, Crown, Flag } from "lucide-react";
import { PROFILE_IMAGE_URL, personal } from "../mock";

const BountyPoster = () => {
  const [img] = useState(() => {
    try { return localStorage.getItem("profile_img") || PROFILE_IMAGE_URL; } catch { return PROFILE_IMAGE_URL; }
  });

  return (
    <section id="bounty" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center gap-4 reveal">
          <span className="font-cinzel text-[11px] uppercase tracking-[0.35em] text-[#d4af37]">Chapter V</span>
          <span className="h-px flex-1 bg-[#d4af37]/30" />
          <Flag className="w-4 h-4 text-[#d4af37]" />
        </div>
        <h2 className="mt-4 font-pirata text-5xl md:text-6xl text-[#f1e8cf] reveal">
          The <span className="text-[#b8202e]">Bounty</span> Poster
        </h2>

        <div className="mt-14 grid lg:grid-cols-12 gap-10 items-center">
          {/* Poster */}
          <div className="lg:col-span-7 flex justify-center reveal">
            <div className="relative w-full max-w-[460px] group">
              {/* Torn tape */}
              <div className="absolute -top-5 left-8 w-24 h-6 bg-[#3a2a0f]/80 rotate-[-6deg] border border-[#d4af37]/20 opacity-80" />
              <div className="absolute -top-4 right-10 w-20 h-6 bg-[#3a2a0f]/80 rotate-[7deg] border border-[#d4af37]/20 opacity-70" />

              <div className="bounty-paper p-6 md:p-8 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
                <div className="relative z-10">
                  {/* Wanted */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-3">
                      <Skull className="w-6 h-6 text-[#b8202e]" />
                      <span className="font-pirata text-5xl md:text-6xl tracking-[0.08em] text-[#f1e8cf] drop-shadow-[0_0_14px_rgba(139,10,26,0.5)]">
                        WANTED
                      </span>
                      <Skull className="w-6 h-6 text-[#b8202e]" />
                    </div>
                    <div className="mt-1 font-cinzel text-[11px] uppercase tracking-[0.4em] text-[#d4af37]">
                      Dead or Alive
                    </div>
                  </div>

                  {/* Photo */}
                  <div className="mt-6 relative border-4 border-[#3a2a0f]/80 bg-[#05030a] shadow-[inset_0_0_30px_rgba(0,0,0,0.7)]">
                    <img
                      src={img}
                      alt="Wanted"
                      className="w-full h-[360px] object-cover sepia-[0.4] contrast-[1.15] brightness-[0.9] transition-all duration-500 group-hover:sepia-[0.15] group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
                    <div className="absolute inset-0 pointer-events-none opacity-50 mix-blend-overlay"
                         style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0 1px, transparent 1px 3px)" }} />
                  </div>

                  {/* Name */}
                  <div className="mt-5 text-center">
                    <div className="font-pirata text-4xl md:text-5xl tracking-wide text-[#f1e8cf]">
                      {personal.name.toUpperCase()}
                    </div>
                    <div className="mt-1 font-elite text-[12px] tracking-widest text-[#b8202e]">
                      {personal.epithet}
                    </div>
                  </div>

                  {/* Bounty */}
                  <div className="mt-5 pt-4 border-t-2 border-dashed border-[#d4af37]/40 text-center">
                    <div className="font-cinzel text-[10px] uppercase tracking-[0.35em] text-[#8f8876]">Bounty</div>
                    <div className="mt-1 font-pirata text-4xl md:text-5xl text-[#d4af37] drop-shadow-[0_0_12px_rgba(212,175,55,0.35)]">
                      <span className="text-[#b8202e] mr-1">{"\u20BF"}</span>
                      {personal.bountyAmount}
                    </div>
                    <div className="mt-1 font-elite text-[11px] tracking-[0.3em] text-[#c9c2b4]">BERRIES</div>
                  </div>

                  {/* Footer */}
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[#8f8876]">
                      <Crown className="w-4 h-4 text-[#d4af37]" />
                      <span className="font-cinzel text-[9px] uppercase tracking-[0.3em]">World Gov.</span>
                    </div>
                    <div className="w-16 h-16 rounded-full border border-[#b8202e]/60 flex items-center justify-center text-[#b8202e] rotate-[-12deg] opacity-70">
                      <span className="font-pirata text-[10px] tracking-widest">MARINE SEAL</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lore */}
          <div className="lg:col-span-5 reveal">
            <div className="font-cinzel text-[11px] uppercase tracking-[0.35em] text-[#d4af37]">Marine Intelligence</div>
            <h3 className="mt-2 font-pirata text-4xl text-[#f1e8cf]">{personal.codename}</h3>
            <p className="mt-5 text-[#c9c2b4] leading-relaxed">
              Reported sailing across unstructured datasets, wielding Python and SQL with quiet precision.
              Known to uncover patterns thought buried. Approach only if you bring clean data &mdash; noise
              is immediately exposed.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3 text-[#e7dfc7]"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d4af37]" /> Last spotted: building dashboards from scattered sales logs.</li>
              <li className="flex items-start gap-3 text-[#e7dfc7]"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d4af37]" /> Alias: <span className="text-[#b8202e]">&ldquo;The Silent Analyst&rdquo;</span></li>
              <li className="flex items-start gap-3 text-[#e7dfc7]"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d4af37]" /> Weakness: will stop everything for a good dataset.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BountyPoster;
