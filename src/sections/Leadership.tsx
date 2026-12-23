import React from "react";
import { Users, Briefcase, Calendar } from "lucide-react";
import { LEADERSHIP_ITEMS } from "../data/portfolioData";

export const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="min-h-[100svh] flex flex-col justify-center py-20 sm:py-24 bg-[#F7F8F3] border-b border-[#DCE5DC]">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-left">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#39745A] block mb-2">
            EXPERIENCE & COMMUNITY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#203B32] tracking-tight">
            LEADERSHIP & EXPERIENCE
          </h2>
          <p className="text-[#65766C] text-base mt-2 max-w-2xl">
            Internships, student community engagement, and technical event coordination.
          </p>
        </div>

        {/* Clean Timeline / Minimal Professional Blocks */}
        <div className="space-y-6">
          {LEADERSHIP_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className="bg-[#FFFFFF] border border-[#DCE5DC] rounded-2xl p-6 sm:p-7 shadow-2xs hover:border-[#8BB69A] hover:shadow-xs transition-all duration-200 flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="md:w-1/3">
                <span className="text-xs font-mono font-bold text-[#39745A] uppercase tracking-wider block mb-1">
                  0{index + 1}. Organization
                </span>
                <h3 className="text-2xl font-display font-bold text-[#203B32]">
                  {item.organization}
                </h3>
                <div className="text-sm font-semibold text-[#39745A] mt-1">
                  {item.role}
                </div>
              </div>

              <div className="md:w-2/3 md:pl-6 md:border-l border-[#DCE5DC]">
                <p className="text-[#65766C] leading-relaxed text-sm sm:text-base">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
