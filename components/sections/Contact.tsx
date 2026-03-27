"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Mail,
  MessageSquare,
  Building2,
  User,
  Send,
  CheckCircle2,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  company: z.string().min(1, "Company name is required"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(20, "Please describe your project in at least 20 characters"),
});

type FormData = z.infer<typeof schema>;

const services = [
  "Brand Architecture",
  "Visual Identity System",
  "Digital Experience Engineering",
  "AI-Powered Marketing",
  "Creative Studio",
  "Growth Intelligence",
  "Full Service Engagement",
];

const budgets = [
  "$10K – $25K",
  "$25K – $50K",
  "$50K – $100K",
  "$100K – $250K",
  "$250K+",
];

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@neobrandgroup.com",
    color: "#4F26C6",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (888) 426-2726",
    color: "#48DBCE",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value: "New York · London · Singapore",
    color: "#4F26C6",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
    color: "#48DBCE",
  },
];

function FloatingInput({
  label,
  error,
  type = "text",
  icon: Icon,
  children,
  ...rest
}: {
  label: string;
  error?: string;
  type?: string;
  icon?: React.ElementType;
  children?: React.ReactNode;
  [key: string]: unknown;
}) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  if (children) {
    return (
      <div className="relative">
        <div
          className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
            focused ? "ring-1 ring-[#4F26C6]" : ""
          }`}
          style={{ background: "#0E0E0E" }}
        >
          {children}
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-red-400">{error}</p>
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      <div
        className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
          focused
            ? "shadow-[0_2px_0_0_#4F26C6] ring-0"
            : error
            ? "shadow-[0_2px_0_0_#ef4444]"
            : "shadow-[0_2px_0_0_transparent]"
        }`}
        style={{ background: "#0E0E0E" }}
      >
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon
              className="w-4 h-4 transition-colors duration-300"
              style={{ color: focused ? "#4F26C6" : "#484554" }}
            />
          </div>
        )}
        <input
          type={type}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            setHasValue(e.target.value !== "");
          }}
          onChange={(e) => setHasValue(e.target.value !== "")}
          className={`w-full bg-transparent text-[#E2E2E2] text-sm pt-6 pb-3 outline-none transition-all ${
            Icon ? "pl-11 pr-4" : "px-4"
          }`}
          placeholder=" "
          {...rest}
        />
        <label
          className={`absolute left-0 pointer-events-none transition-all duration-200 text-[#484554] ${
            Icon ? "left-11" : "left-4"
          } ${
            focused || hasValue
              ? "top-2 text-xs"
              : "top-1/2 -translate-y-1/2 text-sm"
          }`}
          style={{ color: focused ? "#4F26C6" : undefined }}
        >
          {label}
        </label>
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "#131313" }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(79,38,198,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest uppercase text-[#48DBCE] mb-4"
          >
            Start a Conversation
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-[#E2E2E2] leading-tight mb-5"
          >
            Ready to Build
            <br />
            <span className="gradient-text">Something Extraordinary?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#8A8A8A] text-lg leading-relaxed"
          >
            Tell us about your brand and what you're trying to build. We respond
            to every enquiry within 24 hours.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 p-5 rounded-2xl ghost-border"
                style={{ background: "#1F1F1F" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${info.color}15` }}
                >
                  <info.icon className="w-4 h-4" style={{ color: info.color }} />
                </div>
                <div>
                  <p className="text-xs text-[#484554] mb-0.5">{info.label}</p>
                  <p className="text-sm font-medium text-[#E2E2E2]">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Promise card */}
            <div
              className="p-5 rounded-2xl relative overflow-hidden"
              style={{ background: "#1F1F1F" }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, #4F26C6, #48DBCE)" }}
              />
              <p className="text-xs font-mono text-[#48DBCE] mb-2 tracking-widest uppercase">
                Our Promise
              </p>
              <p className="text-sm text-[#8A8A8A] leading-relaxed">
                No pushy sales calls. No cookie-cutter proposals. Just a genuine
                conversation about your brand and how we can help it reach its
                full potential.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl p-10 text-center ghost-border shadow-nebula"
                  style={{ background: "#1F1F1F" }}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                    style={{ background: "rgba(72,219,206,0.1)" }}
                  >
                    <CheckCircle2 className="w-7 h-7 text-[#48DBCE]" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#E2E2E2] mb-3">
                    Message Received
                  </h3>
                  <p className="text-[#8A8A8A] mb-6">
                    Thank you for reaching out. Our team will review your brief and
                    get back to you within 24 hours with initial thoughts.
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: "rgba(72,219,206,0.08)" }}>
                    <span className="w-2 h-2 rounded-full bg-[#48DBCE] animate-pulse-glow" />
                    <span className="text-xs font-mono text-[#48DBCE] tracking-widest uppercase">
                      Intelligence Processing
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="rounded-2xl p-8 lg:p-10 ghost-border shadow-nebula space-y-5"
                  style={{ background: "#1F1F1F" }}
                >
                  {/* Top accent */}
                  <div
                    className="h-px w-full -mt-10 mb-10"
                    style={{
                      background:
                        "linear-gradient(90deg, #4F26C6, #571BC1, transparent)",
                    }}
                  />

                  {/* Name + Email row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="relative">
                      <div
                        className="relative rounded-xl overflow-hidden"
                        style={{ background: "#0E0E0E" }}
                      >
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#484554] pointer-events-none" />
                        <input
                          {...register("name")}
                          type="text"
                          placeholder="Full Name"
                          className="w-full bg-transparent text-[#E2E2E2] text-sm py-4 pl-11 pr-4 outline-none placeholder:text-[#484554] focus:ring-1 focus:ring-[#4F26C6] rounded-xl"
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="relative">
                      <div
                        className="relative rounded-xl overflow-hidden"
                        style={{ background: "#0E0E0E" }}
                      >
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#484554] pointer-events-none" />
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="Email Address"
                          className="w-full bg-transparent text-[#E2E2E2] text-sm py-4 pl-11 pr-4 outline-none placeholder:text-[#484554] focus:ring-1 focus:ring-[#4F26C6] rounded-xl"
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Company + Phone */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="relative">
                      <div
                        className="relative rounded-xl overflow-hidden"
                        style={{ background: "#0E0E0E" }}
                      >
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#484554] pointer-events-none" />
                        <input
                          {...register("company")}
                          type="text"
                          placeholder="Company Name"
                          className="w-full bg-transparent text-[#E2E2E2] text-sm py-4 pl-11 pr-4 outline-none placeholder:text-[#484554] focus:ring-1 focus:ring-[#4F26C6] rounded-xl"
                        />
                      </div>
                      {errors.company && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.company.message}</p>
                      )}
                    </div>

                    <div className="relative">
                      <div
                        className="relative rounded-xl overflow-hidden"
                        style={{ background: "#0E0E0E" }}
                      >
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#484554] pointer-events-none" />
                        <input
                          {...register("phone")}
                          type="tel"
                          placeholder="Phone (optional)"
                          className="w-full bg-transparent text-[#E2E2E2] text-sm py-4 pl-11 pr-4 outline-none placeholder:text-[#484554] focus:ring-1 focus:ring-[#4F26C6] rounded-xl"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Service */}
                  <div className="relative">
                    <select
                      {...register("service")}
                      className="w-full rounded-xl text-sm py-4 px-4 outline-none appearance-none cursor-pointer focus:ring-1 focus:ring-[#4F26C6]"
                      style={{
                        background: "#0E0E0E",
                        color: "#8A8A8A",
                      }}
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Service Interested In
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s} style={{ background: "#1F1F1F", color: "#E2E2E2" }}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.service.message}</p>
                    )}
                  </div>

                  {/* Budget */}
                  <div>
                    <p className="text-xs text-[#484554] mb-3 font-mono tracking-wide uppercase">
                      Project Budget
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <label key={b} className="cursor-pointer">
                          <input
                            type="radio"
                            value={b}
                            {...register("budget")}
                            className="sr-only peer"
                          />
                          <span className="block px-3.5 py-2 rounded-xl text-xs font-medium text-[#484554] bg-[#0E0E0E] peer-checked:bg-[#4F26C6] peer-checked:text-white transition-all duration-200 hover:text-[#E2E2E2]">
                            {b}
                          </span>
                        </label>
                      ))}
                    </div>
                    {errors.budget && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.budget.message}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <div
                      className="relative rounded-xl overflow-hidden"
                      style={{ background: "#0E0E0E" }}
                    >
                      <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-[#484554] pointer-events-none" />
                      <textarea
                        {...register("message")}
                        rows={5}
                        placeholder="Tell us about your brand and what you're trying to achieve..."
                        className="w-full bg-transparent text-[#E2E2E2] text-sm py-4 pl-11 pr-4 outline-none placeholder:text-[#484554] focus:ring-1 focus:ring-[#4F26C6] rounded-xl resize-none"
                      />
                    </div>
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl gradient-cta text-white font-semibold text-base shadow-nebula-lg hover:opacity-90 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing…
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Brief
                      </>
                    )}
                  </button>

                  <p className="text-xs text-[#484554] text-center">
                    By submitting, you agree to our{" "}
                    <a href="#" className="text-[#4F26C6] hover:text-[#48DBCE] transition-colors">
                      Privacy Policy
                    </a>
                    . We never share your data.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
