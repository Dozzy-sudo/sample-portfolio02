import React, { useState } from "react";
import { Github, Instagram, Mail, Send, Compass } from "lucide-react";
import { toast } from "sonner";
import { contact } from "../mock";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Fill all fields, navigator.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", message: "" });
      toast.success("Message sent \u2014 a gull carries your word across the sea.");
    }, 900);
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center gap-4 reveal">
          <span className="font-cinzel text-[11px] uppercase tracking-[0.35em] text-[#d4af37]">Chapter VI</span>
          <span className="h-px flex-1 bg-[#d4af37]/30" />
          <Compass className="w-4 h-4 text-[#d4af37] compass" />
        </div>
        <h2 className="mt-4 font-pirata text-5xl md:text-6xl text-[#f1e8cf] reveal">
          Send A <span className="text-[#b8202e]">Signal</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[#c9c2b4] reveal">
          Whether you want to collaborate, exchange logs, or simply compare compasses &mdash; the sea is wide,
          the wind is fair.
        </p>

        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          <form onSubmit={onSubmit} className="lg:col-span-7 reveal">
            <div className="p-8 rounded-sm border border-[#d4af37]/20 bg-[#0b0614]/80 backdrop-blur-sm">
              <div className="grid md:grid-cols-2 gap-5">
                <label className="block">
                  <span className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">Name</span>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-2 w-full bg-[#05030a] border border-[#d4af37]/20 focus:border-[#d4af37] outline-none px-4 py-3 text-[#e7e2d6] transition-colors"
                    placeholder="Captain..."
                  />
                </label>
                <label className="block">
                  <span className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">Email</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-2 w-full bg-[#05030a] border border-[#d4af37]/20 focus:border-[#d4af37] outline-none px-4 py-3 text-[#e7e2d6] transition-colors"
                    placeholder="you@sea.sea"
                  />
                </label>
              </div>
              <label className="block mt-5">
                <span className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">Message</span>
                <textarea
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full bg-[#05030a] border border-[#d4af37]/20 focus:border-[#d4af37] outline-none px-4 py-3 text-[#e7e2d6] resize-none transition-colors"
                  placeholder="Write your signal into the storm..."
                />
              </label>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-elite text-[11px] tracking-widest text-[#8f8876]">
                  No intercepted transmissions. Ever.
                </span>
                <button type="submit" disabled={sending} className="btn-gold rounded-md px-6 py-3 font-cinzel text-xs uppercase tracking-[0.3em] inline-flex items-center gap-2 disabled:opacity-60">
                  {sending ? "Sending..." : "Send Signal"} <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>

          <div className="lg:col-span-5 reveal">
            <div className="grid gap-4">
              <a href={contact.github} target="_blank" rel="noreferrer"
                 className="group flex items-center gap-4 p-5 rounded-sm border border-[#d4af37]/20 bg-[#0b0614]/70 lift">
                <div className="w-11 h-11 rounded-full border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] group-hover:border-[#d4af37]">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">GitHub</div>
                  <div className="font-elite text-[14px] text-[#e7e2d6]">Dozzy-sudo</div>
                </div>
              </a>
              <a href={contact.instagram} target="_blank" rel="noreferrer"
                 className="group flex items-center gap-4 p-5 rounded-sm border border-[#d4af37]/20 bg-[#0b0614]/70 lift">
                <div className="w-11 h-11 rounded-full border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] group-hover:border-[#d4af37]">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">Instagram</div>
                  <div className="font-elite text-[14px] text-[#e7e2d6]">@ay3.adi</div>
                </div>
              </a>
              <div className="group flex items-center gap-4 p-5 rounded-sm border border-[#d4af37]/20 bg-[#0b0614]/70">
                <div className="w-11 h-11 rounded-full border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">Carrier Gull</div>
                  <div className="font-elite text-[14px] text-[#e7e2d6]">{contact.email}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
