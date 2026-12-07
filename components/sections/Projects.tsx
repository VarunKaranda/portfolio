"use client";

import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeInUp,
  viewportOptions,
} from "@/lib/animations";
import { projects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import {
  Landmark,
  FileText,
  Users,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
} from "lucide-react";

const projectIcons: Record<string, React.ReactNode> = {
  "egov-platform": <Landmark className="w-5 h-5 text-blue-400" />,
  "pdf-service": <FileText className="w-5 h-5 text-purple-400" />,
  recsperts: <Users className="w-5 h-5 text-emerald-400" />,
  "crown-jewel": <ShieldAlert className="w-5 h-5 text-amber-400" />,
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-padding scroll-mt-20 max-w-7xl mx-auto px-6"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {/* Header */}
        <motion.div variants={fadeInUp} className="mb-14 text-center">
          <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            Production Engineering Case Studies
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Featured Systems &amp; Projects
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            High-throughput public sector platforms, distributed microservices, and enterprise applications.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />
        </motion.div>

        {/* Project Cards Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => {
            const isEgov = project.id === "egov-platform";
            const isPdf = project.id === "pdf-service";

            return (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                custom={index}
                className={`glass rounded-2xl p-6 md:p-8 border transition-all duration-300 ${
                  project.featured
                    ? "border-blue-500/30 hover:border-blue-500/50 bg-gradient-to-b from-slate-900/90 to-slate-950/90"
                    : "border-white/8 hover:border-white/20"
                }`}
              >
                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/8">
                  <div className="flex items-start md:items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-slate-800/90 border border-white/10 shrink-0">
                      {projectIcons[project.id] || <Layers className="w-5 h-5 text-blue-400" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="font-heading font-bold text-white text-lg md:text-xl">
                          {project.name}
                        </h3>
                        <Badge className="bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[10px] px-2 py-0.5">
                          {project.badge}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 font-mono">
                        {project.tag} · {project.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start md:self-auto">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-xs">
                      <Lock className="w-3 h-3 text-slate-400" />
                      Production Proprietary
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="grid lg:grid-cols-12 gap-6 mt-6 items-start">
                  {/* Left Column: Description & Highlights (7 cols) */}
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="space-y-2 pt-2">
                      <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold font-mono">
                        Key Architectural Deliverables:
                      </p>
                      {project.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-300 leading-relaxed">
                            {highlight}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* PDF Service Microservice Pipeline Architecture Visual Flow */}
                    {isPdf && project.pipelineSteps && (
                      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-purple-500/25">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-purple-300 font-semibold mb-3 flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5" />
                          Asynchronous Caching &amp; Deduplication Pipeline:
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {project.pipelineSteps.map((step) => (
                            <div
                              key={step.step}
                              className="p-2.5 rounded-lg bg-white/5 border border-white/8 flex flex-col justify-between"
                            >
                              <span className="text-[10px] font-mono text-purple-400 font-bold mb-1">
                                {step.step}
                              </span>
                              <span className="text-xs text-white font-medium leading-tight mb-1">
                                {step.title}
                              </span>
                              <span className="text-[10px] text-slate-400 leading-tight">
                                {step.desc}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Metrics & Tech Stack (5 cols) */}
                  <div className="lg:col-span-5 space-y-5">
                    {/* Metrics card */}
                    <div className="grid grid-cols-3 gap-2 p-3.5 rounded-xl bg-white/5 border border-white/8 text-center">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="text-sm md:text-base font-heading font-bold text-cyan-300">
                            {metric.value}
                          </p>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
                        Technologies &amp; Libraries:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
