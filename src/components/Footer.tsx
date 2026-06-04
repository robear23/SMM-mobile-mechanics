import Image from "next/image";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex flex-col">
                <span className="text-white font-extrabold text-2xl tracking-tighter uppercase leading-none">SMM Mobile</span>
                <span className="text-red-500 font-black text-xs uppercase tracking-[0.3em] leading-tight mt-1">Mechanics</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Professional, high-end mobile mechanic services. We bring dealer-level diagnostics and repairs directly to your driveway across Yorkshire.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-red-500 transition-colors text-sm">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Services</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-red-500 transition-colors text-sm">Book Repair</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-red-500 mt-0.5" />
                <a href="tel:+447525353252" className="text-gray-400 hover:text-white transition-colors text-sm">07525 353252</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-red-500 mt-0.5" />
                <a href="mailto:info@smm-mechanics.co.uk" className="text-gray-400 hover:text-white transition-colors text-sm">info@smm-mechanics.co.uk</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-red-500 mt-0.5" />
                <span className="text-gray-400 text-sm">Mon - Sat: 8:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Coverage */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Main Coverage</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm"><MapPin size={14} className="text-red-500" /> Pontefract</li>
              <li className="flex items-center gap-2 text-gray-400 text-sm"><MapPin size={14} className="text-red-500" /> Doncaster</li>
              <li className="flex items-center gap-2 text-gray-400 text-sm"><MapPin size={14} className="text-red-500" /> Sheffield</li>
              <li className="flex items-center gap-2 text-gray-400 text-sm"><MapPin size={14} className="text-red-500" /> Barnsley</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} SMM Mobile Mechanics. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
