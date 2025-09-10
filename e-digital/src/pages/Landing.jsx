import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Hero

        />

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
      
