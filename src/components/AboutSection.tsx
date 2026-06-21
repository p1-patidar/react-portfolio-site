import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Hammer, Sparkles, BookOpen, Compass, ChevronDown } from "lucide-react";

interface TimelineItem {
  company: string;
  role: string;
  period: string;
  description: string;
}

const EXPERIENCES: TimelineItem[] = [
  {
    company: "Framer",
    role: "Contract Designer-Engineer",
    period: "2024 - Present",
    description: "Developing highly physical, sound-accented prototype modules, customized CSS canvas models, and micro-interaction documentation templates for design teams."
  },
  {
    company: "Parcha AI",
    role: "Founding UI Lead",
    period: "2022 - 2024",
    description: "Re-engineered chaotic digital clinical chart layouts of modern hospitals into quiet, fast, and highly reliable patient data dashboards, improving task clearance rates by 40%."
  },
  {
    company: "Studio Cream Lab",
    role: "Creative Director",
    period: "2020 - Present",
    description: "Consulting for global clients on high-end interface systems, typography models, brand identity matrices, and bespoke interactive toys."
  },
  {
    company: "Kitt Desktop",
    role: "Primary Interface Engineer",
    period: "2018 - 2020",
    description: "Crafted interactive voice visualizers, tactile potentiometers, and analog synth control modules, creating a high-fidelity retro AI terminal."
  }
];

export default function AboutSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <div id="about-section-wrapper" className="p-1 px-[2px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        
        {/* Core Biography (Left Column) */}
        <div className="lg:col-span-7 space-y-6">
          <p className="font-serif text-2xl text-[#1C1917] leading-relaxed">
            I am a <strong className="font-semibold italic text-[#E67E53]">designer who codes</strong>, engineering aesthetic digital frameworks that bring physics, analog logic, and deep user focus back to the modern web.
          </p>
          
          <p className="font-sans text-xs text-[#44403C] leading-relaxed">
            Over the past eight years, I have built interfaces for wellness trackers, clinical AI environments,
            and retro terminal clients. I believe that digital platforms should not feel like flat pixels on glass; they
            should behave like fine mahogany furniture or responsive electrical equipment—holding micro-resistances,
            expressive curves, and tactile gravity.
          </p>

          <p className="font-sans text-xs text-[#44403C] leading-relaxed">
            By actively writing custom React hook engines, canvas coordinates, and CSS spring definitions, I bypass 
            the cookie-cutter restraints of standardized templates. Every margin is intentionally tuned, every typography pairing is deliberate, and every click is validated.
          </p>

          {/* Core values cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-[#FAF7F2] border border-[#E6E0D5] rounded-xl">
              <span className="font-mono text-[9px] text-[#E87243] font-bold block uppercase tracking-wider">01 // VISUAL RIGOR</span>
              <p className="font-sans text-xs text-[#44403C] mt-2 leading-normal">
                Strict editorial spacing, elegant grid logic, custom editorial serif pairings, and precise container bounds define my craft.
              </p>
            </div>
            <div className="p-4 bg-[#FAF7F2] border border-[#E6E0D5] rounded-xl">
              <span className="font-mono text-[9px] text-[#E87243] font-bold block uppercase tracking-wider">02 // CODE FLUENCY</span>
              <p className="font-sans text-xs text-[#44403C] mt-2 leading-normal">
                Writing actual production ready TypeScript code, spring physics hooks, and custom SVG animation structures. No fake prototypes.
              </p>
            </div>
          </div>
        </div>

        {/* Experience Timeline (Right Column) */}
        <div className="lg:col-span-5 p-6 bg-[#FCFBF9] border border-[#E6E0D5] rounded-2xl flex flex-col justify-between">
          <div>
            <span className="font-mono text-[9px] text-[#78716C] uppercase tracking-wider block">TIMELINE & TRACKS</span>
            <h4 id="timeline-title" className="font-serif text-xl text-[#1C1917] mt-1.5">Experience History</h4>
            <p className="font-sans text-xs text-[#78716C] mt-1 leading-normal">
              Click on past positions to unfold case goals and outcomes.
            </p>
          </div>

          <div className="mt-6 space-y-3 flex-1">
            {EXPERIENCES.map((exp, idx) => {
              const isExpanded = expandedIndex === idx;
              return (
                <div
                  key={idx}
                  id={`experience-row-${idx}`}
                  onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                  className={`p-3.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isExpanded
                      ? "bg-[#FAF7F2] border-[#E67E53]"
                      : "bg-[#FCFBF9] border-[#E6E0D5]/60 hover:border-[#D4CDBF]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-sans font-bold text-xs text-[#1C1917] block">
                        {exp.company}
                      </span>
                      <span className="font-sans text-[11px] text-[#78716C] block mt-0.5">
                        {exp.role}
                      </span>
                    </div>
                    <div className="text-right flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-[#78716C]">{exp.period}</span>
                      <ChevronDown className={`h-3 w-3 text-[#78716C] transform transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-[#E6E0D5]/60"
                      >
                        <p className="font-sans text-xs text-[#44403C] leading-relaxed">
                          {exp.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E0D5]/50 flex items-center justify-between text-[#78716C] text-[10px] font-mono">
            <span>UPTIME // 2016-2026</span>
            <span className="text-[#E87243] font-bold">VERIFIED_LOG_OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}
