"use client";

import { motion } from "framer-motion";
import { Link, X, Globe } from "lucide-react";

const team = [
  {
    name: "Dominic Reyes",
    role: "Founder & Chief Strategy Officer",
    bio: "Former McKinsey partner and brand strategist with 20 years building category leaders across SaaS, fintech, and consumer tech.",
    initials: "DR",
    color: "#4F26C6",
    social: { linkedin: "#", twitter: "#" },
    tags: ["Brand Strategy", "Market Positioning", "Leadership"],
  },
  {
    name: "Amara Osei",
    role: "Chief Creative Officer",
    bio: "Award-winning designer and art director. Led creative at Pentagram's New York office before founding her own studio, acquired by Neobrand in 2021.",
    initials: "AO",
    color: "#48DBCE",
    social: { linkedin: "#", twitter: "#" },
    tags: ["Visual Identity", "Art Direction", "Design Systems"],
  },
  {
    name: "Kai Nakamura",
    role: "Chief Technology Officer",
    bio: "Engineering leader from Google and Stripe. Architected Neobrand's AI marketing platform, processing over 2 billion brand signals per month.",
    initials: "KN",
    color: "#4F26C6",
    social: { linkedin: "#", twitter: "#" },
    tags: ["AI Systems", "Engineering", "Product"],
  },
  {
    name: "Isabelle Laurent",
    role: "Head of Content & Editorial",
    bio: "Former Editor at Wired and creative director at The Atlantic. Isabelle brings editorial intelligence to every brand narrative we craft.",
    initials: "IL",
    color: "#48DBCE",
    social: { linkedin: "#", twitter: "#" },
    tags: ["Editorial Strategy", "Content", "Journalism"],
  },
  {
    name: "Rohan Mehra",
    role: "Head of Growth Intelligence",
    bio: "Data scientist and growth strategist. Rohan's analytical frameworks have generated over $500M in attributable revenue for Neobrand clients.",
    initials: "RM",
    color: "#4F26C6",
    social: { linkedin: "#", twitter: "#" },
    tags: ["Analytics", "Growth", "Data Science"],
  },
  {
    name: "Sofia Marchetti",
    role: "Head of Client Partnerships",
    bio: "Client relationship leader with a decade of experience managing Fortune 500 brand partnerships. Sofia ensures every client feels like our only client.",
    initials: "SM",
    color: "#48DBCE",
    social: { linkedin: "#", twitter: "#" },
    tags: ["Client Success", "Partnerships", "Strategy"],
  },
];

function TeamCard({ member, index }: { member: (typeof team)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group relative rounded-2xl p-7 ghost-border transition-all duration-300 hover:bg-[#2D2D2D] hover:-translate-y-1 hover:shadow-nebula overflow-hidden"
      style={{ background: "#1F1F1F" }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${member.color}08 0%, transparent 60%)`,
        }}
      />
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${member.color}, transparent)`,
        }}
      />

      {/* Avatar */}
      <div className="flex items-start justify-between mb-6">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center font-heading font-bold text-lg text-white shadow-nebula-md"
          style={{
            background: `linear-gradient(135deg, ${member.color}, ${member.color}80)`,
          }}
        >
          {member.initials}
        </div>

        {/* Social links */}
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a
            href={member.social.linkedin}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#131313] text-[#8A8A8A] hover:text-[#E2E2E2] transition-colors"
          >
            <Link className="w-3.5 h-3.5" />
          </a>
          <a
            href={member.social.twitter}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#131313] text-[#8A8A8A] hover:text-[#E2E2E2] transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <h3 className="font-heading text-lg font-semibold text-[#E2E2E2] mb-1">
        {member.name}
      </h3>
      <p className="text-xs font-mono mb-4" style={{ color: member.color }}>
        {member.role}
      </p>
      <p className="text-sm text-[#8A8A8A] leading-relaxed mb-5">{member.bio}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {member.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full bg-[#131313] text-[#484554]"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Team() {
  return (
    <section
      id="team"
      className="py-24 lg:py-32"
      style={{ background: "#1B1B1B" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest uppercase text-[#48DBCE] mb-4"
          >
            The Minds Behind the Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-[#E2E2E2] leading-tight mb-5"
          >
            Led by Thinkers.
            <br />
            <span className="gradient-text">Executed by Makers.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#8A8A8A] text-lg leading-relaxed"
          >
            Our leadership team combines decades of experience from the world's
            leading agencies, technology companies, and editorial institutions.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>

        {/* Hiring CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-[#8A8A8A] mb-3">Interested in joining the team?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4F26C6] hover:text-[#48DBCE] transition-colors"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Globe className="w-4 h-4" />
            View Open Roles
          </a>
        </motion.div>
      </div>
    </section>
  );
}
