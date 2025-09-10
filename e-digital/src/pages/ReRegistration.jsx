import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReRegistrationForm from "../components/ReRegistrationForm";
import ReRegistrationCTA from "../components/ReRegistrationCTA";

export default function ReRegistration() {
  const [latest, setLatest] = useState(null);

  return (
    <>
      <Navbar />

      <main className="bg-slate-50 min-h-screen py-10">
        <div className="max-w-5xl mx-auto px-4 space-y-12">
          {/* Form section */}
          <ReRegistrationForm onSubmit={(data) => setLatest(data)} />

          {/* CTA section (bottom, full width) */}
          <ReRegistrationCTA latest={latest} />
        </div>
      </main>

      <Footer />
    </>
  );
}
