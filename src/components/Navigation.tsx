import React from "react";
import { motion } from "motion/react";
import { Compass, Hammer, User, Feather, Send, Activity } from "lucide-react";

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isAuditOpen: boolean;
  setIsAuditOpen: (open: boolean) => void;
}

export default function Navigation({
  activeSection,
  setActiveSection,
  isAuditOpen,
  setIsAuditOpen,
}: NavigationProps) {
  const navItems = [
    { id: "all", label: "All Portfolio", icon: Compass },
    { id: "work", label: "Works", icon: Activity },
    { id: "playground", label: "Playground", icon: Hammer },
    { id: "about", label: "About", icon: User },
    { id: "essays", label: "Writing", icon: Feather },
    { id: "contact", label: "Contact", icon: Send },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-40 flex justify-center px-4">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="flex items-center gap-1 p-1 bg-[#FCFCF9]/90 backdrop-blur-lg border border-black/10 rounded-full shadow-md max-w-full overflow-x-auto no-scrollbar scroll-smooth"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className="relative flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full font-sans text-xs font-semibold cursor-pointer select-none transition-colors duration-200 outline-hidden whitespace-nowrap text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 bg-[#E5E5E0] rounded-full -z-10"
                  transition={{ type: "spring", damping: 15, stiffness: 130 }}
                />
              )}
              <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#1A1A1A]" : "text-black/40"}`} />
              <span className={isActive ? "text-[#1A1A1A] font-medium" : "text-black/50"}>
                {item.label}
              </span>
            </button>
          );
        })}
      </motion.div>
    </div>
  );
}
