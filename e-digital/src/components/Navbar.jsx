import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const MENU_ITEMS = [
  { id: "new", label: "NEW UDYAM REGISTRATION\nCONSULTANCY", to: "/" },
  { id: "re", label: "UDYAM RE-REGISTRATION\nCONSULTANCY", to: "/re-registration" },
  { id: "update", label: "UPDATE UDYAM CERTIFICATE\nCONSULTANCY", to: "/update" },
  { id: "print", label: "PRINT UDYAM CERTIFICATE\nCONSULTANCY", to: "/print" },
  { id: "cancel", label: "CANCEL UDYAM REGISTRATION\nCONSULTANCY", to: "/cancel" },
  { id: "udyog", label: "UDYOG PRINT CERTIFICATE\nCONSULTANCY", to: "/udyog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full font-sans">
      {/* Topbar */}
      <div className="border-b border-gray-200 bg-[#f9fbff] text-xs text-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-2 gap-2">
          <div className="text-left">
            <div className="font-semibold">
              Our Helpline:{" "}
              {/* keep tel link as native anchor so it still dials */}
              <a href="tel:+919934141233" className="text-blue-600">
                +91 9934141233
              </a>{" "}
              <span className="text-gray-600">(please prefix +91 before calling)</span>
            </div>
            <div className="mt-0 text-[13px] font-semibold">
              Contact Us Between 9:00 AM To 5:00 PM, Monday To Saturday
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-end">
            <button className="px-3 py-1 rounded-full bg-[#e54f07] text-white text-xs font-bold shadow-sm">
              SELECT LANGUAGE
            </button>
            <nav aria-label="languages" className="flex items-center gap-2 text-[13px]">
              <span className="text-[#e54f07] font-semibold cursor-pointer">ENGLISH</span>
              <span className="text-green-600 font-semibold cursor-pointer">हिंदी</span>
              <span className="text-[#e54f07] font-semibold cursor-pointer">বাংলা</span>
              <span className="text-green-600 font-semibold cursor-pointer">ગુજરાતि</span>
            </nav>
          </div>
        </div>
      </div>

      {/* Middle bar */}
      <div className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4 gap-4">
          <div className="flex items-center gap-4">
            <Link to="/">
              <img src="/logo.webp" alt="logo" className="h-16 w-auto" />
            </Link>
          </div>

          <div className="text-center flex-1 px-4">
            <div className="text-[#e54f07] font-bold text-lg md:text-xl">
              सूक्ष्म, लघु और मध्यम उद्यमों पंजीकरण कंसल्टेंसी सेवा
            </div>
            <div className="text-sm font-bold mt-1">
              REGISTRATION CONSULTANCY FOR MICRO, SMALL & MEDIUM ENTERPRISES
            </div>
            <div className="text-[#69932b] text-sm font-semibold mt-1">
              (An ISO Certified Consultancy Private Organisation)
            </div>
            <div className="text-[#e54f07] font-bold text-base md:text-lg mt-1">
              Udyam Registration Consultancy Portal / उद्यम पंजीकरण कंसल्टेंसी पोर्टल
            </div>
          </div>

          <div className="flex-shrink-0">
            <img src="/swach-bharat.jpg" alt="swach" className="h-14" />
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="bg-[#196b33]">
        <div className="max-w-7xl mx-auto px-3">
          {/* mobile: hamburger */}
          <div className="flex items-center justify-between md:hidden py-2">
            <div className="flex items-center gap-2">
              <Link to="/" className="px-3 py-2 rounded text-white font-bold text-[13px] bg-[#e54f07]">
                NEW UDYAM
              </Link>
              <div className="text-white font-medium text-sm">Menu</div>
            </div>

            <button
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded bg-white/10 hover:bg-white/20 text-white"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                {open ? (
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* desktop grid menu */}
          <nav className="hidden md:block" aria-label="Main navigation">
            <ul role="menubar" className="grid grid-cols-6 gap-3 items-stretch py-4">
              {MENU_ITEMS.map((it) => (
                <li key={it.id} role="none">
                  <NavLink
                    to={it.to}
                    role="menuitem"
                    end={it.to === "/"} // ensures exact match for root
                    className={({ isActive }) =>
                      `block h-full text-center px-6 py-5 rounded-md leading-tight whitespace-pre-line
                       font-semibold text-sm transition transform duration-150
                       ${isActive ? "bg-[#e54f07] text-white shadow-md" : "bg-[#1f7a3b] text-white hover:bg-[#166230]"}
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400`
                    }
                  >
                    <span style={{ whiteSpace: "pre-line" }}>{it.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* mobile panel (collapsible) */}
          <div
            id="mobile-navigation"
            className={`md:hidden overflow-hidden transition-[max-height] duration-300`}
            style={{ maxHeight: open ? "1000px" : "0px" }}
          >
            <ul className="flex flex-col gap-2 py-3 pb-6">
              {MENU_ITEMS.map((it) => (
                <li key={it.id}>
                  <NavLink
                    to={it.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-md text-center font-semibold text-sm
                       ${isActive ? "bg-[#e54f07] text-white" : "bg-white/5 text-white hover:bg-white/10"}
                       mx-2`
                    }
                  >
                    <span style={{ whiteSpace: "pre-line" }}>{it.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
