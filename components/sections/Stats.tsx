"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 200, suffix: "+", label: "Brands Transformed", description: "Across 18 industries globally" },
  { value: 98, suffix: "%", label: "Client Retention Rate", description: "Partners stay, brands grow" },
  { value: 12, suffix: "x", label: "Average Revenue Growth", description: "In the first 24 months" },
  { value: 50, suffix: "M+", label: "End-User Reach", description: "Lives touched by our brands" },
];

function CountUp({
  target,
  suffix,
  duration = 2000,
  trigger,
}: {
  target: number;
  suffix: string;
  duration?: number;
  trigger: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 relative overflow-hidden"
      style={{ background: "#131313" }}
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(79,38,198,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Divider with label */}
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-[#1F1F1F]" />
          <span className="text-xs font-mono tracking-widest uppercase text-[#484554]">
            By The Numbers
          </span>
          <div className="h-px flex-1 bg-[#1F1F1F]" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              {/* Vertical separator */}
              {i > 0 && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-16 w-px bg-[#1F1F1F] hidden lg:block" />
              )}

              <div className="lg:px-8 first:lg:pl-0">
                <p
                  className="font-heading text-5xl lg:text-6xl font-bold mb-2"
                  style={{
                    background: "linear-gradient(135deg, #4F26C6, #48DBCE)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  <CountUp
                    target={stat.value}
                    suffix={stat.suffix}
                    trigger={isInView}
                  />
                </p>
                <p className="font-heading text-base font-semibold text-[#E2E2E2] mb-1">
                  {stat.label}
                </p>
                <p className="text-xs text-[#484554]">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
