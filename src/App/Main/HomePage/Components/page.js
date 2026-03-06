import React from 'react';
import Navbar from '../../../../Components/ui/navbar.js';
import HeroSection from './herosection.js';
import FeaturedPeripherals from './featuredperipherals.js';
import Promotion from './promotion.js'; // New import
import Footer from './footer.js';

const Page = () => {
  return (
    <div style={{ backgroundColor: '#0b0e14' }}>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedPeripherals />
        <Promotion /> 
      </main>
      <Footer />
    </div>
  );
};

export default Page;