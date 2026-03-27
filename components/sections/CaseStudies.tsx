"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const cases = [
  {
    id: 1,
    client: "Axiom Labs",
    category: "Brand Architecture + Digital",
    title: "Redefining the Enterprise AI Category",
    description:
      "Axiom Labs was a technical powerhouse with zero market presence. We rebuilt their brand from the ground up—repositioning them as the 'intelligent infrastructure' leader, launching a new visual system, and engineering a product marketing engine that drove 400% inbound growth in 8 months.",
    results: [
      { metric: "400%", label: "Inbound Growth" },
      { metric: "$40M", label: "Series B Raised" },
      { metric: "3x", label: "Pipeline Velocity" },
    ],
    tags: ["Brand Strategy", "Identity", "Web Platform"],
    color: "#4F26C6",
    bgAccent: "rgba(79,38,198,0.06)",
  },
  {
    id: 2,
    client: "Celeste Group",
    category: "Visual Identity + Content Studio",
    title: "From Startup to Category Icon",
    description:
      "A pre-revenue fintech challenger needed to look and sound like a market leader. We created a complete brand universe—visual identity, voice, editorial content strategy, and a PR-worthy launch campaign that put Celeste in TechCrunch, Forbes, and Fast Company in the first quarter.",
    results: [
      { metric: "250K", label: "Launch Day Signups" },
      { metric: "18", label: "Press Features" },
      { metric: "92%", label: "Brand Recall Score" },
    ],
    tags: ["Visual Identity", "Content Strategy", "PR"],
    color: "#48DBCE",
    bgAccent: "rgba(72,219,206,0.04)",
  },
  {
    id: 3,
    client: "NovaTech Industries",
    category: "AI Marketing + Growth Intelligence",
    title: "Intelligent Growth at Industrial Scale",
    description:
      "NovaTech needed to transition from a B2B hardware company to a software-led brand without alienating existing customers. Our AI marketing layer personalized messaging across 14 audience segments simultaneously, reducing CAC by 60% while doubling conversion rates.",
    results: [
      { metric: "60%", label: "CAC Reduction" },
      { metric: "2x", label: "Conversion Rate" },
      { metric: "$120M", label: "Revenue Attributed" },
    ],
    tags: ["AI Marketing", "Analytics", "Brand Transition"],
    color: "#4F26C6",
    bgAccent: "rgba(79,38,198,0.06)",
  },
  {
    id: 4,
    client: "Orbital Media",
    category: "Creative Studio + Digital Experience",
    title: "A Media Brand That Moves at the Speed of Culture",
    description:
      "Orbital needed a content engine that could produce at the volume of a major publisher while maintaining editorial standards. We designed their creative system, trained their team, and built AI-assisted workflows that 10x'd their output without sacrificing quality.",
    results: [
      { metric: "10x", label: "Content Output" },
      { metric: "5M", label: "Monthly Readers" },
      { metric: "340%", label: "Ad Revenue Growth" },
    ],
    tags: ["Content Studio", "Digital Platform", "AI Workflows"],
    color: "#48DBCE",
    bgAccent: "rgba(72,219,206,0.04)",
  },
];

export default function CaseStudies() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + cases.length) % cases.length);
  };

  const activeCase = cases[current];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  return (
    <section
      id="case-studies"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "#1B1B1B" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-mono tracking-widest uppercase text-[#48DBCE] mb-4"
            >
              Selected Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold text-[#E2E2E2] leading-tight"
            >
              Results That
              <br />
              <span className="gradient-text">Speak Volumes</span>
            </motion.h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => paginate(-1)}
              className="w-12 h-12 rounded-xl bg-[#1F1F1F] ghost-border flex items-center justify-center text-[#8A8A8A] hover:text-[#E2E2E2] hover:bg-[#292929] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-mono text-sm text-[#484554]">
              {String(current + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}
            </span>
            <button
              onClick={() => paginate(1)}
              className="w-12 h-12 rounded-xl bg-[#1F1F1F] ghost-border flex items-center justify-center text-[#8A8A8A] hover:text-[#E2E2E2] hover:bg-[#292929] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Carousel */}
        <div className="relative overflow-hidden rounded-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-8 lg:p-12 ghost-border relative overflow-hidden"
              style={{ background: "#1F1F1F" }}
            >
              {/* Background accent */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: activeCase.bgAccent }}
              />
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${activeCase.color}, transparent)`,
                }}
              />

              <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-16">
                {/* Left */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span
                      className="text-xs font-mono tracking-widest uppercase px-2.5 py-1 rounded-full"
                      style={{
                        background: `${activeCase.color}15`,
                        color: activeCase.color,
                      }}
                    >
                      {activeCase.category}
                    </span>
                  </div>

                  <p className="text-xs font-mono text-[#484554] mb-2 tracking-widest uppercase">
                    {activeCase.client}
                  </p>
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-[#E2E2E2] mb-6 leading-tight">
                    {activeCase.title}
                  </h3>
                  <p className="text-[#8A8A8A] leading-relaxed mb-8">
                    {activeCase.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {activeCase.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1.5 rounded-full bg-[#131313] text-[#484554]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="group flex items-center gap-2 text-sm font-semibold"
                    style={{ color: activeCase.color }}>
                    View Full Case Study
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Right: Results */}
                <div className="flex flex-col gap-5">
                  <p className="text-xs font-mono tracking-widest uppercase text-[#484554] mb-2">
                    Key Results
                  </p>
                  {activeCase.results.map((r, i) => (
                    <motion.div
                      key={r.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-5 p-5 rounded-xl"
                      style={{ background: "#131313" }}
                    >
                      <p
                        className="font-heading text-3xl font-bold shrink-0"
                        style={{ color: activeCase.color }}
                      >
                        {r.metric}
                      </p>
                      <div className="h-8 w-px bg-[#1F1F1F]" />
                      <p className="text-sm text-[#8A8A8A]">{r.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {cases.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-[#4F26C6]" : "w-1.5 bg-[#353535]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
