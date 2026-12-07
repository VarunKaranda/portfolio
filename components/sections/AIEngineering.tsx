"use client";

import { motion } from "framer-motion";
import {
  Terminal,
  Cpu,
  Workflow,
  Sparkles,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  Code2,
  Boxes,
  Zap,
} from "lucide-react";
import {
  fadeInUp,
  staggerContainer,
  viewportOptions,
} from "@/lib/animations";
import { aiEngineeringData } from "@/lib/data";

const toolIcons: Record<string, React.ReactNode> = {
  "Claude Code (CLI)": <Terminal className="w-5 h-5 text-blue-400" />,
  "OpenAI Codex (CLI)": <Code2 className="w-5 h-5 text-cyan-400" />,
  "Google Antigravity (CLI)": <Cpu className="w-5 h-5 text-indigo-400" />,
};

const exploratoryIcons: Record<string, React.ReactNode> = {
  LangChain: <Workflow className="w-5 h-5 text-amber-400" />,
  "LLM Orchestration & Prompts": <Boxes className="w-5 h-5 text-purple-400" />,
  "Agentic AI Workflows": <Zap className="w-5 h-5 text-emerald-400" />,
};

export default function AIEngineering() {
  return (
    <section
      id="ai-engineering"
      className="section-padding scroll-mt-20 max-w-7xl mx-auto px-6"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {/* Section Header */}
        <motion.div variants={fadeInUp} className="text-center mb-14">
          <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Engineering Workflow &amp; Augmentation
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            AI-Assisted Engineering
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {aiEngineeringData.sectionSubtitle}
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Track 1: Daily Production Workflow Tooling */}
        <motion.div variants={fadeInUp} className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-white">
                Daily Production Workflow Tooling
              </h3>
              <p className="text-xs md:text-sm text-slate-400">
                Command-line and agentic developer tools applied directly to speed up shipping, refactoring, and code quality
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {aiEngineeringData.tools.map((tool, idx) => (
              <motion.div
                key={tool.name}
                variants={fadeInUp}
                transition={{ delay: idx * 0.1 }}
                className="glass rounded-2xl p-6 border border-white/10 hover:border-blue-500/40 transition-all duration-300 relative flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-slate-800/80 border border-white/10 group-hover:scale-105 transition-transform">
                        {toolIcons[tool.name] || <Terminal className="w-5 h-5 text-blue-400" />}
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-white text-base">
                          {tool.name}
                        </h4>
                        <span className="text-[11px] text-blue-400 font-mono">
                          {tool.role}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                      {tool.tag}
                    </span>
                  </div>

                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-5">
                    {tool.description}
                  </p>

                  <div className="space-y-2.5 border-t border-white/8 pt-4">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      Key Engineering Outcomes:
                    </p>
                    {tool.useCases.map((useCase) => (
                      <div key={useCase} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-300 leading-snug">
                          {useCase}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5 font-mono">
                    <GitBranch className="w-3.5 h-3.5 text-blue-400" />
                    CLI Driven
                  </span>
                  <span className="text-slate-400">Production Verified</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Track 2: Exploratory AI Engineering */}
        <motion.div variants={fadeInUp} className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Boxes className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-white">
                Exploratory AI Engineering &amp; Agentic Systems
              </h3>
              <p className="text-xs md:text-sm text-slate-400">
                Architectural hands-on exploration without overstating production scope
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {aiEngineeringData.exploratoryTech.map((item, idx) => (
              <motion.div
                key={item.name}
                variants={fadeInUp}
                transition={{ delay: idx * 0.1 }}
                className="glass rounded-2xl p-6 border border-white/10 hover:border-purple-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-slate-800/80 border border-white/10">
                        {exploratoryIcons[item.name] || <Boxes className="w-5 h-5 text-purple-400" />}
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-white text-base">
                          {item.name}
                        </h4>
                        <span className="text-[11px] text-purple-400 font-mono">
                          {item.focus}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/8 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono text-purple-300">
                    Prototyping &amp; Learning
                  </span>
                  <span>DeepLearning.AI Aligned</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Engineering Philosophy Callout */}
        <motion.div
          variants={fadeInUp}
          className="glass rounded-2xl p-6 md:p-8 border border-blue-500/30 bg-gradient-to-r from-blue-950/30 via-slate-900/50 to-indigo-950/30"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 justify-between">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-white text-base md:text-lg mb-1">
                  Engineering Grounding &amp; Architectural Integrity
                </h4>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-3xl">
                  AI tooling amplifies frontend architectural rigor; it does not replace it. Every generated component, schema validation, or refactored module undergoes strict TypeScript typing, peer code review, and automated regression testing before deployment to high-availability environments.
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 font-mono text-xs text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Rigorous Quality Gate
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
