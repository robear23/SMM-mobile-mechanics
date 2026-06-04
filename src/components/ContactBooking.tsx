"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Calendar, MessageSquare, ArrowRight } from "lucide-react";

export default function ContactBooking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    registration: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submit
    alert("Booking requested! We will call you back shortly.");
  };

  return (
    <section id="contact" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#111] to-transparent z-0 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left: Contact Info */}
          <div className="w-full lg:w-5/12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Book Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Repair</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                Modern users hate waiting. Input your vehicle details and required service below, and we will confirm your time slot instantly. Or call us directly for an immediate response.
              </p>

              <div className="space-y-8">
                <a href="tel:+447525353252" className="flex items-center gap-6 group cursor-pointer">
                  <div className="bg-[#1a1a1a] p-4 rounded-xl group-hover:bg-red-600 transition-colors border border-gray-800">
                    <Phone size={28} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm uppercase tracking-wider font-semibold mb-1">Direct Line</p>
                    <p className="text-white text-2xl font-bold group-hover:text-red-500 transition-colors">07525 353252</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-6">
                  <div className="bg-[#1a1a1a] p-4 rounded-xl border border-gray-800">
                    <Calendar size={28} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm uppercase tracking-wider font-semibold mb-1">Operating Hours</p>
                    <p className="text-white text-xl font-bold">Mon - Sat: 8am - 6pm</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Booking Form */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-[#111] p-8 md:p-10 rounded-2xl border border-gray-800 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-700 to-red-500" />
              
              <h3 className="text-2xl font-bold text-white mb-8">Request a Quote or Booking</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-400 text-sm font-semibold">Your Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-gray-400 text-sm font-semibold">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors"
                      placeholder="07XXX XXXXXX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-400 text-sm font-semibold">Vehicle Registration</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-[#fbbc04] border-2 border-[#111] rounded-lg px-4 py-3 text-black font-bold uppercase tracking-wider focus:border-red-500 focus:outline-none transition-colors placeholder:text-black/50"
                      placeholder="ENTER REG"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-gray-400 text-sm font-semibold">Required Service</label>
                    <select className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors appearance-none">
                      <option>Diagnostics</option>
                      <option>Brake Service</option>
                      <option>AC Recharge</option>
                      <option>Suspension & Steering</option>
                      <option>Routine Servicing</option>
                      <option>Other (Please describe)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-400 text-sm font-semibold">Additional Details</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors resize-none"
                    placeholder="Describe the issue or specify a preferred date/time..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare size={20} />
                  Send Request
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
