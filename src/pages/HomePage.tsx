import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import FAQ from '../components/FAQ';
import Blog from '../components/Blog';
import Pricing from '../components/Pricing';
import PopularDestinations from '../components/PopularDestinations';
import Contact from '../components/Contact';
import InstagramFeed from '../components/InstagramFeed';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { LocalBusinessStructuredData } from '../components/StructuredData';

const HomePage = () => {
  const navigate = useNavigate();

  const handleBookingSubmit = (data: any) => {
    navigate('/checkout', { state: { bookingData: data } });
  };

  const handlePlanSelect = (planData: any) => {
    navigate('/checkout', { state: { bookingData: planData } });
  };

  return (
    <>
      <SEO
        title="Private Transfer Service - Venice to Trieste, Dolomites & Airports"
        description="Reliable private transfer service from Venice to Trieste Port, airport transfers, and Dolomites destinations. Professional drivers, comfortable vehicles, 24/7 availability. Fixed rates with no hidden fees."
        keywords={[
          'Venice to Trieste transfer',
          'Venice Airport to Trieste Port transfer',
          'private transfer Venice',
          'Trieste Port transfer',
          'Dolomites transfer',
          'Venice Airport transfer',
          'Ravenna Port transfer',
          'door-to-door transfer Italy',
        ]}
        canonical="/"
        schema={<LocalBusinessStructuredData />}
      />
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Hero onBookingSubmit={handleBookingSubmit} />
        <Services />
        <FAQ />
        <Pricing onPlanSelect={handlePlanSelect} />
        <PopularDestinations />
        <Blog />
        <Contact />
        <InstagramFeed />
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
