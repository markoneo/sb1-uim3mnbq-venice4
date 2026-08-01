import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Ship, Clock, Euro, CheckCircle, MapPin, Shield, Star, ArrowRight, ChevronDown, Car, Navigation, Camera, Waves } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import BlurText from '../components/BlurText';
import { BlogPostingStructuredData, BreadcrumbStructuredData } from '../components/StructuredData';

const VeniceAirportTransferBlogPage = () => {
  const scrollToCTA = () => {
    const ctaSection = document.getElementById('book-transfer');
    ctaSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title="How to Get from Venice Airport to Trieste Cruise Port"
        description="Complete guide to getting from Venice Marco Polo Airport to Trieste Cruise Port. Private transfer, scenic coastal route, water taxi options. From 250 euro."
        keywords={[
          'venice airport to trieste',
          'venice airport trieste cruise port',
          'venice to trieste transfer',
          'venice marco polo airport to trieste',
          'private transfer venice trieste'
        ]}
        canonical="/blog/venice-airport-trieste-transfer"
        ogType="article"
        schema={
          <>
            <BlogPostingStructuredData
              title="How to Get from Venice Airport to Trieste Cruise Port"
              description="Complete guide to getting from Venice Marco Polo Airport to Trieste Cruise Port. Private transfer, scenic coastal route, water taxi options."
              datePublished="2025-10-28"
              dateModified="2026-03-01"
              author="Venice2Trieste Transfer"
              image="https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=1200&h=600&fit=crop"
              url="https://venice2trieste.com/blog/venice-airport-trieste-transfer"
            />
            <BreadcrumbStructuredData
              breadcrumbs={[
                { name: 'Home', url: 'https://venice2trieste.com' },
                { name: 'Blog', url: 'https://venice2trieste.com/#blog' },
                { name: 'Venice Airport to Trieste Transfer', url: 'https://venice2trieste.com/blog/venice-airport-trieste-transfer' }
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
          { label: 'Venice Airport to Trieste Transfer Guide' }
        ]}
      />

      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-teal-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="sr-only">How to Get from Venice Airport to Trieste Cruise Port</h1>
            <BlurText
              text="How to Get from Venice Airport to Trieste Cruise Port"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              delay={100}
              animateBy="words"
              direction="top"
            />
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Your complete guide to a smooth, stress-free journey from Venice Marco Polo Airport to your cruise ship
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
                <span>From 250 euro | Direct Door-to-Door</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <Plane className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">VCE</div>
                <div className="text-gray-300 text-sm">Venice Marco Polo Airport</div>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <Clock className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">~2h</div>
                <div className="text-gray-300 text-sm">Direct Transfer Time</div>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <Ship className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">Direct</div>
                <div className="text-gray-300 text-sm">To Cruise Terminal</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-white opacity-50" />
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=1200&h=600&fit=crop"
              alt="Venice Marco Polo Airport arrivals area for transfers to Trieste"
              className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white text-lg font-semibold drop-shadow-lg">
                Venice Marco Polo Airport -- your starting point for a smooth journey to Trieste
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Arrival at Venice Marco Polo Airport</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Venice Marco Polo Airport (VCE) is the main hub for international travelers heading to Northern Italy
              and cruise ships departing from Trieste. After landing, you'll collect your luggage and head to the
              arrivals hall where your private driver will be waiting with a name sign.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The airport is well-organized and easy to navigate. Once you pass through customs, you'll find the
              meeting point clearly marked. Your driver monitors your flight in real-time, so even if your flight
              is delayed, they'll adjust the pickup time automatically.
            </p>
          </div>

          <div className="mt-8 bg-teal-50 border-l-4 border-teal-500 p-6 rounded-r-lg">
            <div className="flex items-start">
              <Shield className="h-6 w-6 text-teal-600 mt-1 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Flight Tracking Included</h3>
                <p className="text-gray-700 text-sm">
                  We monitor your flight in real-time and adjust pickup times automatically.
                  No extra charges for flight delays up to 2 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">The Transfer to Trieste</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Navigation className="h-10 w-10 text-teal-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-slate-800 mb-1">160 km</div>
              <p className="text-gray-600 text-sm">Total Distance</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Clock className="h-10 w-10 text-teal-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-slate-800 mb-1">~2 hours</div>
              <p className="text-gray-600 text-sm">Highway Route</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Car className="h-10 w-10 text-teal-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-slate-800 mb-1">Direct</div>
              <p className="text-gray-600 text-sm">No Transfers Needed</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <p className="text-gray-700 leading-relaxed mb-4">
              The journey from Venice Marco Polo Airport to Trieste covers approximately 160 km and takes around
              2 hours via the highway. Your private driver takes you on a direct route, with the option of a scenic
              stop in Sistiana for breathtaking Adriatic views.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Unlike public transport, there are no connections to worry about, no luggage restrictions, and no
              fixed schedules. You travel at your own pace in a comfortable, air-conditioned vehicle.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Trieste Cruise Terminal -- Direct Access by Car</h2>

          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 mb-8">
            <div className="flex items-start">
              <Ship className="h-8 w-8 text-teal-600 mt-1 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">The Trieste Advantage</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Unlike Venice, Trieste Cruise Port is fully accessible by car. Your driver will take you directly
                  to the terminal entrance -- no walking, no water taxi required. This makes it ideal for travelers
                  with heavy luggage or tight schedules.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Your driver helps unload your bags right at the terminal door, so you can walk straight
                  to the check-in counter relaxed and ready to board.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-center">Venice Transfers Explained</h2>
          <p className="text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Venice is a unique city with canals instead of roads. Here's how transfers work in and around the city.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8">
              <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mb-4">
                <Car className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">By Car or Van</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Cars can only go as far as Piazzale Roma -- the last road-accessible point in Venice</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>If you stay in Mestre (mainland), cars can reach your hotel directly</span>
                </li>
              </ul>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8">
              <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mb-4">
                <Waves className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">By Water Taxi</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>To reach hotels in San Marco, Rialto, or Dorsoduro, you need a water taxi from Piazzale Roma</span>
                </li>
                <li className="flex items-start">
                  <Euro className="h-5 w-5 text-teal-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Cost: around 70 euro per ride (we can pre-arrange this for you)</span>
                </li>
                <li className="flex items-start">
                  <Star className="h-5 w-5 text-teal-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Fast, private, and the easiest way to reach your hotel without dragging bags across bridges</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-teal-500 bg-opacity-20 border border-teal-400 border-opacity-30 rounded-xl p-6 text-center">
            <p className="text-lg font-semibold">
              Best option: Combined transfer -- private car to Piazzale Roma + private water taxi to your hotel
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">The Scenic Coastal Route</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            While most companies drive the highway, we offer something special
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8">
              <Camera className="h-10 w-10 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Costiera Triestina Drive</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                After leaving Venice, we can exit the highway near Sistiana and continue along the
                Costiera Triestina road for a truly memorable experience.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Beautiful Adriatic views from the cliffs</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Miramare Castle along the way</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Stunning arrival into Trieste with sea views</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <Clock className="h-10 w-10 text-teal-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Journey Time Comparison</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-700">Standard highway route</span>
                  <span className="font-bold text-slate-800">~2 hours</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-700">Scenic coastal route</span>
                  <span className="font-bold text-teal-600">~2h 20min</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mt-4 italic">
                The extra 20 minutes is worth every second for the views alone!
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 text-center">
            <p className="text-lg text-gray-700 font-medium">
              A transfer isn't just transportation -- it's part of your Italian travel experience.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Transparent Pricing</h2>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Venice Airport to Trieste</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-700">Premium Sedan (1-3 pax)</span>
                    <span className="text-2xl font-bold text-teal-600">250 euro</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-700">Van (4-7 pax)</span>
                    <span className="text-2xl font-bold text-teal-600">270 euro</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-700">Minibus (8+ pax)</span>
                    <span className="text-2xl font-bold text-teal-600">350 euro</span>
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

      <section id="book-transfer" className="py-20 bg-gradient-to-br from-teal-500 to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Book Your Venice to Trieste Transfer?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience the scenic route from Venice to Trieste with our professional transfer service.
            Fixed price, no surprises, guaranteed arrival.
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
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VeniceAirportTransferBlogPage;
