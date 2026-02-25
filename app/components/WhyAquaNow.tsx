import React from 'react';
import { Truck, ShieldCheck, MapPin, Bot } from 'lucide-react';

const WhyAquaNow = () => {
  const benefits = [
    { 
      title: "Fast & Reliable Delivery", 
      desc: "Get water delivered to your doorstep in minutes from nearby verified suppliers.", 
      icon: <Truck className="text-white w-7 h-7" />, 
      color: "bg-[#F26457]" // Soft Red/Coral
    },
    { 
      title: "Safe & Certified Water", 
      desc: "All vendors are approved and lab-tested to ensure clean, safe, and drinkable water.", 
      icon: <ShieldCheck className="text-white w-7 h-7" />, 
      color: "bg-[#6BCB77]" // Soft Green
    },
    { 
      title: "Real-Time Order Tracking", 
      desc: "Track your delivery live, know who's coming, where they are, and when they'll arrive.", 
      icon: <MapPin className="text-white w-7 h-7" />, 
      color: "bg-[#FFB156]" // Soft Orange
    },
    { 
      title: "Smart Hydration with AI", 
      desc: "Track your daily water intake, get personal hydration goals, and smart AI reminders.", 
      icon: <Bot className="text-white w-7 h-7" />, 
      color: "bg-[#4D96FF]" // Soft Blue
    },
  ];

  return (
    <section className="py-24 px-6 md:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Why AquaNow ?
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            We solve the everyday challenges of water delivery
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {benefits.map((item, index) => (
            <div key={index} className="flex items-start gap-5">
              {/* Icon Circle */}
              <div className={`${item.color} w-16 h-16 md:w-20 md:h-20 rounded-full flex-shrink-0 flex items-center justify-center shadow-lg transition-transform hover:scale-110 duration-300`}>
                {item.icon}
              </div>
              
              {/* Text Content */}
              <div className="pt-2">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAquaNow;