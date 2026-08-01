import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Services from '../components/Services';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import RelatedLinks from '../components/RelatedLinks';
import { ServiceStructuredData, BreadcrumbStructuredData } from '../components/StructuredData';

const ServicesPage = () => {
  return (
    <>
      <SEO
        title="Transfer Services - Venice, Trieste Port & Dolomites"
        description="Private transfer services in Northeast Italy. Airport transfers, cruise port pickups, Dolomites trips, and custom routes. Comfortable vehicles with experienced drivers."
        keywords={[
          'Venice Airport transfer',
          'Trieste Port transfer',
          'cruise port transfer Venice',
          'Dolomites transfer',
          'Marco Polo airport transfer',
          'private driver Italy',
        ]}
        canonical="/services"
        schema={
          <>
            <ServiceStructuredData
              name="Private Transfer Services"
              description="Private transfer services between Venice, Trieste, and Dolomites with comfortable vehicles"
            />
            <BreadcrumbStructuredData
              breadcrumbs={[
                { name: 'Home', url: 'https://venice2trieste.com' },
                { name: 'Services', url: 'https://venice2trieste.com/services' },
              ]}
            />
          </>
        }
      />
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="pt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: 'Services', path: '/services', current: true }
              ]}
            />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
              Our Premium Transfer Services
            </h1>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-12">
              Professional, comfortable, and reliable transportation services between Venice, Trieste, and the stunning Dolomites region.
              Check our <Link to="/pricing" className="text-teal-600 hover:text-teal-700 font-semibold underline">transparent pricing</Link> or
              explore our <Link to="/dolomites" className="text-teal-600 hover:text-teal-700 font-semibold underline">Dolomites destinations</Link>.
            </p>
          </div>
          <Services />
          <RelatedLinks currentPath="/services" title="Explore More" />
          <Contact />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default ServicesPage;
