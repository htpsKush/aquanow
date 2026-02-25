import React from 'react';

const Navbar = () => {
  return (
   
    <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-10 py-6 bg-transparent">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">💧</span>
        </div>
        <span className="font-bold text-blue-900 tracking-tight">AQUANOW</span>
      </div>
      
      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
        <a href="#" className="text-blue-500 border-b-2 border-blue-500 pb-1">Home</a>
        <a href="#" className="hover:text-blue-500 transition-colors">For Vendors</a>
        <a href="#" className="hover:text-blue-500 transition-colors">Contact us</a>
        <a href="#" className="hover:text-blue-500 transition-colors">About us</a>
      </div>

      <button className="bg-blue-500 text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-blue-600 shadow-md transition-all active:scale-95">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;