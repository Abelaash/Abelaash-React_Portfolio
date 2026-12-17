import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";


import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import SkillsEducation from "./components/SkillsEducation";
import Contact from "./components/Contact";

import CapstoneProject from "./components/CapstoneProject";
import FootballManager from "./components/FootballManager";
import AutomationCaseStudy from "./components/AutomationCaseStudy";
import MystiqueSocial from "./components/MystiqueSocial";
import MystiqueEmail from "./components/MystiqueEmail";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Experience />
      <SkillsEducation />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
      <div className="grain" />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie-recommendation" element={<CapstoneProject />} />
        <Route path="/football-manager" element={<FootballManager />} />
        <Route path="/automation/:slug" element={<AutomationCaseStudy />} />
        <Route path="/work/mystique-instagram" element={<MystiqueSocial />} />
        <Route path="/work/mystique-email" element={<MystiqueEmail />} />
      </Routes>
    </Router>
    </MotionConfig>
  );
}