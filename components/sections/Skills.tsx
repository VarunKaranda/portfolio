"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Palette,
  Server,
  Wrench,
  CheckCircle2,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  LayoutGrid,
  Layers,
} from "lucide-react";
import { staggerContainer, fadeInUp, viewportOptions } from "@/lib/animations";
import { skills, type SkillCategory } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

const categoryIcons: Record<SkillCategory, React.ReactNode> = {
  Frontend: <Code2 className="w-4 h-4" />,
  "UI & Styling": <Palette className="w-4 h-4" />,
  "Backend & APIs": <Server className="w-4 h-4" />,
  "Tools & Infrastructure": <Wrench className="w-4 h-4" />,
  "Testing & Quality": <CheckCircle2 className="w-4 h-4" />,
  "AI & AI-Assisted Dev": <Sparkles className="w-4 h-4" />,
  "AI & Emerging Technologies": <BrainCircuit className="w-4 h-4" />,
  "Engineering Practices": <ShieldCheck className="w-4 h-4" />,
};

const categoryColors: Record<SkillCategory, string> = {
  Frontend: "bg-blue-500/15 text-blue-300 border-blue-500/30 hover:bg-blue-500/25",
  "UI & Styling": "bg-pink-500/15 text-pink-300 border-pink-500/30 hover:bg-pink-500/25",
  "Backend & APIs": "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25",
  "Tools & Infrastructure": "bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500/25",
  "Testing & Quality": "bg-purple-500/15 text-purple-300 border-purple-500/30 hover:bg-purple-500/25",
  "AI & AI-Assisted Dev": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/25",
  "AI & Emerging Technologies": "bg-violet-500/15 text-violet-300 border-violet-500/30 hover:bg-violet-500/25",
  "Engineering Practices": "bg-indigo-500/15 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/25",
};

const tabGlow: Record<SkillCategory, string> = {
  Frontend: "rgba(59,130,246,0.3)",
  "UI & Styling": "rgba(236,72,153,0.3)",
  "Backend & APIs": "rgba(16,185,129,0.3)",
  "Tools & Infrastructure": "rgba(245,158,11,0.3)",
  "Testing & Quality": "rgba(168,85,247,0.3)",
  "AI & AI-Assisted Dev": "rgba(6,182,212,0.3)",
  "AI & Emerging Technologies": "rgba(139,92,246,0.3)",
  "Engineering Practices": "rgba(99,102,241,0.3)",
};

const tabDots: Record<SkillCategory, string> = {
  Frontend: "bg-blue-400",
  "UI & Styling": "bg-pink-400",
  "Backend & APIs": "bg-emerald-400",
  "Tools & Infrastructure": "bg-amber-400",
  "Testing & Quality": "bg-purple-400",
  "AI & AI-Assisted Dev": "bg-cyan-400",
  "AI & Emerging Technologies": "bg-violet-400",
  "Engineering Practices": "bg-indigo-400",
};

const categories = Object.keys(skills) as SkillCategory[];

export default function Skills() {
  const [active, setActive] = useState<SkillCategory>("Frontend");
  const [viewMode, setViewMode] = useState<"tabbed" | "grid">("grid");

  return (
    <section id="skills" className="section-padding scroll-mt-20 max-w-7xl mx-auto px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {/* Header */}
        <motion.div variants={fadeInUp} className="mb-10 text-center">
          <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            Core Competencies &amp; Toolkit
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Standardized frontend architecture, state management, full lifecycle testing, and modern AI acceleration.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />

          {/* View mode toggle */}
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === "grid"
                  ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                  : "bg-white/5 text-slate-400 hover:text-white border border-white/8"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Full Matrix View
            </button>
            <button
              onClick={() => setViewMode("tabbed")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === "tabbed"
                  ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                  : "bg-white/5 text-slate-400 hover:text-white border border-white/8"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Category Tabs
            </button>
          </div>
        </motion.div>

        {viewMode === "grid" ? (
          /* Full Matrix View: All 8 categories visible simultaneously */
          <motion.div
            variants={fadeInUp}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {categories.map((cat, i) => (
              <div
                key={cat}
                className="glass rounded-2xl p-5 border border-white/8 hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/8">
                    <div className="flex items-center gap-2.5">
                      <span className={`p-1.5 rounded-lg bg-white/5 ${tabDots[cat].replace("bg-", "text-")}`}>
                        {categoryIcons[cat]}
                      </span>
                      <h3 className="font-heading font-semibold text-white text-sm">
                        {cat}
                      </h3>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {skills[cat].length} items
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {skills[cat].map((skill) => (
                      <Badge
                        key={skill}
                        className={`${categoryColors[cat]} border text-xs font-normal px-2.5 py-1 rounded-md cursor-default transition-all`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          /* Tabbed View */
          <div>
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-2 mb-8"
            >
              {categories.map((cat) => {
                const isActive = active === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? categoryColors[cat] + " scale-105"
                        : "border-white/8 text-slate-400 hover:text-slate-200 hover:border-white/15"
                    }`}
                    style={
                      isActive
                        ? {
                            boxShadow: `0 0 0 1px ${tabGlow[cat].replace("0.3", "0.6")}, 0 4px 20px ${tabGlow[cat]}`,
                          }
                        : undefined
                    }
                  >
                    <span className={`rounded-full transition-all duration-200 ${tabDots[cat]} ${
                      isActive ? "w-2 h-2 animate-pulse" : "w-1.5 h-1.5"
                    }`} />
                    <span className="flex items-center gap-1.5">
                      {categoryIcons[cat]}
                      {cat}
                    </span>
                  </button>
                );
              })}
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-8 border border-white/8 min-h-[180px]"
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className={`w-2 h-2 rounded-full ${tabDots[active]} animate-pulse`} />
                  <span className="font-heading font-semibold text-white text-base">{active}</span>
                  <span className="text-xs text-slate-400 ml-1">
                    — {skills[active].length} verified technologies
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {skills[active].map((skill, i) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.03, duration: 0.2 }}
                    >
                      <Badge
                        className={`${categoryColors[active]} border text-xs font-medium px-3.5 py-1.5 rounded-lg cursor-default transition-all duration-200`}
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Current Focus Metadata Callout */}
        <motion.div
          variants={fadeInUp}
          className="mt-10 grid sm:grid-cols-3 gap-3"
        >
          {[
            {
              label: "Core Production Stack",
              value: "React.js · TypeScript · Redux-Saga",
              color: "text-blue-400",
              dot: "bg-blue-400",
            },
            {
              label: "AI Development Stack",
              value: "Claude Code · Antigravity · Codex",
              color: "text-cyan-400",
              dot: "bg-cyan-400",
            },
            {
              label: "Scale Track Record",
              value: "35M+ Citizens · 150+ REST APIs",
              color: "text-emerald-400",
              dot: "bg-emerald-400",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="glass border border-white/6 rounded-xl px-5 py-4 flex items-center gap-3"
            >
              <span className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`} />
              <div>
                <p className="text-slate-400 text-[10px] uppercase tracking-wider mb-0.5">
                  {item.label}
                </p>
                <p className={`${item.color} text-xs font-semibold`}>
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
