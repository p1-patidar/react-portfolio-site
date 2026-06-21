import React from "react";
import { motion } from "motion/react";
import { X, Calendar, Layers, Shield, Sparkles, AlertCircle, Cpu } from "lucide-react";
import { Project } from "../types";

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  if (!project) return null;

  return (
    <div id="case-study-overlay" className="fixed inset-0 z-50 flex justify-end">
      {/* Blurred Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1917]/20 backdrop-blur-xs cursor-pointer"
      />

      {/* Drawer Panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 24, stiffness: 100 }}
        className="relative w-full sm:w-[600px] md:w-[700px] h-full bg-[#FCFBF9] border-l border-[#E6E0D5] shadow-2xl overflow-y-auto flex flex-col"
      >
        {/* Header bar */}
        <div className="sticky top-0 bg-[#FCFBF9]/95 backdrop-blur-md border-b border-[#E6E0D5] p-6 z-10 flex items-center justify-between">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#E87243] font-semibold">
              {project.category} // {project.year}
            </span>
            <h3 id="drawer-project-title" className="font-serif text-2xl text-[#1C1917] mt-1">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-3 rounded-md hover:bg-[#FAF8F5] text-[#78716C] border border-[#E6E0D5] flex items-center justify-center cursor-pointer transition-all duration-150"
          >
            <X className="h-4 w-4 text-[#1C1917]" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-8 flex-1">
          {/* Cover Header Banner Mockup */}
          <div
            className="w-full h-48 md:h-64 rounded-xl flex items-center justify-center relative overflow-hidden shadow-xs border border-[#E6E0D5]"
            style={{ backgroundColor: project.color }}
          >
            <div className={`p-6 text-center ${project.textColor}`}>
              <span className="font-mono text-xs uppercase tracking-widest block opacity-70">
                CASE MODEL ACTIVE
              </span>
              <span className="font-serif italic text-4xl md:text-5xl font-bold mt-2 block">
                {project.logoText}
              </span>
              <p className="font-sans text-xs mt-3 max-w-md mx-auto leading-relaxed opacity-90">
                {project.tagline}
              </p>
            </div>
            {/* Subtle UI accent layout vector */}
            <div className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-[#1C1917]/10 to-transparent pointer-events-none" />
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-b border-[#E6E0D5] pb-6">
            <div>
              <span className="font-mono text-[9px] text-[#78716C] uppercase tracking-wider block">PROJECT SPEC</span>
              <span className="font-sans text-xs text-[#1C1917] font-semibold mt-1 block">Full Product Redesign</span>
            </div>
            <div>
              <span className="font-mono text-[9px] text-[#78716C] uppercase tracking-wider block">DELIVERABLE</span>
              <span className="font-sans text-xs text-[#1C1917] font-semibold mt-1 block">High Fidelity Prototypes</span>
            </div>
            <div className="col-span-2 md:col-span-1">
              <span className="font-mono text-[9px] text-[#78716C] uppercase tracking-wider block">TACTILE ASSETS</span>
              <span className="font-sans text-xs text-[#1C1917] font-semibold mt-1 block">Framer Custom Scripting</span>
            </div>
          </div>

          {/* Detailed design overview logs */}
          <div className="space-y-4">
            <h4 id="overview-header" className="font-serif text-lg text-[#1C1917] border-l-2 border-[#E67E53] pl-2.5">
              The Design Log overview
            </h4>
            <p className="font-sans text-xs text-[#44403C] leading-neutral">
              {project.details.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Challenge */}
            <div className="p-4 bg-[#FAF7F2] border border-[#E6E0D5] rounded-xl space-y-2">
              <span className="font-mono text-[9px] text-[#E87243] font-semibold uppercase tracking-wider flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5" /> THE CLINICAL CHALLENGE
              </span>
              <p className="font-sans text-xs text-[#44403C] leading-neutral">
                {project.details.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="p-4 bg-emerald-50/50 border border-emerald-200/50 rounded-xl space-y-2">
              <span className="font-mono text-[9px] text-emerald-600 font-semibold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" /> HANDCRAFTED SOLUTION
              </span>
              <p className="font-sans text-xs text-[#44403C] leading-neutral">
                {project.details.solution}
              </p>
            </div>
          </div>

          {/* Tactile Interface Mechanics details */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-[#1C1917] border-l-2 border-[#E67E53] pl-2.5">
              Key Interface mechanics
            </h4>
            <div className="space-y-2.5">
              {project.details.interfaceMechanics.map((mech, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className="h-5 w-5 rounded-full bg-[#1C1917] text-[#FAF8F5] text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="font-sans text-xs text-[#44403C] mt-0.5 leading-normal">
                    {mech}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Metrical output if any */}
          {project.details.metrics && (
            <div className="p-4.5 bg-[#1C1917] text-[#FAF8F5] rounded-xl space-y-3">
              <span className="font-mono text-[9px] text-[#E67E53] uppercase tracking-wider block">
                METRIC PERFORMANCE GAINS (USER OUTCOMES)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {project.details.metrics.map((m, i) => {
                  const [bigTitle, ...rest] = m.split(":");
                  return (
                    <div key={i} className="border-l border-white/20 pl-3">
                      <span className="font-serif italic text-lg text-white font-semibold">
                        {bigTitle}
                      </span>
                      <span className="font-sans text-[11px] text-white/70 block mt-0.5">
                        {rest.join(":")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Sticky footer action */}
        <div className="p-6 border-t border-[#E6E0D5] bg-[#FAF8F5] flex justify-between items-center">
          <span className="font-mono text-[10px] text-[#78716C]">Portfolio Craft • Redux Model</span>
          <button
            onClick={onClose}
            className="py-1.5 px-4 bg-[#1C1917] hover:bg-[#1C1917]/85 text-[#FAF8F5] rounded-md font-sans text-xs font-semibold cursor-pointer transition-colors"
          >
            Finished Reading
          </button>
        </div>
      </motion.div>
    </div>
  );
}
