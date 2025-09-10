// src/components/Footer.jsx
import React, { useEffect, useState } from "react";

function FooterLink({ href = "#", children }) {
  return (
    <a
      href={href}
      className="block text-sm text-white/90 hover:text-white transition-colors mb-2 focus:outline-none focus:ring-2 focus:ring-white/30 rounded"
    >
      {children}
    </a>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3">
      <span className="text-xs text-white/80 uppercase">{label}</span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}



export default function Footer() {
  // animated visitor counter
  const targetVisitors = 489650;
  const [visitors, setVisitors] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200; // ms
    const stepTime = 20;
    const steps = Math.ceil(duration / stepTime);
    const inc = Math.max(1, Math.floor(targetVisitors / steps));
    const id = setInterval(() => {
      start += inc;
      if (start >= targetVisitors) {
        start = targetVisitors;
        clearInterval(id);
      }
      setVisitors(start.toLocaleString("en-IN"));
    }, stepTime);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="bg-[#4f7f2a] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Grid: 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Useful links */}
          <div>
            <h4 className="text-lg font-bold uppercase mb-4 tracking-wide">Useful Links</h4>
            <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
            <FooterLink href="/terms-of-service">Terms Of Service</FooterLink>
            <FooterLink href="/warranties-and-refunds">Cancellation & Refund Policy</FooterLink>
            <FooterLink href="/sop">SOP</FooterLink>
            <FooterLink href="/about-us">About Us</FooterLink>
            <FooterLink href="/contact-us">Contact Us</FooterLink>
          </div>

          {/* Internal links */}
          <div>
            <h4 className="text-lg font-bold uppercase mb-4 tracking-wide text-center sm:text-left">Internal Links</h4>
            <div className="grid grid-cols-1 gap-2">
              <FooterLink href="/udyam-certificate-sample">Sample Certificate</FooterLink>
              <FooterLink href="/re-registration">Udyam Re-Registration</FooterLink>
              <FooterLink href="/cancel-registration">Cancel Registration</FooterLink>
              <FooterLink href="/raise-a-concern">Raise a Concern</FooterLink>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-bold uppercase mb-4 tracking-wide text-right sm:text-left">Quick Links</h4>
            <div className="flex flex-col items-end sm:items-start">
              <FooterLink href="/complaint-track">Track Complaint</FooterLink>
              <FooterLink href="/track-order">Track Order</FooterLink>
              <FooterLink href="/enquiry">Enquiry</FooterLink>
              <FooterLink href="/faqs">FAQs</FooterLink>
              <FooterLink href="https://www.facebook.com">Facebook</FooterLink>

              {/* payment badges */}
              <div className="mt-4 w-full flex justify-end sm:justify-start">
                <div className="flex gap-2 items-center">
                  <img src="/payment-mode.png" alt="visa" className="h-6" />
                </div>
              </div>
            </div>
          </div>

          {/* Contact / CTA column */}
          <div>
            <h4 className="text-lg font-bold uppercase mb-4 tracking-wide">Contact & Support</h4>

            <div className="bg-white/5 p-4 rounded-lg mb-4">
              <div className="text-sm text-white/90">Helpline</div>
              <a href="tel:9934141233" className="block text-lg font-bold mt-1 hover:underline">+91 99341 41233</a>
              <div className="text-xs text-white/80 mt-2">Mon - Sat • 9:00 AM - 5:00 PM</div>
              <div className="mt-4 flex gap-2">
                <a href="https://wa.me/919934141233" target="_blank" rel="noreferrer" className="px-3 py-2 bg-[#25D366] text-black rounded-md font-semibold text-sm">WhatsApp</a>
                <a href="tel:9934141233" className="px-3 py-2 bg-[#f59e0b] text-black rounded-md font-semibold text-sm">Call</a>
              </div>
            </div>

            {/* small info / badge */}
            <div className="text-sm">
              <div className="mb-2">
                <span className="text-xs text-white/80 uppercase">Total Visitor</span>
                <div className="text-lg font-semibold">{visitors}</div>
              </div>

              <div className="mb-2">
                <span className="text-xs text-white/80 uppercase">Last Updated</span>
                <div className="text-sm">09/09/2025</div>
              </div>

              <div className="mt-4">
                <a className="text-sm underline" href="https://udyamregistration.gov.in" target="_blank" rel="noreferrer">
                  Official Udyam Registration (gov.in)
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* middle separator */}
        <div className="border-t border-white/20 my-8" />

        {/* disclaimers & stats row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 text-sm text-white/90 leading-relaxed">
            <strong className="uppercase">Disclaimer:</strong>{" "}
            This website is not affiliated to Government — this is a private consultancy portal. Amount charged represents consultancy fees for the services provided. This website is a property of a consultancy firm providing B2B consultancy services.
          </div>

          <div className="text-right text-sm text-white/80">
            <div className="mb-2 uppercase text-xs">Website maintained by</div>
            <div className="font-semibold">Udyam Registration Consultancy Center</div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="border-t border-white/10 mt-8 pt-6 pb-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/90">
            <div>© {new Date().getFullYear()} Udyam Registration Consultancy Center. All rights reserved.</div>
            <div className="flex gap-4">
              <a href="/sitemap.xml" className="hover:underline">Sitemap</a>
              <a href="/privacy-policy" className="hover:underline">Privacy</a>
              <a href="/terms-of-service" className="hover:underline">Terms</a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating quick contacts */}
    </footer>
  );
}
