import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import PopularDestinations from '../components/PopularDestinations';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import RelatedLinks from '../components/RelatedLinks';
import { ServiceStructuredData, BreadcrumbStructuredData } from '../components/StructuredData';

const DolomitesPage = () => {
  return (
    <>
      <SEO
        title="Dolomites Mountain Transfers - Venice to Cortina d'Ampezzo"
        description="Private transfers from Venice to the Dolomites UNESCO World Heritage mountains. Cortina d'Ampezzo, Alta Badia, Val Gardena. Scenic routes with professional drivers."
        keywords={[
          'Venice to Dolomites transfer',
          'Cortina d\'Ampezzo transfer',
          'Dolomites private driver',
          'Alta Badia transfer',
          'Val Gardena transfer',
          'mountain transfer Italy',
        ]}
        canonical="/dolomites"
        schema={
          <>
            <ServiceStructuredData
              name="Dolomites Mountain Transfers"
              description="Private transfer service from Venice to UNESCO World Heritage Dolomites destinations"
            />
            <BreadcrumbStructuredData
              breadcrumbs={[
                { name: 'Home', url: 'https://venice2trieste.com' },
                { name: 'Dolomites', url: 'https://venice2trieste.com/dolomites' },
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
                { label: 'Dolomites', path: '/dolomites', current: true }
              ]}
            />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
              Dolomites Mountain Transfers
            </h1>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-12">
              Premium transfers from Venice to the breathtaking Dolomites. Cortina d'Ampezzo, Alta Badia, Val Gardena, and more UNESCO World Heritage mountain destinations.
              View <Link to="/services" className="text-teal-600 hover:text-teal-700 font-semibold underline">all our transfer services</Link> or
              check <Link to="/pricing" className="text-teal-600 hover:text-teal-700 font-semibold underline">mountain transfer pricing</Link>.
            </p>
          </div>
          <PopularDestinations />
          <RelatedLinks currentPath="/dolomites" title="Plan Your Journey" />
          <Contact />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default DolomitesPage;
