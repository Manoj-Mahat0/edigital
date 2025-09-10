import React, { useEffect, useState, useRef } from "react";

/**
 * CreativeContent.jsx
 * - Modern content layout for Udyam Registration info
 * - Animated stat badges, sticky right column, floating contact buttons
 * - Table of contents that highlights on scroll
 * - Collapsible step cards for registration process
 *
 * Requirements: TailwindCSS v3+ (optional: @tailwindcss/typography)
 *
 * Usage: <CreativeContent />
 */

const TOC = [
  { id: "what", label: "What is Udyam Registration?" },
  { id: "classification", label: "Classification of MSME" },
  { id: "difference", label: "Difference: Udyam vs MSME vs Udyog" },
  { id: "process", label: "Udyam Registration Process" },
  { id: "benefits", label: "Benefits & Incentives" },
];

const STATS = [
  { label: "Micro", value: "≤ ₹1 Cr", sub: "Investment" },
  { label: "Small", value: "₹1–10 Cr", sub: "Investment" },
  { label: "Medium", value: "₹10–50 Cr", sub: "Investment" },
];



export default function CreativeContent() {
  const [activeId, setActiveId] = useState(TOC[0].id);
  const [openSteps, setOpenSteps] = useState({});
  const sectionRefs = useRef({});

  // smooth scroll + update active TOC item on scroll
  useEffect(() => {
    const handleScroll = () => {
      const entries = Object.entries(sectionRefs.current);
      const scrollPos = window.scrollY + 160; // offset for header
      for (let i = entries.length - 1; i >= 0; i--) {
        const [id, el] = entries[i];
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = sectionRefs.current[id];
    if (el) {
      window.scrollTo({ top: el.offsetTop - 120, behavior: "smooth" });
    }
  };

  const toggleStep = (i) =>
    setOpenSteps((s) => ({ ...s, [i]: !s[i] }));

  return (
    <>
      <div className="bg-gradient-to-b from-white to-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-4">
          {/* header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                What is <span className="text-emerald-700">Udyam Registration</span>?
              </h1>
              <p className="mt-3 text-slate-700 max-w-3xl">
                Udyam Registration is an initiative by the Ministry of Micro, Small & Medium Enterprises (MSME). It replaced the earlier Udyog Aadhar system and simplifies registration for MSMEs — enabling access to benefits, credit, subsidies, and procurement preference.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {STATS.map((s) => (
                  <div key={s.label} className="bg-white border rounded-lg p-3 shadow-sm w-28 text-center transform hover:-translate-y-1 transition">
                    <div className="text-xs text-slate-500">{s.label}</div>
                    <div className="text-xl font-bold text-slate-900">{s.value}</div>
                    <div className="text-xs text-slate-400">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left content */}
            <div className="lg:col-span-8 space-y-8">
              {/* sections */}
              <section
                id="what"
                ref={(el) => (sectionRefs.current["what"] = el)}
                className="bg-white border rounded-lg p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold mb-3">What is Udyam Registration?</h2>
                <p className="text-slate-700 leading-relaxed">
                  Udyam Registration is an online registration for micro, small, and medium enterprises in India. It is mostly based on self-declaration and helps businesses access schemes and benefits.
                </p>
              </section>

              <section
                id="classification"
                ref={(el) => (sectionRefs.current["classification"] = el)}
                className="bg-white border rounded-lg p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold mb-3">Classification of MSME</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-green-50 border border-green-100">
                    <h3 className="font-semibold text-slate-900">Micro Enterprises</h3>
                    <ul className="mt-2 text-slate-700 list-disc list-inside space-y-1">
                      <li>Investment in plant & machinery ≤ ₹1 crore</li>
                      <li>Turnover ≤ ₹5 crore</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">
                    <h3 className="font-semibold text-slate-900">Small Enterprises</h3>
                    <ul className="mt-2 text-slate-700 list-disc list-inside space-y-1">
                      <li>Investment ₹1–10 crore</li>
                      <li>Turnover ₹5–50 crore</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-100">
                    <h3 className="font-semibold text-slate-900">Medium Enterprises</h3>
                    <ul className="mt-2 text-slate-700 list-disc list-inside space-y-1">
                      <li>Investment ₹10–50 crore</li>
                      <li>Turnover ₹50–250 crore</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section
                id="difference"
                ref={(el) => (sectionRefs.current["difference"] = el)}
                className="bg-white border rounded-lg p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold mb-3">Difference: Udyam vs MSME vs Udyog Aadhar</h2>
                <p className="text-slate-700 mb-4">
                  Summary of differences and what changed with the Udyam rollout.
                </p>

                <div className="space-y-4">
                  <div className="p-4 border rounded-lg bg-slate-50">
                    <strong>Udyam Registration:</strong> streamlined, online, self-declared criteria.
                  </div>
                  <div className="p-4 border rounded-lg bg-slate-50">
                    <strong>MSME Registration:</strong> older process requiring more document submission.
                  </div>
                  <div className="p-4 border rounded-lg bg-slate-50">
                    <strong>Udyog Aadhar:</strong> deprecated; replaced by Udyam.
                  </div>
                </div>
              </section>

              <section
                id="process"
                ref={(el) => (sectionRefs.current["process"] = el)}
                className="bg-white border rounded-lg p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold mb-3">Udyam Registration Process</h2>

                <div className="space-y-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <article key={i} className="border rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleStep(i)}
                        className="w-full text-left px-4 py-3 bg-gradient-to-r from-amber-50 to-white flex items-center justify-between"
                        aria-expanded={!!openSteps[i]}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 flex items-center justify-center rounded-full bg-amber-500 text-white font-bold">
                            {i}
                          </div>
                          <div>
                            <div className="font-semibold">Step {i}</div>
                            <div className="text-sm text-slate-600">Short summary of step {i}</div>
                          </div>
                        </div>
                        <svg className={`w-5 h-5 transform transition-transform ${openSteps[i] ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      <div className={`px-4 pb-4 transition-all ${openSteps[i] ? "max-h-96 pt-3" : "max-h-0 overflow-hidden"}`}>
                        <p className="text-slate-700 text-sm">
                          {i === 1 && "Visit the official Udyam Registration website."}
                          {i === 2 && "Click on the new Udyam registration tab and fill the online application form."}
                          {i === 3 && "Enter the correct business details along with personal details."}
                          {i === 4 && "Check the application form and click submit to proceed."}
                          {i === 5 && "Our executive will contact you for further processing."}
                          {i === 6 && "You’ll receive the certificate within 2-3 working hours on your registered email (subject to site status)."}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section
                id="benefits"
                ref={(el) => (sectionRefs.current["benefits"] = el)}
                className="bg-white border rounded-lg p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold mb-3">Benefits & Incentives</h2>
                <ul className="list-disc list-inside text-slate-700 space-y-2">
                  <li>Access to credit & priority lending schemes</li>
                  <li>Subsidies and government support schemes</li>
                  <li>Preferential procurement & tender advantages</li>
                </ul>
              </section>
            </div>

            {/* Right column: TOC + CTA + contacts */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                {/* TOC */}
                <nav aria-label="Table of contents" className="bg-white border rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold mb-3">On this page</h4>
                  <ul className="space-y-2">
                    {TOC.map((t) => (
                      <li key={t.id}>
                        <button
                          onClick={() => scrollTo(t.id)}
                          className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                            activeId === t.id ? "bg-emerald-700 text-white" : "text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {t.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* CTA card */}
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-4 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold">Need help with registration?</h3>
                  <p className="text-sm mt-2">We provide end-to-end Udyam registration consultancy. Quick, verified, and secure.</p>
                  <div className="mt-3 flex gap-2">
                    <a href="tel:9934141233" className="flex-1 bg-white/20 hover:bg-white/30 rounded px-3 py-2 text-center font-semibold">Call Now</a>
                    <a href="#" className="flex-1 bg-white text-emerald-700 rounded px-3 py-2 text-center font-semibold">Get Started</a>
                  </div>
                </div>

                {/* Contact + testimonial */}
                <div className="bg-white border rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-xl font-bold text-amber-500">L</div>
                    <div>
                      <div className="font-semibold text-slate-900">Lokesh Rawat</div>
                      <div className="text-sm text-slate-500">Recently applied • Verified</div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 mt-3">“Fast and seamless certificate delivery in 2 hours. Highly recommended.”</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Floating contact buttons and scroll top */}

    </>
  );
}
