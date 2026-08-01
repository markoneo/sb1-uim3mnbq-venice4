import React from 'react';
import { Plane, Ship, MapPin, Clock, Baby, ChevronDown, ChevronUp } from 'lucide-react';
import BlurText from './BlurText';

const Services = () => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isDetailsExpanded, setIsDetailsExpanded] = React.useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = React.useState(false);

  const fullDescription = "Begin your journey from Venice Marco Polo (VCE) with a transfer that's more than just transit — it's a mini-adventure. We depart the usual highway at Sistiana and take the panoramic Costiera Triestina, winding high above the Gulf of Trieste. Your eyes will dance between the rugged Carso hills and the vibrant Adriatic sea. We'll pause at scenic overlooks for photos and the moment to breathe it all in. As the road descends, you'll glimpse the fairytale Miramare Castle perched on its rocky promontory, framed by lush gardens and shimmering sea. Then, as you roll into Trieste, the city unfolds along the coast — a gentle, beautiful arrival that whets your appetite for the charm ahead.";

  const shortDescription = "Begin your journey from Venice Marco Polo (VCE) with a transfer that's more than just transit — it's a mini-adventure.";

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          {/* Viator Badge of Excellence */}
          <div className="mb-8">
            <a
              href="https://www.viator.com/tours/Trieste/Trieste-Port-to-Venice-Marco-Polo-Airport/d4239-361400P5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block group"
            >
              <div className="flex items-center justify-center mb-3">
                <img
                  src="/chatgpt_image_jan_31,_2026,_08_47_28_am.png"
                  alt="Viator Badge of Excellence"
                  className="w-20 h-20 group-hover:scale-110 transition-transform"
                />
              </div>
              <p className="text-gray-600 text-sm max-w-md mx-auto">
                Badge of Excellence on Viator. This experience is highly rated by travelers and has met our top quality standards.
              </p>
            </a>
          </div>

          <BlurText
            text="Venice to Trieste Transfer Service Beyond Expectations"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4"
            delay={100}
            animateBy="words"
            direction="top"
          />
          <div className="w-16 h-1 bg-teal-500 mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto px-4 leading-relaxed">
            {isDescriptionExpanded ? fullDescription : shortDescription}
          </p>

          {/* More Button */}
          <div className="mt-6">
            <button
              onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
              className="inline-flex items-center space-x-2 bg-teal-500 text-white px-6 py-3 rounded-lg hover:bg-teal-600 transition-colors"
            >
              <span>{isDescriptionExpanded ? 'Show Less' : 'More'}</span>
              {isDescriptionExpanded ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Learn More Details Button - Only show after description is expanded */}
          {isDescriptionExpanded && (
            <div className="mt-6">
              <button
                onClick={() => setIsDetailsExpanded(!isDetailsExpanded)}
                className="inline-flex items-center space-x-2 bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <span>{isDetailsExpanded ? 'Hide Details' : 'Learn More Details'}</span>
                {isDetailsExpanded ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </button>
            </div>
          )}
          
          {/* Expanded Details */}
          {isDetailsExpanded && (
            <div className="mt-12 max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Point 1 */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="mb-6 w-full h-64 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 rounded-xl shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🛣️</div>
                      <div className="text-lg font-semibold">Scenic Coastal Road</div>
                      <div className="text-sm opacity-90">Costiera Triestina Route</div>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800 mb-4 text-gradient">1. Introduce the Difference</h4>
                  <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                    Unlike standard transfers that offer a straight A‑to‑B route, our scenic transfer elevates the journey into an experience. As you leave Airport VCE and head toward Trieste, you'll detour at Sistiana onto the stunning Costiera Triestina (Regional Road 14) — a legendary coastal road with sweeping views and plenty of opportunities to pause and capture breathtaking vistas.
                  </p>
                </div>
                
                {/* Point 2 */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="mb-6 w-full h-64 bg-gradient-to-br from-green-400 via-teal-500 to-blue-500 rounded-xl shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🏔️</div>
                      <div className="text-lg font-semibold">Karst Plateau Views</div>
                      <div className="text-sm opacity-90">Sistiana Panorama</div>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800 mb-4">2. Set the Scene at Sistiana</h4>
                  <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                    Sistiana is a charming seaside hamlet situated on the Karst plateau, overlooking a serene bay nestled in dense forest and limestone terrain. From elevated viewpoints, passengers are treated to vast panoramas of the Adriatic sparkling below.
                  </p>
                </div>
                
                {/* Point 3 */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="mb-6 w-full h-64 bg-gradient-to-br from-purple-400 via-blue-500 to-teal-500 rounded-xl shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🌊</div>
                      <div className="text-lg font-semibold">Coastal Cliffs</div>
                      <div className="text-sm opacity-90">Gulf of Trieste Views</div>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800 mb-4">3. Highlight the Drive</h4>
                  <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                    The Costiera Triestina spans roughly 11 kilometers and was constructed in the 1920s. Winding along cliffs, the road offers dramatic views: the rugged Carso plateau on one side and the turquoise Gulf of Trieste on the other. Tall Aleppo pines and Mediterranean shrubland frame the route, and dedicated pull‑outs invite stops for photos or simple awe.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                    There are also steep paths leading down to intimate coves, sea levels, and tiny harbors — if time allows, these make for unforgettable glimpses into local coastal charm.
                  </p>
                </div>
                
                {/* Point 4 */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="mb-6 w-full h-64 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 rounded-xl shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🏰</div>
                      <div className="text-lg font-semibold">Miramare Castle</div>
                      <div className="text-sm opacity-90">Fairytale Destination</div>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800 mb-4">4. Build to the Finale: Miramare and Trieste</h4>
                  <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                    As the road descends gently toward sea level near Barcola, the emblematic Miramare Castle appears, dramatically set on a rocky promontory that juts into the Adriatic. Constructed in the mid-19th century for Archduke Ferdinand Maximilian, the castle's lush gardens, striking architecture, and azure backdrop provide a postcard-perfect moment.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                    From here, the final stretch into Trieste unfolds: expansive views of the city along the coast, the marina, and the urban silhouette contrasting with the sea. It's a captivating opening to any visit.
                  </p>
                </div>
                
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center p-8 premium-card rounded-2xl transition-all duration-300 fade-in-up">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Plane className="h-8 w-8 text-teal-500 playful-icon" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Scenic Venice Airport Transfer</h3>
            <p className="text-gray-600 leading-relaxed">Experience the panoramic Costiera Triestina route from Venice Marco Polo Airport to Trieste. Professional drivers with stunning coastal views and photo stops.</p>
          </div>
          
          <div className="text-center p-8 premium-card rounded-2xl transition-all duration-300 fade-in-up-delay-1">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Ship className="h-8 w-8 text-teal-500 bounce-icon" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Miramare Castle Views</h3>
            <p className="text-gray-600 leading-relaxed">Pass by the fairytale Miramare Castle on your scenic route to Trieste Cruise Port. Perfect timing for cruise ship departures with unforgettable views.</p>
          </div>
          
          <div className="text-center p-8 premium-card rounded-2xl transition-all duration-300 fade-in-up-delay-2">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Clock className="h-8 w-8 text-teal-500 playful-icon" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Costiera Triestina Route</h3>
            <p className="text-gray-600 leading-relaxed">Take the legendary coastal road high above the Gulf of Trieste with panoramic views, photo stops, and scenic overlooks of the Adriatic Sea.</p>
          </div>
        </div>

        {/* Venice Transfer Information */}
        <div className="mt-20">
          <div className="bg-blue-50 border-l-4 border-blue-400 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
              <MapPin className="h-6 w-6 text-blue-500 mr-3" />
              Important Information About Venice Transfers
            </h3>
            
            {/* Mobile dropdown button */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="lg:hidden flex items-center justify-between w-full bg-white rounded-lg p-4 mb-4 shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <span className="font-semibold text-gray-800">View Venice Transport Options</span>
              {isExpanded ? (
                <ChevronUp className="h-5 w-5 text-gray-600" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-600" />
              )}
            </button>
            
            <div className={`space-y-4 text-gray-700 ${isExpanded ? 'block' : 'hidden'} lg:block`}>
              <p className="text-lg leading-relaxed">
                Venice is a unique historical city and not accessible by car. All private transfers arrive and depart from <strong>Piazzale Roma</strong>, the main parking and transport hub at the edge of the city.
              </p>
              <p className="text-lg font-semibold text-slate-800 mb-4">
                If your hotel is inside Venice, you have three options to continue your journey:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="text-4xl mb-4">🚶</div>
                  <h4 className="text-lg font-bold text-slate-800 mb-2">Walking</h4>
                  <p className="text-gray-600">Perfect for nearby hotels within walking distance of Piazzale Roma.</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="text-4xl mb-4">⛴️</div>
                  <h4 className="text-lg font-bold text-slate-800 mb-2">Water Bus (Vaporetto)</h4>
                  <p className="text-gray-600">A budget-friendly way to reach most areas of Venice via the canal system.</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="text-4xl mb-4">🚤</div>
                  <h4 className="text-lg font-bold text-slate-800 mb-2">Private Water Taxi</h4>
                  <p className="text-gray-600">The fastest and most comfortable option, taking you directly to your hotel's nearest canal entrance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;