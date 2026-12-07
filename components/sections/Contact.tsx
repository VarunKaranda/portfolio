"use client";

import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeInUp,
  scaleIn,
  viewportOptions,
} from "@/lib/animations";
import { personalInfo } from "@/lib/data";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  ExternalLink,
  Send,
} from "lucide-react";

const LinkedInIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const contactCards = [
  {
    icon: Mail,
    label: "Primary Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40",
    iconBg: "bg-blue-500/15 border-blue-500/20",
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn Profile",
    value: "in/varun-karanda",
    href: personalInfo.linkedin,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/20 hover:border-cyan-500/40",
    iconBg: "bg-cyan-500/15 border-cyan-500/20",
  },
  {
    icon: Phone,
    label: "Direct Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/40",
    iconBg: "bg-emerald-500/15 border-emerald-500/20",
  },
  {
    icon: MapPin,
    label: "Work Location",
    value: personalInfo.location,
    href: null,
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
    iconBg: "bg-purple-500/15 border-purple-500/20",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-padding scroll-mt-20 max-w-7xl mx-auto px-6"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOptions}
      >
        {/* Header */}
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Let&apos;s Connect
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mb-6" />
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            I am actively considering Senior Frontend Engineer and Senior React Engineer roles. Reach out directly to discuss how I can contribute to your engineering team.
          </p>
        </motion.div>

        {/* Status badge */}
        <motion.div
          variants={scaleIn}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex items-center gap-2.5 glass border border-emerald-500/30 px-5 py-2.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-medium text-xs md:text-sm">
              Available for Full-time Senior Engineering Opportunities
            </span>
          </div>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12 items-stretch"
        >
          {contactCards.map((card, i) => (
            <motion.div
              key={card.label}
              variants={fadeInUp}
              custom={i}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {card.href ? (
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`flex flex-col items-center glass border ${card.bg} rounded-2xl p-5 text-center transition-all duration-200 group h-full`}
                >
                  <div
                    className={`w-11 h-11 mb-3 rounded-xl border ${card.iconBg} flex items-center justify-center ${card.color} shrink-0`}
                  >
                    <card.icon size={18} />
                  </div>
                  <p className="text-slate-400 text-xs mb-1 shrink-0 font-medium">
                    {card.label}
                  </p>
                  <p
                    className={`${card.color} text-xs font-semibold group-hover:underline leading-snug mt-auto truncate`}
                  >
                    {card.value}
                  </p>
                </a>
              ) : (
                <div
                  className={`flex flex-col items-center glass border ${card.bg} rounded-2xl p-5 text-center cursor-default h-full`}
                >
                  <div
                    className={`w-11 h-11 mb-3 rounded-xl border ${card.iconBg} flex items-center justify-center ${card.color} shrink-0`}
                  >
                    <card.icon size={18} />
                  </div>
                  <p className="text-slate-400 text-xs mb-1 shrink-0 font-medium">
                    {card.label}
                  </p>
                  <p
                    className={`${card.color} text-xs font-semibold leading-snug mt-auto truncate`}
                  >
                    {card.value}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Dual Primary Action CTA: Email & Download Resume */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap items-center justify-center gap-4 text-center"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 text-sm cursor-pointer"
          >
            <Send size={15} />
            <span>Send Email</span>
          </a>

          <a
            href={personalInfo.resumeUrl}
            download="Varun_Karanda_Resume_Optimized.pdf"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 glass hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 transition-all text-sm cursor-pointer"
          >
            <Download size={15} className="text-cyan-400" />
            <span>Download Verified Resume</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
