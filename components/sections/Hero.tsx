"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Shield, Cpu } from "lucide-react";

const floatingBadges = [
  { icon: TrendingUp, label: "Growth Analytics", color: "#48DBCE", delay: 0 },
  { icon: Shield, label: "Brand Protection", color: "#4F26C6", delay: 0.4 },
  { icon: Cpu, label: "AI-Powered", color: "#48DBCE", delay: 0.8 },
];

const clients = [
  "Axiom Labs", "Vertex Corp", "NovaTech", "Stratum AI",
  "Celeste Group", "Orbital Media", "Axiom Labs", "Vertex Corp",
  "NovaTech", "Stratum AI", "Celeste Group", "Orbital Media",
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#131313" }}
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{
            y,
            background:
              "radial-gradient(ellipse at center, rgba(79,38,198,0.18) 0%, transparent 70%)",
          }}
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full"
        />
        <motion.div
          style={{
            y,
            background:
              "radial-gradient(ellipse at center, rgba(87,27,193,0.12) 0%, transparent 70%)",
          }}
          className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full"
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(72,219,206,0.04) 0%, transparent 70%)",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(228,228,228,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(228,228,228,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center pt-24 pb-16"
      >
        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass ghost-border"
        >
          <span className="w-2 h-2 rounded-full bg-[#48DBCE] animate-pulse-glow" />
          <span className="text-xs font-mono text-[#48DBCE] tracking-widest uppercase">
            Next-Gen Brand Architecture
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#48DBCE]" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
          style={{ color: "#E2E2E2" }}
        >
          We Build Brands
          <br />
          That{" "}
          <span className="gradient-text">Think.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-[#8A8A8A] leading-relaxed mb-10"
        >
          Neobrand Group architects digital identities, engineers compelling narratives,
          and builds the intelligent ecosystems that power market-defining growth.
        </motion.p>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <button
            onClick={() => handleNav("#contact")}
            className="group flex items-center gap-2 px-7 py-4 rounded-xl gradient-cta text-white font-semibold text-base shadow-nebula-lg hover:opacity-90 hover:-translate-y-1 transition-all duration-300"
          >
            Start Your Transformation
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => handleNav("#case-studies")}
            className="group flex items-center gap-2 px-7 py-4 rounded-xl glass ghost-border text-[#E2E2E2] font-semibold text-base hover:bg-[#1F1F1F] hover:-translate-y-1 transition-all duration-300"
          >
            <Play className="w-4 h-4 text-[#48DBCE]" />
            View Our Work
          </button>
        </motion.div>

        {/* Floating Badges */}
        <div className="hidden lg:flex items-center justify-center gap-6 mb-20">
          {floatingBadges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + badge.delay }}
              className="animate-float flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass ghost-border shadow-nebula"
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <badge.icon
                className="w-4 h-4"
                style={{ color: badge.color }}
              />
              <span className="text-sm font-medium text-[#E2E2E2]">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-3 gap-8 max-w-lg mx-auto mb-16"
        >
          {[
            { value: "200+", label: "Brands Built" },
            { value: "98%", label: "Client Retention" },
            { value: "12x", label: "Avg. Growth" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl font-bold gradient-text">
                {stat.value}
              </p>
              <p className="text-xs text-[#8A8A8A] mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Marquee client strip */}
      <div className="absolute bottom-0 left-0 right-0 py-5 border-t border-white/5 overflow-hidden">
        <div className="flex items-center gap-12 animate-marquee whitespace-nowrap">
          {clients.map((client, i) => (
            <span
              key={`${client}-${i}`}
              className="text-sm font-heading font-semibold text-[#353535] tracking-widest uppercase shrink-0"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
