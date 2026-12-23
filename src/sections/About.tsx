import React from "react";

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="min-h-[100svh] flex flex-col justify-center py-20 sm:py-24 bg-[#F7F8F3] border-b border-[#DCE5DC]"
    >
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#39745A] block mb-2">
            ABOUT ME
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#203B32] tracking-tight leading-tight text-balance">
            Engineering foundations. Intelligent solutions. Continuous exploration.
          </h2>
        </div>

        {/* Editorial Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Main Prose (8 cols on desktop) */}
          <div className="md:col-span-8 space-y-6 text-base sm:text-lg text-[#65766C] leading-relaxed">
            <p className="text-[#203B32] font-medium text-lg sm:text-xl leading-relaxed">
              I am an Electronics and VLSI engineering student with a strong interest in artificial
              intelligence, software development and emerging technologies.
            </p>

            <p>
              My experience spans machine learning, computer vision, Generative AI, frontend
              development and embedded systems. I enjoy exploring how technology works, experimenting
              with different tools and transforming ideas into functional solutions.
            </p>

            <p>
              My electronics background gives me an additional perspective on computing and hardware
              systems, while my software and AI projects allow me to explore intelligent, user-focused
              applications.
            </p>

            <p>
              I believe in continuous learning, practical experimentation and building technology
              that solves meaningful problems.
            </p>
          </div>

          {/* Right Editorial Pillar / Key Focus Points (4 cols on desktop) */}
          <div className="md:col-span-4 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[#DCE5DC] md:pl-8 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#39745A] font-bold mb-1">
                Core Convergence
              </div>
              <div className="text-sm font-bold text-[#203B32]">
                Silicon Hardware × Intelligent Software
              </div>
              <p className="text-xs text-[#65766C] mt-1 leading-normal">
                Bridging low-level register-transfer logic, FPGA acceleration, and modern AI algorithms.
              </p>
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#39745A] font-bold mb-1">
                Methodology
              </div>
              <div className="text-sm font-bold text-[#203B32]">
                Experimental & Empirical
              </div>
              <p className="text-xs text-[#65766C] mt-1 leading-normal">
                Grounding models in rigorous signal processing, geometric image matching, and clean UI execution.
              </p>
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#39745A] font-bold mb-1">
                Focus Areas
              </div>
              <div className="text-xs text-[#203B32] space-y-1 font-medium">
                <div>· Computer Vision & SEM Inspection</div>
                <div>· Machine Learning & Signal Analysis</div>
                <div>· Generative AI & Interactive Frontends</div>
                <div>· RTL Design & Embedded Architectures</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
