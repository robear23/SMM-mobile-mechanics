"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PhoneCall, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md py-6 shadow-lg shadow-black/50" : "bg-transparent py-10"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Image src="/logo_v3.png" alt="SMM Mobile Mechanics Logo" width={120} height={120} className="object-contain" />
          <div className="flex flex-col">
            <span className="text-white font-extrabold text-5xl tracking-tighter uppercase leading-none">SMM Mobile</span>
            <span className="text-red-500 font-black text-xl uppercase tracking-[0.3em] leading-tight mt-2">Mechanics</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#services" className="text-gray-300 hover:text-white transition-colors text-lg uppercase tracking-wider font-semibold">Services</a>
          <a href="#about" className="text-gray-300 hover:text-white transition-colors text-lg uppercase tracking-wider font-semibold">About</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-colors text-lg uppercase tracking-wider font-semibold">Contact</a>
          <a
            href="tel:+447525353252"
            className="flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-red-600/30"
          >
            <PhoneCall size={24} />
            <span>07525 353252</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-t border-gray-800 p-6 flex flex-col gap-6 shadow-2xl">
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-white text-lg font-semibold uppercase tracking-wide">Services</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-white text-lg font-semibold uppercase tracking-wide">About</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-white text-lg font-semibold uppercase tracking-wide">Contact</a>
          <a
            href="tel:+447525353252"
            className="flex items-center justify-center gap-2 bg-red-600 text-white px-5 py-3 rounded-md font-bold"
          >
            <PhoneCall size={20} />
            <span>Call 07525 353252</span>
          </a>
        </div>
      )}
    </nav>
  );
}
