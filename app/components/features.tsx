import React from 'react';
import { MapPin, Droplets, Brain, Store, CreditCard, Navigation, Star } from 'lucide-react';

const Features = () => {
  const featureList = [
    { title: "GPS Location Detection", desc: "Automatically detects your location for quick delivery", icon: <MapPin className="text-white w-5 h-5"/>, color: "bg-blue-500" },
    { title: "Choose Water Type", desc: "Select from pure, dispenser, table, or tanker water", icon: <Droplets className="text-white w-5 h-5"/>, color: "bg-blue-400" },
    { title: "AI Hydration Tracker", desc: "Track your daily water intake, get personalized hydration goals, and real-time health insights", icon: <Brain className="text-white w-5 h-5"/>, color: "bg-blue-600", isNew: true },
    { title: "Vendor Matching", desc: "Instantly matched with the nearest verified supplier", icon: <Store className="text-white w-5 h-5"/>, color: "bg-blue-500" },
    { title: "In-App Payments", desc: "Pay securely with cards, wallet, or cash on delivery", icon: <CreditCard className="text-white w-5 h-5"/>, color: "bg-blue-500" },
    { title: "Order Tracking", desc: "Track your water delivery in real-time on the map", icon: <Navigation className="text-white w-5 h-5"/>, color: "bg-blue-500" },
  ];

  return (
    <section className="py-20 px-6 md:px-10 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Features</h2>
          <p className="text-gray-500 mt-2">Everything you need for hassle-free water delivery</p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featureList.map((f, i) => (
            <div key={i} className="relative bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              {f.isNew && (
                <span className="absolute top-4 right-4 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">New</span>
              )}
              <div className={`${f.color} w-10 h-10 rounded-lg flex items-center justify-center mb-4 shadow-inner`}>
                {f.icon}
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{f.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Centered Bottom Card */}
        <div className="flex justify-center">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 w-full md:w-1/2 hover:shadow-md transition-shadow">
            <div className="bg-blue-500 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
              <Star className="text-white w-5 h-5" fill="white"/>
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Ratings & Reviews</h4>
            <p className="text-gray-500 text-xs leading-relaxed">Rate vendors and read reviews from other customers</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;