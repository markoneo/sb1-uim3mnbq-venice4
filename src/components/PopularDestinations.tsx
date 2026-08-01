import React from 'react';
import { MapPin, Mountain, Camera, Snowflake, Sun, Star, Compass } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import BlurText from './BlurText';

const PopularDestinations = () => {
  const handleQuoteRequest = (destination: {
    name: string;
    description: string;
    highlights: string[];
    season: string;
    distance: string;
    price: string;
  }) => {
    // Create prefilled email for destination quote with full details
    const subject = encodeURIComponent(`Transfer Quote Request - ${destination.name} - Venice2Trieste Transfer`);

    const highlightsList = destination.highlights.map(h => `  • ${h}`).join('\n');

    const body = encodeURIComponent(`Hello Venice2Trieste Transfer,

I would like to request a quote for a transfer to ${destination.name}.

DESTINATION DETAILS:
${destination.description}

Distance: ${destination.distance}
Season: ${destination.season}
Starting Price: ${destination.price}

Highlights:
${highlightsList}

Please provide:
- Final pricing for my travel dates
- Available pickup times
- Any special arrangements needed

Looking forward to hearing from you!

Best regards`);

    const mailtoLink = `mailto:info@venice2trieste.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
  };

  const destinations = [
    {
      name: 'Cortina d\'Ampezzo',
      description: 'The Queen of the Dolomites, famous for its stunning mountain scenery and world-class skiing. Home to the 2026 Winter Olympics.',
      highlights: ['2026 Winter Olympics venue', 'Luxury shopping', 'Michelin-starred dining', 'Dramatic Dolomite peaks'],
      season: 'Year-round',
      distance: '~3.5 hours from Venice',
      price: 'from 380€',
      icon: Mountain,
      featured: true
    },
    {
      name: 'Alta Badia (Corvara)',
      description: 'A paradise for food lovers and ski enthusiasts, known for its Ladin culture and exceptional mountain cuisine.',
      highlights: ['Gourmet mountain restaurants', 'Sella Ronda ski circuit', 'Ladin cultural heritage', 'UNESCO World Heritage site'],
      season: 'Winter & Summer',
      distance: '~3 hours from Venice',
      price: 'from 440€',
      icon: Star,
      featured: false
    },
    {
      name: 'Val Gardena (Ortisei)',
      description: 'Picture-perfect valley combining German-speaking culture with Italian charm, offering world-class skiing and hiking.',
      highlights: ['Saslong downhill course', 'Traditional wood carving', 'Alpe di Siusi plateau', 'Historic spas'],
      season: 'Year-round',
      distance: '~3.5 hours from Venice',
      price: 'from 460€',
      icon: Camera,
      featured: false
    },
    {
      name: 'Arabba',
      description: 'Hidden gem in the heart of the Dolomites, perfect for those seeking authentic mountain experiences and pristine slopes.',
      highlights: ['Authentic mountain village', 'Marmolada glacier access', 'Off-the-beaten-path charm', 'Family-friendly atmosphere'],
      season: 'Winter & Summer',
      distance: '~3 hours from Venice',
      price: 'from 440€',
      icon: Snowflake,
      featured: false
    }
  ];

  return (
    <section className="py-20 bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <BlurText
            text="Popular Dolomites Destinations 2025-2026"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
            delay={100}
            animateBy="words"
            direction="top"
          />
          <div className="w-16 h-1 bg-teal-500 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-300 max-w-4xl mx-auto px-4">
            Discover the breathtaking beauty of the Italian Dolomites. From Venice Airport, we provide comfortable 
            transfers to these UNESCO World Heritage mountain destinations, perfect for skiing, hiking, and Alpine experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((destination, index) => {
            const IconComponent = destination.icon;
            return (
              <SpotlightCard
                key={index}
                className={"bg-white text-slate-800 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:transform hover:scale-105 relative " + (
                  destination.featured
                    ? 'ring-2 ring-teal-500 md:transform md:scale-105'
                    : ''
                )}
                spotlightColor="rgba(20, 184, 166, 0.15)"
              >
                {destination.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-teal-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      2026 Olympics
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-center w-16 h-16 bg-slate-100 rounded-2xl mb-6 mx-auto">
                    <IconComponent className="h-8 w-8 text-slate-600" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 text-center mb-3">
                    {destination.name}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {destination.description}
                  </p>

                  <div className="bg-teal-50 rounded-lg p-3 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-teal-600">{destination.price}</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-teal-500" />
                      <span className="text-sm text-gray-600">{destination.distance}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {destination.season === 'Year-round' ? (
                        <Sun className="h-4 w-4 text-teal-500" />
                      ) : (
                        <Snowflake className="h-4 w-4 text-teal-500" />
                      )}
                      <span className="text-sm text-gray-600">{destination.season}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-800 mb-2 text-sm">Highlights:</h4>
                    <ul className="space-y-1">
                      {destination.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="text-xs text-gray-600 flex items-start">
                          <span className="text-teal-500 mr-2">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleQuoteRequest(destination)}
                    className="w-full bg-slate-100 text-slate-800 py-3 px-4 rounded-xl font-semibold text-sm hover:bg-slate-200 transition-colors duration-200"
                  >
                    Request Transfer Quote
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-teal-600 bg-opacity-30 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Planning a Dolomites Adventure?</h3>
            <p className="text-gray-200 mb-6 leading-relaxed">
              Our professional drivers know the mountain roads and can safely transport you from Venice Airport 
              to any Dolomites destination. We provide winter equipment assistance and flexible scheduling for 
              weather conditions.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
              <a
                href="#contact"
                className="bg-teal-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-teal-600 transition-colors inline-flex items-center space-x-2"
              >
                <span>Get Custom Quote</span>
                <MapPin className="h-5 w-5" />
              </a>
              <a
                href="https://dolomitesguide-ep3mzxe8.manus.space"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-slate-800 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
              >
                <span>Explore the Dolomites</span>
                <Compass className="h-5 w-5" />
              </a>
            </div>
            <span className="text-gray-300 text-sm">
              Free quotes • Flexible scheduling • Mountain road expertise
            </span>
          </div>
        </div>

        {/* Winter Olympics 2026 Info */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center relative overflow-hidden group hover:scale-105 transition-all duration-500 animate-pulse-slow">
          {/* Animated background elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-4 left-4 text-4xl animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>❄️</div>
            <div className="absolute top-8 right-8 text-3xl animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}>⛷️</div>
            <div className="absolute bottom-6 left-12 text-3xl animate-bounce" style={{ animationDelay: '1s', animationDuration: '2.8s' }}>🏔️</div>
            <div className="absolute bottom-8 right-16 text-2xl animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '3.2s' }}>🏅</div>
          </div>
          
          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-yellow-400 via-pink-500 to-blue-500 blur-sm scale-105 -z-10"></div>
          
          <h4 className="text-2xl font-bold text-white mb-4">🏔️ Milano-Cortina 2026 Winter Olympics</h4>
          <p className="text-blue-100 mb-4">
            Cortina d'Ampezzo will host Alpine skiing events during the 2026 Winter Olympics. 
            Book your transfers early for this once-in-a-lifetime event!
          </p>
          <div className="flex justify-center items-center space-x-8 text-blue-100">
            <div className="text-center transform hover:scale-110 transition-transform duration-300 hover:text-white">
              <div className="text-2xl font-bold">Feb 6-22</div>
              <div className="text-sm">2026 Olympics</div>
            </div>
            <div className="text-center transform hover:scale-110 transition-transform duration-300 hover:text-white">
              <div className="text-2xl font-bold">Mar 6-15</div>
              <div className="text-sm">2026 Paralympics</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;