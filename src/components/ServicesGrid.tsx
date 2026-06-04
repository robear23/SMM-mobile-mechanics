"use client";

import { motion } from "framer-motion";
import { Activity, Disc, ThermometerSnowflake, Wrench, Settings } from "lucide-react";

const services = [
  {
    icon: <Activity size={32} className="text-red-500" />,
    title: "Dealer-Level Diagnostics",
    description: "Advanced fault finding using main-dealer equivalent software. We identify the root cause quickly and accurately.",
  },
  {
    icon: <Disc size={32} className="text-red-500" />,
    title: "Brake Service",
    description: "Comprehensive brake inspections, pad and disc replacements to ensure maximum stopping power and safety.",
  },
  {
    icon: <ThermometerSnowflake size={32} className="text-red-500" />,
    title: "AC Recharge & Repair",
    description: "Full air conditioning system diagnostics, leak testing, and regassing for both older and newer refrigerant types.",
  },
  {
    icon: <Settings size={32} className="text-red-500" />,
    title: "Suspension & Steering",
    description: "Precision repair of shocks, struts, springs, and steering components to restore that factory-fresh ride quality.",
  },
  {
    icon: <Wrench size={32} className="text-red-500" />,
    title: "Routine Servicing",
    description: "Interim, full, and major servicing exactly to manufacturer specifications, keeping your warranty intact.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesGrid() {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Core <span className="text-red-500">Services</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We provide comprehensive mechanical services directly to your location. No waiting rooms, no hidden fees, just premium service.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-[#121212] border border-gray-800 p-8 rounded-xl hover:border-red-500/50 transition-all group"
            >
              <div className="bg-black/50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-gray-800">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
          
          {/* Sixth box as an image or CTA */}
          <motion.div
            variants={itemVariants}
            className="bg-red-600 p-8 rounded-xl flex flex-col justify-center items-center text-center hover:bg-red-700 transition-colors"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Need Something Else?</h3>
            <p className="text-white/80 mb-6">We handle almost all mechanical repairs. Contact us for a specific quote.</p>
            <a href="#contact" className="bg-white text-red-600 px-6 py-3 rounded-md font-bold hover:bg-gray-100 transition-colors">
              Get a Free Quote
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
