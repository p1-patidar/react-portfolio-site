import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, AlertTriangle, Minimize2, CheckCircle2, ChevronRight, LayoutGrid, Palette, Sparkles, BookOpen } from "lucide-react";
import { AuditPoint } from "../types";

const AUDIT_POINTS: AuditPoint[] = [
  {
    id: "nav",
    section: "Header & Navigation",
    issue: "Sprawling, flat design with high vertical spacer noise and no tactile feedback during transition.",
    severity: "low",
    recommendation: "Introduce a floating micro-pill navigator that sits dynamically on top of the page, reducing header clutter and providing visual transitions using layout morphing.",
    redesignImprovement: "Created a glass-morphic floating controller with a springy morphing background element that tracks page segments fluidly."
  },
  {
    id: "typography",
    section: "Typographic Voice",
    issue: "Reliance on standard monolithic sans-serifs leads to standard corporate styling that clashes with 'handcrafted philosophy'.",
    severity: "medium",
    recommendation: "Punctuate the layout with a classic bookish serif (e.g., Playfair Display) for headlines and high-identity taglines, while retaining clean monospace (JetBrains Mono) for metrics.",
    redesignImprovement: "Introduced a sophisticated serif display/sans/mono hierarchy that evokes high-end print design and digital craftsmanship."
  },
  {
    id: "playground",
    section: "Playground & Demos",
    issue: "Playground section relies on flat static clips or external links, offering zero active engagement.",
    severity: "high",
    recommendation: "Build in-browser interactive components. If a designer loves tactile knobs, let users physically rotate knobs and see reactively drawn sine-wave graphics.",
    redesignImprovement: "Created a tactile 'Physical Lab' containing a physics drag anchor, an organic rotary potentiometer dial, and dynamic audio-wave simulations."
  },
  {
    id: "cases",
    section: "Case Study Delivery",
    issue: "Case studies navigate away from the custom site context to external platforms, destroying the designer's immersive world.",
    severity: "high",
    recommendation: "Implement overlay case study sheets that smoothly slide over the layout, preserving state, and keeping users contextualized within the high-contrast cream canvas.",
    redesignImprovement: "Designed expanding side-drawers containing rich mockups, product logs, design philosophies, and core metrics."
  },
  {
    id: "forms",
    section: "Form Kinetics",
    issue: "Standard simple contact forms are boring and feel like an afterthought for a 'creative-director' portfolio.",
    severity: "medium",
    recommendation: "Create a delightful kinetic transaction. For instance, a slide-to-send slider mimicking premium physical device toggles to send notes.",
    redesignImprovement: "Replaced the traditional 'Submit' click with a satisfying spring-loaded 'Slide to Send' unlock mechanism."
  }
];

interface UIAuditPanelProps {
  isAuditOpen: boolean;
  setIsAuditOpen: (open: boolean) => void;
  activeAuditId: string | null;
  setActiveAuditId: (id: string | null) => void;
}

