import React from 'react';

const CTASection = () => {
  return (
    <section className="bg-[#F8FAFC] py-20 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        {/* Blue Card */}
        <div className="bg-[#4D96FF] rounded-[30px] p-8 md:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Start Your First Water Order Today
          </h2>
          <p className="text-blue-100 text-sm mb-8 max-w-lg mx-auto">
            Download AquaGo now and enjoy fast, reliable water delivery at your fingertips
          </p>

          {/* App Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <img src="/google-play.png" alt="Google Play" className="h-10 cursor-pointer hover:opacity-80 transition" />
            <img src="/app-store.png" alt="App Store" className="h-10 cursor-pointer hover:opacity-80 transition" />
          </div>

          {/* Divider Line */}
          <div className="w-full h-[1px] bg-blue-400/50 mb-8"></div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xl md:text-2xl font-extrabold">10k+</p>
              <p className="text-[10px] md:text-xs text-blue-100 uppercase tracking-wider">Downloads</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-extrabold">500+</p>
              <p className="text-[10px] md:text-xs text-blue-100 uppercase tracking-wider">Vendors</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-extrabold">4.8★</p>
              <p className="text-[10px] md:text-xs text-blue-100 uppercase tracking-wider">Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;