import React, { useState } from "react";
import { Mail, Github, Linkedin, Check, Copy, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export const Contact: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const channels = [
    {
      key: "github",
      label: "GitHub",
      value: PERSONAL_INFO.socialLinks.github,
      href: PERSONAL_INFO.socialLinks.github,
      external: true,
      icon: Github,
      iconBg: "bg-[#203B32] text-white",
      copyTitle: "Copy GitHub URL",
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      value: PERSONAL_INFO.socialLinks.linkedin,
      href: PERSONAL_INFO.socialLinks.linkedin,
      external: true,
      icon: Linkedin,
      iconBg: "bg-[#39745A] text-white",
      copyTitle: "Copy LinkedIn URL",
    },
    {
      key: "email",
      label: "Email",
      value: PERSONAL_INFO.socialLinks.email,
      href: `mailto:${PERSONAL_INFO.socialLinks.email}`,
      external: false,
      icon: Mail,
      iconBg: "bg-[#8BB69A] text-[#203B32]",
      copyTitle: "Copy Email Address",
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F7F8F3] border-b border-[#DCE5DC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#39745A] block mb-2">
            INQUIRIES & COLLABORATION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#203B32] tracking-tight">
            LET'S CONNECT
          </h2>
          <p className="text-[#65766C] text-base sm:text-lg mt-3 leading-relaxed">
            Interested in technology, AI, software development or engineering opportunities? Let's
            start a conversation.
          </p>
        </div>

        {/* Centered Contact Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <div
                key={channel.key}
                className="bg-[#FFFFFF] border border-[#DCE5DC] rounded-2xl p-5 shadow-2xs hover:border-[#8BB69A] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl ${channel.iconBg} flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(channel.key, channel.value)}
                      className="p-2 rounded-lg hover:bg-[#EDF2EB] text-[#65766C] transition-colors cursor-pointer"
                      title={channel.copyTitle}
                    >
                      {copiedKey === channel.key ? (
                        <Check className="w-4 h-4 text-[#39745A]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noreferrer" : undefined}
                      className="p-2 rounded-lg hover:bg-[#EDF2EB] text-[#203B32] transition-colors"
                      aria-label={`Open ${channel.label}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-display font-bold text-[#203B32]">{channel.label}</div>
                  <div className="text-xs text-[#65766C] truncate font-mono mt-0.5">
                    {channel.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
