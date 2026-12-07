"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeInUp,
  lineGrow,
  viewportOptions,
} from "@/lib/animations";
import { experience } from "@/lib/data";
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  CheckCircle2,
  Briefcase,
  Building2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

function highlightBullet(text: string) {
  return text
    .replace(
      /state-scale e-governance platform/g,
      '<strong class="text-blue-400 font-semibold">state-scale e-governance platform</strong>'
    )
    .replace(
      /citizen record registration workflows/g,
      '<strong class="text-slate-100 font-semibold">citizen record registration workflows</strong>'
    )
    .replace(
      /35M\+ users/g,
      '<strong class="text-cyan-400 font-bold">35M+ users</strong>'
    )
    .replace(
      /35M\+ citizens/g,
      '<strong class="text-cyan-400 font-bold">35M+ citizens</strong>'
    )
    .replace(
      /150\+ REST APIs/g,
      '<strong class="text-slate-100 font-semibold">150+ REST APIs</strong>'
    )
    .replace(
      /~20%/g,
      '<strong class="text-emerald-400 font-semibold">~20%</strong>'
    )
    .replace(
      /team of 8/g,
      '<strong class="text-slate-100 font-semibold">team of 8</strong>'
    )
    .replace(
      /24–48 hour turnaround/g,
      '<strong class="text-slate-100 font-semibold">24–48 hour turnaround</strong>'
    )
    .replace(
      /Puppeteer, Redis, and AWS S3/g,
      '<strong class="text-slate-100 font-semibold">Puppeteer, Redis, and AWS S3</strong>'
    )
    .replace(
      /sub-second responses/g,
      '<strong class="text-emerald-400 font-semibold">sub-second responses</strong>'
    )
    .replace(
      /multi-second rendering/g,
      '<span class="text-slate-400 line-through">multi-second rendering</span>'
    )
    .replace(
      /Claude Code, OpenAI Codex, and Google Antigravity/g,
      '<strong class="text-purple-300 font-semibold">Claude Code, OpenAI Codex, and Google Antigravity</strong>'
    )
    .replace(
      /React Hook Form/g,
      '<strong class="text-blue-300 font-medium">React Hook Form</strong>'
    )
    .replace(
      /Redux-Saga/g,
      '<strong class="text-indigo-300 font-medium">Redux-Saga</strong>'
    )
    .replace(
      /React component library/g,
      '<strong class="text-slate-100 font-semibold">React component library</strong>'
    )
    .replace(
      /K9s/g,
      '<strong class="text-amber-300 font-medium">K9s</strong>'
    )
    .replace(
      /Kubernetes/g,
      '<strong class="text-sky-300 font-medium">Kubernetes</strong>'
    )
    .replace(
      /RecSperts – USA/g,
      '<strong class="text-cyan-300 font-medium">RecSperts – USA</strong>'
    )
    .replace(
      /Crown Jewel/g,
      '<strong class="text-amber-300 font-medium">Crown Jewel</strong>'
    );
}

function RoleBlock({
  role,
  isLast,
}: {
  role: (typeof experience)[0]["roles"][0];
  isLast: boolean;
}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className={`relative pl-7 md:pl-8 ${isLast ? "" : "pb-6"}`}>
      {/* Timeline dot */}
      <div className="absolute left-0 top-2 w-3.5 h-3.5 rounded-full border-2 border-blue-500 bg-[#020617] z-10">
        {role.current && (
          <span className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-40" />
        )}
      </div>

      <div
        className="glass rounded-xl border border-white/8 hover:border-white/18 p-5 transition-all group cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Role header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h4 className="font-heading font-semibold text-white text-base">
                {role.title}
              </h4>
              {role.current && (
                <Badge className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[10px] px-2 py-0.5">
                  Current Role
                </Badge>
              )}
            </div>
            <p className="text-slate-400 text-xs font-mono mt-1">{role.period}</p>
          </div>
          <button
            aria-label="Toggle details"
            className="text-slate-400 hover:text-white transition-colors shrink-0 mt-0.5"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Bullets */}
        {expanded && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-4 space-y-2.5"
          >
            {role.bullets.map((bullet, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-slate-300 text-xs md:text-sm leading-relaxed"
              >
                <CheckCircle2
                  size={14}
                  className="text-blue-400 shrink-0 mt-1"
                />
                <span
                  dangerouslySetInnerHTML={{
                    __html: highlightBullet(bullet),
                  }}
                />
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    </div>
  );
}

function CompanyBlock({
  company,
}: {
  company: (typeof experience)[0];
}) {
  return (
    <motion.div variants={fadeInUp} className="relative">
      {/* Company header */}
      <div className="flex items-center gap-3.5 mb-5">
        <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-blue-300 shrink-0">
          <Building2 className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-bold text-white text-base md:text-lg">
            {company.company}
          </h3>
          <div className="flex items-center gap-1.5 text-slate-400 text-xs mt-0.5">
            <MapPin size={12} className="text-slate-400" />
            <span>{company.location}</span>
          </div>
        </div>
      </div>

      {/* Roles with timeline */}
      <div className="relative ml-2 pl-1">
        <div
          className="absolute left-0 top-0 bottom-0 w-px"
          style={{
            background:
              "linear-gradient(180deg, #3b82f6 0%, rgba(59,130,246,0.3) 75%, transparent 100%)",
          }}
        />
        <motion.div
          variants={lineGrow}
          className="absolute left-0 top-0 bottom-0 w-px"
          style={{
            background:
              "linear-gradient(180deg, #67e8f9 0%, #3b82f6 50%, transparent 100%)",
          }}
        />
        <div className="space-y-3 pl-1">
          {company.roles.map((role, i) => (
            <RoleBlock
              key={role.title + role.period}
              role={role}
              isLast={i === company.roles.length - 1}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding scroll-mt-20 max-w-7xl mx-auto px-6"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {/* Header */}
        <motion.div variants={fadeInUp} className="mb-12 text-center">
          <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3 flex items-center justify-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-400" />
            Career History &amp; Growth
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Professional Experience
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            5+ years designing, scaling, and maintaining mission-critical frontend systems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />
        </motion.div>

        {/* Experience timeline */}
        <div className="max-w-3xl mx-auto space-y-10 md:space-y-14">
          {experience.map((company) => (
            <CompanyBlock key={company.company} company={company} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
