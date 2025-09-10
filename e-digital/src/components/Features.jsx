import React from "react";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: "⚡",
    title: "Fast dev builds",
    description: "Instant startup and lightning-fast HMR so you can iterate quickly.",
  },
  {
    icon: "🧩",
    title: "Composable UI",
    description: "Small reusable components make your UI consistent and maintainable.",
  },
  {
    icon: "🔒",
    title: "Production ready",
    description: "Optimized builds and sensible defaults for production deployment.",
  },
];

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="section-inner">
        <h2 className="section-title">Why choose this starter?</h2>
        <p className="section-sub">Simple, minimal, and designed for fast development.</p>

        <div className="features-grid">
          {features.map((f, i) => (
            <FeatureCard key={i} icon={f.icon} title={f.title} description={f.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
