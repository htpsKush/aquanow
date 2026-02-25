

import React from 'react';
import WhyAquaNow from './components/WhyAquaNow';
import Navbar from './components/navbar';
import Landing from './components/home';
import Features from './components/features';
import InfoMain from './components/InfoMain';
import HowItWorks from './components/HowItWorks';
import CTASection from './components/CTA';  
import Footer from './components/footer';

const Hero = () => {
  return (
<>
     <Navbar />
      <Landing />
    <WhyAquaNow />
    <Features />
    <InfoMain /> 
    <HowItWorks />
    <CTASection />
    <Footer />
    </>
  
  );
};

export default Hero;