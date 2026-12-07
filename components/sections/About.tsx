"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Users,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  fadeInUp,
  fadeInLeft,
  staggerContainer,
  viewportOptions,
} from "@/lib/animations";
import { personalInfo } from "@/lib/data";

const pillars = [
  {
    icon: Layers,
    title: "State-Scale Frontend Architecture",
    desc: "Core contributor to a platform supporting 35M+ citizens, integrating 150+ REST APIs across 15+ local governance modules with resilient error boundaries.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    glow: "rgba(59,130,246,0.12)",
  },
  {
    icon: Users,
    title: "Technical Leadership & Mentoring",
    desc: "Mentored a frontend team of 8 engineers, enforcing shared component standards, TypeScript types, and 24–48 hour turnaround code reviews.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/20",
    glow: "rgba(103,232,249,0.12)",
  },
  {
    icon: ShieldCheck,
    title: "Production Debugging & Observability",
    desc: "Diagnosing live anomalies via K9s and Kubernetes cluster logs. Co-built an asynchronous Puppeteer/Redis/S3 microservice achieving sub-second certificate retrieval.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    glow: "rgba(16,185,129,0.12)",
  },
  {
    icon: Sparkles,
    title: "AI-Augmented Development",
    desc: "Daily terminal workflows with Claude Code, OpenAI Codex, and Google Antigravity for AST refactoring and test-driven debugging, while exploring LangChain & agentic systems.",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
    glow: "rgba(168,85,247,0.12)",
  },
];

const contactItems = [
  {
    icon: Mail,
    label: "Primary Email",
    display: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "text-blue-400",
  },
  {
    icon: Phone,
    label: "Phone",
    display: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
    color: "text-emerald-400",
  },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    display: "linkedin.com/in/varun-karanda",
    href: personalInfo.linkedin,
    color: "text-cyan-400",
  },
  {
    icon: MapPin,
    label: "Location",
    display: personalInfo.location,
    href: null,
    color: "text-purple-400",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding scroll-mt-20 max-w-7xl mx-auto px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {/* Section header */}
        <motion.div variants={fadeInUp} className="text-center mb-14">
          <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            Engineering Profile
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Architecting resilient, citizen-scale web platforms with technical ownership, empathetic mentorship, and modern AI acceleration.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left Column: Narrative Card & Contacts (5 cols) */}
          <motion.div variants={fadeInLeft} className="lg:col-span-5 flex flex-col gap-5">
            <div className="glass rounded-2xl p-6 md:p-7 border border-white/10 relative">
              <div className="flex items-center gap-4 mb-6 pb-5 border-b border-white/8">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold font-heading text-lg leading-tight">
                    {personalInfo.name}
                  </h3>
                  <p className="text-blue-400 text-sm font-medium mt-0.5">
                    {personalInfo.title}
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">
                    Edstem Technologies · Kochi, Kerala
                  </p>
                </div>
              </div>

              {/* Exact Approved Narrative */}
              <div className="space-y-3.5 text-xs md:text-sm text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-white">Senior Frontend Engineer</strong> with{" "}
                  <strong className="text-white">5+ years of experience</strong> engineering high-performance, accessible web applications using React.js, JavaScript (ES6+), and TypeScript.
                </p>
                <p>
                  Core contributor to a <strong className="text-blue-400">state-scale e-governance platform serving 35M+ citizens</strong>, holding technical ownership across 150+ REST API integrations, complex multi-step form workflows, and live production debugging with Kubernetes and K9s.
                </p>
                <p>
                  Proven record of leading and mentoring frontend teams, standardizing reusable component design systems, and optimizing end-to-end web performance. Leverages modern AI-assisted engineering tools (Claude Code, OpenAI Codex, Google Antigravity) to accelerate refactoring, test-driven debugging, and component delivery, while exploring LangChain, LLMs, and agentic AI workflows.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/8 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">
                  Primary Specialization:
                </span>
                <span className="text-xs font-semibold text-cyan-300">
                  React.js · State Architecture
                </span>
              </div>
            </div>

            {/* Quick Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-3">
              {contactItems.map((item) => (
                <div key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 glass border border-white/8 hover:border-blue-500/30 rounded-xl p-3 transition-all duration-200 group"
                    >
                      <div className={`${item.color} shrink-0`}>
                        <item.icon size={15} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-400 text-[10px] uppercase tracking-wider">
                          {item.label}
                        </p>
                        <p className={`${item.color} text-xs font-medium truncate group-hover:underline`}>
                          {item.display}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 glass border border-white/8 rounded-xl p-3">
                      <div className={`${item.color} shrink-0`}>
                        <item.icon size={15} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-400 text-[10px] uppercase tracking-wider">
                          {item.label}
                        </p>
                        <p className={`${item.color} text-xs font-medium truncate`}>
                          {item.display}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Key Architectural Pillars (7 cols) */}
          <motion.div variants={staggerContainer} className="lg:col-span-7 flex flex-col gap-4">
            <motion.p
              variants={fadeInUp}
              className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-1"
            >
              Core Engineering Pillars
            </motion.p>

            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                variants={fadeInUp}
                custom={i}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className={`glass rounded-xl p-5 border ${pillar.bg} transition-all`}
                style={{ boxShadow: `0 4px 24px ${pillar.glow}` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-xl ${pillar.bg} border flex items-center justify-center ${pillar.color} shrink-0 mt-0.5`}
                  >
                    <pillar.icon size={18} />
                  </div>
                  <div>
                    <h4 className={`font-heading font-semibold ${pillar.color} mb-1.5 text-sm md:text-base`}>
                      {pillar.title}
                    </h4>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              variants={fadeInUp}
              className="glass border border-white/8 rounded-xl p-4 mt-2 bg-gradient-to-r from-blue-950/20 to-slate-900/40"
            >
              <p className="text-slate-400 text-xs leading-relaxed italic">
                &ldquo;Engineering at state-scale requires relentless focus on deterministic state, accessible component systems, and resilient production debugging. Modern AI developer tools allow me to maintain that standard while shipping significantly faster.&rdquo;
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
