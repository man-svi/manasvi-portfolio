import React from "react";
import { GraduationCap, BookOpen, Clock, Building } from "lucide-react";
import { ACADEMIC_INFO } from "../data/portfolioData";

export const Academic: React.FC = () => {
  return (
    <section id="academic" className="py-20 sm:py-28 bg-[#EDF2EB]/60 border-b border-[#DCE5DC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-left">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#39745A] block mb-2">
            EDUCATION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#203B32] tracking-tight">
            {ACADEMIC_INFO.heading}
          </h2>
          <p className="text-[#65766C] text-base mt-2 max-w-2xl">
            Undergraduate engineering curriculum rooted in microelectronics, digital systems, and computing.
          </p>
        </div>

        {/* Minimal Elegant Academic Card */}
        <div className="bg-[#FFFFFF] border border-[#DCE5DC] rounded-3xl p-8 sm:p-10 shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#DCE5DC]">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#39745A]">
                Undergraduate Degree
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-[#203B32] leading-tight">
                {ACADEMIC_INFO.degree}
              </h3>
              <p className="text-base sm:text-lg font-medium text-[#65766C]">
                {ACADEMIC_INFO.institution}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E3EEE5] text-[#203B32] border border-[#C8D6C9] text-xs font-mono font-bold self-start md:self-center">
              <Clock className="w-3.5 h-3.5 text-[#39745A]" />
              <span>{ACADEMIC_INFO.duration}</span>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#65766C]">
            <div>
              <span className="font-bold text-[#203B32] block mb-1">Curricular Scope</span>
              <span>VLSI architecture, CMOS logic, digital signal processing & microcontrollers.</span>
            </div>
            <div>
              <span className="font-bold text-[#203B32] block mb-1">Computational Focus</span>
              <span>Embedded C programming, Verilog HDL synthesis & algorithm design.</span>
            </div>
            <div>
              <span className="font-bold text-[#203B32] block mb-1">Application Realm</span>
              <span>Interfacing physical sensor signals with AI classifiers and high-level applications.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
