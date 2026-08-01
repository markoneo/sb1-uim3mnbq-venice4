import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Ship, Clock, Euro, CheckCircle, XCircle, Brain as Train, Bus, Car, MapPin, Shield, Star, ArrowRight, ChevronDown } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import BlurText from '../components/BlurText';
import { BlogPostingStructuredData, BreadcrumbStructuredData } from '../components/StructuredData';

const VeniceTriesteBlogPage = () => {
  const scrollToCTA = () => {
    const ctaSection = document.getElementById('book-transfer');
    ctaSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title="Venice Airport to Trieste Cruise Port Transfers"
        description="Compare all transfer options from Venice Airport to Trieste Cruise Port. Private transfer, train, bus, taxi compared. Fixed price from 250 euro, 2h door-to-door."
        keywords={[
          'venice airport to trieste cruise port',
          'venice to trieste transfer',
          'how to get from venice airport to trieste',
          'private transfer venice to trieste',
          'venice airport to trieste taxi price'
        ]}
        canonical="/blog/venice-airport-to-trieste-cruise-port"
        ogType="article"
        schema={
          <>
            <BlogPostingStructuredData
              title="Venice Airport to Trieste Cruise Port: Best Transfer Options (2026 Guide)"
              description="Compare all transfer options from Venice Airport to Trieste Cruise Port. Private transfer, train, bus, taxi compared. Fixed price from 250 euro."
              datePublished="2025-11-11"
              dateModified="2026-03-01"
              author="Venice2Trieste Transfer"
              image="https://venice2trieste.com/mercedes-v-class-coastal-road.webp"
              url="https://venice2trieste.com/blog/venice-airport-to-trieste-cruise-port"
            />
            <BreadcrumbStructuredData
              breadcrumbs={[
                { name: 'Home', url: 'https://venice2trieste.com' },
                { name: 'Blog', url: 'https://venice2trieste.com/#blog' },
                { name: 'Venice Airport to Trieste Cruise Port', url: 'https://venice2trieste.com/blog/venice-airport-to-trieste-cruise-port' }
              ]}
            />
          </>
        }
      />
      <Header />

      <Breadcrumb
        items={[
          { label: 'Home', path: '/' },
          { label: 'Blog', path: '/' },
          { label: 'Venice Airport to Trieste Cruise Port Guide' }
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-teal-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="sr-only">Venice Airport to Trieste Cruise Port: Best Transfer Options (2026 Guide)</h1>
            <BlurText
              text="Venice Airport to Trieste Cruise Port: Best Transfer Options (2026 Guide)"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              delay={100}
              animateBy="words"
              direction="top"
            />
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Compare all options and choose the fastest, easiest way to reach your cruise ship
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={scrollToCTA}
                className="bg-teal-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-teal-600 transition-all transform hover:scale-105 inline-flex items-center space-x-2 shadow-lg"
              >
                <span>Book Your Transfer</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-2 text-gray-300">
                <CheckCircle className="h-5 w-5 text-teal-400" />
                <span>From €250 | Fixed Price | No Hidden Fees</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <MapPin className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">160 km</div>
                <div className="text-gray-300 text-sm">Total Distance</div>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <Clock className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">2-2.5h</div>
                <div className="text-gray-300 text-sm">Travel Time</div>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <Star className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">Best</div>
                <div className="text-gray-300 text-sm">Private Transfer</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-white opacity-50" />
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/mercedes-v-class-coastal-road.webp"
              alt="Black Mercedes V-Class private transfer on scenic Italian coastal road"
              className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white text-lg font-semibold drop-shadow-lg">
                Our Mercedes V-Class on the scenic Costiera Triestina route
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Why This Route Matters for Cruise Passengers</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Venice Marco Polo Airport (VCE) to Trieste Cruise Port is one of the most common routes for cruise passengers visiting the Adriatic.
              The <strong>160 km journey</strong> typically takes <strong>2 to 2.5 hours</strong> by car, but your choice of transport can make or break your cruise experience.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Cruise ships are notorious for strict boarding times. Miss your ship, and you could face significant costs and disruption.
              That's why choosing the right transfer method is crucial for stress-free travel.
            </p>
            <p className="text-gray-700 leading-relaxed">
              In this comprehensive guide, we'll compare all available options and show you why thousands of travelers choose private transfers
              for this critical journey.
            </p>
          </div>

          <div className="mt-8 bg-teal-50 border-l-4 border-teal-500 p-6 rounded-r-lg">
            <div className="flex items-start">
              <Shield className="h-6 w-6 text-teal-600 mt-1 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Cruise-Safe Guarantee</h3>
                <p className="text-gray-700 text-sm">
                  Our private transfers include flight tracking and guaranteed cruise ship arrival.
                  We monitor your flight in real-time and adjust pickup times automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Transport Options */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">All Transport Options Compared</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Train */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                  <Train className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Train</h3>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-700">
                  <Clock className="h-4 w-4 mr-2 text-gray-500" />
                  <span>3-4 hours (with connections)</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Euro className="h-4 w-4 mr-2 text-gray-500" />
                  <span>€20-40 per person</span>
                </div>
              </div>
              <div className="space-y-2 mb-6">
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Requires 2-3 transfers (Venice Mestre, Venezia Santa Lucia)</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Difficult with large luggage</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Risk of missing connections</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Limited schedule flexibility</span>
                </div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-sm text-red-800 font-semibold">❌ Not recommended for cruise passengers</p>
              </div>
            </div>

            {/* Bus */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mr-4">
                  <Bus className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Bus</h3>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-700">
                  <Clock className="h-4 w-4 mr-2 text-gray-500" />
                  <span>3-3.5 hours</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Euro className="h-4 w-4 mr-2 text-gray-500" />
                  <span>€15-25 per person</span>
                </div>
              </div>
              <div className="space-y-2 mb-6">
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Very limited daily schedules</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Luggage space restrictions</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Doesn't go to cruise port directly</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Cheapest option</span>
                </div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <p className="text-sm text-orange-800 font-semibold">⚠️ Risky for cruise schedules</p>
              </div>
            </div>

            {/* Taxi */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mr-4">
                  <Car className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Regular Taxi</h3>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-700">
                  <Clock className="h-4 w-4 mr-2 text-gray-500" />
                  <span>2-2.5 hours</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Euro className="h-4 w-4 mr-2 text-gray-500" />
                  <span>€300-450+ (variable)</span>
                </div>
              </div>
              <div className="space-y-2 mb-6">
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Unpredictable pricing (meter-based)</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">May refuse long-distance trips</span>
                </div>
                <div className="flex items-start">
                  <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">No flight tracking</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Door-to-door service</span>
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-yellow-800 font-semibold">⚠️ Expensive and unreliable pricing</p>
              </div>
            </div>

            {/* Private Transfer - BEST OPTION */}
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-8 shadow-2xl text-white relative overflow-hidden transform hover:scale-105 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-slate-800 px-4 py-2 rounded-full text-sm font-bold rotate-12">
                ⭐ BEST CHOICE
              </div>
              <div className="flex items-center mb-4 relative z-10">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                  <Car className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Private Transfer</h3>
              </div>
              <div className="space-y-3 mb-6 relative z-10">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>2-2.5 hours</span>
                </div>
                <div className="flex items-center">
                  <Euro className="h-4 w-4 mr-2" />
                  <span className="font-bold text-xl">from €250 Fixed</span>
                </div>
              </div>
              <div className="space-y-2 mb-6 relative z-10">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Door-to-door service</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Flight tracking included</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Guaranteed cruise arrival</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Fixed transparent pricing</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Professional English-speaking drivers</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Luggage assistance</span>
                </div>
              </div>
              <button
                onClick={scrollToCTA}
                className="w-full bg-white text-teal-600 py-3 px-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors relative z-10"
              >
                Book Private Transfer →
              </button>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Option</th>
                    <th className="px-6 py-4 text-center font-semibold">Time</th>
                    <th className="px-6 py-4 text-center font-semibold">Price</th>
                    <th className="px-6 py-4 text-center font-semibold">Comfort</th>
                    <th className="px-6 py-4 text-center font-semibold">Stress Level</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-slate-800">Train</td>
                    <td className="px-6 py-4 text-center">3-4h</td>
                    <td className="px-6 py-4 text-center">€20-40</td>
                    <td className="px-6 py-4 text-center">⭐⭐</td>
                    <td className="px-6 py-4 text-center text-red-600 font-semibold">HIGH</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-slate-800">Bus</td>
                    <td className="px-6 py-4 text-center">3-3.5h</td>
                    <td className="px-6 py-4 text-center">€15-25</td>
                    <td className="px-6 py-4 text-center">⭐⭐</td>
                    <td className="px-6 py-4 text-center text-orange-600 font-semibold">HIGH</td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-slate-800">Taxi</td>
                    <td className="px-6 py-4 text-center">2-2.5h</td>
                    <td className="px-6 py-4 text-center">€300-450+</td>
                    <td className="px-6 py-4 text-center">⭐⭐⭐⭐</td>
                    <td className="px-6 py-4 text-center text-orange-600 font-semibold">MEDIUM</td>
                  </tr>
                  <tr className="bg-teal-50 border-b-2 border-teal-500">
                    <td className="px-6 py-4 font-bold text-teal-700">Private Transfer ⭐</td>
                    <td className="px-6 py-4 text-center font-semibold">2-2.5h</td>
                    <td className="px-6 py-4 text-center font-semibold">€250</td>
                    <td className="px-6 py-4 text-center">⭐⭐⭐⭐⭐</td>
                    <td className="px-6 py-4 text-center text-green-600 font-bold">LOW</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Why Private Transfer is Best */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            Why Private Transfer is the Best Choice for Cruise Passengers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Door-to-Door Service</h3>
              <p className="text-gray-700">
                Pickup directly from Venice Airport arrivals hall. Drop-off right at the cruise terminal entrance.
                No walking, no confusion, no stress.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mb-4">
                <Plane className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Flight Tracking</h3>
              <p className="text-gray-700">
                We monitor your flight in real-time. If you're delayed, we adjust automatically.
                No extra charges for flight delays up to 2 hours.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-purple-500 rounded-2xl flex items-center justify-center mb-4">
                <Ship className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Cruise-Safe Timing</h3>
              <p className="text-gray-700">
                We know cruise boarding times matter. Our drivers are experts at getting you there on time,
                even with traffic or delays.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-4">
                <Euro className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Fixed Transparent Pricing</h3>
              <p className="text-gray-700">
                Know exactly what you'll pay upfront. No hidden fees, no meter surprises, no tolls added at the end.
                Price confirmed at booking.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Professional Drivers</h3>
              <p className="text-gray-700">
                English-speaking, licensed, insured drivers with years of experience.
                They know the best routes and help with luggage.
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-yellow-500 rounded-2xl flex items-center justify-center mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Comfortable Vehicles</h3>
              <p className="text-gray-700">
                Premium sedans (Audi A6, Mercedes E-Class) or spacious vans (Mercedes Vito).
                Air-conditioned, clean, and comfortable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Experience Section */}
      <section className="py-16 bg-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Your Journey: What to Expect</h2>

          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-xl font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Airport Arrival & Meeting Point</h3>
                <p className="text-gray-300 leading-relaxed">
                  After collecting your luggage at Venice Airport, exit to the arrivals hall. Your driver will be waiting with a name sign,
                  making it easy to spot them among the crowd. They'll help with your luggage and escort you to the vehicle.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-xl font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Comfortable Journey</h3>
                <p className="text-gray-300 leading-relaxed">
                  Relax in a premium, air-conditioned vehicle. The route takes you through the scenic Friuli-Venezia Giulia region.
                  Your driver can share local insights or let you rest after your flight—your choice.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-xl font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Scenic Coastal Route</h3>
                <p className="text-gray-300 leading-relaxed">
                  Drive along the beautiful Costiera Triestina (Trieste coastal road) with stunning Adriatic Sea views.
                  It's a preview of the beautiful cruise ahead!
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-xl font-bold">
                  4
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Direct Cruise Terminal Drop-Off</h3>
                <p className="text-gray-300 leading-relaxed">
                  Your driver takes you directly to the Trieste cruise terminal entrance. They'll help unload your luggage and ensure
                  you have everything you need before departure. You'll arrive relaxed and ready to board your cruise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Transparent Pricing</h2>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Venice Airport → Trieste Port</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-700">Premium Sedan (1-3 pax)</span>
                    <span className="text-2xl font-bold text-teal-600">€250</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-700">Van (4-7 pax)</span>
                    <span className="text-2xl font-bold text-teal-600">€270</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-700">Minibus (8+ pax)</span>
                    <span className="text-2xl font-bold text-teal-600">€350</span>
                  </div>
                </div>
              </div>

              <div className="bg-teal-50 rounded-xl p-6">
                <h4 className="font-bold text-slate-800 mb-4">Included in the Price:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Flight tracking & waiting time</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>All tolls & fuel included</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Meet & greet at arrivals</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Luggage assistance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>No hidden fees</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Free cancellation (24h notice)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/pricing"
                className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700 transition-colors"
              >
                View All Transfer Options & Prices
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">What if my flight is delayed?</h3>
              <p className="text-gray-700 leading-relaxed">
                No problem! We track your flight in real-time and adjust the pickup time automatically.
                There are no extra charges for flight delays up to 2 hours. Your driver will be there when you arrive.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">Where exactly do I meet the driver?</h3>
              <p className="text-gray-700 leading-relaxed">
                After collecting your luggage, exit to the Venice Airport arrivals hall. Your driver will be waiting with a sign
                displaying your name. You'll receive their contact number in your confirmation email in case you need to reach them.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">How long does the transfer take?</h3>
              <p className="text-gray-700 leading-relaxed">
                The journey typically takes 2 to 2.5 hours depending on traffic. We factor in plenty of time to ensure you arrive
                at the cruise terminal with time to spare before boarding.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">How much luggage can I bring?</h3>
              <p className="text-gray-700 leading-relaxed">
                Our sedans accommodate 3 passengers with 3 large suitcases plus carry-ons. Vans fit up to 7 passengers with
                7 large suitcases. If you have extra luggage, just let us know when booking and we'll arrange the right vehicle.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">Do you offer return transfers from Trieste to Venice?</h3>
              <p className="text-gray-700 leading-relaxed">
                Yes! We provide transfers in both directions. Book your return journey when you reserve your arrival transfer,
                or contact us separately. Same great service and fixed prices apply.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-slate-800 mb-3">Can I stop along the way?</h3>
              <p className="text-gray-700 leading-relaxed">
                Yes, short stops are possible (restroom breaks, quick photos). Longer stops may require a small additional fee.
                Just mention your request when booking and we'll accommodate your needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strong CTA Section */}
      <section id="book-transfer" className="py-20 bg-gradient-to-br from-teal-500 to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Book Your Venice to Trieste Transfer in Less Than 1 Minute
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Don't risk missing your cruise. Secure your reliable, comfortable transfer now with our fixed-price guarantee.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-8">
            <Link
              to="/checkout"
              className="bg-white text-teal-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 inline-flex items-center space-x-3 shadow-2xl"
            >
              <span>Reserve Transfer Now</span>
              <ArrowRight className="h-6 w-6" />
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white hover:text-teal-600 transition-all inline-flex items-center space-x-3"
            >
              <span>Get Custom Quote</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <CheckCircle className="h-10 w-10 mx-auto mb-3" />
              <div className="font-bold text-lg mb-1">Instant Confirmation</div>
              <div className="text-blue-100 text-sm">Book online in 60 seconds</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <Shield className="h-10 w-10 mx-auto mb-3" />
              <div className="font-bold text-lg mb-1">Secure Payment</div>
              <div className="text-blue-100 text-sm">Safe & encrypted booking</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <Star className="h-10 w-10 mx-auto mb-3" />
              <div className="font-bold text-lg mb-1">5-Star Service</div>
              <div className="text-blue-100 text-sm">Trusted by thousands</div>
            </div>
          </div>

          <div className="mt-12 text-blue-100 text-sm">
            <p>💳 Pay online or cash to driver • 📱 Instant email confirmation • 🚗 Premium vehicles only</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VeniceTriesteBlogPage;
