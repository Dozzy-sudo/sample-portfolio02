import React, { useRef, useState } from "react";
import { Upload, Sparkles, Skull, Compass, ArrowDownRight, Anchor } from "lucide-react";
import { PROFILE_IMAGE_URL, personal } from "../mock";

const Hero = () => {
  const [img, setImg] = useState(() => {
    try { return localStorage.getItem("profile_img") || PROFILE_IMAGE_URL; } catch { return PROFILE_IMAGE_URL; }
  });
  const [isAnime, setIsAnime] = useState(false);
  const fileRef = useRef(null);

  const onUpload = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const data = reader.result;
      setImg(data);
      try { localStorage.setItem("profile_img", data); } catch {}
    };
    reader.readAsDataURL(f);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-32 overflow-hidden">
      <div className="fog" />
      <div className="max-w-7xl w-full mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left: text */}
        <div className="lg:col-span-7 reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#d4af37]/30 bg-[#0a0510]/60 backdrop-blur-sm">
            <Compass className="w-3.5 h-3.5 text-[#d4af37] compass" />
            <span className="font-cinzel text-[10px] uppercase tracking-[0.25em] text-[#d4af37]">Captain&rsquo;s Log \u2022 Entry 001</span>
          </div>
          <h1 className="mt-6 font-pirata text-6xl md:text-7xl xl:text-8xl leading-[0.95] text-[#f1e8cf]">
            {personal.name.split(" ")[0]}
            <span className="block text-[#d4af37]">{personal.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d4af37]/60" />
            <span className="font-cinzel text-xs md:text-sm uppercase tracking-[0.35em] text-[#c9c2b4]">
              {personal.tagline}
            </span>
          </div>
          <p className="mt-7 max-w-xl text-[#c9c2b4] leading-relaxed text-[15px] md:text-[16px]">
            {personal.bio}
          </p>

          <div className="mt-6 flex items-center gap-2 text-[#8f8876]">
            <Skull className="w-4 h-4 text-[#b8202e]" />
            <span className="font-elite text-[13px] tracking-wide">{personal.epithet}</span>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button onClick={() => scrollTo("projects")} className="btn-gold rounded-md px-6 py-3 font-cinzel text-xs uppercase tracking-[0.25em] inline-flex items-center gap-2">
              Chart The Voyages <ArrowDownRight className="w-4 h-4" />
            </button>
            <button onClick={() => scrollTo("bounty")} className="btn-ghost rounded-md px-6 py-3 font-cinzel text-xs uppercase tracking-[0.25em] inline-flex items-center gap-2">
              <Anchor className="w-4 h-4" /> View Bounty
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-[#8f8876] font-cinzel uppercase tracking-widest">
            <span>\u2022 {personal.location}</span>
            <span className="h-3 w-px bg-[#d4af37]/30" />
            <span>\u2022 {personal.status}</span>
          </div>
        </div>

        {/* Right: profile frame */}
        <div className="lg:col-span-5 flex items-center justify-center reveal">
          <div className="relative">
            {/* Outer glowing aura rings */}
            <div className="aura-ring slow" />
            <div className="aura-ring" />

            {/* Faint sigil behind */}
            <div className="absolute -inset-28 opacity-30 pointer-events-none">
              <svg viewBox="0 0 400 400" className="w-full h-full compass" fill="none" stroke="#d4af37" strokeWidth="0.8">
                <circle cx="200" cy="200" r="190" />
                <circle cx="200" cy="200" r="160" strokeDasharray="3 8" />
                <circle cx="200" cy="200" r="120" />
              </svg>
            </div>

            {/* Circular frame */}
            <div className="relative w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full pulse-glow overflow-hidden border-2 border-[#d4af37]/70 bg-[#05030a] group">
              <img
                src={img}
                alt={personal.name}
                className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${isAnime ? "anime-filter" : "grayscale-[0.15]"}`}
              />
              {isAnime && (
                <>
                  <div className="anime-overlay" />
                  <div className="anime-lines" />
                </>
              )}
              {/* Inner crimson inner-ring */}
              <div className="absolute inset-0 rounded-full pointer-events-none" style={{ boxShadow: "inset 0 0 60px rgba(139,10,26,0.55), inset 0 0 120px rgba(74,26,92,0.4)" }} />
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                onClick={() => fileRef.current?.click()}
                className="btn-ghost rounded-md px-3 py-2 font-cinzel text-[10px] uppercase tracking-widest inline-flex items-center gap-2"
              >
                <Upload className="w-3.5 h-3.5" /> Upload
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onUpload} />

              <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-[#d4af37]/30 bg-[#0a0510]/70">
                <span className={`font-cinzel text-[10px] uppercase tracking-widest ${!isAnime ? "text-[#d4af37]" : "text-[#6b5a3a]"}`}>Real</span>
                <button
                  onClick={() => setIsAnime((a) => !a)}
                  className={`relative w-10 h-5 rounded-full border transition-colors ${isAnime ? "border-[#b8202e] bg-[#1a0408]" : "border-[#d4af37]/40 bg-[#0a0510]"}`}
                  aria-label="Toggle anime avatar"
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${isAnime ? "left-[22px] bg-[#b8202e]" : "left-0.5 bg-[#d4af37]"}`}
                  />
                </button>
                <span className={`font-cinzel text-[10px] uppercase tracking-widest inline-flex items-center gap-1 ${isAnime ? "text-[#b8202e]" : "text-[#6b5a3a]"}`}>
                  <Sparkles className="w-3 h-3" /> Anime
                </span>
              </div>
            </div>

            <p className="mt-3 text-center font-elite text-[11px] tracking-wider text-[#8f8876]">
              &mdash; The Data Voyager &mdash;
            </p>
          </div>
        </div>
      </div>

      {/* Ocean waves at bottom */}
      <div className="waves">
        <div className="wave" />
        <div className="wave w2" />
        <div className="wave w3" />
      </div>
    </section>
  );
};

export default Hero;
