"use client";

import { motion } from "framer-motion";
import {
  personalInfo,
  experience,
  skills,
  certifications,
  projects,
} from "@/lib/data";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  ExternalLink,
  Briefcase,
  Award,
  FolderOpen,
  GraduationCap,
  User,
  Wrench,
  Sparkles,
  Download,
} from "lucide-react";

const LinkedInIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const navSections = [
  { label: "About", href: "#about", icon: User },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: FolderOpen },
  { label: "Skills", href: "#skills", icon: Wrench },
  { label: "AI & Engineering", href: "#ai-engineering", icon: Sparkles },
  { label: "Certifications", href: "#certifications", icon: Award },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Contact", href: "#contact", icon: Mail },
];

const highlights = [
  { value: "5+", label: "Years Experience", color: "text-blue-400" },
  { value: "35M+", label: "Citizens Supported", color: "text-cyan-400" },
  { value: "150+", label: "REST APIs Integrated", color: "text-purple-400" },
  { value: "15+", label: "Service Modules", color: "text-emerald-400" },
  { value: `${certifications.length}`, label: "Certifications", color: "text-amber-400" },
  { value: `${projects.length}`, label: "Featured Projects", color: "text-indigo-400" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/8 bg-[#020617]">
      {/* Top accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(59,130,246,0.5), rgba(103,232,249,0.5), transparent)",
        }}
      />

      {/* Stats summary bar */}
      <div className="border-b border-white/5 py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
            {highlights.map((h) => (
              <div key={h.label} className="text-center">
                <div className={`font-heading font-bold text-lg md:text-xl ${h.color}`}>
                  {h.value}
                </div>
                <div className="text-slate-400 text-[10px] uppercase tracking-wider mt-0.5 font-medium">
                  {h.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-heading text-xl font-bold mb-3 cursor-pointer inline-block text-left"
            >
              <span className="text-white">Varun</span>
              <span className="text-blue-400">.Karanda</span>
            </button>

            <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4">
              Senior Frontend Engineer engineering scalable, production-grade web applications with React.js, TypeScript, and modern AI acceleration. Core contributor to a state-scale platform serving 35M+ citizens.
            </p>

            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-full mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-300 text-xs font-medium">
                Available for Senior Roles
              </span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2.5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-9 h-9 rounded-xl glass border border-white/8 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"
                title="Email"
              >
                <Mail size={15} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass border border-white/8 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
                title="LinkedIn"
              >
                <LinkedInIcon size={15} />
              </a>
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                className="w-9 h-9 rounded-xl glass border border-white/8 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                title="Phone"
              >
                <Phone size={15} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {navSections.map((s) => (
                <li key={s.label}>
                  <button
                    onClick={() => scrollTo(s.href)}
                    className="text-slate-400 hover:text-blue-400 text-xs md:text-sm transition-all duration-200 cursor-pointer flex items-center gap-2 group w-full text-left"
                  >
                    <s.icon
                      size={13}
                      className="text-slate-600 group-hover:text-blue-400 transition-colors shrink-0"
                    />
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {s.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div>
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Contact Info
            </p>
            <ul className="space-y-2.5 text-xs md:text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-blue-400 transition-colors flex items-center gap-2 group"
                >
                  <Mail size={13} className="text-slate-600 group-hover:text-blue-400 shrink-0" />
                  <span className="break-all">{personalInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-2 group"
                >
                  <LinkedInIcon size={13} />
                  <span>linkedin.com/in/varun-karanda</span>
                  <ExternalLink size={10} className="text-slate-600 group-hover:text-slate-300 ml-auto" />
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                >
                  <Phone size={13} className="text-slate-600 group-hover:text-emerald-400 shrink-0" />
                  <span>{personalInfo.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <MapPin size={13} className="text-slate-600 shrink-0" />
                <span>{personalInfo.location}</span>
              </li>
            </ul>

            <div className="mt-5">
              <a
                href={personalInfo.resumeUrl}
                download="Varun_Karanda_Resume_Optimized.pdf"
                className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 border border-blue-500/25 bg-blue-500/10 hover:bg-blue-500/20 px-4 py-2 rounded-xl transition-all"
              >
                <Download size={13} />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Col 4: Engineering Standards */}
          <div>
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Engineering Focus
            </p>
            <div className="space-y-2 text-xs text-slate-400 leading-relaxed">
              <p>
                <strong className="text-slate-200">Scale:</strong> 35M+ citizens, 150+ REST APIs, sub-second Puppeteer rendering.
              </p>
              <p>
                <strong className="text-slate-200">Quality:</strong> Component library governance, Vitest test-driven debugging, 24-48h code reviews.
              </p>
              <p>
                <strong className="text-slate-200">AI Augmentation:</strong> Terminal-driven Claude Code, Codex, Antigravity, and LangChain exploration.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} Varun Karanda · Senior Frontend Engineer · Kannur, Kerala, India
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-blue-400 transition-colors cursor-pointer border border-white/8 hover:border-blue-500/30 px-3 py-1.5 rounded-lg glass"
          >
            <ArrowUp size={12} />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
