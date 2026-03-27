"use client";

import { motion } from "framer-motion";
import { Zap, X, Camera, GitBranch, Link, ArrowRight } from "lucide-react";

const services = [
  "Brand Architecture",
  "Visual Identity System",
  "Digital Experience",
  "AI Marketing",
  "Creative Studio",
  "Growth Intelligence",
];

const company = [
  { label: "About Us", href: "#about" },
  { label: "Our Process", href: "#process" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Team", href: "#team" },
  { label: "Careers", href: "#contact" },
];

const legal = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

const social = [
  { icon: X, href: "#", label: "X (Twitter)" },
  { icon: Link, href: "#", label: "LinkedIn" },
  { icon: Camera, href: "#", label: "Instagram" },
  { icon: GitBranch, href: "#", label: "GitHub" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer style={{ background: "#0E0E0E" }} className="relative overflow-hidden">
      {/* Top gradient divider */}
      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, transparent, #4F26C620, #4F26C6, #48DBCE, #4F26C620, transparent)" }}
      />

      {/* Newsletter strip */}
      <div
        className="border-b"
        style={{ borderColor: "#1F1F1F" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-heading text-lg font-bold text-[#E2E2E2] mb-1">
                Brand Intelligence, Delivered Weekly
              </p>
              <p className="text-sm text-[#8A8A8A]">
                Insights on brand strategy, market trends, and creative innovation.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 px-4 py-3 rounded-xl text-sm text-[#E2E2E2] placeholder:text-[#484554] outline-none focus:ring-1 focus:ring-[#4F26C6]"
                style={{ background: "#1F1F1F" }}
              />
              <button className="flex items-center gap-2 px-5 py-3 rounded-xl gradient-cta text-white text-sm font-semibold shadow-nebula-md hover:opacity-90 transition-opacity shrink-0">
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg gradient-cta flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-heading font-bold text-lg text-[#E2E2E2]">
                Neobrand<span className="text-[#48DBCE]">.</span>
              </span>
            </div>
            <p className="text-sm text-[#484554] leading-relaxed mb-6">
              Architecting digital identities and intelligent ecosystems for
              market-defining brands since 2018.
            </p>

            {/* Social */}
            <div className="flex gap-2">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[#484554] hover:text-[#E2E2E2] hover:bg-[#1F1F1F] transition-all"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#484554] mb-5">
              Services
            </p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => handleNav("#services")}
                    className="text-sm text-[#8A8A8A] hover:text-[#E2E2E2] transition-colors"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#484554] mb-5">
              Company
            </p>
            <ul className="space-y-3">
              {company.map((c) => (
                <li key={c.label}>
                  <button
                    onClick={() => handleNav(c.href)}
                    className="text-sm text-[#8A8A8A] hover:text-[#E2E2E2] transition-colors"
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-[#484554] mb-5">
              Get In Touch
            </p>
            <div className="space-y-3">
              <p className="text-sm text-[#8A8A8A]">hello@neobrandgroup.com</p>
              <p className="text-sm text-[#8A8A8A]">+1 (888) 426-2726</p>
              <p className="text-sm text-[#484554]">New York · London · Singapore</p>
            </div>
            <button
              onClick={() => handleNav("#contact")}
              className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-cta text-white text-sm font-semibold shadow-nebula-md hover:opacity-90 transition-opacity"
            >
              Start a Project
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: "#1F1F1F" }}
        >
          <p className="text-xs text-[#353535]">
            © {new Date().getFullYear()} Neobrand Group Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legal.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-xs text-[#353535] hover:text-[#484554] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
