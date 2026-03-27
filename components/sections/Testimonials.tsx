"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "Neobrand didn't just rebrand us—they rewired how we think about our market position. The clarity they brought to our messaging directly contributed to closing our Series B. I'd call them an unfair advantage.",
    author: "Sarah Chen",
    role: "CEO & Co-Founder",
    company: "Axiom Labs",
    rating: 5,
    avatar: "SC",
    color: "#4F26C6",
  },
  {
    id: 2,
    quote:
      "Every agency we spoke to wanted to give us a logo and a tagline. Neobrand gave us a complete brand operating system. The work is uncompromisingly good, and their team treats your success as their own.",
    author: "Marcus Okafor",
    role: "Chief Marketing Officer",
    company: "Celeste Group",
    rating: 5,
    avatar: "MO",
    color: "#48DBCE",
  },
  {
    id: 3,
    quote:
      "Their AI marketing layer is genuinely transformative. We're reaching the right person at the right moment with the right message—at a scale our internal team could never achieve. CAC dropped 60% in six months.",
    author: "Priya Nair",
    role: "VP Growth",
    company: "NovaTech Industries",
    rating: 5,
    avatar: "PN",
    color: "#4F26C6",
  },
  {
    id: 4,
    quote:
      "I've worked with agencies on three continents. Neobrand is a different species. They combine strategic rigor with creative courage in a way I haven't seen before. The work they do is future-proof.",
    author: "James Whitfield",
    role: "Founder & Managing Director",
    company: "Orbital Media",
    rating: 5,
    avatar: "JW",
    color: "#48DBCE",
  },
  {
    id: 5,
    quote:
      "The team at Neobrand is meticulous. From the first strategy session to the final deliverable, every decision was intentional and explained. They made us smarter about our own brand—which is the highest compliment I can give.",
    author: "Elena Vasquez",
    role: "Brand Director",
    company: "Stratum AI",
    rating: 5,
    avatar: "EV",
    color: "#4F26C6",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((p) => (p + 1) % testimonials.length);
    }, 5000);
  };

  useEffect(() => {
    startAuto();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const paginate = (dir: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setDirection(dir);
    setCurrent((p) => (p + dir + testimonials.length) % testimonials.length);
    startAuto();
  };

  const active = testimonials[current];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -50 : 50, opacity: 0 }),
  };

  return (
    <section
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "#131313" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(79,38,198,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest uppercase text-[#48DBCE] mb-4"
          >
            Client Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-[#E2E2E2] leading-tight"
          >
            Trusted by the{" "}
            <span className="gradient-text">Builders of Tomorrow</span>
          </motion.h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-8 lg:p-12 ghost-border shadow-nebula relative overflow-hidden"
              style={{ background: "#1F1F1F" }}
            >
              {/* Top gradient bar */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${active.color}, transparent)`,
                }}
              />

              {/* Quote icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-8"
                style={{ background: `${active.color}15` }}
              >
                <Quote className="w-5 h-5" style={{ color: active.color }} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-current"
                    style={{ color: active.color }}
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-heading text-xl md:text-2xl text-[#E2E2E2] leading-relaxed mb-10 font-medium">
                "{active.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-heading font-bold text-sm text-white"
                  style={{ background: `linear-gradient(135deg, ${active.color}, ${active.color}80)` }}
                >
                  {active.avatar}
                </div>
                <div>
                  <p className="font-heading font-semibold text-[#E2E2E2]">
                    {active.author}
                  </p>
                  <p className="text-sm text-[#8A8A8A]">
                    {active.role}, {active.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={() => paginate(-1)}
            className="w-10 h-10 rounded-xl bg-[#1F1F1F] ghost-border flex items-center justify-center text-[#8A8A8A] hover:text-[#E2E2E2] hover:bg-[#292929] transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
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

          <button
            onClick={() => paginate(1)}
            className="w-10 h-10 rounded-xl bg-[#1F1F1F] ghost-border flex items-center justify-center text-[#8A8A8A] hover:text-[#E2E2E2] hover:bg-[#292929] transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
