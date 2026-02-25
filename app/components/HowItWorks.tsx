import React from 'react';
import { MapPin, UserCheck, PackageCheck, Droplets } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    { 
      num: "01", 
      title: "Select Water Type & Location", 
      desc: "Choose your preferred water type and confirm your delivery location",
      icon: <MapPin className="text-white w-8 h-8" /> 
    },
    { 
      num: "02", 
      title: "Match with Nearby Supplier", 
      desc: "We instantly connect you with the closest verified water vendor",
      icon: <UserCheck className="text-white w-8 h-8" /> 
    },
    { 
      num: "03", 
      title: "Track & Receive Delivery", 
      desc: "Track your order in real-time and receive your water at your doorstep",
      icon: <PackageCheck className="text-white w-8 h-8" /> 
    },
    { 
      num: "04", 
      title: "Track & Stay Hydrated", 
      desc: "Log how much water you drink, and the AI suggests personalized goals",
      icon: <Droplets className="text-white w-8 h-8" /> 
    },
  ];

  return (
    <section className="py-24 px-6 md:px-10 bg-white text-center">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">How It Works</h2>
        <p className="text-gray-500 mb-20 text-sm md:text-base">
          Get water delivered and track your hydration in four simple steps
        </p>
        
        {/* Responsive Grid: 1 col on mobile, 2 cols on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-20">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center group">
              {/* Icon Container with Step Number */}
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-[#3B82F6] rounded-full flex items-center justify-center shadow-xl shadow-blue-100 transition-transform group-hover:scale-105 duration-300">
                  {step.icon}
                </div>
                
                {/* Step Number Badge */}
                <div className="absolute -top-1 -right-1 bg-white text-[#3B82F6] text-xs font-bold w-9 h-9 rounded-full flex items-center justify-center border-2 border-blue-50 shadow-md">
                  {step.num}
                </div>
              </div>

              {/* Text Content */}
              <h4 className="font-bold text-slate-900 text-lg mb-3">
                {step.title}
              </h4>
              <p className="text-gray-500 text-xs md:text-sm max-w-[280px] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;