export default function UIAuditPanel({
  isAuditOpen,
  setIsAuditOpen,
  activeAuditId,
  setActiveAuditId,
}: UIAuditPanelProps) {
  const [activeTab, setActiveTab] = useState<"summary" | "checklist">("summary");

  return (
    <>
      {/* Floating Audit Bar (Always visible banner as a status line) */}
      <div id="audit-bar" className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E6E0D5] py-2 px-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-[#E87243] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
              DESIGN ENGINEER PROTO-SYSTEM:
            </span>
            <span className="font-serif italic text-xs text-[#1C1917]">
              Portfolio Web Audit & Redesign Redux
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              id="toggle-audit-btn"
              onClick={() => setIsAuditOpen(!isAuditOpen)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-sans text-xs font-medium cursor-pointer transition-all duration-200 ${
                isAuditOpen
                  ? "bg-[#1C1917] text-[#FAF8F5]"
                  : "bg-[#E67E53]/10 hover:bg-[#E67E53]/20 text-[#E87243]"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              {isAuditOpen ? "Minimize Design Audit" : "Explore Design Audit & Recommendations"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide-out Audit Drawer */}
      <AnimatePresence>
        {isAuditOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            className="fixed top-[44px] right-0 bottom-0 w-full sm:w-[480px] z-40 bg-[#FCFBF9] border-l border-[#E6E0D5] shadow-2xl overflow-y-auto flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#E6E0D5]">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-[#1C1917]">Alex Rivera</h3>
                  <p className="font-sans text-xs text-[#78716C] mt-1 uppercase tracking-wider">
                    UI AUDIT & REDESIGN CRITIQUE MODEL
                  </p>
                </div>
                <button
                  onClick={() => setIsAuditOpen(false)}
                  className="p-1 px-2.5 rounded-md hover:bg-[#FAF8F5] text-[#78716C] border border-[#E6E0D5] flex items-center justify-center cursor-pointer transition-all duration-150"
                >
                  <Minimize2 className="h-4 w-4 text-[#1C1917]" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 mt-6">
                <button
                  onClick={() => setActiveTab("summary")}
                  className={`flex-1 py-1.5 px-3 text-xs font-sans font-medium rounded-md border transition-all ${
                    activeTab === "summary"
                      ? "bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]"
                      : "bg-[#FAF8F5] text-[#78716C] border-[#E6E0D5] hover:border-[#D4CDBF]"
                  }`}
                >
                  Critique Console
                </button>
                <button
                  onClick={() => setActiveTab("checklist")}
                  className={`flex-1 py-1.5 px-3 text-xs font-sans font-medium rounded-md border transition-all ${
                    activeTab === "checklist"
                      ? "bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]"
                      : "bg-[#FAF8F5] text-[#78716C] border-[#E6E0D5] hover:border-[#D4CDBF]"
                  }`}
                >
                  Redesign Checklist
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 p-6 overflow-y-auto">
              {activeTab === "summary" ? (
                <div id="critique-list" className="space-y-6">
                  <div className="p-4 bg-[#FBECE4] rounded-lg border border-[#FBECE4]">
                    <h4 className="font-serif italic font-medium text-sm text-[#1C1917] flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-[#E67E53]" />
                      Audit Methodology
                    </h4>
                    <p className="font-sans text-xs text-[#44403C] mt-2 leading-relaxed">
                      The original portfolio has spectacular static art-direction, but falls short in 
                      client mechanics. Standard pages feel rigid once you look past the beautiful typography. 
                      This redesign preserves his <strong>warm cream layout</strong> while infusing 
                      kinetic micro-logic and functional interactive instances.
                    </p>
                  </div>

                  {AUDIT_POINTS.map((point) => {
                    const isActive = activeAuditId === point.id;
                    return (
                      <div
                        key={point.id}
                        id={`audit-card-${point.id}`}
                        onClick={() => setActiveAuditId(isActive ? null : point.id)}
                        className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "bg-[#FAF7F2] border-[#E67E53] shadow-md-warm"
                            : "bg-[#FCFBF9] border-[#E6E0D5] hover:border-[#D4CDBF]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-sans font-semibold text-xs text-[#1C1917] uppercase tracking-wider">
                            {point.section}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold ${
                              point.severity === "high"
                                ? "bg-red-50 text-red-600 border border-red-200"
                                : point.severity === "medium"
                                ? "bg-amber-50 text-amber-600 border border-amber-200"
                                : "bg-blue-50 text-blue-600 border border-blue-200"
                            }`}
                          >
                            {point.severity} severity
                          </span>
                        </div>

                        <div className="mt-3">
                          <p className="font-sans text-xs font-semibold text-[#1C1917] flex items-start gap-1">
                            <AlertTriangle className="h-3.5 w-3.5 text-[#E67E53] shrink-0 mt-0.5" />
                            <span>Audited Deficit:</span>
                          </p>
                          <p className="font-sans text-xs text-[#44403C] mt-1 leading-relaxed pl-4.5">
                            {point.issue}
                          </p>
                        </div>

                        {/* Interactive Drawer comparison */}
                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-4 pt-4 border-t border-[#E6E0D5] space-y-3"
                            >
                              <div>
                                <span className="font-mono text-[10px] text-[#78716C] uppercase tracking-wider block">
                                  PROPOSAL RECOMMENDATION
                                </span>
                                <p className="font-sans text-[11px] text-[#44403C] mt-1 leading-relaxed italic">
                                  {point.recommendation}
                                </p>
                              </div>
                              <div className="p-2.5 bg-[#FAF8F5] rounded-md border border-[#E6E0D5]">
                                <span className="font-mono text-[10px] text-[#E87243] uppercase tracking-wider font-bold block flex items-center gap-1">
                                  <CheckCircle2 className="h-3.5 w-3.5" /> APPLIED IMPROVEMENT IN REDESIGN
                                </span>
                                <p className="font-sans text-[11px] text-[#1C1917] mt-1 font-medium leading-relaxed">
                                  {point.redesignImprovement}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="flex items-center justify-end mt-2 text-[#78716C]">
                          <span className="font-sans text-[10px] hover:text-[#E87243] flex items-center gap-0.5">
                            {isActive ? "Collapse feedback" : "Expand audit details"}
                            <ChevronRight className={`h-3 w-3 transform transition-transform ${isActive ? "rotate-90" : ""}`} />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div id="audit-checklist-tab" className="space-y-4">
                  <h4 className="font-serif text-lg text-[#1C1917]">Visual & Architecture Upgrades</h4>
                  <p className="font-sans text-xs text-[#78716C] leading-relaxed">
                    Checklist of critical upgrades coded into this redesign to refine original gaps.
                  </p>

                  <div className="space-y-3 mt-4">
                    {[
                      { title: "Floating Pill Navigation Bar", desc: "Allows instant spatial transitions with springy, zero-flicker React indicators instead of heavy static layouts." },
                      { title: "Fluid 3D Bento Layout Coordinates", desc: "Grid segments tilt on coordinates during hover, utilizing framer-motion constraints." },
                      { title: "Live Potentiometer Widget Simulation", desc: "No static representations; custom rotary CSS dials rendering interactive soundwaves." },
                      { title: "Inline Case Study Diaries", desc: "Modular expanders on cards that reveal high-density designer dairy notes, graphics, and interface schemas without navigating away." },
                      { title: "Micro-kinetic Sliders", desc: "Form verification operates on responsive horizontal physics triggers." }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-3 p-3 bg-[#FAF8F5] rounded-lg border border-[#E6E0D5]">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-sans font-medium text-xs text-[#1C1917] block">
                            {item.title}
                          </span>
                          <span className="font-sans text-[11px] text-[#78716C] leading-normal block mt-1">
                            {item.desc}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-[#E6E0D5] bg-[#FAF8F5] flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#78716C]">PORTFOLIO_AUDIT_V2.4</span>
              <button
                onClick={() => setIsAuditOpen(false)}
                className="bg-[#1C1917] hover:bg-[#1C1917]/80 text-[#FAF8F5] py-1.5 px-4 rounded-md font-sans text-xs font-medium cursor-pointer transition-colors"
              >
                Close Panel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
