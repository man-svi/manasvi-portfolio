import React, { useState, useEffect } from "react";
import { Cpu, Activity, Zap, Network, Layers, Sparkles } from "lucide-react";

export const HeroSimulation: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isPlaceholder, setIsPlaceholder] = useState(false);
  const [activeNode, setActiveNode] = useState<string>("VLSI");
  const [tick, setTick] = useState(0);

  // Subtle clock tick for signal oscilloscope and pulses
  useEffect(() => {
    const timer = setInterval(() => {
      setTick((t) => (t + 1) % 100);
    }, 120);
    return () => clearInterval(timer);
  }, []);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // If it's a 1x1 placeholder png, show the dynamic high-fidelity simulation interface
    if (img.naturalWidth <= 10 || img.naturalHeight <= 10) {
      setIsPlaceholder(true);
    } else {
      setImageLoaded(true);
      setIsPlaceholder(false);
    }
  };

  const nodes = [
    { id: "RTL", label: "RTL", x: 60, y: 55, icon: Layers, desc: "Verilog Register Transfer Logic & State Machines" },
    { id: "DSP", label: "DSP", x: 190, y: 40, icon: Activity, desc: "Digital Signal Processing & Astronomical Denoising" },
    { id: "CNN", label: "CNN", x: 320, y: 65, icon: Network, desc: "Convolutional Neural Network & Defect Classifier" },
    { id: "FPGA", label: "FPGA", x: 80, y: 175, icon: Cpu, desc: "Hardware Synthesis & Real-Time Fault Telemetry" },
    { id: "LLM", label: "LLM", x: 210, y: 190, icon: Sparkles, desc: "Generative AI, Agent Architectures & Embeddings" },
    { id: "VLSI", label: "VLSI", x: 330, y: 170, icon: Zap, desc: "Physical Silicon Design, CMOS & FinFET Metrology" },
  ];

  const activeNodeData = nodes.find((n) => n.id === activeNode);

  return (
    <div className="relative w-full aspect-[4/3] max-w-[540px] mx-auto rounded-2xl bg-[#0f241a] border border-[#2b5943]/60 shadow-[0_16px_40px_rgba(32,59,50,0.18)] overflow-hidden flex flex-col justify-between group transition-all duration-300">
      {/* Real Image Tag (always loaded from /images/hero-simulation.png as required) */}
      <img
        src="/images/hero-simulation.png"
        alt="AI and VLSI Technical System Simulation Graphic"
        onLoad={handleImageLoad}
        onError={() => setIsPlaceholder(true)}
        className={`absolute inset-0 w-full h-full object-contain p-2 z-10 transition-opacity duration-300 ${
          imageLoaded && !isPlaceholder ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Dynamic Technical Simulation Fallback UI (renders if image is 1x1 placeholder or pending user upload) */}
      {(!imageLoaded || isPlaceholder) && (
        <div className="relative w-full h-full flex flex-col justify-between p-4 select-none">
          {/* Top telemetry bar */}
          <div className="flex items-center justify-between border-b border-[#244b38] pb-2 text-[11px] font-mono text-[#8BB69A]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8BB69A] animate-pulse"></span>
              <span className="font-semibold text-[#E3EEE5] tracking-wider">AI_VLSI_SIM_INTERFACE</span>
            </div>
            <div className="flex items-center gap-4 text-[#8BB69A]/80">
              <span>CLK: 250 MHz</span>
              <span className="hidden sm:inline">STATE: LOCKED</span>
            </div>
          </div>

          {/* Interactive Node Graph Area */}
          <div className="relative flex-1 my-2">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 380 230">
              {/* Circuit Grid background */}
              <defs>
                <pattern id="grid-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1d3d2e" strokeWidth="0.8" />
                </pattern>
                <linearGradient id="traceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#39745A" />
                  <stop offset="100%" stopColor="#8BB69A" />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-pattern)" opacity="0.6" />

              {/* Interconnecting traces */}
              <path d="M 60 55 L 190 40 L 320 65" fill="none" stroke="#244b38" strokeWidth="2" />
              <path d="M 60 55 L 80 175" fill="none" stroke="#244b38" strokeWidth="2" />
              <path d="M 190 40 L 210 190" fill="none" stroke="#244b38" strokeWidth="2" />
              <path d="M 320 65 L 330 170" fill="none" stroke="#244b38" strokeWidth="2" />
              <path d="M 80 175 L 210 190 L 330 170" fill="none" stroke="#244b38" strokeWidth="2" />
              <path d="M 60 55 L 210 190" fill="none" stroke="#244b38" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d="M 190 40 L 330 170" fill="none" stroke="#244b38" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Animated Signal Packets */}
              <circle
                cx={60 + ((190 - 60) * (tick % 50)) / 50}
                cy={55 + ((40 - 55) * (tick % 50)) / 50}
                r="3"
                fill="#8BB69A"
              />
              <circle
                cx={210 + ((330 - 210) * ((tick + 20) % 50)) / 50}
                cy={190 + ((170 - 190) * ((tick + 20) % 50)) / 50}
                r="3"
                fill="#E3EEE5"
              />
              <circle
                cx={80 + ((210 - 80) * ((tick + 35) % 50)) / 50}
                cy={175 + ((190 - 175) * ((tick + 35) % 50)) / 50}
                r="3"
                fill="#8BB69A"
              />

              {/* Oscilloscope Waveform at center */}
              <path
                d={`M 130 115 Q 160 ${115 + Math.sin(tick * 0.3) * 16} 190 115 T 250 115`}
                fill="none"
                stroke="#8BB69A"
                strokeWidth="2"
                opacity="0.85"
              />
            </svg>

            {/* Interactive Node Buttons */}
            {nodes.map((node) => {
              const Icon = node.icon;
              const isSelected = activeNode === node.id;
              // Percentage calculation relative to viewBox (380x230)
              const leftPercent = `${(node.x / 380) * 100}%`;
              const topPercent = `${(node.y / 230) * 100}%`;

              return (
                <button
                  key={node.id}
                  onClick={() => setActiveNode(node.id)}
                  style={{ left: leftPercent, top: topPercent }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all duration-200 ${
                    isSelected
                      ? "bg-[#39745A] text-[#F7F8F3] border-[#8BB69A] shadow-[0_0_15px_rgba(139,182,154,0.4)] scale-110 z-20"
                      : "bg-[#142921]/90 text-[#8BB69A] border-[#244b38] hover:border-[#8BB69A]/80 hover:bg-[#1d3d2e] z-10"
                  }`}
                  title={`${node.label}: Click to inspect node`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{node.label}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom active node telemetry info */}
          <div className="bg-[#142921]/90 rounded-lg p-2.5 border border-[#244b38] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold text-[#8BB69A] px-1.5 py-0.5 rounded bg-[#1f3f30]">
                NODE: {activeNode}
              </span>
              <span className="text-[#C8D6C9] truncate max-w-[280px]">
                {activeNodeData?.desc}
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#8BB69A]/70 hidden sm:inline">
              [ACTIVE]
            </span>
          </div>
        </div>
      )}

      {/* Decorative corner brackets */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#8BB69A]/40 pointer-events-none" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#8BB69A]/40 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#8BB69A]/40 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#8BB69A]/40 pointer-events-none" />
    </div>
  );
};
