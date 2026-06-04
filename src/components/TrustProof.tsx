"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MapPin } from "lucide-react";

const areas = [
  "Yorkshire", "Pontefract", "Doncaster", "Dronfield", 
  "Barnsley", "Rotherham", "Halifax", "Chesterfield", 
  "Sheffield", "Huddersfield"
];

export default function TrustProof() {
  return (
    <section id="about" className="py-24 bg-black overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Images */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-gray-800 shadow-2xl shadow-red-900/20">
              <img 
                src="/mechanic.png" 
                alt="Professional mechanic working on a modern car" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-black/60 backdrop-blur-md border border-gray-700 p-4 rounded-xl flex items-center gap-4">
                  <div className="bg-red-600 rounded-full p-2">
                    <CheckCircle2 size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Fully Certified Professionals</p>
                    <p className="text-gray-300 text-sm">Dealer-trained expertise directly to your door.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-red-600/20 rounded-full blur-2xl z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-600/10 rounded-full blur-3xl z-0"></div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Honesty, Transparency & <span className="text-red-500">Expertise.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We subvert the typical "greasy garage" stereotype by bringing luxury-level, precise, and transparent mechanical services directly to your driveway or workplace. You see exactly what we do.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="mt-1 bg-red-600/20 p-1.5 rounded-md h-fit">
                  <CheckCircle2 size={20} className="text-red-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-1">Live Status Explanations</h4>
                  <p className="text-gray-400">We explain every step of the digital process, so you know exactly what you are paying for.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 bg-red-600/20 p-1.5 rounded-md h-fit">
                  <CheckCircle2 size={20} className="text-red-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-1">12-Month Guarantee</h4>
                  <p className="text-gray-400">Total peace of mind with a 12-month or 12,000-mile warranty on all our repairs and parts.</p>
                </div>
              </div>
            </div>

            <div className="bg-[#111] border border-gray-800 p-6 rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <MapPin size={24} className="text-red-500" />
                <h4 className="text-white font-bold text-xl">Service Coverage Areas</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {areas.map((area, idx) => (
                  <span key={idx} className="bg-black border border-gray-700 text-gray-300 text-sm px-3 py-1 rounded-full">
                    {area}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
