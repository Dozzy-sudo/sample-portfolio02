import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import OceanBackground from "../components/OceanBackground";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import BountyPoster from "../components/BountyPoster";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Portfolio = () => {
  const [pirateMode, setPirateMode] = useState(() => {
    try {
      return localStorage.getItem("pirateMode") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("pirateMode", pirateMode ? "1" : "0");
    } catch {}
  }, [pirateMode]);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`relative ${pirateMode ? "pirate-mode" : ""}`}>
      <OceanBackground pirateMode={pirateMode} />
      <Header pirateMode={pirateMode} setPirateMode={setPirateMode} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <BountyPoster />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
