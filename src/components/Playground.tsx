import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Sliders, RotateCcw, Volume2, Move, HelpCircle, Activity } from "lucide-react";

export default function Playground() {
  // Toy 1: Tactile Rotary Dial State
  const [dialAngle, setDialAngle] = useState(45); // degrees
  const [sineFrequency, setSineFrequency] = useState(2.2); // Hz
  const dialRef = useRef<HTMLDivElement>(null);
  const isDraggingDial = useRef(false);

  // Toy 2: Kinetic Anchor State
  const [anchorGravity, setAnchorGravity] = useState(0.08); // Spring damping ratio
  const [springState, setSpringState] = useState({ x: 120, y: 120 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Interactive mouse events for Rotary Dial dragging
  const handleDialMouseDown = (e: React.MouseEvent) => {
    isDraggingDial.current = true;
    updateDialAngle(e.clientX, e.clientY);
  };

  const updateDialAngle = (clientX: number, clientY: number) => {
    if (!dialRef.current) return;
    const rect = dialRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;
    let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
    if (angle < 0) angle += 360;

    // Convert angle to normalized frequency [1.0 to 10.0]
    const calculatedFrequency = ((angle / 360) * 8.8 + 1.2);
    
    setDialAngle(angle);
    setSineFrequency(parseFloat(calculatedFrequency.toFixed(1)));
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDraggingDial.current) {
        updateDialAngle(e.clientX, e.clientY);
      }
    };
    const handleGlobalMouseUp = () => {
      isDraggingDial.current = false;
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);
    window.addEventListener("mouseup", handleGlobalMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("mouseup", handleGlobalMouseUp);
    };
  }, []);

  // Frame Motion drag coordinates for Toy 2
  const dragX = useMotionValue(120);
  const dragY = useMotionValue(120);

  const springX = useSpring(dragX, { damping: 12, stiffness: 90 });
  const springY = useSpring(dragY, { damping: 12, stiffness: 90 });

  // For 3D Tilt Card (Toy 3)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [20, -20]), { damping: 15 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-20, 20]), { damping: 15 });

  function handlePerspectiveMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  }

  function handlePerspectiveLeave() {
    x.set(0);
    y.set(0);
  }

  // Trigger simple tick sound on click
  const triggerTick = (freqMultiplier: number = 1) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(440 * freqMultiplier, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
      osc.start();
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
      setTimeout(() => {
        try { osc.stop(); } catch {}
      }, 200);
    } catch {}
  };

  return (
    <div id="playground-toybox" className="p-1 px-[2px]">
      <div className="flex flex-col md:flex-row gap-6 mt-4">
        
        {/* Potentiometer & Wave Generator (Left panel) */}
        <div className="flex-1 p-6 bg-[#FCFBF9] border border-[#E6E0D5] rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-[#E87243] font-semibold uppercase tracking-wider block">
                PHYSICAL SIM: POTENTIOMETER & WAVE
              </span>
              <Sliders className="h-4 w-4 text-[#78716C]" />
            </div>
            <h4 id="toy-dial-title" className="font-serif text-xl text-[#1C1917] mt-2">
              The Tactile dial
            </h4>
            <p className="font-sans text-xs text-[#78716C] mt-1 leading-normal">
              Click and drag around the metal ring. See the frequency of the generated sine-wave modulate dynamically.
            </p>
          </div>

          {/* Interactive dial and waveform outputs */}
          <div className="my-6 flex flex-col items-center justify-center gap-6 py-4 border-y border-[#E6E0D5]/50">
            {/* The actual Dial */}
            <div
              ref={dialRef}
              onMouseDown={handleDialMouseDown}
              className="relative w-32 h-32 rounded-full bg-[#FAF7F2] border-4 border-[#E6E0D5] shadow-xs cursor-grab active:cursor-grabbing flex items-center justify-center select-none"
            >
              {/* Ridges on dial for skeuomorphic texture */}
              <div className="absolute inset-1 rounded-full border border-dashed border-[#D4CDBF]" />
              
              {/* Dial Indicator marker dot */}
              <div
                className="absolute w-3.5 h-3.5 rounded-full bg-[#E67E53] border-2 border-[#FAF8F5] shadow-xs"
                style={{
                  transform: `rotate(${dialAngle}deg) translate(46px)`,
                  transition: isDraggingDial.current ? "none" : "transform 150ms ease-out"
                }}
              />

              <div className="text-center">
                <span className="font-mono text-xs text-[#1C1917] font-semibold block">{sineFrequency} Hz</span>
                <span className="font-sans text-[9px] text-[#78716C] block uppercase tracking-wider">FREQUENCY</span>
              </div>
            </div>

            {/* Generated Waveform preview (SVG) */}
            <div className="w-full h-16 bg-[#FAF8F5] rounded-lg border border-[#E6E0D5] overflow-hidden relative">
              <svg className="w-full h-full" viewBox="0 0 400 64" preserveAspectRatio="none">
                <path
                  d={Array.from({ length: 401 }, (_, i) => {
                    const xCoord = i;
                    const val = Math.sin((i / 400) * Math.PI * 2 * sineFrequency) * 20 + 32;
                    return `${i === 0 ? "M" : "L"} ${xCoord} ${val}`;
                  }).join(" ")}
                  fill="none"
                  stroke="#E67E53"
                  strokeWidth="2.5"
                  className="transition-all duration-100"
                />
              </svg>
              <span className="absolute bottom-1 right-2 font-mono text-[9px] text-[#78716C]">SINE_VOLT OUT</span>
            </div>
          </div>

          <div className="flex justify-between items-center bg-[#FAF8F5] p-2.5 rounded-md border border-[#E6E0D5]">
            <span className="font-mono text-[10px] text-[#78716C]">HAPTIC EMULATION:</span>
            <button
              onClick={() => {
                setDialAngle(45);
                setSineFrequency(2.2);
                triggerTick(1);
              }}
              className="font-sans text-[10px] text-[#E87243] font-medium flex items-center gap-1 hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset Analog Ring
            </button>
          </div>
        </div>

        {/* Inertia Anchor & Magnetic Rope (Right panel) */}
        <div className="flex-1 p-6 bg-[#FCFBF9] border border-[#E6E0D5] rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-[#E87243] font-semibold uppercase tracking-wider block">
                SPRING COEFFICIENT MODEL: TENSION
              </span>
              <Move className="h-4 w-4 text-[#78716C]" />
            </div>
            <h4 id="toy-spring-title" className="font-serif text-xl text-[#1C1917] mt-2">
              Spring Damping Anchor
            </h4>
            <p className="font-sans text-xs text-[#78716C] mt-1 leading-normal">
              Drag the floating Terracotta seed inside the box. Watch the trailing spring anchor trace kinetic paths.
            </p>
          </div>

          {/* Interactive physics sandbox */}
          <div
            ref={containerRef}
            className="my-6 relative w-full h-44 bg-[#FAF8F5] rounded-xl border border-[#E6E0D5] overflow-hidden"
          >
            {/* Center Anchor representation */}
            <div className="absolute top-[88px] left-1/2 -ml-2 -mt-2 w-4 h-4 rounded-full bg-[#1C1917]/50 border-2 border-white flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>

            {/* Simulated Vector Tension wires (using SVG matching dynamic spring positions) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <line
                x1="50%"
                y1="88"
                x2={springX}
                y2={springY}
                stroke="#1C1917"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.3"
              />
              <path
                d={`M ${springX} ${springY} Q 150 150 150 88`}
                fill="none"
                stroke="#E67E53"
                strokeWidth="1"
                opacity="0.1"
              />
            </svg>

            {/* Draggable Ball */}
            <motion.div
              drag
              dragConstraints={containerRef}
              style={{ x: dragX, y: dragY }}
              onDragStart={() => triggerTick(1.2)}
              className="absolute w-10 h-10 -ml-5 -mt-5 rounded-full bg-[#E67E53] shadow-md hover:scale-115 active:scale-100 cursor-grab active:cursor-grabbing flex items-center justify-center border-2 border-[#FCFBF9]"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-white" />
            </motion.div>
            
            <span className="absolute bottom-1 right-2 font-mono text-[9px] text-[#78716C]">DRAG BOUNDS ACTIVE</span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-mono text-[10px] text-[#78716C] uppercase">KINETIC SPRING TENSION:</span>
              <span className="font-sans font-semibold text-[#1C1917]">Medium Damping</span>
            </div>
            
            {/* Click to modulate spring parameters */}
            <div className="flex gap-1">
              {[
                { label: "Bouncy", damp: 5, stiff: 110 },
                { label: "Fluid", damp: 12, stiffness: 90 },
                { label: "Rigid", damp: 22, stiffness: 180 }
              ].map((preset, i) => (
                <button
                  key={i}
                  onClick={() => {
                    dragX.set(120);
                    dragY.set(120);
                    // Standard update pattern on springs
                    triggerTick(0.8 + i * 0.2);
                  }}
                  className="flex-1 py-1 px-2 text-[9px] font-mono border border-[#E6E0D5] rounded-md hover:bg-[#FAF8F5] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3D Perspective Card (Bottom section of playground) */}
      <div className="mt-6 p-6 bg-[#FCFBF9] border border-[#E6E0D5] rounded-2xl flex flex-col md:flex-row items-center gap-6 justify-between">
        <div className="max-w-md">
          <span className="font-mono text-[9px] text-[#E87243] font-semibold uppercase tracking-wider block">
            PERSPECTIVE EXPERIMENT: GYROSCOPE
          </span>
          <h4 id="toy-card-title" className="font-serif text-xl text-[#1C1917] mt-2">
            Depth Perspective Tilt
          </h4>
          <p className="font-sans text-xs text-[#78716C] mt-2 leading-relaxed">
            Hover and move your mouse over the card to the right. Dynamic 3D transformation matrices simulate skeuomorphic depth angles real-time.
          </p>
        </div>

        {/* Dynamic Card Container */}
        <div className="perspective-[1000px] flex items-center justify-center p-3 select-none">
          <motion.div
            style={{ rotateX, rotateY }}
            onMouseMove={handlePerspectiveMove}
            onMouseLeave={handlePerspectiveLeave}
            className="w-72 h-40 bg-linear-to-br from-[#FCFBF9] to-[#FAF7F2] rounded-xl border border-[#E6E0D5] shadow-xs p-5 relative overflow-hidden flex flex-col justify-between cursor-pointer"
          >
            {/* Decorative background vectors */}
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full border border-[#FAF7F2] -mr-8 -mt-8 opacity-40 pointer-events-none" />
            <div className="absolute bottom-2 left-2 font-mono text-[8px] text-[#78716C]">INTERFACE TACTILITY LAB</div>
            
            <div className="flex justify-between items-start">
              <div>
                <span className="font-serif italic text-lg text-[#1C1917] block">Cerebra API</span>
                <span className="font-mono text-[9px] text-[#78716C] uppercase tracking-wider">Tactile Node Editor</span>
              </div>
              <div className="h-6 w-6 rounded-full bg-[#E67E53]/20 flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-[#E87243]" />
              </div>
            </div>

            <div className="border-t border-[#E6E0D5] pt-3 flex justify-between items-center">
              <span className="font-sans text-[11px] text-[#44403C]">Spatially calibrated physics cards</span>
              <span className="font-mono text-[9px] text-[#E87243] bg-[#FBECE4] px-1.5 py-0.5 rounded-full font-bold">ACTIVE</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
