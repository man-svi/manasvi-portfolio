import React from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { HeroSimulation } from "../components/HeroSimulation";
import { TrainAnimation } from "../components/TrainAnimation";

interface HeroProps {
  onSelectWord?: (word: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectWord }) => {
  const scrollToProjects = () => {
    const elem = document.getElementById("projects");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col justify-between pt-20 sm:pt-24 pb-0 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-[#8BB69A]/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Split-Screen Container */}
      <div className="flex-1 flex items-center w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-4 sm:py-6 my-auto">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Typographic Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Greeting */}
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-[#39745A] mb-2.5">
              {PERSONAL_INFO.firstGreeting}
            </span>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-[#203B32] tracking-tight leading-[1.06] mb-4 sm:mb-5 text-balance">
              {PERSONAL_INFO.heading}
            </h1>

            {/* Highlighted 2 a.m. Statement */}
            <h2 className="text-xl sm:text-2xl md:text-[1.7rem] lg:text-[1.95rem] font-display font-bold text-[#39745A] leading-[1.28] tracking-[-0.02em] max-w-2xl mb-5 text-balance">
              Building things I probably shouldn&apos;t be debugging at{" "}
              <span className="text-[#203B32] underline decoration-[#8BB69A] decoration-[3px] underline-offset-[5px] whitespace-nowrap">
                2 a.m.
              </span>
              , somewhere between silicon, code, and slightly questionable ideas.
            </h2>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-[#65766C] leading-relaxed max-w-xl mb-7">
              {PERSONAL_INFO.description}
            </p>

            {/* Primary Action Button */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-7">
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#203B32] hover:bg-[#39745A] text-[#F7F8F3] text-sm font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Social Icons (Attractive circular social buttons with subtle hover effects) */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#65766C] uppercase tracking-wider mr-1">
                Connect:
              </span>

              {/* GitHub */}
              <a
                href={PERSONAL_INFO.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#FFFFFF] hover:bg-[#203B32] text-[#203B32] hover:text-[#FFFFFF] border border-[#DCE5DC] flex items-center justify-center shadow-2xs hover:scale-108 hover:shadow-sm transition-all duration-200"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#FFFFFF] hover:bg-[#39745A] text-[#203B32] hover:text-[#FFFFFF] border border-[#DCE5DC] flex items-center justify-center shadow-2xs hover:scale-108 hover:shadow-sm transition-all duration-200"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${PERSONAL_INFO.socialLinks.email}`}
                className="w-10 h-10 rounded-full bg-[#FFFFFF] hover:bg-[#8BB69A] text-[#203B32] hover:text-[#FFFFFF] border border-[#DCE5DC] flex items-center justify-center shadow-2xs hover:scale-108 hover:shadow-sm transition-all duration-200"
                aria-label="Email Manasvi"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Supplied Technical System-Simulation Graphic */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <HeroSimulation />
          </div>
        </div>
      </div>

      {/* Train-Themed Moving Hero Animation running horizontally across the bottom of the hero section */}
      <div className="w-full shrink-0">
        <TrainAnimation onSelectWord={onSelectWord} />
      </div>
    </section>
  );
};
