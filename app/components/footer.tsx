import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1E1E1E] text-white pt-16 pb-8 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-[10px]">💧</span>
              </div>
              <span className="font-bold tracking-tight text-sm">AQUANOW</span>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
              Pure water delivered to your doorstep in minutes. 
              Order like you book a ride.
            </p>
            <div className="flex gap-4">
              <Facebook className="w-4 h-4 text-gray-400 cursor-pointer hover:text-white" />
              <Twitter className="w-4 h-4 text-gray-400 cursor-pointer hover:text-white" />
              <Instagram className="w-4 h-4 text-gray-400 cursor-pointer hover:text-white" />
            </div>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-bold text-sm mb-4">Company</h4>
            <ul className="text-gray-400 text-xs space-y-3">
              <li className="hover:text-white cursor-pointer transition">About Us</li>
              <li className="hover:text-white cursor-pointer transition">Careers</li>
              <li className="hover:text-white cursor-pointer transition">Blog</li>
              <li className="hover:text-white cursor-pointer transition">Press Kit</li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="font-bold text-sm mb-4">Support</h4>
            <ul className="text-gray-400 text-xs space-y-3">
              <li className="hover:text-white cursor-pointer transition">Help Center</li>
              <li className="hover:text-white cursor-pointer transition">Contact Us</li>
              <li className="hover:text-white cursor-pointer transition">Safety</li>
              <li className="hover:text-white cursor-pointer transition">Become a Vendor</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-2">
             <h5 className="text-xs font-bold uppercase tracking-widest text-gray-300">Legal</h5>
             <p className="text-[10px] text-gray-500 italic">
               © 2026 AquaNow. All rights reserved. | Made with 💧 for better hydration
             </p>
          </div>
          <div className="flex gap-6 text-[10px] text-gray-500">
            <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition">Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;