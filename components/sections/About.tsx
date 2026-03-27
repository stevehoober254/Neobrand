"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, Globe, Award, Users } from "lucide-react";

const values = [
  {
    icon: Globe,
    title: "Global Intelligence",
    desc: "Cultural fluency across markets, translating brand truth into local resonance.",
  },
  {
    icon: Award,
    title: "Excellence Standard",
    desc: "Every output is held to an editorial standard borrowed from the world's best publications.",
  },
  {
    icon: Users,
    title: "Partnership Model",
    desc: "We embed with your team as strategic partners—not vendors pitching deliverables.",
  },
];

const differentiators = [
  "Integrated strategy-to-execution capability",
  "Proprietary AI brand intelligence layer",
  "Dedicated creative pods per engagement",
  "Bi-weekly strategic performance reviews",
  "Full IP ownership transferred to client",
  "24/7 brand monitoring & rapid response",
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "#1B1B1B" }}
    >
      {/* Background blob */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(79,38,198,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Copy */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-mono tracking-widest uppercase text-[#48DBCE] mb-4"
            >
              Who We Are
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold text-[#E2E2E2] leading-tight mb-6"
            >
              The Agency Built
              <br />
              for the{" "}
              <span className="gradient-text">Intelligent Age</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[#8A8A8A] text-lg leading-relaxed mb-8"
            >
              Neobrand Group was founded on a single conviction: that brands built
              with intelligence—strategic, creative, and technological—will define
              the next decade of business. We are a synthesis of a top-tier strategy
              consultancy, a world-class creative studio, and a cutting-edge tech lab.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="text-[#8A8A8A] text-lg leading-relaxed mb-10"
            >
              Our integrated service ecosystem means your brand gets a unified,
              coherent voice across every touchpoint—from the first investor pitch
              deck to the millionth social impression.
            </motion.p>

            {/* Differentiators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {differentiators.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#48DBCE] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#8A8A8A]">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual card stack */}
          <div className="relative">
            {/* Main card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative z-10 rounded-2xl p-8 shadow-nebula-lg ghost-border"
              style={{ background: "#1F1F1F" }}
            >
              {/* Top accent */}
              <div className="h-px w-full mb-8" style={{ background: "linear-gradient(90deg, #4F26C6, #48DBCE, transparent)" }} />

              <p className="text-xs font-mono tracking-widest uppercase text-[#48DBCE] mb-4">
                Our Philosophy
              </p>
              <h3 className="font-heading text-2xl font-bold text-[#E2E2E2] mb-4 leading-tight">
                "Intelligence isn't artificial—<br />it's our standard."
              </h3>
              <p className="text-[#8A8A8A] text-sm leading-relaxed mb-8">
                Every engagement at Neobrand is driven by proprietary research,
                deep cultural empathy, and systems thinking. We don't follow
                trends—we identify the undercurrents that become them.
              </p>

              {/* Values */}
              <div className="space-y-5">
                {values.map((v, i) => (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(79,38,198,0.12)" }}>
                      <v.icon className="w-4 h-4 text-[#4F26C6]" />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-sm text-[#E2E2E2] mb-0.5">
                        {v.title}
                      </p>
                      <p className="text-xs text-[#8A8A8A] leading-relaxed">{v.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Background card (depth) */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-4 -right-4 -left-4 top-4 rounded-2xl ghost-border -z-10"
              style={{ background: "#0E0E0E" }}
            />

            {/* Floating accent badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -top-6 -left-6 px-4 py-3 rounded-xl glass ghost-border shadow-nebula z-20"
            >
              <p className="text-xs font-mono text-[#48DBCE]">Est. 2018</p>
              <p className="font-heading font-bold text-[#E2E2E2] text-sm">18 Countries</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
