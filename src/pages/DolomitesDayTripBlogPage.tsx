import React from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Clock, CheckCircle, MapPin, Star, ArrowRight, ChevronDown, Car, Camera, Utensils, Lightbulb, Navigation } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import BlurText from '../components/BlurText';
import { BlogPostingStructuredData, BreadcrumbStructuredData } from '../components/StructuredData';

const DolomitesDayTripBlogPage = () => {
  const scrollToCTA = () => {
    const ctaSection = document.getElementById('book-transfer');
    ctaSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title="Venice to the Dolomites Day Trip - Private Transfer Guide"
        description="Plan the perfect Venice to Dolomites day trip. Visit Cortina d'Ampezzo, Lago di Misurina, Passo Falzarego. Private transfer with flexible itinerary."
        keywords={[
          'venice to dolomites day trip',
          'venice to cortina transfer',
          'dolomites private transfer',
          'venice to dolomites tour',
          'dolomites day trip from venice'
        ]}
        canonical="/blog/venice-to-dolomites-day-trip"
        ogType="article"
        schema={
          <>
            <BlogPostingStructuredData
              title="Venice to the Dolomites - A Perfect Day Trip for Nature Lovers"
              description="Plan the perfect Venice to Dolomites day trip. Visit Cortina d'Ampezzo, Lago di Misurina, Passo Falzarego. Private transfer with flexible itinerary."
              datePublished="2025-11-04"
              dateModified="2026-03-01"
              author="Venice2Trieste Transfer"
              image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop"
              url="https://venice2trieste.com/blog/venice-to-dolomites-day-trip"
            />
            <BreadcrumbStructuredData
              breadcrumbs={[
                { name: 'Home', url: 'https://venice2trieste.com' },
                { name: 'Blog', url: 'https://venice2trieste.com/#blog' },
                { name: 'Venice to Dolomites Day Trip', url: 'https://venice2trieste.com/blog/venice-to-dolomites-day-trip' }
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
          { label: 'Venice to Dolomites Day Trip' }
        ]}
      />

      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-teal-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="sr-only">Venice to the Dolomites -- A Perfect Day Trip for Nature Lovers</h1>
            <BlurText
              text="Venice to the Dolomites -- A Perfect Day Trip for Nature Lovers"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              delay={100}
              animateBy="words"
              direction="top"
            />
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Escape the canals of Venice and discover breathtaking mountain scenery, alpine villages, and crystal-clear lakes
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={scrollToCTA}
                className="bg-teal-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-teal-600 transition-all transform hover:scale-105 inline-flex items-center space-x-2 shadow-lg"
              >
                <span>Book Your Day Trip</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-2 text-gray-300">
                <CheckCircle className="h-5 w-5 text-teal-400" />
                <span>Flexible Itinerary | Private Driver</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <Mountain className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">Dolomites</div>
                <div className="text-gray-300 text-sm">UNESCO World Heritage</div>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <Clock className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">~2h 15m</div>
                <div className="text-gray-300 text-sm">To Cortina d'Ampezzo</div>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
                <Camera className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                <div className="text-3xl font-bold">Scenic</div>
                <div className="text-gray-300 text-sm">Through Alpine Valleys</div>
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
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop"
              alt="Dolomites mountain landscape with dramatic peaks and alpine meadows"
              className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white text-lg font-semibold drop-shadow-lg">
                The stunning Dolomite peaks -- just 2 hours from Venice
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Why Visit the Dolomites from Venice?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you're spending a few days in Venice and want to escape the canals for a taste of the Italian Alps,
              a day trip to the Dolomites is an unforgettable experience. With breathtaking mountain peaks, charming
              alpine villages, and crystal-clear lakes, it's the perfect mix of adventure and tranquility -- and it's
              surprisingly easy to reach with a private transfer.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The Dolomites are a UNESCO World Heritage site known for their dramatic limestone spires, rich hiking
              trails, and some of Italy's best cuisine. Whether you're a photographer, nature enthusiast, or simply
              want a change of scenery, this day trip delivers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">Getting There: Venice to Cortina d'Ampezzo</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            The easiest route from Venice to the Dolomites is through Cortina d'Ampezzo, the "Queen of the Dolomites"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Navigation className="h-10 w-10 text-teal-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-slate-800 mb-1">160 km</div>
              <p className="text-gray-600 text-sm">Total Distance</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Clock className="h-10 w-10 text-teal-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-slate-800 mb-1">~2h 15m</div>
              <p className="text-gray-600 text-sm">Travel Time</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Car className="h-10 w-10 text-teal-500 mx-auto mb-4" />
              <div className="text-3xl font-bold text-slate-800 mb-1">Flexible</div>
              <p className="text-gray-600 text-sm">Private Driver</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <p className="text-gray-700 leading-relaxed">
              Your journey takes you through Treviso, Belluno, and the Piave Valley, surrounded by vineyards and
              alpine forests before climbing into the mountain passes. With a private transfer, the route itself
              becomes part of the experience -- your driver knows the best stops and can customize the itinerary
              based on your interests and timing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Must-See Stops Along the Way</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Lago di Misurina</h3>
              <p className="text-gray-700">
                A fairytale lake surrounded by the Tre Cime di Lavaredo peaks. One of the most iconic views
                in the Dolomites, perfect for photos and a peaceful walk along the shore.
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-green-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mb-4">
                <Mountain className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Passo Falzarego</h3>
              <p className="text-gray-700">
                A panoramic mountain pass at 2,105m with breathtaking views of the Dolomite cliffs.
                Stop here for amazing photos and to experience the alpine atmosphere.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Cortina d'Ampezzo</h3>
              <p className="text-gray-700">
                The "Queen of the Dolomites" -- explore boutique shops, cozy cafes, and mountain-chic vibes
                in this famous resort town that hosted the 2026 Winter Olympics.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center mb-4">
                <Camera className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Lago di Braies</h3>
              <p className="text-gray-700">
                One of the most photographed lakes in the world. An optional detour that's well worth the
                extra time for its turquoise waters and dramatic mountain backdrop.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-6">
                <Utensils className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-6">Lunch with a View</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                No trip to the Dolomites is complete without tasting authentic South Tyrolean cuisine.
                Enjoy polenta, speck, and apple strudel at a rifugio (mountain hut) with breathtaking panoramic views.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <Star className="h-5 w-5 text-yellow-400 mr-2 flex-shrink-0" />
                  <span>Rifugio Lagazuoi -- perched at 2,752m altitude</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Star className="h-5 w-5 text-yellow-400 mr-2 flex-shrink-0" />
                  <span>El Camineto -- local favorite near Cortina</span>
                </div>
              </div>
            </div>

            <div>
              <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mb-6">
                <Lightbulb className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-6">Travel Tips</h2>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Visit June to September for the best weather and open mountain passes</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Bring a light jacket -- even in summer, temperatures drop in the mountains</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>If you have luggage, your driver can safely store it during sightseeing stops</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Combine your return trip with a visit to Prosecco Valley vineyards</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">The Perfect Balance</h2>
            <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto">
              A Venice-Dolomites day trip is the ideal way to balance your Italian holiday -- one day floating
              through canals, the next surrounded by alpine peaks. Whether you're heading to Trieste, the
              Adriatic Coast, or back to Venice, your private driver can tailor the route to your timing and interests.
            </p>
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
            Book Your Dolomites Day Trip
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let us create the perfect day trip itinerary tailored to your interests.
            Flexible timing, comfortable vehicle, expert local driver.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-8">
            <Link
              to="/checkout"
              className="bg-white text-teal-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 inline-flex items-center space-x-3 shadow-2xl"
            >
              <span>Book Day Trip Now</span>
              <ArrowRight className="h-6 w-6" />
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white hover:text-teal-600 transition-all inline-flex items-center space-x-3"
            >
              <span>Get Custom Itinerary</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <CheckCircle className="h-10 w-10 mx-auto mb-3" />
              <div className="font-bold text-lg mb-1">Flexible Itinerary</div>
              <div className="text-blue-100 text-sm">Customized to your interests</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <Car className="h-10 w-10 mx-auto mb-3" />
              <div className="font-bold text-lg mb-1">Premium Vehicles</div>
              <div className="text-blue-100 text-sm">Comfortable for mountain roads</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <Star className="h-10 w-10 mx-auto mb-3" />
              <div className="font-bold text-lg mb-1">Local Expert Drivers</div>
              <div className="text-blue-100 text-sm">Know the best spots</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DolomitesDayTripBlogPage;
