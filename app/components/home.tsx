import React from 'react';

const Landing = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center px-6 md:px-10 pt-24 pb-32 bg-[#D4EBFD] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 w-full">
        
        {/* Left Content */}
        <div className="space-y-6 z-10 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-slate-900 leading-[1.1]">
            Safe Water. <span className="font-extrabold text-black">Fast Delivery.</span><br />
            Smart Living.
          </h1>
          <p className="text-gray-600 max-w-md mx-auto lg:mx-0 text-sm md:text-base leading-relaxed">
            Order certified water from verified vendors around you whether 
            it's sachet, bottled, dispenser gallons, or water tankers. 
            Plus, AI hydration tracking helps you drink 
            better and live healthier.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
            <button className="bg-[#3B82F6] text-white px-8 py-3 rounded-lg text-sm font-bold shadow-lg shadow-blue-300/50 hover:scale-105 transition-all">
              Get Started
            </button>
            <button className="border-2 border-white text-[#3B82F6] px-8 py-3 rounded-lg text-sm font-bold bg-white/40 hover:bg-white transition-all">
              Become a Vendor
            </button>
          </div>
        </div>

        {/* Right Visuals (Scattered Bubble Cascade) */}
        <div className="relative flex justify-center lg:justify-end items-center h-[400px] md:h-[550px]">
          {/* Main Circle */}
          <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full border-[10px] border-white shadow-2xl overflow-hidden z-10">
            <img src="/driver-van.jpg" alt="Delivery" className="object-cover w-full h-full" />
          </div>

          {/* Bubble 1: Drop */}
          <div className="absolute bottom-[20%] left-0 md:left-[5%] w-20 h-20 md:w-32 md:h-32 rounded-full bg-white shadow-xl flex items-center justify-center z-20 border-4 border-white">
            <img src="/drop.png" className="w-10 h-10 md:w-20 md:h-20 object-contain" alt="Drop" />
          </div>

          {/* Bubble 2: Jar */}
          <div className="absolute -bottom-4 left-[15%] md:left-[25%] w-20 h-20 md:w-28 md:h-28 rounded-full bg-white shadow-xl flex items-center justify-center z-20 border-4 border-white">
            <img src="/jar.png" className="w-10 h-10 md:w-16 md:h-16 object-contain" alt="Jar" />
          </div>

          {/* Bubble 3: Bottle */}
          <div className="absolute -bottom-6 right-[25%] md:right-[35%] w-16 h-16 md:w-22 md:h-22 rounded-full bg-white shadow-xl flex items-center justify-center z-20 border-4 border-white">
            <img src="/bottle.png" className="w-8 h-12 md:w-12 md:h-18 object-contain" alt="Bottle" />
          </div>

          {/* Bubble 4: Truck */}
          <div className="absolute bottom-6 right-0 w-20 h-20 md:w-28 md:h-28 rounded-full bg-white shadow-xl flex items-center justify-center z-20 border-4 border-white">
            <img src="/tanker.png" className="w-12 md:w-20 object-contain" alt="Tanker" />
          </div>
        </div>
      </div>

      {/* The Wave (Works on all devices) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[120%] md:w-full h-[60px] md:h-[120px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C50.31,19.7,118,38.59,183.13,47.22,243.06,55.15,279.1,57.69,321.39,56.44Z" fill="#FFFFFF"></path>
        </svg>
      </div>
    </section>
  );
};

export default Landing;