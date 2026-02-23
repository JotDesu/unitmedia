import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ActivitySection from "./components/ActivitySection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen text-blue-800">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ActivitySection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
