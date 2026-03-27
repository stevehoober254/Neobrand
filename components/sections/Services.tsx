"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Layers,
  Palette,
  Code2,
  BarChart3,
  PenTool,
  Bot,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    id: 1,
    icon: Layers,
    category: "Strategy",
    title: "Brand Architecture",
    description:
      "We dissect your market position and engineer a brand architecture that is structurally sound, emotionally resonant, and built to scale. From naming to narrative frameworks.",
    tags: ["Brand Strategy", "Positioning", "Messaging"],
    accent: "#4F26C6",
  },
  {
    id: 2,
    icon: Palette,
    category: "Identity",
    title: "Visual Identity System",
    description:
      "A living, breathing visual system—not just a logo. We design complete identity ecosystems with tokens, motion principles, and adaptive guidelines for every medium.",
    tags: ["Logo Design", "Design Systems", "Brand Guidelines"],
    accent: "#48DBCE",
  },
  {
    id: 3,
    icon: Code2,
    category: "Digital",
    title: "Digital Experience Engineering",
    description:
      "We build immersive digital touchpoints that convert. From zero-to-one web platforms to complex SaaS interfaces, engineered for performance and delight.",
    tags: ["Web Development", "UX/UI Design", "SaaS Products"],
    accent: "#4F26C6",
  },
  {
    id: 4,
    icon: Bot,
    category: "AI",
    title: "AI-Powered Marketing",
    description:
      "Leveraging large-language models and generative pipelines, we architect marketing ecosystems that learn, adapt, and personalize at a scale impossible for humans alone.",
    tags: ["AI Content", "Personalization", "Automation"],
    accent: "#48DBCE",
  },
  {
    id: 5,
    icon: PenTool,
    category: "Content",
    title: "Creative Studio",
    description:
      "From thought leadership articles to cinematic brand films, our creative studio produces content with editorial rigor and cultural intelligence that commands attention.",
    tags: ["Copywriting", "Video Production", "Photography"],
    accent: "#4F26C6",
  },
  {
    id: 6,
    icon: BarChart3,
    category: "Analytics",
    title: "Growth Intelligence",
    description:
      "We connect data dots others miss—translating audience signals, channel performance, and market trends into strategic intelligence that fuels compounding growth.",
    tags: ["Analytics", "Reporting", "Growth Strategy"],
    accent: "#48DBCE",
  },
];

function ServiceCard({
  service,
  index,
  isActive,
  onClick,
}: {
  service: (typeof services)[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onClick={onClick}
      className={`relative group cursor-pointer rounded-2xl p-7 transition-all duration-300 ghost-border ${
        isActive
          ? "bg-[#292929] shadow-nebula-lg -translate-y-1"
          : "bg-[#1F1F1F] hover:bg-[#2D2D2D] hover:-translate-y-1 hover:shadow-nebula"
      }`}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-6 right-6 h-px transition-all duration-300"
        style={{
          background: isActive
            ? `linear-gradient(90deg, transparent, ${service.accent}, transparent)`
            : "transparent",
        }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
        style={{
          background: isActive
            ? `${service.accent}20`
            : "rgba(255,255,255,0.04)",
        }}
      >
        <service.icon
          className="w-5 h-5 transition-colors duration-300"
          style={{ color: isActive ? service.accent : "#8A8A8A" }}
        />
      </div>

      {/* Category */}
      <p
        className="text-xs font-mono tracking-widest uppercase mb-2 transition-colors duration-300"
        style={{ color: isActive ? service.accent : "#484554" }}
      >
        {service.category}
      </p>

      {/* Title */}
      <h3 className="font-heading text-xl font-semibold text-[#E2E2E2] mb-3 leading-tight">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-[#8A8A8A] leading-relaxed mb-5">
        {service.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full bg-[#131313] text-[#484554]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Arrow */}
      <div
        className={`absolute bottom-6 right-6 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
        style={{ background: `${service.accent}20` }}
      >
        <ArrowRight
          className="w-3.5 h-3.5"
          style={{ color: service.accent }}
        />
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeService, setActiveService] = useState(0);

  // Carousel state for mobile
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const prev = () => setCarouselIndex((i) => Math.max(0, i - 1));
  const next = () =>
    setCarouselIndex((i) => Math.min(services.length - 1, i + 1));

  return (
    <section
      id="services"
      ref={ref}
      className="py-24 lg:py-32"
      style={{ background: "#1B1B1B" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest uppercase text-[#48DBCE] mb-4"
          >
            Service Ecosystem
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-[#E2E2E2] leading-tight mb-5"
          >
            Six Disciplines.
            <br />
            <span className="gradient-text">One Intelligence.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#8A8A8A] text-lg leading-relaxed"
          >
            Every service in our ecosystem is designed to work in concert. When
            strategy, identity, and technology converge, extraordinary brands emerge.
          </motion.p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              isActive={activeService === i}
              onClick={() => setActiveService(i)}
            />
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="overflow-hidden" ref={carouselRef}>
            <motion.div
              animate={{ x: `-${carouselIndex * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex"
            >
              {services.map((service, i) => (
                <div key={service.id} className="w-full shrink-0 px-1">
                  <ServiceCard
                    service={service}
                    index={0}
                    isActive={true}
                    onClick={() => {}}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              disabled={carouselIndex === 0}
              className="w-10 h-10 rounded-xl bg-[#1F1F1F] flex items-center justify-center text-[#8A8A8A] disabled:opacity-30 hover:text-[#E2E2E2] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {services.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCarouselIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === carouselIndex
                      ? "w-6 bg-[#4F26C6]"
                      : "w-1.5 bg-[#353535]"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              disabled={carouselIndex === services.length - 1}
              className="w-10 h-10 rounded-xl bg-[#1F1F1F] flex items-center justify-center text-[#8A8A8A] disabled:opacity-30 hover:text-[#E2E2E2] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
