import React from "react";
import { Trophy, Award, Medal, Flag } from "lucide-react";
import { ACHIEVEMENTS } from "../data/portfolioData";

export const Hackathons: React.FC = () => {
  const getBadgeStyle = (badge: string) => {
    if (badge.includes("Runner-Up")) {
      return "bg-[#E3EEE5] text-[#203B32] border-[#8BB69A]";
    }
    if (badge.includes("Finalist")) {
      return "bg-[#EDF2EB] text-[#39745A] border-[#C8D6C9]";
    }
    return "bg-[#F7F8F3] text-[#65766C] border-[#DCE5DC]";
  };

  return (
    <section id="hackathons" className="py-20 sm:py-28 bg-[#EDF2EB]/60 border-b border-[#DCE5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-left">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#39745A] block mb-2">
            HACKATHONS & ACHIEVEMENTS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#203B32] tracking-tight">
            Competitive Engineering & Hackathons
          </h2>
          <p className="text-[#65766C] text-base mt-2 max-w-2xl">
            National-level hackathons, product prototyping sprints, and semiconductor innovation initiatives.
          </p>
        </div>

        {/* 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className="bg-[#FFFFFF] border border-[#DCE5DC] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:border-[#8BB69A] hover:shadow-xs hover:-translate-y-0.5 transition-all duration-200"
            >
              <div>
                {/* Top bar: Organisation name at top, badge at top-right */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#39745A]">
                    {ach.organization}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getBadgeStyle(
                      ach.badge
                    )}`}
                  >
                    {ach.badge}
                  </span>
                </div>

                {/* Bold Title */}
                <h3 className="text-xl font-display font-bold text-[#203B32] mb-3 leading-snug">
                  {ach.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-[#65766C] leading-relaxed mb-6">
                  {ach.description}
                </p>
              </div>

              {/* Divider and Category Label at bottom */}
              <div className="pt-4 border-t border-[#DCE5DC]/80 flex items-center justify-between text-xs text-[#65766C]">
                <span className="font-mono">{ach.category}</span>
                <span className="text-[#8BB69A]">✓ Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
