"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
        <img
          src="/hero-bg.png"
          alt="High-end luxury car in a clean workshop"
          className="w-full h-full object-cover opacity-90 scale-105"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-600/10 border border-red-500/30 text-red-500 text-sm font-semibold mb-6">
              <ShieldCheck size={16} />
              <span>12-Month / 12,000-Mile Warranty</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
              Dealer-Level <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Diagnostics.</span> <br />
              Mobile Shop Convenience.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              Professional, affordable, clean, and reliable mobile vehicle repairs across Yorkshire. We bring the high-end garage directly to your driveway.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#booking"
                className="group flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-all"
              >
                Book Your Repair Online
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="flex items-center justify-center bg-transparent border border-gray-600 hover:border-white text-white px-8 py-4 rounded-md font-bold text-lg transition-all"
              >
                View Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
