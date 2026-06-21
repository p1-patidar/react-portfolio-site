import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { Mail, ArrowRight, CheckCircle2, Sliders, Calendar } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Slide handle states
  const [sliderVal, setSliderVal] = useState(0); // 0 to 100
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDraggingSlider = useRef(false);

  const handleSliderMouseDown = () => {
    isDraggingSlider.current = true;
  };

  const handleSliderMove = (clientX: number) => {
    if (!sliderRef.current || !isDraggingSlider.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const width = rect.width - 48; // track width minus slider handle weight
    const relativeX = clientX - rect.left - 24;
    let percentage = (relativeX / width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;

    setSliderVal(percentage);

    // If reached 100%, authorize dispatch!
    if (percentage >= 98) {
      isDraggingSlider.current = false;
      dispatchMessage();
    }
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      handleSliderMove(e.clientX);
    };
    const handleGlobalMouseUp = () => {
      if (isDraggingSlider.current) {
        isDraggingSlider.current = false;
        // Snap back to 0 if not completed!
        setSliderVal(0);
      }
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);
    window.addEventListener("mouseup", handleGlobalMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("mouseup", handleGlobalMouseUp);
    };
  }, [name, email, message]);

  const dispatchMessage = () => {
    if (!name || !email || !message) {
      alert("Please populate all parameters (Name, Email, Message) before slider authorization!");
      setSliderVal(0);
      return;
    }

    try {
      // Satisfying click sound
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, audioCtx.currentTime); // C5 note
      gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
      osc.start();
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
      setTimeout(() => { osc.stop(); }, 400);
    } catch {}

    setIsSuccess(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setIsSuccess(false);
    setSliderVal(0);
  };

  return (
    <div id="contact-wrapper" className="p-1 px-[2px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        
        {/* Contact info pitch (Left Column) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <h4 className="font-serif text-2xl text-[#1C1917] font-semibold">Let's craft the future of touch together.</h4>
            <p className="font-sans text-xs text-[#78716C] mt-2 leading-relaxed">
              Have an upcoming product, design sprint, brand identity overhaul, or independent prototype mandate? 
              Populate the parameters and authorize transmission.
            </p>
          </div>

          <div className="space-y-4 my-8 lg:my-0 pb-2">
            <div className="p-4 bg-[#FCFBF9] border border-[#E6E0D5] rounded-xl flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#E67E53]" />
              <div>
                <span className="font-mono text-[9px] text-[#78716C] uppercase tracking-wider block">DIRECT EMAIL</span>
                <span className="font-sans text-xs text-[#1C1917] font-semibold block mt-0.5">hello@example.com</span>
              </div>
            </div>

            <div className="p-4 bg-[#FCFBF9] border border-[#E6E0D5] rounded-xl flex items-center gap-3">
              <Calendar className="h-4 w-4 text-[#E67E53]" />
              <div>
                <span className="font-mono text-[9px] text-[#78716C] uppercase tracking-wider block">TIMING MATCH</span>
                <span className="font-sans text-xs text-[#1C1917] font-semibold block mt-0.5">Availability: Booking Q3 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic sliding Form Block (Right Column) */}
        <div className="lg:col-span-7 p-6 bg-[#FCFBF9] border border-[#E6E0D5] rounded-2xl">
          {!isSuccess ? (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-[9px] text-[#78716C] uppercase tracking-wide block">YOUR NAME *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    id="input-name"
                    placeholder="E.g. Elena Rostova"
                    className="w-full mt-1 px-3 py-2 bg-[#FAF8F5] border border-[#E6E0D5] hover:border-[#D4CDBF] focus:border-[#E67E53] focus:outline-hidden rounded-lg font-sans text-xs text-[#1C1917] transition-colors"
                  />
                </div>
                <div>
                  <label className="font-mono text-[9px] text-[#78716C] uppercase tracking-wide block">YOUR EMAIL *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    id="input-email"
                    placeholder="E.g. elena@studio.design"
                    className="w-full mt-1 px-3 py-2 bg-[#FAF8F5] border border-[#E6E0D5] hover:border-[#D4CDBF] focus:border-[#E67E53] focus:outline-hidden rounded-lg font-sans text-xs text-[#1C1917] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[9px] text-[#78716C] uppercase tracking-wide block">TELL ME ABOUT YOUR PROJECT *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  id="input-message"
                  placeholder="Describe your design specifications, timing limits, and budget specs..."
                  className="w-full mt-1 px-3 py-2 bg-[#FAF8F5] border border-[#E6E0D5] hover:border-[#D4CDBF] focus:border-[#E67E53] focus:outline-hidden rounded-lg font-sans text-xs text-[#1C1917] transition-colors resize-none"
                />
              </div>

              {/* Slider dispatch mechanism */}
              <div className="pt-3 border-t border-[#E6E0D5]/60 space-y-2">
                <label className="font-mono text-[9px] text-[#78716C] uppercase tracking-wider block">
                  AUTHORIZE DISPATCH // DRAG TO COMPLETE
                </label>
                
                {/* Visual track */}
                <div
                  ref={sliderRef}
                  className="relative w-full h-12 bg-[#FAF8F5] border border-[#E6E0D5] rounded-full p-1.5 flex items-center select-none overflow-hidden"
                >
                  {/* Slider Progress trail */}
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-[#E67E53]/15 border-r border-[#E67E53]/30 pointer-events-none"
                    style={{ width: `calc(${sliderVal}% + 24px)` }}
                  />

                  {/* Centered label prompt */}
                  <span className="absolute inset-0 flex items-center justify-center font-sans text-[11px] font-semibold text-[#78716C]/60 pointer-events-none">
                    {name && email && message ? "Slide handle to dispatch note" : "Input all parameters first"}
                  </span>

                  {/* Slider handle */}
                  <div
                    onMouseDown={handleSliderMouseDown}
                    className="relative z-10 w-9 h-9 rounded-full bg-[#E67E53] hover:bg-[#E87243] active:scale-95 shadow-xs flex items-center justify-center cursor-grab active:cursor-grabbing border border-[#FAF8F5] transition-all"
                    style={{
                      left: `calc(${sliderVal}% - (${sliderVal}% * 36px / 100))`,
                      transition: isDraggingSlider.current ? "none" : "left 200ms ease-out"
                    }}
                  >
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Form success screen
            <div className="py-8 text-center space-y-4 flex flex-col items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-[#E67E53] animate-bounce" />
              <div>
                <h5 className="font-serif text-xl font-bold text-[#1C1917]">Transmission Dispatched Successfully</h5>
                <p className="font-sans text-xs text-[#78716C] mt-2 max-w-sm mx-auto leading-relaxed">
                  The spring parameter is set, the haptics matched. Our desk will receive your transmission within seconds.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="py-1.5 px-4 bg-[#1C1917] hover:bg-[#1C1917]/80 text-[#FAF8F5] rounded-md font-sans text-xs font-semibold cursor-pointer transition-colors mt-4"
              >
                Send New Note
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
