"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  staggerContainer,
  fadeInUp,
  staggerContainerFast,
  viewportOptions,
} from "@/lib/animations";
import { certifications, type Certification } from "@/lib/data";
import {
  ExternalLink,
  BadgeCheck,
  CheckCircle2,
  Award,
  Sparkles,
  Eye,
  X,
} from "lucide-react";

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewCert]);

  return (
    <section
      id="certifications"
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
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/25 mb-4 text-blue-400">
            <Award size={20} />
          </div>
          <p className="text-blue-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            Verified Credentials &amp; Training
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Certifications &amp; Professional Training
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Continuous professional mastery across cloud AI foundations, terminal agent tooling, and agentic LLM systems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mt-5" />
        </motion.div>

        {/* Cert grid */}
        <motion.div
          variants={staggerContainerFast}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              variants={fadeInUp}
              custom={i}
              className="relative glass border border-white/8 hover:border-white/20 rounded-2xl p-6 group cursor-default transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header: Issuer badge & status */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400 font-semibold px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20">
                    {cert.issuer}
                  </span>
                  {cert.verified ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                      <BadgeCheck size={14} className="text-emerald-400" />
                      Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                      <CheckCircle2 size={13} className="text-slate-400" />
                      Completed
                    </span>
                  )}
                </div>

                {/* Cert name */}
                <h3 className="font-heading font-semibold text-white text-base leading-snug mb-2 group-hover:text-blue-300 transition-colors">
                  {cert.name}
                </h3>
                {cert.issuedDate && (
                  <p className="text-[11px] text-slate-400">
                    Issued {cert.issuedDate}
                    {cert.expiryDate ? ` · Expires ${cert.expiryDate}` : ""}
                  </p>
                )}
              </div>

              {/* Footer link / credential ID */}
              <div className="pt-4 border-t border-white/8 mt-4 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3 flex-wrap">
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-400 hover:text-cyan-300 font-medium transition-colors"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-slate-400 font-mono text-[11px]">
                      {cert.credentialId}
                    </span>
                  )}
                  {cert.certificateImage && (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-white font-medium transition-colors cursor-pointer"
                    >
                      <Eye size={12} className="text-cyan-400" />
                      <span>Certificate</span>
                    </button>
                  )}
                </div>
                {cert.verified && (
                  <span className="text-[10px] text-slate-400 font-mono shrink-0">
                    ID: {cert.credentialId.slice(0, 8)}...
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* AI Competency Callout */}
        <motion.div
          variants={fadeInUp}
          className="mt-8 glass rounded-xl p-5 border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-gradient-to-r from-purple-950/20 via-slate-900/40 to-blue-950/20"
        >
          <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400 shrink-0">
            <Sparkles size={20} />
          </div>
          <div className="flex-1">
            <h4 className="text-white text-sm font-semibold mb-1">
              Continuous Professional Advancement in Agentic Systems
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Actively expanding beyond traditional frontend architectures into practical LLM orchestration, structured output generation, and autonomous agent tooling.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Certificate Image Preview Modal */}
      <AnimatePresence>
        {previewCert && previewCert.certificateImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${previewCert.name} Certificate`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl glass border border-white/15 rounded-2xl p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400 font-semibold">
                    {previewCert.issuer}
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                    {previewCert.name}
                  </h3>
                  {previewCert.issuedDate && (
                    <p className="text-xs text-slate-400 mt-0.5">
                      Issued {previewCert.issuedDate}
                      {previewCert.expiryDate
                        ? ` · Expires ${previewCert.expiryDate}`
                        : ""}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden border border-white/10 bg-white">
                <Image
                  src={previewCert.certificateImage}
                  alt={`${previewCert.name} Certificate issued by ${previewCert.issuer}`}
                  width={945}
                  height={729}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>

              {previewCert.link && (
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono">
                    Credential ID: {previewCert.credentialId}
                  </span>
                  <a
                    href={previewCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors"
                  >
                    <span>Verify on Credly</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
