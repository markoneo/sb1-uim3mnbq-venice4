import React, { useState } from 'react';
import { ArrowLeft, Plane, Ship, MapPin, Calendar, Clock, Users, ChevronDown, Car, Luggage, Baby, Euro, Download } from 'lucide-react';
import OrderSummaryModal from './OrderSummaryModal';
import AddressAutocomplete from './AddressAutocomplete';

interface CheckoutProps {
  bookingData?: {
    from: string;
    to: string;
    date: string;
    passengers: string;
    vehicleType?: string;
    vehicleDescription?: string;
    basePrice?: number;
  };
  onBack: () => void;
  onSubmit?: (data: any) => void;
}

interface BookingData {
  from: string;
  to: string;
  date: string;
  passengers: string;
  vehicleType?: string;
  vehicleDescription?: string;
  basePrice?: number;
  fromAddress?: string;
  toAddress?: string;
}

const Checkout: React.FC<CheckoutProps> = ({ bookingData, onBack, onSubmit }) => {
  const getVehicleByPassengers = (passengers: number, selectedVehicle?: any) => {
    // If we have a specific vehicle selected from pricing, use that
    if (selectedVehicle && bookingData?.vehicleType) {
      return {
        type: bookingData.vehicleType,
        price: bookingData.basePrice || selectedVehicle.price,
        vehicle: bookingData.vehicleDescription || selectedVehicle.vehicle
      };
    }
    
    // Otherwise fall back to passenger-based selection
    if (passengers <= 3) return { type: 'Standard Car', price: 250, vehicle: 'Audi A6 or similar' };
    if (passengers <= 7) return { type: 'Van', price: 300, vehicle: 'Mercedes Vito or similar' };
    return { type: 'Minibus', price: 550, vehicle: '2 Mercedes Vito or similar' };
  };

  const [formData, setFormData] = useState({
    // Step 1: Book
    flightNumber: '',
    arrivalDate: bookingData?.date || '',
    arrivalTime: '',
    returnTrip: false,

    // Return trip fields (reversed from outbound)
    returnFlightNumber: '',
    returnDate: '',
    returnTime: '',
    returnFromAddress: bookingData?.toAddress || '',
    returnToAddress: bookingData?.fromAddress || '',

    // Step 2: Passengers
    fullName: '',
    email: '',
    phone: '',
    alternativePhone: false,
    alternativePhoneNumber: '',
    driverContact: false,
    passengers: parseInt(bookingData?.passengers || '1'),

    // Step 3: Additionally
    childSeats: 0,
    boosterSeats: 0,
    comments: '',
    promoCode: '',

    // Address information from booking
    fromAddress: bookingData?.fromAddress || '',
    toAddress: bookingData?.toAddress || ''
  });

  const [dateTimeError, setDateTimeError] = useState('');
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  // Calculate minimum date (24 hours from now)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const validateDateTime = (date: string, time: string) => {
    if (!date || !time) return true; // Allow empty values during input
    
    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();
    const twentyFourHoursFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    
    if (selectedDateTime <= twentyFourHoursFromNow) {
      setDateTimeError('Transfers must be booked at least 24 hours in advance.');
      return false;
    }
    
    setDateTimeError('');
    return true;
  };
  // Calculate current vehicle and pricing
  const currentVehicle = getVehicleByPassengers(formData.passengers, bookingData);
  const basePrice = currentVehicle.price;
  const totalPrice = formData.returnTrip ? basePrice * 2 : basePrice;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => {
      const next = { ...prev, [field]: value };
      // Auto-mirror outbound addresses into the return trip (reversed) until user edits them manually
      if (field === 'fromAddress') {
        next.returnToAddress = value;
      }
      if (field === 'toAddress') {
        next.returnFromAddress = value;
      }
      return next;
    });

    // Validate date/time when they change
    if (field === 'arrivalDate' || field === 'arrivalTime') {
      const newDate = field === 'arrivalDate' ? value : formData.arrivalDate;
      const newTime = field === 'arrivalTime' ? value : formData.arrivalTime;
      validateDateTime(newDate, newTime);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Final validation before submission
    if (!validateDateTime(formData.arrivalDate, formData.arrivalTime)) {
      return;
    }

    if (onSubmit) {
      onSubmit(formData);
    }
  };

  const handleSaveOrderSummary = () => {
    setShowSummaryModal(true);
  };

  const formatDateString = (dateString: string) => {
    if (!dateString) return 'N/A';
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase();
  };

  const getSummaryData = () => ({
    tripDetails: {
      from: getLocationName(bookingData?.from || 'venice-airport'),
      to: getLocationName(bookingData?.to || 'trieste-port'),
      fromAddress: formData.fromAddress,
      toAddress: formData.toAddress,
      pickupDate: formatDateString(formData.arrivalDate),
      pickupTime: formData.arrivalTime || 'N/A',
      travelTime: '~1 h 55 min'
    },
    vehicleInfo: {
      type: currentVehicle.type,
      description: currentVehicle.vehicle,
      passengers: formData.passengers,
      childSeats: formData.childSeats,
      boosterSeats: formData.boosterSeats
    },
    pricing: {
      basePrice: basePrice,
      returnTrip: formData.returnTrip,
      returnPrice: formData.returnTrip ? basePrice : 0,
      total: totalPrice
    }
  });

  const getLocationName = (value: string) => {
    const locations = {
      'venice-airport': 'Venice Marco Polo Airport',
      'treviso-airport': 'Treviso Airport (TSF)',
      'venice-city': 'Venice City Center',
      'trieste-airport': 'Trieste Airport (TRS)',
      'trieste-port': 'Trieste Port',
      'trieste-hotels': 'Trieste Hotel or Address',
      'ravenna-port': 'Ravenna Port',
      'ravenna-hotels': 'Ravenna Hotel or Address'
    };
    return locations[value as keyof typeof locations] || value;
  };

  const getLocationIcon = (value: string) => {
    if (value.includes('airport')) return Plane;
    if (value.includes('port')) return Ship;
    return MapPin;
  };

  const FromIcon = getLocationIcon(bookingData?.from || '');
  const ToIcon = getLocationIcon(bookingData?.to || '');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>

            {/* Progress Steps - Horizontal on desktop, Vertical on mobile */}
            <div className="flex md:flex-row flex-col md:items-center items-start md:space-x-8 space-y-3 md:space-y-0">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-semibold">1</span>
                </div>
                <span className="text-gray-400 font-medium">Request</span>
              </div>
              <div className="md:w-12 md:h-0.5 w-0.5 h-8 md:ml-0 ml-4 bg-teal-500"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-semibold">2</span>
                </div>
                <span className="text-teal-500 font-semibold">Checkout</span>
              </div>
              <div className="md:w-12 md:h-0.5 w-0.5 h-8 md:ml-0 ml-4 bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-600 text-sm font-semibold">3</span>
                </div>
                <span className="text-gray-400 font-medium">Reservation</span>
              </div>
            </div>

            <div className="hidden md:block"></div> {/* Spacer - only on desktop */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Checkout</h1>
            <div className="flex items-center gap-2 mb-6 sm:mb-8">
              <Clock className="h-4 w-4 text-teal-600" />
              <p className="text-sm text-gray-600">Takes less than 2 minutes • Reserve now, pay later</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-12">
              {/* Step 1: Book */}
              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Step 1. Book</h2>
                
                <div className="space-y-4 sm:space-y-6">
                  {/* From Address Field */}
                  {(bookingData?.from === 'venice-city' || bookingData?.from === 'trieste-hotels' || bookingData?.from === 'ravenna-hotels') && (
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Pickup Address - {bookingData?.from === 'venice-city' ? 'Venice' : bookingData?.from === 'ravenna-hotels' ? 'Ravenna' : 'Trieste'}
                      </label>
                      <AddressAutocomplete
                        value={formData.fromAddress}
                        onChange={(value) => handleInputChange('fromAddress', value)}
                        placeholder={bookingData?.from === 'venice-city' ? 'Hotel name or address in Venice' : bookingData?.from === 'ravenna-hotels' ? 'Hotel name or address in Ravenna' : 'Hotel name or address in Trieste'}
                        className="w-full pl-14 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        required
                      />
                    </div>
                  )}

                  {/* To Address Field */}
                  {(bookingData?.to === 'venice-city' || bookingData?.to === 'trieste-hotels' || bookingData?.to === 'ravenna-hotels') && (
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Destination Address - {bookingData?.to === 'venice-city' ? 'Venice' : bookingData?.to === 'ravenna-hotels' ? 'Ravenna' : 'Trieste'}
                      </label>
                      <AddressAutocomplete
                        value={formData.toAddress}
                        onChange={(value) => handleInputChange('toAddress', value)}
                        placeholder={bookingData?.to === 'venice-city' ? 'Hotel name or address in Venice' : bookingData?.to === 'ravenna-hotels' ? 'Hotel name or address in Ravenna' : 'Hotel name or address in Trieste'}
                        className="w-full pl-14 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        required
                      />
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Flight number</label>
                    <input
                      type="text"
                      value={formData.flightNumber}
                      onChange={(e) => handleInputChange('flightNumber', e.target.value)}
                      placeholder="e.g. AA 0000"
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                    <p className="text-gray-500 text-sm mt-1">According to the ticket</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Date of arrival</label>
                      <input
                        type="date"
                        value={formData.arrivalDate}
                        onChange={(e) => handleInputChange('arrivalDate', e.target.value)}
                        min={getMinDate()}
                        className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Time of arrival</label>
                      <input
                        type="time"
                        value={formData.arrivalTime}
                        onChange={(e) => handleInputChange('arrivalTime', e.target.value)}
                        className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                       required
                      />
                    </div>
                  </div>

                  {/* Date/Time Error Message */}
                  {dateTimeError && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
                      <p className="font-medium">{dateTimeError}</p>
                    </div>
                  )}
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="returnTrip"
                      checked={formData.returnTrip}
                      onChange={(e) => handleInputChange('returnTrip', e.target.checked)}
                      className="w-5 h-5 text-teal-500 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <label htmlFor="returnTrip" className="text-gray-700">
                      Return trip
                      <span className="block text-gray-500 text-sm">+€{basePrice} (Total: €{totalPrice})</span>
                    </label>
                  </div>

                  {formData.returnTrip && (
                    <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5 sm:p-6 space-y-4 sm:space-y-6">
                      <div className="flex items-center gap-2">
                        <ArrowLeft className="h-5 w-5 text-teal-600 rotate-180" />
                        <h3 className="text-lg font-bold text-gray-900">Return Trip Details</h3>
                      </div>

                      {/* Reversed route summary */}
                      <div className="bg-white rounded-xl p-4 border border-teal-100">
                        <div className="flex items-start space-x-3">
                          <ToIcon className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <span className="text-xs text-gray-500 block">From</span>
                            <span className="text-sm font-semibold text-gray-900 block">{getLocationName(bookingData?.to || 'trieste-port')}</span>
                          </div>
                        </div>
                        <div className="ml-2 my-1 w-0.5 h-4 bg-teal-300"></div>
                        <div className="flex items-start space-x-3">
                          <FromIcon className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <span className="text-xs text-gray-500 block">To</span>
                            <span className="text-sm font-semibold text-gray-900 block">{getLocationName(bookingData?.from || 'venice-airport')}</span>
                          </div>
                        </div>
                      </div>

                      {/* Return From Address (was outbound To) */}
                      {(bookingData?.to === 'venice-city' || bookingData?.to === 'trieste-hotels' || bookingData?.to === 'ravenna-hotels') && (
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">
                            Return Pickup Address - {bookingData?.to === 'venice-city' ? 'Venice' : bookingData?.to === 'ravenna-hotels' ? 'Ravenna' : 'Trieste'}
                          </label>
                          <AddressAutocomplete
                            value={formData.returnFromAddress}
                            onChange={(value) => handleInputChange('returnFromAddress', value)}
                            placeholder={bookingData?.to === 'venice-city' ? 'Hotel name or address in Venice' : bookingData?.to === 'ravenna-hotels' ? 'Hotel name or address in Ravenna' : 'Hotel name or address in Trieste'}
                            className="w-full pl-14 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            required
                          />
                        </div>
                      )}

                      {/* Return To Address (was outbound From) */}
                      {(bookingData?.from === 'venice-city' || bookingData?.from === 'trieste-hotels' || bookingData?.from === 'ravenna-hotels') && (
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">
                            Return Destination Address - {bookingData?.from === 'venice-city' ? 'Venice' : bookingData?.from === 'ravenna-hotels' ? 'Ravenna' : 'Trieste'}
                          </label>
                          <AddressAutocomplete
                            value={formData.returnToAddress}
                            onChange={(value) => handleInputChange('returnToAddress', value)}
                            placeholder={bookingData?.from === 'venice-city' ? 'Hotel name or address in Venice' : bookingData?.from === 'ravenna-hotels' ? 'Hotel name or address in Ravenna' : 'Hotel name or address in Trieste'}
                            className="w-full pl-14 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            required
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Return flight number</label>
                        <input
                          type="text"
                          value={formData.returnFlightNumber}
                          onChange={(e) => handleInputChange('returnFlightNumber', e.target.value)}
                          placeholder="e.g. AA 0000"
                          className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Return date</label>
                          <input
                            type="date"
                            value={formData.returnDate}
                            onChange={(e) => handleInputChange('returnDate', e.target.value)}
                            min={formData.arrivalDate || getMinDate()}
                            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Return time</label>
                          <input
                            type="time"
                            value={formData.returnTime}
                            onChange={(e) => handleInputChange('returnTime', e.target.value)}
                            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Step 2: Passengers */}
              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Step 2. Passengers</h2>
                
                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Name and Surname</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="e.g. John Watson"
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">E-mail</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="johnwatson@mail.com"
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      required
                    />
                    <p className="text-gray-500 text-sm mt-1">We will send a booking confirmation, voucher, and reminder to this e-mail address</p>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Phone number</label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center">
                        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'%3E%3Crect width='3' height='2' fill='%23ffffff'/%3E%3Crect width='3' height='0.67' fill='%234169e1'/%3E%3Crect width='3' height='0.67' y='1.33' fill='%23e53e3e'/%3E%3C/svg%3E" alt="Flag" className="w-6 h-4 mr-2" />
                      </div>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+386 31 234 567"
                        className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        required
                      />
                    </div>
                    <p className="text-gray-500 text-sm mt-1">We need it for urgent communication with you. It must be available on the day of the transfer</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="alternativePhone"
                      checked={formData.alternativePhone}
                      onChange={(e) => handleInputChange('alternativePhone', e.target.checked)}
                      className="w-5 h-5 text-teal-500 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <label htmlFor="alternativePhone" className="text-gray-700">
                      Add an alternative phone number
                    </label>
                  </div>

                  {formData.alternativePhone && (
                    <div>
                      <input
                        type="tel"
                        value={formData.alternativePhoneNumber}
                        onChange={(e) => handleInputChange('alternativePhoneNumber', e.target.value)}
                        placeholder="Alternative phone number"
                        className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      />
                    </div>
                  )}

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="driverContact"
                      checked={formData.driverContact}
                      onChange={(e) => handleInputChange('driverContact', e.target.checked)}
                      className="w-5 h-5 text-teal-500 border-gray-300 rounded focus:ring-teal-500 mt-1"
                    />
                    <div>
                      <label htmlFor="driverContact" className="text-gray-700 font-medium">
                        I want the driver to contact me
                      </label>
                      <p className="text-gray-500 text-sm">Our driver will contact you no later than 24 hours prior to the ride</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-4">Passengers</label>
                    <div className="flex items-center justify-center bg-white border border-gray-300 rounded-lg py-2 px-4 w-fit">
                      <button
                        type="button"
                        onClick={() => handleInputChange('passengers', Math.max(1, formData.passengers - 1))}
                        className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 text-sm"
                      >
                        −
                      </button>
                      <span className="mx-4 text-lg font-semibold text-gray-900">{formData.passengers}</span>
                      <button
                        type="button"
                        onClick={() => handleInputChange('passengers', formData.passengers + 1)}
                        className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 text-sm"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-gray-500 text-sm mt-2">Including children and infants</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Child Seats (9-18 kg)</label>
                      <div className="flex items-center justify-center bg-white border border-gray-300 rounded-lg py-2 px-4 w-fit">
                        <button
                          type="button"
                          onClick={() => handleInputChange('childSeats', Math.max(0, formData.childSeats - 1))}
                          className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 text-sm"
                        >
                          −
                        </button>
                        <span className="mx-4 text-lg font-semibold text-gray-900">{formData.childSeats}</span>
                        <button
                          type="button"
                          onClick={() => handleInputChange('childSeats', Math.min(4, formData.childSeats + 1))}
                          className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 text-sm"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-gray-500 text-sm mt-1">For children weighing 9-18 kg</p>
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Booster Seats (15-36 kg)</label>
                      <div className="flex items-center justify-center bg-white border border-gray-300 rounded-lg py-2 px-4 w-fit">
                        <button
                          type="button"
                          onClick={() => handleInputChange('boosterSeats', Math.max(0, formData.boosterSeats - 1))}
                          className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 text-sm"
                        >
                          −
                        </button>
                        <span className="mx-4 text-lg font-semibold text-gray-900">{formData.boosterSeats}</span>
                        <button
                          type="button"
                          onClick={() => handleInputChange('boosterSeats', Math.min(4, formData.boosterSeats + 1))}
                          className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 text-sm"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-gray-500 text-sm mt-1">For children weighing 15-36 kg</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Step 3: Additionally */}
              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Step 3. Additionally</h2>
                
                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Comments to the order</label>
                    <textarea
                      value={formData.comments}
                      onChange={(e) => handleInputChange('comments', e.target.value)}
                      placeholder="e.g. Non-Standard luggage"
                      rows={4}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Promo code</label>
                    <input
                      type="text"
                      value={formData.promoCode}
                      onChange={(e) => handleInputChange('promoCode', e.target.value)}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>
                </div>
              </section>

              {/* Continue Button */}
              <div className="space-y-3 sm:space-y-4">
                <button
                  type="submit"
                  disabled={!!dateTimeError}
                  className="w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-4 sm:py-6 px-6 sm:px-8 rounded-xl font-bold text-base sm:text-lg hover:from-teal-600 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                >
                  Reserve Your Transfer - No Payment Now
                </button>
                <p className="text-gray-500 text-xs sm:text-sm text-center px-2">
                  By clicking Continue, you consent to the processing of your personal data and agree to the{' '}
                  <a href="#" className="text-gray-700 underline hover:text-gray-900">Privacy Policy</a>
                </p>
              </div>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 lg:sticky lg:top-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Order Summary</h3>
              <p className="text-base text-gray-600 mb-4">Please review your details before continuing</p>

              {/* Save Order Summary Button */}
              <button
                type="button"
                onClick={handleSaveOrderSummary}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-4 rounded-xl font-semibold text-sm transition-colors duration-200 flex items-center justify-center gap-2 mb-6 border border-gray-200"
              >
                <Download className="h-4 w-4" />
                Save Order Summary
              </button>

              <div className="border-b border-gray-200 mb-6"></div>

              {/* Trip Details Section */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <MapPin className="h-5 w-5 text-teal-500 mr-2" />
                  Trip Details
                </h4>

                {/* Route */}
                <div className="space-y-3 mb-5">
                  <div className="flex items-start space-x-3">
                    <FromIcon className="h-6 w-6 text-teal-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-gray-900 text-base font-semibold block">{getLocationName(bookingData?.from || 'venice-airport')}</span>
                      {(bookingData?.from === 'venice-city' || bookingData?.from === 'trieste-hotels' || bookingData?.from === 'ravenna-hotels') && formData.fromAddress && (
                        <span className="text-sm text-gray-600 mt-1 block break-words">{formData.fromAddress}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center ml-3">
                    <div className="w-0.5 h-6 bg-teal-300"></div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <ToIcon className="h-6 w-6 text-teal-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-gray-900 text-base font-semibold block">{getLocationName(bookingData?.to || 'trieste-port')}</span>
                      {(bookingData?.to === 'venice-city' || bookingData?.to === 'trieste-hotels' || bookingData?.to === 'ravenna-hotels') && formData.toAddress && (
                        <span className="text-sm text-gray-600 mt-1 block break-words">{formData.toAddress}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Date, Time and Duration */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-teal-500 flex-shrink-0" />
                    <div>
                      <span className="text-sm text-gray-500 block">Pick up date</span>
                      <span className="text-base font-semibold text-gray-900">{formData.arrivalDate ? formatDateString(formData.arrivalDate) : '21 NOV 2025'}</span>
                    </div>
                  </div>
                  {formData.arrivalTime && (
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-teal-500 flex-shrink-0" />
                      <div>
                        <span className="text-sm text-gray-500 block">Pick up time</span>
                        <span className="text-base font-semibold text-gray-900">{formData.arrivalTime}</span>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-teal-500 flex-shrink-0" />
                    <div>
                      <span className="text-sm text-gray-500 block">Travel time</span>
                      <span className="text-base font-semibold text-gray-900">~1 h 55 min</span>
                    </div>
                  </div>
                </div>

                {/* Return Trip Details */}
                {formData.returnTrip && (
                  <div className="mt-6 pt-5 border-t border-dashed border-teal-300">
                    <div className="flex items-center gap-2 mb-4">
                      <ArrowLeft className="h-4 w-4 text-teal-600 rotate-180" />
                      <h5 className="text-base font-bold text-gray-900">Return Trip</h5>
                    </div>

                    <div className="space-y-3 mb-5">
                      <div className="flex items-start space-x-3">
                        <ToIcon className="h-6 w-6 text-teal-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <span className="text-gray-900 text-base font-semibold block">{getLocationName(bookingData?.to || 'trieste-port')}</span>
                          {(bookingData?.to === 'venice-city' || bookingData?.to === 'trieste-hotels' || bookingData?.to === 'ravenna-hotels') && formData.returnFromAddress && (
                            <span className="text-sm text-gray-600 mt-1 block break-words">{formData.returnFromAddress}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center ml-3">
                        <div className="w-0.5 h-6 bg-teal-300"></div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <FromIcon className="h-6 w-6 text-teal-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <span className="text-gray-900 text-base font-semibold block">{getLocationName(bookingData?.from || 'venice-airport')}</span>
                          {(bookingData?.from === 'venice-city' || bookingData?.from === 'trieste-hotels' || bookingData?.from === 'ravenna-hotels') && formData.returnToAddress && (
                            <span className="text-sm text-gray-600 mt-1 block break-words">{formData.returnToAddress}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-5 w-5 text-teal-500 flex-shrink-0" />
                        <div>
                          <span className="text-sm text-gray-500 block">Return date</span>
                          <span className="text-base font-semibold text-gray-900">{formData.returnDate ? formatDateString(formData.returnDate) : 'Not set'}</span>
                        </div>
                      </div>
                      {formData.returnTime && (
                        <div className="flex items-center space-x-3">
                          <Clock className="h-5 w-5 text-teal-500 flex-shrink-0" />
                          <div>
                            <span className="text-sm text-gray-500 block">Return time</span>
                            <span className="text-base font-semibold text-gray-900">{formData.returnTime}</span>
                          </div>
                        </div>
                      )}
                      {formData.returnFlightNumber && (
                        <div className="flex items-center space-x-3">
                          <Plane className="h-5 w-5 text-teal-500 flex-shrink-0" />
                          <div>
                            <span className="text-sm text-gray-500 block">Return flight</span>
                            <span className="text-base font-semibold text-gray-900">{formData.returnFlightNumber}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Vehicle Information Section */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Car className="h-5 w-5 text-teal-500 mr-2" />
                  Vehicle Information
                </h4>

                <div className="bg-teal-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-base font-bold text-gray-900">{currentVehicle.type}</span>
                    <span className="text-lg font-bold text-teal-600">€{basePrice}</span>
                  </div>
                  <p className="text-sm text-gray-700">{currentVehicle.vehicle}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-teal-500 flex-shrink-0" />
                    <div className="flex-1">
                      <span className="text-sm text-gray-500 block">Passengers</span>
                      <span className="text-base font-semibold text-gray-900">{formData.passengers}</span>
                    </div>
                  </div>

                  {formData.childSeats > 0 && (
                    <div className="flex items-center space-x-3">
                      <Baby className="h-5 w-5 text-teal-500 flex-shrink-0" />
                      <div className="flex-1">
                        <span className="text-sm text-gray-500 block">Child seats (9-18 kg)</span>
                        <span className="text-base font-semibold text-gray-900">{formData.childSeats}</span>
                      </div>
                      <span className="text-base font-semibold text-teal-600">Free</span>
                    </div>
                  )}

                  {formData.boosterSeats > 0 && (
                    <div className="flex items-center space-x-3">
                      <Baby className="h-5 w-5 text-teal-500 flex-shrink-0" />
                      <div className="flex-1">
                        <span className="text-sm text-gray-500 block">Booster seats (15-36 kg)</span>
                        <span className="text-base font-semibold text-gray-900">{formData.boosterSeats}</span>
                      </div>
                      <span className="text-base font-semibold text-teal-600">Free</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Price Summary Section */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Euro className="h-5 w-5 text-teal-500 mr-2" />
                  Price Summary
                </h4>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between items-center">
                    <span className="text-base text-gray-700">{currentVehicle.type}</span>
                    <span className="text-base font-semibold text-gray-900">€{basePrice}</span>
                  </div>
                  {formData.returnTrip && (
                    <div className="flex justify-between items-center">
                      <span className="text-base text-gray-700">Return trip</span>
                      <span className="text-base font-semibold text-gray-900">€{basePrice}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="bg-teal-50 rounded-xl p-5 border-2 border-teal-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-900">Total</span>
                    <span className="text-3xl font-bold text-teal-600">€{totalPrice}</span>
                  </div>
                </div>

                {/* Payment Instructions */}
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-sm text-gray-700 leading-relaxed mb-2">
                    We will email you a secure payment link
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    To keep your reservation guaranteed, the payment must be completed at least 48 hours before pickup. This gives you flexibility while ensuring your transfer is securely reserved.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Summary Modal */}
      <OrderSummaryModal
        isOpen={showSummaryModal}
        onClose={() => setShowSummaryModal(false)}
        summaryData={getSummaryData()}
      />
    </div>
  );
};

export default Checkout;