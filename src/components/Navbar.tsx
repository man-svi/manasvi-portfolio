import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Technologies", href: "#technologies" },
    { label: "Hackathons", href: "#hackathons" },
    { label: "Leadership", href: "#leadership" },
    { label: "Academic", href: "#academic" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Detect active section based on scroll offset
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const secElem = document.getElementById(sections[i]);
        if (secElem && secElem.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(href.substring(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-3 pb-2 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Navigation container pill */}
        <div
          className={`w-full flex items-center justify-between px-5 py-2.5 rounded-full transition-all duration-300 ${
            isScrolled
              ? "bg-[#FFFFFF]/90 backdrop-blur-md border border-[#DCE5DC] shadow-[0_4px_20px_rgba(32,59,50,0.06)]"
              : "bg-[#FFFFFF]/70 backdrop-blur-xs border border-[#DCE5DC]/70"
          }`}
        >
          {/* Brand Wordmark (Single text element) */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-[#203B32] whitespace-nowrap hover:text-[#39745A] transition-colors"
          >
            MANASVI
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-full transition-all duration-200 ${
                    isActive
                      ? "text-[#203B32] font-bold"
                      : "text-[#65766C] hover:text-[#203B32] hover:bg-[#EDF2EB]/50"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#39745A] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action: Let's Connect CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#39745A] hover:bg-[#203B32] text-[#F7F8F3] text-xs font-bold transition-all duration-200 shadow-2xs whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-lg text-[#203B32] hover:bg-[#EDF2EB] transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 mx-auto max-w-7xl px-2">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCE5DC] shadow-xl p-4 flex flex-col gap-1 animate-fadeIn">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? "bg-[#EDF2EB] text-[#203B32] font-bold"
                      : "text-[#65766C] hover:text-[#203B32] hover:bg-[#F7F8F3]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#39745A]" />}
                </a>
              );
            })}

            <div className="pt-3 mt-1 border-t border-[#DCE5DC]">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#203B32] text-[#F7F8F3] text-sm font-bold shadow-xs"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
