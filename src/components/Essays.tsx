import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, User, Calendar, Clock, ArrowLeft, Bookmark } from "lucide-react";
import { Essay } from "../types";

const ESSAYS: Essay[] = [
  {
    id: "shadows",
    title: "Subtle Shadows on Native iOS & Web Canvas",
    published: "Oct 12, 2024",
    readingTime: "4 min read",
    summary: "Standard card shadows look cheap because authors rely on monolithic values. Let's study layering alpha curves to achieve rich skeuomorphic depth.",
    content: `Many designers and web engineers construct card elevations using standard CSS properties like \`box-shadow: 0 4px 10px rgba(0,0,0,0.1)\`. The result is a rigid, flat, grey aura that immediately signals simulated design and breaks skeuomorphic integrity.

In physical paper layers, light diffuses in multiple nested rings. To replicate this on modern displays, we must employ shadow layering:
1. An ambient ground-level low-contrast ring to anchor coordinates.
2. A key-light projection ring throwing distinct directional margins.
3. An internal sharp border offset to prevent bleeding.

By scripting layered CSS variables or leveraging multiple stacked shadow clauses, flat cards transform into heavy, tactile chunks that feel satisfying to touch, hover, and press.`
  },
  {
    id: "micro-sound",
    title: "The Case for Skeuomorphic Interface Soundscapes",
    published: "Aug 04, 2024",
    readingTime: "6 min read",
    summary: "Web interfaces are silent and dead. Let's explore how subtle synthetic click/tack tones can guide UX and trigger delightful user haptics.",
    content: `Our physical world is loud. Every slider clicked, potentiometer dialed, or key pressed releases acoustic vibrations. Yet the digital world in which we spend hours remains entirely deaf.

By integrating the HTML Web Audio API natively, we can generate real-time microscopic tone clips. We shouldn't use heavy MP3 sound files that lag on cell connections. Instead, we can synthesize organic sine or triangle frequencies under 200 ms that morph during mouse friction.

When a client drags a custom dial, we play micro oscillator ticks that accelerate as speed steps scale. Users immediately report feeling high physical grip, proving that multi-sensory interfaces are far more immersive.`
  },
  {
    id: "spring-tension",
    title: "The Mechanics of Spring Damping on Web Grids",
    published: "May 29, 2024",
    readingTime: "5 min read",
    summary: "Standard ease-out transitions look repetitive and mechanical. We study custom coefficient math to make page changes feel alive.",
    content: `Default CSS bezier transitions operate on static time vectors (like \`transition: all 0.3s ease-out\`). On a beautiful interface, these appear synthetic and predictable. Because they always take exactly 300 ms, they feel like computer routines rather than responsive objects.

When engineering custom sliders or bento grids, we should prefer physically modeled spring constraints:
- **Mass (m)**: Affects the inertia and weight of the movement.
- **Stiffness (k)**: Dictates the elasticity and acceleration bounds.
- **Damping (c)**: Restricts excessive canvas oscillation.

By defining cohesive cubic-spring rates—where larger components take slightly longer to settle than fine indicators—we achieve a harmonious digital world that mimics the natural pacing of our universe.`
  }
];

export default function Essays() {
  const [selectedEssay, setSelectedEssay] = useState<Essay | null>(null);

  return (
    <div id="essays-wrapper" className="p-1 px-[2px]">
      <AnimatePresence mode="wait">
        {!selectedEssay ? (
          // Grid of Essays
          <motion.div
            key="gird"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 focus-within:ring-0"
          >
            {ESSAYS.map((essay) => (
              <div
                key={essay.id}
                id={`essay-card-${essay.id}`}
                onClick={() => setSelectedEssay(essay)}
                className="group p-5 bg-[#FCFBF9] border border-[#E6E0D5] hover:border-[#D4CDBF] rounded-2xl flex flex-col justify-between h-[250px] cursor-pointer transition-all duration-300 shadow-3xs"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#78716C]">
                    <Clock className="h-3.5 w-3.5" />
                    <span className="font-mono text-[9px] uppercase tracking-wider">{essay.readingTime}</span>
                  </div>
                  
                  <h4 id={`essay-title-${essay.id}`} className="font-serif italic text-lg text-[#1C1917] font-semibold mt-3.5 group-hover:text-[#E87243] transition-colors line-clamp-2">
                    {essay.title}
                  </h4>
                  
                  <p className="font-sans text-xs text-[#44403C] mt-2.5 leading-relaxed line-clamp-3">
                    {essay.summary}
                  </p>
                </div>

                <div className="border-t border-[#E6E0D5]/60 pt-3 flex justify-between items-center mt-4">
                  <span className="font-mono text-[9px] text-[#78716C]">PUBLISHED: {essay.published}</span>
                  <span className="font-sans text-[11px] font-semibold text-[#1C1917] group-hover:underline flex items-center gap-0.5">
                    Read Essay
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          // Individual Essay Reader page
          <motion.div
            key="reader"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-[#FCFBF9] border border-[#E6E0D5] rounded-2xl p-6 md:p-8 mt-6 max-w-3xl mx-auto"
          >
            <button
              onClick={() => setSelectedEssay(null)}
              className="mb-8 font-sans text-xs font-semibold text-[#78716C] hover:text-[#1C1917] flex items-center gap-1.5 cursor-pointer border border-[#E6E0D5] p-1.5 px-3 rounded-lg bg-white shadow-2xs hover:border-[#D4CDBF]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to writing
            </button>

            <div className="space-y-4 border-b border-[#E6E0D5] pb-6">
              <div className="flex items-center gap-3 text-[#78716C] font-mono text-[10px] uppercase">
                <span className="bg-[#FAF7F2] p-1 px-2 rounded border border-[#E6E0D5]">{selectedEssay.readingTime}</span>
                <span>•</span>
                <span>{selectedEssay.published}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-bold leading-tight">
                {selectedEssay.title}
              </h2>
            </div>

            <div className="mt-8 space-y-6 text-sm text-[#44403C] leading-relaxed whitespace-pre-line font-sans prose max-w-none">
              {selectedEssay.content}
            </div>

            <div className="mt-12 pt-6 border-t border-[#E6E0D5] flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#78716C]">Portfolio Craft • Essay Reader</span>
              <button
                onClick={() => setSelectedEssay(null)}
                className="py-1.5 px-4 bg-[#1C1917] text-white rounded-md text-xs font-sans cursor-pointer hover:bg-[#1C1917]/80"
              >
                Close Essay
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
