import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#EDF2EB] border-t border-[#DCE5DC] py-14 text-[#203B32]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-[#DCE5DC]">
          {/* Brand & Tagline */}
          <div>
            <h3 className="text-2xl font-display font-extrabold tracking-tight text-[#203B32]">
              MANASVI TOTEWAR
            </h3>
            <p className="text-sm font-semibold text-[#39745A] mt-1">
              AI & Software Developer | Electronics & VLSI Engineering
            </p>
            <p className="text-xs text-[#65766C] mt-2 max-w-md italic">
              "Building intelligent solutions through AI, software and engineering."
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={PERSONAL_INFO.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#DCE5DC] flex items-center justify-center text-[#203B32] hover:bg-[#203B32] hover:text-[#FFFFFF] transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#DCE5DC] flex items-center justify-center text-[#203B32] hover:bg-[#39745A] hover:text-[#FFFFFF] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.socialLinks.email}`}
              className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#DCE5DC] flex items-center justify-center text-[#203B32] hover:bg-[#8BB69A] hover:text-[#FFFFFF] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#DCE5DC] text-xs font-bold text-[#203B32] hover:bg-[#203B32] hover:text-[#FFFFFF] transition-all cursor-pointer shadow-2xs ml-2"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom bar with copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#65766C] gap-2">
          <div>
            © 2026 Manasvi Totewar. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <span>Electronics & VLSI Foundation</span>
            <span>·</span>
            <span>AI & Software Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
