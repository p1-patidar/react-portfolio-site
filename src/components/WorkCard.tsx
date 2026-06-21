import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../types";

interface WorkCardProps {
  key?: React.Key;
  project: Project;
  onSelect: (project: Project) => void;
  index?: number;
}

export default function WorkCard({ project, onSelect, index = 0 }: WorkCardProps) {
  const displayIndex = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      id={`project-card-${project.id}`}
      whileHover={{ y: -2 }}
      onClick={() => onSelect(project)}
      className="group bg-[#FCFCF9] border border-black/10 hover:bg-[#E5E5E0] p-6 cursor-pointer flex flex-col justify-between h-[320px] transition-all duration-300 relative"
    >
      {/* Card Header details */}
      <div className="flex items-start justify-between w-full">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] text-black/40 font-medium">
            {displayIndex}
          </span>
          <span className="text-[10px] uppercase tracking-widest px-2.5 py-0.5 border border-black/10 rounded-full w-fit bg-black/5 text-black/70 mt-1">
            {project.category}
          </span>
        </div>
        <div className="h-7 w-7 rounded-full border border-black/10 group-hover:bg-[#1A1A1A] group-hover:border-[#1A1A1A] flex items-center justify-center transition-all duration-300">
          <ArrowUpRight className="h-3.5 w-3.5 text-black/50 group-hover:text-[#FCFCF9] transition-colors" />
        </div>
      </div>

      {/* Title & Preview Badge */}
      <div className="my-4 flex items-center gap-4">
        <div
          className="h-12 w-20 border border-black/10 flex items-center justify-center shadow-xs shrink-0 rounded-xs"
          style={{ backgroundColor: project.color }}
        >
          <span className={`font-serif text-[11px] uppercase tracking-wider font-semibold ${project.textColor}`}>
            {project.logoText}
          </span>
        </div>
        <div>
          <h3 className="text-2xl font-serif italic font-light text-[#1A1A1A] group-hover:translate-x-1 duration-300 transition-transform">
            {project.title}
          </h3>
          <p className="text-[11px] text-black/50 uppercase tracking-widest mt-0.5">
            {project.tagline}
          </p>
        </div>
      </div>

      {/* Card Footer detail */}
      <div className="border-t border-black/10 pt-4 mt-auto">
        <p className="font-sans text-xs text-[#1A1A1A]/70 line-clamp-2 leading-relaxed font-light">
          {project.summary}
        </p>
        <div className="flex justify-between items-center mt-3 font-mono text-[9px] text-[#1A1A1A]/40 uppercase tracking-wider">
          <span>PORTFOLIO ENTRY</span>
          <span>RELEASE // {project.year}</span>
        </div>
      </div>
    </motion.div>
  );
}
