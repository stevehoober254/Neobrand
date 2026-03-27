"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Lightbulb, Rocket, BarChart3 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Intelligence Audit",
    subtitle: "Weeks 1–2",
    description:
      "We conduct a deep-dive intelligence audit spanning your competitive landscape, audience psychographics, cultural currents, and internal brand perception. No assumption goes unchallenged.",
    deliverables: ["Market Positioning Map", "Audience Persona Atlas", "Competitive Gap Analysis"],
    color: "#4F26C6",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategy Architecture",
    subtitle: "Weeks 3–4",
    description:
      "Insights crystallize into strategy. We define your brand's north star, narrative framework, and go-to-market architecture—a blueprint that every team member can rally around.",
    deliverables: ["Brand Strategy Document", "Messaging Hierarchy", "Channel Strategy"],
    color: "#48DBCE",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Creative Execution",
    subtitle: "Weeks 5–10",
    description:
      "Strategy becomes substance. Our multidisciplinary studio produces all creative assets—identity systems, digital platforms, content libraries—with exacting craft and coherence.",
    deliverables: ["Visual Identity System", "Digital Platform", "Content Suite"],
    color: "#4F26C6",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Growth Intelligence",
    subtitle: "Ongoing",
    description:
      "We don't disappear at launch. Our analytics layer monitors brand performance continuously, feeding real-time intelligence back into strategy for compounding returns.",
    deliverables: ["Performance Dashboard", "Monthly Intelligence Reports", "Strategic Reviews"],
    color: "#48DBCE",
  },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id="process"
      ref={ref}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "#131313" }}
    >
      {/* Background accents */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-3/4 pointer-events-none"
        style={{ background: "linear-gradient(180deg, transparent, #4F26C620, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest uppercase text-[#48DBCE] mb-4"
          >
            How We Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-[#E2E2E2] leading-tight mb-5"
          >
            A Process Built for
            <br />
            <span className="gradient-text">Uncommon Outcomes</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#8A8A8A] text-lg leading-relaxed"
          >
            Four rigorous phases. Zero guesswork. Complete transparency at every
            step of your brand's transformation.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "linear-gradient(180deg, transparent, #1F1F1F 10%, #1F1F1F 90%, transparent)" }}
          />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`relative grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  i % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                {/* Content */}
                <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="font-mono text-5xl font-bold leading-none"
                      style={{
                        background: `linear-gradient(135deg, ${step.color}40, ${step.color}10)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {step.number}
                    </span>
                    <span className="text-xs font-mono text-[#484554] tracking-widest uppercase">
                      {step.subtitle}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-[#E2E2E2] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-[#8A8A8A] leading-relaxed mb-6">
                    {step.description}
                  </p>

                  <div className="space-y-2">
                    {step.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-2">
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: step.color }}
                        />
                        <span className="text-sm text-[#8A8A8A]">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Card */}
                <div className={`relative ${i % 2 === 1 ? "lg:col-start-1" : ""}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-0 lg:left-1/2 top-1/2 -translate-y-1/2 lg:-translate-x-1/2 z-10 hidden md:block">
                    <div
                      className="w-4 h-4 rounded-full border-4"
                      style={{ borderColor: step.color, background: "#131313" }}
                    />
                  </div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-2xl p-7 ghost-border shadow-nebula relative overflow-hidden"
                    style={{ background: "#1F1F1F" }}
                  >
                    {/* Glow */}
                    <div
                      className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at top right, ${step.color}15, transparent)`,
                      }}
                    />

                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{ background: `${step.color}15` }}
                    >
                      <step.icon className="w-5 h-5" style={{ color: step.color }} />
                    </div>

                    <p className="font-heading font-semibold text-[#E2E2E2] text-lg mb-2">
                      {step.title}
                    </p>
                    <p className="text-sm text-[#8A8A8A]">Phase {step.number}</p>

                    {/* Mini progress bar */}
                    <div className="mt-6 h-1 rounded-full bg-[#0E0E0E] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(i + 1) * 25}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${step.color}, ${step.color}80)` }}
                      />
                    </div>
                    <p className="text-xs text-[#484554] mt-2">
                      {(i + 1) * 25}% of engagement complete
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
