import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import RelatedLinks from '../components/RelatedLinks';
import { BreadcrumbStructuredData } from '../components/StructuredData';

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact Us - Book Your Transfer"
        description="Contact Venice2Trieste for private transfer bookings. Available 24/7 in Trieste, Venice, and Dolomites. Phone: +39 351 712 2150 | Email: info@venice2trieste.com"
        keywords={['contact Venice transfer', 'book Trieste transfer', 'transfer quote', 'Venice taxi contact']}
        canonical="/contact"
        schema={
          <BreadcrumbStructuredData
            breadcrumbs={[
              { name: 'Home', url: 'https://venice2trieste.com' },
              { name: 'Contact', url: 'https://venice2trieste.com/contact' },
            ]}
          />
        }
      />
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="pt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: 'Contact', path: '/contact', current: true }
              ]}
            />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
              Contact Venice2Trieste Transfer
            </h1>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-12">
              Get in touch for custom transfer quotes, group bookings, or any questions about our services.
              Browse <Link to="/services" className="text-teal-600 hover:text-teal-700 font-semibold underline">our transfer services</Link>,
              view <Link to="/pricing" className="text-teal-600 hover:text-teal-700 font-semibold underline">transparent pricing</Link>, or
              explore <Link to="/dolomites" className="text-teal-600 hover:text-teal-700 font-semibold underline">Dolomites destinations</Link>.
            </p>
          </div>
          <Contact />
          <RelatedLinks currentPath="/contact" title="Explore Our Services" />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default ContactPage;
