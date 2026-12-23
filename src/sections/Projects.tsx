import React, { useState } from "react";
import { X, ArrowRight, Layers, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { PROJECTS, Project } from "../data/portfolioData";

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#F7F8F3] border-b border-[#DCE5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-left">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#39745A] block mb-2">
            PORTFOLIO
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#203B32] tracking-tight">
            SELECTED WORK
          </h2>
          <p className="text-[#65766C] text-base mt-2 max-w-2xl text-balance">
            A collection of projects exploring software, artificial intelligence, computer vision,
            product design and electronics.
          </p>
        </div>

        {/* Exactly ONE compact button above project grid (No category filters!) */}
        <div className="flex items-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#DCE5DC] shadow-2xs text-xs font-bold text-[#203B32]">
            <span className="w-2 h-2 rounded-full bg-[#39745A]"></span>
            <span>All Projects (10)</span>
          </div>
        </div>

        {/* 10 Projects Grid: Responsive 1 col on mobile, 2 cols on tablet/desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              data-project-card="true"
              onClick={() => setSelectedProject(project)}
              className="group bg-[#FFFFFF] border border-[#DCE5DC] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:border-[#8BB69A] hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer"
            >
              <div>
                {/* Header: Project Number & Category unboxed text */}
                <div className="flex items-center justify-between text-xs text-[#65766C] mb-3 font-mono">
                  <span className="font-bold text-[#39745A] text-sm">{project.number}</span>
                  <span className="truncate max-w-[280px]">{project.category}</span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[#203B32] group-hover:text-[#39745A] transition-colors leading-snug mb-3">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-[#65766C] leading-relaxed mb-6 line-clamp-3">
                  {project.shortDescription}
                </p>
              </div>

              <div>
                {/* Clean unboxed Tech Stack labels */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#65766C] font-mono mb-6 pt-4 border-t border-[#DCE5DC]/60">
                  {project.techStack.slice(0, 5).map((tech, i) => (
                    <React.Fragment key={tech}>
                      <span>{tech}</span>
                      {i < Math.min(project.techStack.length - 1, 4) && (
                        <span className="text-[#8BB69A]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="text-[#39745A] font-semibold">
                      +{project.techStack.length - 5} more
                    </span>
                  )}
                </div>

                {/* View Details Interactive Trigger */}
                <div className="flex items-center justify-between text-xs font-bold text-[#39745A] group-hover:text-[#203B32] transition-colors">
                  <span className="inline-flex items-center gap-1.5">
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-[11px] font-mono text-[#65766C] font-normal">
                    Interactive Spec
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#203B32]/40 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#FFFFFF] rounded-2xl border border-[#DCE5DC] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto my-auto text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#39745A] font-bold mb-1">
                  <span>PROJECT {selectedProject.number}</span>
                  <span>/</span>
                  <span className="text-[#65766C]">{selectedProject.category}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-[#203B32] leading-tight">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full hover:bg-[#EDF2EB] text-[#65766C] hover:text-[#203B32] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 text-sm text-[#65766C]">
              {/* Overview */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#39745A] font-bold mb-2">
                  Project Overview
                </h4>
                <p className="text-[#203B32] leading-relaxed text-base">
                  {selectedProject.shortDescription}
                </p>
              </div>

              {/* Specific status / note if present */}
              {selectedProject.statusOrNote && (
                <div className="p-3.5 rounded-xl bg-[#EDF2EB] border border-[#DCE5DC] text-xs text-[#203B32] flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#39745A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Engineering Status: </span>
                    <span>{selectedProject.statusOrNote}</span>
                  </div>
                </div>
              )}

              {/* Defect Classes if wafer project */}
              {selectedProject.defectClasses && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#39745A] font-bold mb-2">
                    Defect Classes Classified
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.defectClasses.map((dClass) => (
                      <span
                        key={dClass}
                        className="px-2.5 py-1 rounded-md bg-[#E3EEE5] text-xs font-semibold text-[#203B32] border border-[#C8D6C9]"
                      >
                        {dClass}
                      </span>
                    ))}
                  </div>
                  {selectedProject.datasetInfo && (
                    <p className="text-xs text-[#65766C] mt-2 font-mono">
                      Dataset: {selectedProject.datasetInfo}
                    </p>
                  )}
                </div>
              )}

              {/* Event details if ICON 26.0 */}
              {selectedProject.eventDetails && (
                <div className="p-3 rounded-lg bg-[#E3EEE5] text-xs text-[#203B32] font-mono">
                  Event Schedule: {selectedProject.eventDetails}
                </div>
              )}

              {/* Key Features */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#39745A] font-bold mb-2">
                  Key Capabilities & Architectures
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#203B32]">
                      <CheckCircle2 className="w-4 h-4 text-[#39745A] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Subprojects for Embedded Systems */}
              {selectedProject.subProjects && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#39745A] font-bold mb-2">
                    Included Hardware Implementations
                  </h4>
                  <div className="space-y-2.5">
                    {selectedProject.subProjects.map((sub, i) => (
                      <div key={i} className="p-3 rounded-lg bg-[#F7F8F3] border border-[#DCE5DC]">
                        <div className="text-xs font-bold text-[#203B32]">{sub.title}</div>
                        <div className="text-xs text-[#65766C] mt-0.5">{sub.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#39745A] font-bold mb-2">
                  Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#F7F8F3] border border-[#DCE5DC] text-xs font-mono text-[#203B32]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-4 border-t border-[#DCE5DC] flex items-center justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 rounded-full bg-[#203B32] hover:bg-[#39745A] text-[#F7F8F3] text-xs font-bold transition-colors cursor-pointer"
              >
                Close Specification
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
