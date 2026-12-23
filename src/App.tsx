import React from "react";
import { Navbar } from "./components/Navbar";
import { CustomCursor } from "./components/CustomCursor";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Technologies } from "./sections/Technologies";
import { Projects } from "./sections/Projects";
import { Hackathons } from "./sections/Hackathons";
import { Leadership } from "./sections/Leadership";
import { Academic } from "./sections/Academic";
import { Contact } from "./sections/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const handleSelectWord = (word: string) => {
    // When a train carriage is clicked, smooth scroll to Projects or relevant section
    const projectsElem = document.getElementById("projects");
    if (projectsElem) {
      projectsElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8F3] text-[#203B32] font-sans antialiased relative selection:bg-[#8BB69A]/30">
      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Sticky Pill Navigation Bar */}
      <Navbar />

      {/* Main Content Sections in EXACT Specified Order */}
      <main>
        {/* 1. HOME (Hero + Continuous Animated Train Railway) */}
        <Hero onSelectWord={handleSelectWord} />

        {/* 2. ABOUT ME */}
        <About />

        {/* 3. PROJECTS (Selected Work, All 10 projects, interactive details) */}
        <Projects />

        {/* 4. TECHNOLOGIES & TOOLS */}
        <Technologies />

        {/* 5. HACKATHONS & ACHIEVEMENTS (4 verified achievements) */}
        <Hackathons />

        {/* 6. LEADERSHIP & EXPERIENCE */}
        <Leadership />

        {/* 7. ACADEMIC FOUNDATION (B.Tech VLSI at YCCE) */}
        <Academic />

        {/* 8. CONTACT (Let's Connect) */}
        <Contact />
      </main>

      {/* 9. FOOTER */}
      <Footer />
    </div>
  );
}
