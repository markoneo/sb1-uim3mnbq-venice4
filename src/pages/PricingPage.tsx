import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import RelatedLinks from '../components/RelatedLinks';
import { BreadcrumbStructuredData } from '../components/StructuredData';

const PricingPage = () => {
  const navigate = useNavigate();

  const handlePlanSelect = (planData: any) => {
    navigate('/checkout', { state: { bookingData: planData } });
  };

  return (
    <>
      <SEO
        title="Transfer Pricing & Rates - Venice to Trieste"
        description="Transparent pricing for private transfers from Venice to Trieste, airport transfers, and Dolomites tours. Fixed rates, no hidden fees. Book online with instant confirmation."
        keywords={[
          'Venice Trieste transfer price',
          'airport transfer cost Venice',
          'Dolomites tour pricing',
          'transfer rates Italy',
          'Venice taxi price',
        ]}
        canonical="/pricing"
        schema={
          <BreadcrumbStructuredData
            breadcrumbs={[
              { name: 'Home', url: 'https://venice2trieste.com' },
              { name: 'Pricing', url: 'https://venice2trieste.com/pricing' },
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
                { label: 'Pricing', path: '/pricing', current: true }
              ]}
            />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
              Transfer Pricing & Packages
            </h1>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-12">
              Transparent pricing for all your Venice to Trieste and Dolomites transfer needs.
              Learn more about <Link to="/services" className="text-teal-600 hover:text-teal-700 font-semibold underline">our professional services</Link> or
              discover <Link to="/dolomites" className="text-teal-600 hover:text-teal-700 font-semibold underline">special Dolomites destinations</Link>.
            </p>
          </div>
          <Pricing onPlanSelect={handlePlanSelect} />
          <RelatedLinks currentPath="/pricing" title="Need More Information?" />
          <Contact />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default PricingPage;
