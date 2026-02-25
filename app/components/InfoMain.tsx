import React from 'react';
import { Target, Bell, LineChart, LucideIcon } from 'lucide-react';

interface HydrationFeature {
  title: string;
  desc: string;
  icon: LucideIcon;
}

const InfoMain = () => {
  const hydrationFeatures: HydrationFeature[] = [
    { 
      title: "Personalized Goals", 
      desc: "Daily water intake based on health and lifestyle", 
      icon: Target 
    },
    { 
      title: "Smart Reminders", 
      desc: "Notifications when you're behind on your hydration target", 
      icon: Bell 
    },
    { 
      title: "Health Insights", 
      desc: "Shows hydration history, trends, and progress", 
      icon: LineChart 
    }
  ];

  return (
    
    <section className="py-12 md:py-20 px-4 md:px-10 bg-white">
      
      {/* The Floating Blue Box */}
      <div className="max-w-7xl mx-auto bg-[#3B82F6] rounded-[30px] md:rounded-[60px] py-16 px-6 md:px-16 text-white shadow-2xl shadow-blue-200/50 relative overflow-hidden">
      
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 text-center">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/30">
            <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wider text-white">
              🤖 AI-Powered Feature
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Why AI Hydration Matters
          </h2>
          <p className="text-blue-50 max-w-2xl mx-auto mb-16 text-sm md:text-lg leading-relaxed opacity-90">
            Stay healthy and hydrated with intelligent tracking and personalized recommendations
          </p>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {hydrationFeatures.map((item, i) => (
              <div 
                key={i} 
                className="bg-white/10 backdrop-blur-sm p-8 rounded-[32px] border border-white/10 flex flex-col items-center text-center hover:bg-white/15 transition-all group"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-xl mb-3">{item.title}</h4>
                <p className="text-blue-50 text-xs md:text-sm leading-relaxed opacity-80">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoMain;