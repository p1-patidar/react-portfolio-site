import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, GraduationCap, Hammer, Compass, MessageSquare, Newspaper } from "lucide-react";
import { Project } from "./types";

// Import modular sub-components
import UIAuditPanel from "./components/UIAuditPanel";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import WorkCard from "./components/WorkCard";
import CaseStudyDrawer from "./components/CaseStudyDrawer";
import Playground from "./components/Playground";
import AboutSection from "./components/AboutSection";
import Essays from "./components/Essays";
import ContactForm from "./components/ContactForm";

const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "lume",
    title: "Lume",
    tagline: "A beautiful biological rhythm and cognitive state tracker.",
    category: "CYCLE & BIOTECH",
    year: "2024",
    summary: "Created the primary interface models, privacy schemas, and physical visual graphs for women logging cellular, cycle, and circadian rhythms.",
    color: "#F6DDD2", // soft warm peach coral
    textColor: "text-[#4A3026]",
    logoText: "LUME",
    details: {
      overview: "Lume leverages biometrics, circadian records, and cycle logging to yield a calm, quiet, and hyper-private window into cellular state. Instead of screaming medical panic, the UI is styled with biological curves, fluid timelines, and spacious cream accents.",
      challenge: "Most cycle-trackers contain stressful trackers, neon pink overlays, intrusive data requests, and standard corporate list controls. Overriding this noise to make user interaction feel deeply secure and restorative was the primary challenge.",
      solution: "Engineered high-end private local database structures and mapped the interface on clean, low-contrast natural gradients. Configured a central 'tactile clock' widget illustrating cycle overlap in relative arcs and layers.",
      interfaceMechanics: [
        "Tactile cycle arc overlap widget utilizing canvas geometry and friction controls",
        "Circadian log schedules with adaptive lighting matching real-world sun coordinates",
        "Encrypted offline syncing indices showing zero-exposure logs"
      ],
      metrics: [
        "User Engagement: 84% weekly log retention",
        "Visual Relief: 92% stress satisfaction scores",
        "Sync Latency: Under 80ms offline persistence"
      ]
    }
  },
  {
    id: "kitt",
    title: "Kitt Desktop",
    tagline: "Supercharged retro-analog desktop assistant dashboard.",
    category: "AI TERMINAL",
    year: "2023",
    summary: "Designed tactical dials, simulated sound wave coordinates, and mechanical widgets, creating a tactile dashboard interface for AI desktop environments.",
    color: "#E6DBC9", // soft cream gray
    textColor: "text-[#3B3428]",
    logoText: "KITT",
    details: {
      overview: "Kitt is a conversational client designed to live right on your workstation screen as a tactile physical hardware terminal. It uses dial interfaces, retro grid coordinates, and physical sound knobs.",
      challenge: "AI chats have fallen into boring, standardized Slack-like panels featuring a standard scrolling thread. Making AI feel physical, interactive, and heavy was our core target.",
      solution: "Developed mock dials, real-time oscillating sine canvases, and responsive mechanical button matrices that register spring-like press actions.",
      interfaceMechanics: [
        "Micro-potentiometers controlling voice response pitch and model context parameters",
        "Audio wave oscillators written in customizable SVG coordinates",
        "Tactile terminal logs which user handles physically scroll using inertia"
      ],
      metrics: [
        "Interface Friction: High spatial satisfaction",
        "Action Clearance: 45% faster prompt updates",
        "Visual Delight: 3.5x boost in user playtime metrics"
      ]
    }
  },
  {
    id: "parcha",
    title: "Parcha AI",
    tagline: "Simplified Hospital information records and clinical workspaces.",
    category: "MEDTECH SUITE",
    year: "2022",
    summary: "Re-engineered cluttered, confusing EMR charts of large Indian hospital ICU systems into clean, fast clinical views, saving time and human stress.",
    color: "#D0DAD5", // soft gray green
    textColor: "text-[#283830]",
    logoText: "PRCH",
    details: {
      overview: "Parcha simplifies chaotic hospital charts into highly refined clinical capsules. It indexes active physician summaries, patient labs, and visual alerts into a calm, high-contrast digital dashboard.",
      challenge: "Standard clinical registries represent rows and columns of unstyled, high-alert orange/red texts, leading to extreme cognitive fatigue and critical dosage reporting errors.",
      solution: "Re-designed the typography sizing and unified colors under a medical-sage scale. Grouped reports into interactive vertical sheets that fold under spring tension.",
      interfaceMechanics: [
        "Folding report widgets that expand under inertia gestures",
        "Visual medication alarms highlighted purely in subtle sepia border offsets",
        "Unified search index which auto-focuses via physical keyboard shortcuts"
      ],
      metrics: [
        "ICU Clearance Speed: 32 minutes saved/physician shift",
        "Dosage Read Error Rates: Dropped to near 0%",
        "Cognitive fatigue logs: 65% improvement reports"
      ]
    }
  },
  {
    id: "fable",
    title: "Fable",
    tagline: "A narrative cell-sandbox for collaboration and publishing.",
    category: "CREATIVE ENGINE",
    year: "2024",
    summary: "Built structural grids, expandable canvas cells, and minimal text styling to foster deep-focus writing, outlining, and outline publishing.",
    color: "#E2D0D4", // dusty lilac
    textColor: "text-[#4A2D33]",
    logoText: "FBL.",
    details: {
      overview: "Fable is an interactive layout workspace designed for visual storytellers and creators. Instead of typing into a linear Word document, writing is organized in tactile cells that connect to form custom map directories.",
      challenge: "Text-editors restrict layouts to simple left-aligned grids, failing to allow creators to cluster, layer, or mapping narratives physically.",
      solution: "Coded dynamic bounding boxes with canvas grids. Implemented micro spring panels that users drag-attach together like physical cork boards.",
      interfaceMechanics: [
        "Connecting link strands showing tension vectors under coordinate movement",
        "Focused editorial view-nodes with custom typography pairings",
        "Fluid grid expansion that pushes surrounding containers organically"
      ],
      metrics: [
        "Log retention: 70% increase in daily drafts",
        "Mapping coherence: Users organize 4x more chapters",
        "Collaboration loops: Zero latency shared threads"
      ]
    }
  }
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("all");
  const [isAuditOpen, setIsAuditOpen] = useState<boolean>(false);
  const [activeAuditId, setActiveAuditId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const isProgrammaticScroll = React.useRef(false);
  const scrollTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate top progress bar
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = (window.scrollY / docHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }

      // 2. Scroll Spy: Detect which section is currently active if NOT programmatically scrolling
      if (!isProgrammaticScroll.current) {
        const sections = [
          { id: "all", elementId: "root-theme-wrapper" },
          { id: "work", elementId: "works-section" },
          { id: "playground", elementId: "playground-section" },
          { id: "about", elementId: "about-section" },
          { id: "essays", elementId: "essays-section" },
          { id: "contact", elementId: "contact-section" },
        ];

        // If very close to top, fallback to 'all'
        if (window.scrollY < 180) {
          setActiveSection("all");
          return;
        }

        let currentSection = "all";
        // Iterate backwards from the bottom to find the current active section
        for (let i = sections.length - 1; i >= 0; i--) {
          const item = sections[i];
          if (item.elementId === "root-theme-wrapper") continue;
          const el = document.getElementById(item.elementId);
          if (el) {
            const rect = el.getBoundingClientRect();
            // If the element's top is in/above the top half of viewport
            if (rect.top <= window.innerHeight / 3.5) {
              currentSection = item.id;
              break;
            }
          }
        }
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial run to calculate page progress on load
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    isProgrammaticScroll.current = true;
    setActiveSection(sectionId);
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    if (sectionId === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const elementId = {
        work: "works-section",
        playground: "playground-section",
        about: "about-section",
        essays: "essays-section",
        contact: "contact-section",
      }[sectionId];

      if (elementId) {
        const el = document.getElementById(elementId);
        if (el) {
          const offset = 60; // perfect margin gap for layout alignment
          const topPos = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: topPos, behavior: "smooth" });
        }
      }
    }

    // Reactivate scroll spy tracking once the smooth scrolling animation finishes
    scrollTimeout.current = setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 850);
  };

  return (
    <div id="root-theme-wrapper" className="min-h-screen bg-[#FCFCF9] pb-32 text-[#1A1A1A] selection:bg-[#E5E5E0] selection:text-[#1A1A1A] relative">
      {/* Terracotta horizontal scroll progress indicator */}
      <div 
        id="viewport-scroll-progress" 
        className="fixed top-0 left-0 h-1 bg-[#E87243] z-50 transition-all duration-75 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Absolute layout accents for the Artistic Flair theme */}
      <div className="hidden xl:block fixed left-8 top-1/2 -translate-y-1/2 [writing-mode:vertical-lr] text-[10px] uppercase tracking-[0.4em] text-black/30 select-none pointer-events-none">
        SA. SINHA / DESIGN ARCHIVE 2026/024
      </div>
      <div className="hidden xl:block fixed right-8 top-1/2 -translate-y-1/2 [writing-mode:vertical-lr] text-[10px] uppercase tracking-[0.4em] text-black/30 select-none pointer-events-none rotate-180">
        INTERDISCIPLINARY DESIGN & PRECISION
      </div>

      {/* Floating UI Audit Overlay Trigger Panel */}
      <UIAuditPanel
        isAuditOpen={isAuditOpen}
        setIsAuditOpen={setIsAuditOpen}
        activeAuditId={activeAuditId}
        setActiveAuditId={setActiveAuditId}
      />

      {/* Floating navigation pills controller */}
      <Navigation
        activeSection={activeSection}
        setActiveSection={handleNavClick}
        isAuditOpen={isAuditOpen}
        setIsAuditOpen={setIsAuditOpen}
      />

      {/* Hero display block */}
      <Hero
        setIsAuditOpen={setIsAuditOpen}
        isAuditOpen={isAuditOpen}
      />

      {/* Interactive Main Body Container */}
      <main className="max-w-7xl mx-auto px-6 mt-8 space-y-24">
        
        {/* Dynamic All-Context / Works block */}
        <section id="works-section" className="space-y-6 pt-6Scroll pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-black/10 pb-4">
            <div>
              <span className="font-mono text-[9px] text-black/55 uppercase tracking-wider block">CAPSULE HIGHLIGHTS</span>
              <h2 className="font-serif text-3xl font-light italic text-[#1A1A1A] mt-1">Featured design systems</h2>
            </div>
            <p className="font-sans text-xs text-black/55 max-w-xs leading-normal">
              Click on any case card to slide out inline design logs, challenge statements, and custom metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {PORTFOLIO_PROJECTS.map((proj, idx) => (
              <WorkCard
                key={proj.id}
                project={proj}
                index={idx}
                onSelect={(p) => {
                  setSelectedProject(p);
                  // Match visual audit hooks
                  if (isAuditOpen) {
                    setActiveAuditId("cases");
                  }
                }}
              />
            ))}
          </div>
        </section>

        {/* Dynamic All-Context / Playground Sandbox */}
        <section id="playground-section" className="space-y-6 pt-6Scroll pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-black/10 pb-4">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/60 font-semibold uppercase tracking-wider block">
                CRAFT_PLAYSPACE // INTERACTIVE
              </span>
              <h2 className="font-serif text-3xl font-light italic text-[#1A1A1A] mt-1">Skeuomorphic hardware simulation</h2>
            </div>
            <p className="font-sans text-xs text-black/55 max-w-xs leading-normal">
              Direct in-browser tactile widgets. Rotate the frequency dial, toggle spring presets, or test card tilt depth angles.
            </p>
          </div>

          <Playground />
        </section>

        {/* Dynamic All-Context / About Section */}
        <section id="about-section" className="space-y-6 pt-6Scroll pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-black/10 pb-4">
            <div>
              <span className="font-mono text-[9px] text-black/55 uppercase tracking-wider block">BIOGRAPHY LOG</span>
              <h2 className="font-serif text-3xl font-light italic text-[#1A1A1A] mt-1">Handcrafted user-interface values</h2>
            </div>
            <p className="font-sans text-xs text-black/55 max-w-xs leading-normal">
              Combining rigid mathematical structural coding with fine organic graphic art.
            </p>
          </div>

          <AboutSection />
        </section>

        {/* Dynamic All-Context / Writing (Essays) */}
        <section id="essays-section" className="space-y-6 pt-6Scroll pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-black/10 pb-4">
            <div>
              <span className="font-mono text-[9px] text-black/55 uppercase tracking-wider block">DESIGN PHILOSOPHY PAPERS</span>
              <h2 className="font-serif text-3xl font-light italic text-[#1A1A1A] mt-1">Articles on digital craftsmanship</h2>
            </div>
            <p className="font-sans text-xs text-black/55 max-w-xs leading-normal">
              Investigating shadows, synthetic wave sounds, and grid inertial models on the web canvas.
            </p>
          </div>

          <Essays />
        </section>

        {/* Dynamic All-Context / Contact form slide dispatche */}
        <section id="contact-section" className="space-y-6 pt-6Scroll pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-black/10 pb-4">
            <div>
              <span className="font-mono text-[9px] text-[#1A1A1A]/70 font-semibold uppercase tracking-wider block">DISPATCH // INQUIRIES</span>
              <h2 className="font-serif text-3xl font-light italic text-[#1A1A1A] mt-1">Acquire services or project quotes</h2>
            </div>
            <p className="font-sans text-xs text-black/55 max-w-xs leading-normal">
              Slide the locking trigger handle completely to verify transmission and release haptic tones.
            </p>
          </div>

          <ContactForm />
        </section>

      </main>

      {/* Case Study slider drawer */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyDrawer
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
