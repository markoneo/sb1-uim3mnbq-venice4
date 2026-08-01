import React, { useState } from 'react';
import { ArrowRight, Plane, Ship, MapPin, Calendar, Clock, Users, Star, Globe, ChevronDown, ArrowUpDown } from 'lucide-react';
import RotatingText from './RotatingText';

interface HeroProps {
  onBookingSubmit?: (data: any) => void;
}

const getVehicleByPassengers = (passengers: number) => {
  if (passengers <= 3) return { type: 'Standard Car', price: 250, vehicle: 'Audi A6 or similar' };
  if (passengers <= 7) return { type: 'Van', price: 300, vehicle: 'Mercedes Vito or similar' };
  return { type: 'Minibus', price: 550, vehicle: '2 Mercedes Vito or similar' };
};
const Hero: React.FC<HeroProps> = ({ onBookingSubmit }) => {
  const [formData, setFormData] = useState({
    from: 'venice-airport',
    to: 'trieste-port',
    date: '',
    passengers: '1',
    vehicleType: 'auto', // auto, van, minibus
    fromAddress: '',
    toAddress: ''
  });

  const [dateTimeError, setDateTimeError] = useState('');

  // Calculate minimum date (24 hours from now)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getVehicleInfo = (vehicleType: string) => {
    // Check if this is a Trieste Airport transfer
    const isTriesteAirportTransfer = (formData.from === 'trieste-airport' &&
      (formData.to === 'trieste-port' || formData.to === 'trieste-hotels')) ||
      (formData.to === 'trieste-airport' &&
      (formData.from === 'trieste-port' || formData.from === 'trieste-hotels'));

    // Check if this is a Ravenna transfer
    const isRavennaTransfer = formData.from === 'ravenna-port' || formData.from === 'ravenna-hotels' ||
      formData.to === 'ravenna-port' || formData.to === 'ravenna-hotels';

    if (isTriesteAirportTransfer) {
      // Special pricing for Trieste Airport transfers
      switch (vehicleType) {
        case 'van':
          return { type: 'Van', price: 125, vehicle: 'Mercedes Vito or similar', maxPassengers: 7, description: 'Up to 7 people, 10 medium luggage' };
        default:
          return { type: 'Standard Car', price: 125, vehicle: 'Audi A6 or similar', maxPassengers: 7, description: 'Up to 7 people, 10 medium luggage' };
      }
    } else if (isRavennaTransfer) {
      // Pricing for Ravenna transfers
      switch (vehicleType) {
        case 'van':
          return { type: 'Van', price: 420, vehicle: 'Mercedes Vito or similar', maxPassengers: 7, description: 'Up to 7 passengers, 10 luggage' };
        case 'minibus':
          return { type: 'Minibus', price: 800, vehicle: '2 Mercedes Vito or similar', maxPassengers: 14, description: 'Up to 14 passengers, 20 luggage' };
        default:
          return { type: 'Standard Car', price: 380, vehicle: 'Audi A6 or similar', maxPassengers: 3, description: 'Up to 3 passengers, 3 luggage' };
      }
    } else {
      // Regular pricing for Venice routes
      switch (vehicleType) {
        case 'van':
          return { type: 'Van', price: 300, vehicle: 'Mercedes Vito or similar', maxPassengers: 7, description: 'Up to 7 passengers, 10 luggage' };
        case 'minibus':
          return { type: 'Minibus', price: 550, vehicle: '2 Mercedes Vito or similar', maxPassengers: 14, description: 'Up to 14 passengers, 20 luggage' };
        default:
          return { type: 'Standard Car', price: 250, vehicle: 'Audi A6 or similar', maxPassengers: 3, description: 'Up to 3 passengers, 3 luggage' };
      }
    }
  };

  const currentVehicle = getVehicleInfo(formData.vehicleType);

  // Check if this is a Trieste Airport transfer for dropdown options
  const isTriesteAirportTransfer = (formData.from === 'trieste-airport' &&
    (formData.to === 'trieste-port' || formData.to === 'trieste-hotels')) ||
    (formData.to === 'trieste-airport' &&
    (formData.from === 'trieste-port' || formData.from === 'trieste-hotels'));

  // Check if this is a Ravenna transfer for dropdown options
  const isRavennaTransfer = formData.from === 'ravenna-port' || formData.from === 'ravenna-hotels' ||
    formData.to === 'ravenna-port' || formData.to === 'ravenna-hotels';
  
  const validateDate = (date: string) => {
    if (!date) return true; // Allow empty values during input
    
    const selectedDate = new Date(date);
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    
    if (selectedDate < tomorrow) {
      setDateTimeError('Transfers must be booked at least 24 hours in advance.');
      return false;
    }
    
    setDateTimeError('');
    return true;
  };

  const handleDateChange = (date: string) => {
    setFormData({...formData, date});
    validateDate(date);
  };

  const handleSwapLocations = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFormData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from,
      fromAddress: prev.toAddress,
      toAddress: prev.fromAddress
    }));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if date is filled
    if (!formData.date) {
      alert('Please select a transfer date.');
      setDateTimeError('Please select a transfer date.');
      return;
    }

    // Final validation before submission
    if (!validateDate(formData.date)) {
      return;
    }

    if (onBookingSubmit) {
      onBookingSubmit({
        ...formData,
        vehicleType: currentVehicle.type,
        vehicleDescription: currentVehicle.vehicle,
        basePrice: currentVehicle.price,
        fromAddress: formData.fromAddress,
        toAddress: formData.toAddress
      });
    }
  };

  const routeOptions = [
    { value: 'venice-airport', label: 'Venice Airport (VCE)', icon: Plane },
    { value: 'treviso-airport', label: 'Treviso Airport (TSF)', icon: Plane },
    { value: 'venice-city', label: 'Venice city hotel or address', icon: MapPin },
    { value: 'trieste-airport', label: 'Trieste Airport (TRS)', icon: Plane },
    { value: 'trieste-port', label: 'Trieste Port', icon: Ship },
    { value: 'trieste-hotels', label: 'Trieste Hotels or address', icon: MapPin },
    { value: 'ravenna-port', label: 'Ravenna Port', icon: Ship },
    { value: 'ravenna-hotels', label: 'Ravenna Hotel or address', icon: MapPin },
  ];

  return (
    <section className="relative bg-slate-950 text-white overflow-hidden md:min-h-screen flex flex-col">
      {/* Desktop background image */}
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src="/Screenshot_2026-01-31_at_09.19.23.png"
          alt="Luxury Mercedes V-Class on coastal road"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="eager"
          fetchPriority="high"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-slate-950/60 pointer-events-none select-none"></div>
      </div>

      {/* Mobile image header */}
      <div className="md:hidden relative w-full h-[55vh] min-h-[320px] pt-16">
        <img
          src="/Screenshot_2026-01-31_at_09.19.23.png"
          alt="Luxury Mercedes V-Class on coastal road"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* Subtle bottom gradient for smooth transition */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent"></div>
      </div>

      {/* Content wrapper - card on mobile, normal on desktop */}
      <div className="md:hidden relative z-10 -mt-8 mx-4 mb-8 bg-slate-900 rounded-3xl shadow-2xl border border-white/10 p-6">
        {/* Hero Content */}
        <div className="text-center mb-8 fade-in-up">
          {/* Badge of Excellence */}
          <div className="mb-6 flex flex-col items-center">
            <img
              src="/chatgpt_image_jan_31,_2026,_08_47_28_am copy.png"
              alt="Certificate of Excellence"
              className="h-24 w-24 object-contain transform hover:scale-110 transition-all duration-300 drop-shadow-2xl"
            />
            <p className="text-xs text-gray-400 mt-2">Badge of excellence by Viator</p>
          </div>

          <h1 className="text-3xl font-bold mb-6 leading-relaxed">
            <span className="text-white">Venice to Trieste & Dolomites</span>
            <br />
            <RotatingText
              texts={[
                'Hotel & port transfers',
                'Door-to-door',
                'Cruise terminal pickups',
                'Stress-free',
                'Reliable drivers',
                'Airport meet & greet'
              ]}
              mainClassName="text-teal-400"
              splitBy="words"
              rotationInterval={2500}
              staggerDuration={0.03}
              staggerFrom="first"
            />
          </h1>

          {/* Stats */}
          <div className="flex justify-center items-center space-x-8 mb-8 fade-in-up-delay-1">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center shadow-xl">
                <Star className="h-4 w-4 text-white rotate-left-icon" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">5000+</div>
                <div className="text-xs text-teal-200">Completed rides</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-xl">
                <Globe className="h-4 w-4 text-white rotate-icon" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-white">10+</div>
                <div className="text-xs text-amber-200">Years of service</div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="fade-in-up-delay-2">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-2 bg-slate-800 text-white px-4 py-2.5 rounded-full text-sm font-semibold border border-white/20 shadow-lg">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
              Reserve now, pay later • Cancel or adjust anytime
            </span>
            <p className="text-white/70 text-xs mt-2">Takes less than 1 minute</p>
          </div>
          <form onSubmit={handleSubmit} className="bg-slate-800/95 rounded-2xl p-6 shadow-xl border border-white/20 relative z-50">
            <div className="space-y-4">
              {/* From & To Row */}
              <div className="grid grid-cols-1 gap-4 relative">
                <div className="relative">
                  <label className="block text-sm font-semibold text-white mb-2">From</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-teal-500 pointer-events-none" />
                    <select
                      value={formData.from}
                      onChange={(e) => setFormData({...formData, from: e.target.value})}
                      className="w-full pl-12 pr-10 py-3.5 text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 appearance-none font-medium transition-all cursor-pointer"
                    >
                      {routeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Swap Button */}
                <button
                  type="button"
                  onClick={handleSwapLocations}
                  className="self-center bg-teal-500 hover:bg-teal-600 text-white rounded-full p-2.5 transition-all duration-200 group shadow-lg hover:shadow-xl hover:scale-110 cursor-pointer"
                  title="Swap locations"
                  aria-label="Swap pickup and dropoff locations"
                >
                  <ArrowUpDown className="h-4 w-4 pointer-events-none" />
                </button>

                <div className="relative">
                  <label className="block text-sm font-semibold text-white mb-2">To</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-teal-500 pointer-events-none" />
                    <select
                      value={formData.to}
                      onChange={(e) => setFormData({...formData, to: e.target.value})}
                      className="w-full pl-12 pr-10 py-3.5 text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 appearance-none font-medium transition-all cursor-pointer"
                    >
                      {routeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Date & Vehicle Row */}
              <div className="grid grid-cols-1 gap-4">
                <div className="relative">
                  <label className="block text-sm font-semibold text-white mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-teal-500 pointer-events-none" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleDateChange(e.target.value)}
                      min={getMinDate()}
                      className="w-full pl-12 pr-4 py-3.5 text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 font-medium transition-all cursor-pointer"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-sm font-semibold text-white mb-2">Vehicle Type</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-teal-500 pointer-events-none" />
                    <select
                      value={formData.vehicleType}
                      onChange={(e) => setFormData({...formData, vehicleType: e.target.value})}
                      className="w-full pl-12 pr-10 py-3.5 text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 appearance-none font-medium transition-all cursor-pointer"
                    >
                      {isTriesteAirportTransfer ? (
                        <>
                          <option value="auto">Standard Car - €125</option>
                          <option value="van">Van - €125</option>
                        </>
                      ) : isRavennaTransfer ? (
                        <>
                          <option value="auto">Standard Car - €380</option>
                          <option value="van">Van - €420</option>
                          <option value="minibus">Minibus - €800</option>
                        </>
                      ) : (
                        <>
                          <option value="auto">Standard Car - €250</option>
                          <option value="van">Van - €300</option>
                          <option value="minibus">Minibus - €550</option>
                        </>
                      )}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {dateTimeError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700">
                  <p className="text-sm font-medium">{dateTimeError}</p>
                </div>
              )}

              {/* Vehicle Summary & Submit */}
              <div className="bg-slate-700/90 border border-white/30 rounded-xl p-4">
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-white/80 mb-1">Selected Vehicle</div>
                    <div className="text-lg font-bold text-white">{currentVehicle.type}</div>
                    <div className="text-sm text-white/80">{currentVehicle.description}</div>
                    {isTriesteAirportTransfer && (
                      <div className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-white bg-teal-500/30 backdrop-blur-sm px-2 py-1 rounded-full border border-teal-400/50">
                        ✈️ Special rate
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-white/80">Total</div>
                      <div className="text-2xl font-bold text-white">€{currentVehicle.price}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <button
                        type="submit"
                        disabled={!!dateTimeError}
                        className="bg-gradient-to-r from-teal-500 to-teal-600 text-white py-3 px-6 rounded-xl font-bold hover:from-teal-600 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 group shadow-lg hover:shadow-xl cursor-pointer"
                        aria-label="Reserve your Venice to Trieste transfer"
                      >
                        <span className="text-sm">Reserve Transfer</span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <span className="text-xs text-white/60">Payment after confirmation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>

          {/* Booking.com Partner CTA - mobile */}
          <div className="mt-6 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 shadow-xl border border-blue-400/30">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full border border-white/20">
                <span className="w-1.5 h-1.5 bg-teal-300 rounded-full"></span>
                Trusted Partner
              </span>
            </div>
            <h3 className="text-white font-bold text-base mb-1">Prefer to book via Booking.com?</h3>
            <p className="text-blue-100 text-xs mb-4 leading-relaxed">
              Reserve the same trusted transfer through our partner Booking.com with their secure checkout.
            </p>
            <a
              href="https://taxis.booking.com/search/?affiliate=booking-taxi&currency=EUR&date=2026-06-01&dropoff=ChIJ59hm1Hlre0cRL1cO6BZvGUg&dropoffEstablishment=Trieste+Port&lang=en-gb&passengers=2&pickup=ChIJgQu1xE01eUcRmUhimHEy8SM&pickupEstablishment=Venice+Marco+Polo+Airport&preSelectedResultReference=4&time=16%3A00&adplat=booking-google&aid=1865714&label=brand-rideways%3AmdljB5ClC24fxsyTW8dVCF8g%3AtyS%3Acr651240772042%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-307767157187%3Alp9075874%3Ali%3Adec%3Adm%3Aws%3AgclidCj0KCQiA2bTNBhDjARIsAK89wlGMZq0JKxNiHrlJwtkh0e9elUTn9xVpDdC9kgGG34GwqrLFabUJydEaApqxEALw_wcB&comments=p2OLplgP6kqBccWQK722tg"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="w-full inline-flex items-center justify-center gap-2 bg-white text-blue-700 py-3 px-4 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl group"
              aria-label="Book this transfer via Booking.com"
            >
              <span>Book via Booking.com</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Viator Partner CTA - mobile */}
          <div className="mt-4 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-5 shadow-xl border border-emerald-400/30">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full border border-white/20">
                <span className="w-1.5 h-1.5 bg-yellow-300 rounded-full"></span>
                Trusted Partner
              </span>
            </div>
            <h3 className="text-white font-bold text-base mb-1">Prefer to book via Viator?</h3>
            <p className="text-emerald-100 text-xs mb-4 leading-relaxed">
              Reserve the same trusted transfer through our Viator listing with their secure checkout.
            </p>
            <a
              href="https://www.viator.com/tours/Trieste/Trieste-Port-to-Venice-Marco-Polo-Airport/d4239-361400P5"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="w-full inline-flex items-center justify-center gap-2 bg-white text-emerald-700 py-3 px-4 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-all duration-200 shadow-lg hover:shadow-xl group"
              aria-label="Book this transfer via Viator"
            >
              <span>Book via Viator</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Key Benefits Row */}
          <div className="mt-8 space-y-3">
            <div className="flex items-start gap-3 bg-slate-800/90 p-4 rounded-xl border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center">
                <MapPin className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-0.5">Door-to-door private transfer</h3>
                <p className="text-white/60 text-xs">Direct service, no shared rides</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-slate-800/90 p-4 rounded-xl border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-0.5">On-time cruise-safe scheduling</h3>
                <p className="text-white/60 text-xs">We track your arrival time</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-slate-800/90 p-4 rounded-xl border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center">
                <Star className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-0.5">Fixed price, no surprises</h3>
                <p className="text-white/60 text-xs">All-inclusive rate with no hidden fees</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop content */}
      <div className="hidden md:flex relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-24 flex-1 flex-col justify-center">
        {/* Hero Content */}
        <div className="text-center mb-16 fade-in-up">
          {/* Badge of Excellence */}
          <div className="mb-8 flex flex-col items-center">
            <img
              src="/chatgpt_image_jan_31,_2026,_08_47_28_am copy.png"
              alt="Certificate of Excellence"
              className="h-32 w-32 object-contain transform hover:scale-110 transition-all duration-300 drop-shadow-2xl"
            />
            <p className="text-sm text-gray-400 mt-2">Badge of excellence by Viator</p>
          </div>

          <h1 className="text-3xl lg:text-5xl font-bold mb-8 leading-relaxed">
            <span className="text-white">Venice to Trieste & Dolomites</span>
            <br />
            <RotatingText
              texts={[
                'Hotel & port transfers',
                'Door-to-door',
                'Cruise terminal pickups',
                'Stress-free',
                'Reliable drivers',
                'Airport meet & greet'
              ]}
              mainClassName="text-teal-400"
              splitBy="words"
              rotationInterval={2500}
              staggerDuration={0.03}
              staggerFrom="first"
            />
          </h1>

          {/* Stats */}
          <div className="flex justify-center items-center space-x-12 mb-16 fade-in-up-delay-1">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center shadow-xl">
                <Star className="h-6 w-6 text-white rotate-left-icon" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white">5000+</div>
                <div className="text-teal-200">Completed rides</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-xl">
                <Globe className="h-6 w-6 text-white rotate-icon" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white">10+</div>
                <div className="text-amber-200">Years of service</div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="max-w-5xl mx-auto fade-in-up-delay-2 relative z-30">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md text-white px-6 py-3 rounded-full text-base font-semibold border border-white/20 shadow-lg">
              <span className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-pulse"></span>
              Reserve now, pay later - Cancel or adjust anytime
            </span>
            <p className="text-white/70 text-sm mt-2">Takes less than 1 minute</p>
          </div>
          <form onSubmit={handleSubmit} className="bg-slate-800/30 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-slate-700/50 relative z-40">
            <div className="space-y-5">
              {/* From & To Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 relative">
                <div className="relative z-10">
                  <label className="block text-sm font-semibold text-white mb-2">From</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-teal-500 pointer-events-none z-0" />
                    <select
                      value={formData.from}
                      onChange={(e) => setFormData({...formData, from: e.target.value})}
                      className="w-full pl-12 pr-10 py-3.5 text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 appearance-none font-medium transition-all cursor-pointer"
                    >
                      {routeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Swap Button */}
                <button
                  type="button"
                  onClick={handleSwapLocations}
                  className="absolute left-1/2 top-[70%] lg:top-[58%] transform -translate-x-1/2 -translate-y-1/2 bg-teal-500 hover:bg-teal-600 text-white rounded-full p-2.5 transition-all duration-200 group shadow-lg hover:shadow-xl hover:scale-110 z-20"
                  title="Swap locations"
                  aria-label="Swap pickup and dropoff locations"
                >
                  <ArrowUpDown className="h-4 w-4 pointer-events-none" />
                </button>

                <div className="relative z-10">
                  <label className="block text-sm font-semibold text-white mb-2">To</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-teal-500 pointer-events-none z-0" />
                    <select
                      value={formData.to}
                      onChange={(e) => setFormData({...formData, to: e.target.value})}
                      className="w-full pl-12 pr-10 py-3.5 text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 appearance-none font-medium transition-all cursor-pointer"
                    >
                      {routeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Date & Vehicle Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="relative z-10">
                  <label className="block text-sm font-semibold text-white mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-teal-500 pointer-events-none z-0" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleDateChange(e.target.value)}
                      min={getMinDate()}
                      className="w-full pl-12 pr-4 py-3.5 text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 font-medium transition-all cursor-pointer"
                      required
                    />
                  </div>
                </div>

                <div className="relative z-10">
                  <label className="block text-sm font-semibold text-white mb-2">Vehicle Type</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-teal-500 pointer-events-none z-0" />
                    <select
                      value={formData.vehicleType}
                      onChange={(e) => setFormData({...formData, vehicleType: e.target.value})}
                      className="w-full pl-12 pr-10 py-3.5 text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 appearance-none font-medium transition-all cursor-pointer"
                    >
                      {isTriesteAirportTransfer ? (
                        <>
                          <option value="auto">Standard Car - 125 EUR</option>
                          <option value="van">Van - 125 EUR</option>
                        </>
                      ) : isRavennaTransfer ? (
                        <>
                          <option value="auto">Standard Car - 380 EUR</option>
                          <option value="van">Van - 420 EUR</option>
                          <option value="minibus">Minibus - 800 EUR</option>
                        </>
                      ) : (
                        <>
                          <option value="auto">Standard Car - 250 EUR</option>
                          <option value="van">Van - 300 EUR</option>
                          <option value="minibus">Minibus - 550 EUR</option>
                        </>
                      )}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {dateTimeError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700">
                  <p className="text-sm font-medium">{dateTimeError}</p>
                </div>
              )}

              {/* Vehicle Summary & Submit */}
              <div className="bg-slate-700/40 backdrop-blur-md border border-slate-600/50 rounded-xl p-5">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex-1 min-w-[200px]">
                    <div className="text-sm text-white/80 mb-1">Selected Vehicle</div>
                    <div className="text-lg font-bold text-white">{currentVehicle.type}</div>
                    <div className="text-sm text-white/80">{currentVehicle.description}</div>
                    {isTriesteAirportTransfer && (
                      <div className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-white bg-teal-500/30 px-2 py-1 rounded-full border border-teal-400/50">
                        Special rate
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-sm text-white/80">Total</div>
                      <div className="text-3xl font-bold text-white">EUR {currentVehicle.price}</div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="submit"
                        disabled={!!dateTimeError}
                        className="bg-gradient-to-r from-teal-500 to-teal-600 text-white py-4 px-8 rounded-xl font-bold hover:from-teal-600 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 group shadow-lg hover:shadow-xl hover:scale-105"
                        aria-label="Reserve your Venice to Trieste transfer"
                      >
                        <span>Reserve Your Transfer</span>
                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <span className="text-xs text-white/60">Payment after confirmation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>

          {/* Booking.com Partner CTA - desktop */}
          <div className="mt-8 max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-2xl p-6 shadow-2xl border border-blue-400/30 overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
              <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/20">
                      <span className="w-1.5 h-1.5 bg-teal-300 rounded-full"></span>
                      Trusted Partner
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-lg md:text-xl mb-1">Prefer to book via Booking.com?</h3>
                  <p className="text-blue-100 text-sm leading-relaxed max-w-xl">
                    Our trusted partner Booking.com offers the same transfer with their secure checkout. Click the button to reserve through Booking.com.
                  </p>
                </div>
                <a
                  href="https://taxis.booking.com/search/?affiliate=booking-taxi&currency=EUR&date=2026-06-01&dropoff=ChIJ59hm1Hlre0cRL1cO6BZvGUg&dropoffEstablishment=Trieste+Port&lang=en-gb&passengers=2&pickup=ChIJgQu1xE01eUcRmUhimHEy8SM&pickupEstablishment=Venice+Marco+Polo+Airport&preSelectedResultReference=4&time=16%3A00&adplat=booking-google&aid=1865714&label=brand-rideways%3AmdljB5ClC24fxsyTW8dVCF8g%3AtyS%3Acr651240772042%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-307767157187%3Alp9075874%3Ali%3Adec%3Adm%3Aws%3AgclidCj0KCQiA2bTNBhDjARIsAK89wlGMZq0JKxNiHrlJwtkh0e9elUTn9xVpDdC9kgGG34GwqrLFabUJydEaApqxEALw_wcB&comments=p2OLplgP6kqBccWQK722tg"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-white text-blue-700 py-3.5 px-6 rounded-xl font-bold text-sm hover:bg-blue-50 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl group whitespace-nowrap"
                  aria-label="Book this transfer via Booking.com"
                >
                  <span>Book via Booking.com</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Viator Partner CTA - desktop */}
          <div className="mt-6 max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 rounded-2xl p-6 shadow-2xl border border-emerald-400/30 overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
              <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/20">
                      <span className="w-1.5 h-1.5 bg-yellow-300 rounded-full"></span>
                      Trusted Partner
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-lg md:text-xl mb-1">Prefer to book via Viator?</h3>
                  <p className="text-emerald-100 text-sm leading-relaxed max-w-xl">
                    Our Viator listing offers the same transfer with secure checkout. Click the button to reserve through Viator.
                  </p>
                </div>
                <a
                  href="https://www.viator.com/tours/Trieste/Trieste-Port-to-Venice-Marco-Polo-Airport/d4239-361400P5"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-white text-emerald-700 py-3.5 px-6 rounded-xl font-bold text-sm hover:bg-emerald-50 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl group whitespace-nowrap"
                  aria-label="Book this transfer via Viator"
                >
                  <span>Book via Viator</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Key Benefits Row */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex items-start gap-4 bg-slate-800/30 backdrop-blur-md p-6 rounded-2xl border border-slate-700/50">
              <div className="flex-shrink-0 w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center">
                <MapPin className="h-6 w-6 text-teal-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Door-to-door private transfer</h3>
                <p className="text-white/60 text-sm">Direct service, no shared rides</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-slate-800/30 backdrop-blur-md p-6 rounded-2xl border border-slate-700/50">
              <div className="flex-shrink-0 w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-teal-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">On-time cruise-safe scheduling</h3>
                <p className="text-white/60 text-sm">We track your arrival time</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-slate-800/30 backdrop-blur-md p-6 rounded-2xl border border-slate-700/50">
              <div className="flex-shrink-0 w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center">
                <Star className="h-6 w-6 text-teal-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Fixed price, no surprises</h3>
                <p className="text-white/60 text-sm">All-inclusive rate with no hidden fees</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;