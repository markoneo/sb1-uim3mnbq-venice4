import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Clock, Plane, Ship, MapPin, Users, CheckCircle, Calendar, Car, Baby, Euro, Loader2, Download } from 'lucide-react';
import Voucher from './Voucher';
import OrderSummaryModal from './OrderSummaryModal';
import { sendBookingNotification, BookingEmailData } from '../services/emailService';
import { saveBooking } from '../services/bookingService';
import { parseLocalDate } from '../lib/utils';

interface PaymentProps {
  bookingData?: {
    from: string;
    to: string;
    date: string;
    passengers: string;
    vehicleType?: string;
    vehicleDescription?: string;
    basePrice?: number;
  };
  formData?: any;
  onBack: () => void;
}

const Payment: React.FC<PaymentProps> = ({ bookingData, formData, onBack }) => {
  const [paymentMethod, setPaymentMethod] = useState<'full' | 'reserve'>('reserve');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showVoucher, setShowVoucher] = useState(false);
  const [bookingNumber] = useState(`VVT-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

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

  const currentVehicle = getVehicleByPassengers(formData?.passengers || parseInt(bookingData?.passengers || '1'), bookingData);
  const basePrice = currentVehicle.price;
  const totalPrice = formData?.returnTrip ? basePrice * 2 : basePrice;

  // Check if this is a Trieste Airport transfer
  const isTriesteAirportTransfer = (bookingData?.from === 'trieste-airport' && 
    (bookingData?.to === 'trieste-port' || bookingData?.to === 'trieste-hotels')) ||
    (bookingData?.to === 'trieste-airport' && 
    (bookingData?.from === 'trieste-port' || bookingData?.from === 'trieste-hotels'));
  // Stripe payment links based on total price
  const getStripePaymentLink = (price: number, isTriesteAirportTransfer: boolean = false, isReturnTrip: boolean = false) => {
    const priceLinks = {
      125: 'https://buy.stripe.com/bJe7sNeBh3Y21sKdqNfjG1q',
      300: 'https://buy.stripe.com/28EcN778PeCGc7o4UhfjG2z',
      500: 'https://buy.stripe.com/5kQ3cx2Sz7ae9ZgcmJfjG2A',
      550: 'https://buy.stripe.com/14AbJ350Hbqu2wO1I5fjG19',
      600: 'https://buy.stripe.com/5kQ5kFeBh2TY6N4biFfjG2B',
      1100: 'https://buy.stripe.com/fZu28teBh0LQc7o2M9fjG1a'
    };
    
    // Special handling for Trieste Airport transfers
    if (price === 250) {
      if (isTriesteAirportTransfer && isReturnTrip) {
        return 'https://buy.stripe.com/9B65kF78P2TY9ZgfyVfjG1r'; // Trieste Airport return trip
      } else {
        return 'https://buy.stripe.com/8x25kFfFl9im0oGgCZfjG2y'; // Regular 250 EUR transfer
      }
    }
    
    return priceLinks[price as keyof typeof priceLinks];
  };

  const getLocationName = (value: string) => {
    const locations = {
      'venice-airport': 'Venice Marco Polo Airport',
      'treviso-airport': 'Treviso Airport (TSF)',
      'venice-city': 'Venice City Center',
      'trieste-airport': 'Trieste Airport (TRS)',
      'trieste-port': 'Trieste Port',
      'trieste-hotels': 'Trieste Hotels or address',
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

  const handleSaveOrderSummary = () => {
    setShowSummaryModal(true);
  };

  const getSummaryData = () => ({
    tripDetails: {
      from: getLocationName(bookingData?.from || 'venice-airport'),
      to: getLocationName(bookingData?.to || 'trieste-port'),
      fromAddress: formData?.fromAddress,
      toAddress: formData?.toAddress,
      pickupDate: formData?.arrivalDate ? parseLocalDate(formData.arrivalDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase() : '20 NOV 2025',
      pickupTime: formData?.arrivalTime || 'N/A',
      travelTime: '~1 h 55 min'
    },
    vehicleInfo: {
      type: currentVehicle.type,
      description: currentVehicle.vehicle,
      passengers: formData?.passengers || parseInt(bookingData?.passengers || '1'),
      childSeats: formData?.childSeats || 0,
      boosterSeats: formData?.boosterSeats || 0
    },
    pricing: {
      basePrice: basePrice,
      returnTrip: formData?.returnTrip || false,
      returnPrice: (formData?.returnTrip || false) ? basePrice : 0,
      total: totalPrice
    },
    customerInfo: {
      name: formData?.fullName || 'N/A',
      email: formData?.email || 'N/A',
      phone: formData?.phone || 'N/A',
      flightNumber: formData?.flightNumber || 'N/A'
    },
    paymentMethod: paymentMethod === 'reserve' ? 'Reserve Now, Pay Later' : 'Full Payment via Stripe'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Payment form submitted with method:', paymentMethod);

    // Start processing animation
    setIsProcessing(true);

    // Prepare booking data for email
    const emailData: BookingEmailData = {
      bookingNumber,
      customerName: formData?.fullName || 'Guest',
      customerEmail: formData?.email || '',
      customerPhone: formData?.phone || '',
      alternativePhone: formData?.alternativePhone ? formData?.alternativePhoneNumber : undefined,
      flightNumber: formData?.flightNumber || '',
      fromLocation: getLocationName(bookingData?.from || ''),
      toLocation: getLocationName(bookingData?.to || ''),
      arrivalDate: formData?.arrivalDate || bookingData?.date || '',
      arrivalTime: formData?.arrivalTime || '',
      passengers: formData?.passengers || parseInt(bookingData?.passengers || '1'),
      vehicleType: currentVehicle.type,
      vehicleDescription: currentVehicle.vehicle,
      totalPrice,
      returnTrip: formData?.returnTrip || false,
      childSeats: formData?.childSeats || 0,
      boosterSeats: formData?.boosterSeats || 0,
      comments: formData?.comments || '',
      paymentMethod: paymentMethod === 'reserve' ? 'Reserve Now, Pay Later' : 'Full Payment via Stripe',
      driverContact: formData?.driverContact || false,
      fromAddress: formData?.fromAddress,
      toAddress: formData?.toAddress,
      returnDate: formData?.returnDate,
      returnTime: formData?.returnTime,
      returnFlightNumber: formData?.returnFlightNumber,
      returnFromAddress: formData?.returnFromAddress,
      returnToAddress: formData?.returnToAddress
    };

    console.log('Sending booking notification with data:', emailData);

    const stripeLink = paymentMethod === 'full'
      ? getStripePaymentLink(totalPrice, isTriesteAirportTransfer, formData?.returnTrip || false)
      : '';

    saveBooking({
      booking_number: bookingNumber,
      customer_name: emailData.customerName,
      customer_email: emailData.customerEmail,
      customer_phone: emailData.customerPhone,
      from_location: emailData.fromLocation,
      to_location: emailData.toLocation,
      from_address: emailData.fromAddress || '',
      to_address: emailData.toAddress || '',
      arrival_date: emailData.arrivalDate,
      arrival_time: emailData.arrivalTime,
      flight_number: emailData.flightNumber || '',
      vehicle_type: emailData.vehicleType,
      vehicle_description: emailData.vehicleDescription,
      passengers: Number(emailData.passengers) || 1,
      child_seats: emailData.childSeats || 0,
      booster_seats: emailData.boosterSeats || 0,
      total_price: totalPrice,
      payment_method: paymentMethod,
      payment_status: paymentMethod === 'full' ? 'pending_stripe' : 'reserved',
      stripe_link: stripeLink || '',
      return_trip: formData?.returnTrip || false,
      return_date: formData?.returnDate || '',
      return_time: formData?.returnTime || '',
      comments: emailData.comments || '',
    }).catch(err => console.error('Booking persistence error:', err));

    sendBookingNotification(emailData)
      .then(result => {
        console.log('Email sending result:', result);

        if (result.success) {
          console.log('Booking notification sent successfully');

          setTimeout(() => {
            setIsProcessing(false);
            setShowSuccess(true);

            setTimeout(() => {
              if (paymentMethod === 'reserve') {
                window.location.href = '/';
              } else {
                if (stripeLink) {
                  window.location.href = stripeLink;
                } else {
                  console.error('No payment link found for price:', totalPrice);
                  alert('Payment link not available for this price. Please contact support.');
                  setShowSuccess(false);
                }
              }
            }, 3000);
          }, 2000);
        } else {
          console.error('❌ Failed to send booking notification:', result.error);
          setIsProcessing(false);
          alert(`❌ Failed to send booking notification: ${result.error?.message || 'Unknown error'}`);
        }
      })
      .catch(error => {
        console.error('❌ Error in email sending process:', error);
        setIsProcessing(false);
        alert(`❌ Error sending notification: ${error.message}`);
      });
  };

  if (showVoucher) {
    return (
      <Voucher 
        bookingData={bookingData} 
        formData={formData} 
        bookingNumber={bookingNumber}
      />
    );
  }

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
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <span className="text-gray-600 font-medium">Request</span>
              </div>
              <div className="md:w-12 md:h-0.5 w-0.5 h-8 md:ml-0 ml-4 bg-teal-500"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <span className="text-gray-600 font-medium">Checkout</span>
              </div>
              <div className="md:w-12 md:h-0.5 w-0.5 h-8 md:ml-0 ml-4 bg-teal-500"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-semibold">3</span>
                </div>
                <span className="text-teal-500 font-semibold">Reservation</span>
              </div>
            </div>

            <div className="hidden md:block"></div> {/* Spacer - only on desktop */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Payment Form */}
          <div className="lg:col-span-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Reservation</h1>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Payment Method Selection */}
              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Select the Payment method</h2>
                
                <div className="space-y-4">
                  {/* Full Payment Option */}
                  <div 
                    className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                      paymentMethod === 'full' ? 'border-teal-500 bg-teal-50' : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                    onClick={() => setPaymentMethod('full')}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <CreditCard className="h-6 w-6 text-teal-500" />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">Card on the website</h3>
                          <p className="text-gray-600 mt-1">You pay the full amount now.</p>
                          <p className="text-sm text-gray-500 mt-2">
                            Free cancellation before 20:15 GMT(+2) {formData?.arrivalDate ? 
                              new Date(parseLocalDate(formData.arrivalDate).getTime() - 24*60*60*1000).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
                              : '28.08.2025'} - we will refund the full transfer cost
                          </p>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        paymentMethod === 'full' ? 'border-teal-500 bg-teal-500' : 'border-gray-300'
                      }`}>
                        {paymentMethod === 'full' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                    </div>
                  </div>

                  {/* Reserve Now Pay Later Option */}
                  <div 
                    className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                      paymentMethod === 'reserve' ? 'border-teal-500 bg-teal-50' : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                    onClick={() => setPaymentMethod('reserve')}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Clock className="h-6 w-6 text-teal-500" />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">Reserve now and pay later</h3>
                          <p className="text-gray-600 mt-1">Secure your booking without payment now.</p>
                          <div className="mt-3 p-3 bg-teal-50 rounded-lg border border-teal-100">
                            <p className="text-sm text-teal-900 leading-relaxed">
                              <strong className="text-teal-700">Here's how it works:</strong> Your transfer is confirmed immediately. You'll receive a secure payment link by email at least 48 hours before pickup. To guarantee availability, payment is completed before your transfer. This protects both you and us.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        paymentMethod === 'reserve' ? 'border-teal-500 bg-teal-500' : 'border-gray-300'
                      }`}>
                        {paymentMethod === 'reserve' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Terms and Conditions */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-5 h-5 text-teal-500 border-gray-300 rounded focus:ring-teal-500 mt-1"
                  required
                />
                <div>
                  <h1 className="text-2xl font-bold">Venice2Trieste Transfer</h1>
                  <label htmlFor="agreeTerms">
                    I agree to the Terms & Conditions
                  </label>
                  <p className="text-sm text-gray-500 mt-1">
                    The service is provided by Venice2Trieste Transfer Service.
                  </p>
                </div>
              </div>

              {/* Continue Button */}
              <button
                type="submit"
                disabled={!agreeTerms || isProcessing}
                className="w-full bg-teal-500 text-white py-6 px-8 rounded-xl font-semibold text-lg hover:bg-teal-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-3"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-6 w-6 animate-spin" />
                    <span>Processing your reservation...</span>
                  </>
                ) : (
                  <span>{paymentMethod === 'full' ? 'Proceed to Payment' : 'Reserve My Transfer'}</span>
                )}
              </button>

              {/* Payment Method Icons */}
              {paymentMethod === 'full' && (
                <div className="flex items-center justify-center space-x-6 pt-6">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 30'%3E%3Cpath fill='%23ff5f00' d='M18.8 29.4h10.5V0.6H18.8z'/%3E%3Cpath fill='%23eb001b' d='M19.5 15c0-5.9 2.8-11.2 7.1-14.4C23.2-1.8 19.2-1.8 15.8 1c-2.1 1.8-3.4 4.5-3.4 7.5s1.3 5.7 3.4 7.5c3.4 2.8 7.4 2.8 10.8 0-4.3-3.2-7.1-8.5-7.1-14.4z'/%3E%3Cpath fill='%23f79e1b' d='M45.9 15c0-5.9-2.8-11.2-7.1-14.4-3.4-2.8-7.4-2.8-10.8 0 4.3 3.2 7.1 8.5 7.1 14.4s-2.8 11.2-7.1 14.4c3.4 2.8 7.4 2.8 10.8 0 4.3-3.2 7.1-8.5 7.1-14.4z'/%3E%3C/svg%3E" alt="Mastercard" className="h-8 w-auto" />
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 30'%3E%3Cpath fill='%231434cb' d='M7.2 0h33.6C44.2 0 48 3.8 48 8.4v13.2c0 4.6-3.8 8.4-8.4 8.4H7.2C2.6 30 0 26.2 0 21.6V8.4C0 3.8 2.6 0 7.2 0z'/%3E%3Cpath fill='%23fff' d='M17.8 9.6l-1.8 10.8h-2.9l1.8-10.8h2.9zm8.5 0c-1.1 0-2.1.4-2.8.9L22.8 12l.3-1.4h-2.5l-2.4 10.8h2.8l.7-3.6c.3-.1.6-.2 1-.2.6 0 1.2.2 1.2.9 0 .2 0 .4-.1.6l-.6 2.3h2.8l.7-2.6c.1-.5.2-1 .2-1.4 0-1.6-1.1-2.4-2.7-2.4-.5 0-.9.1-1.3.3l1.3-5zm6.4 7c.3 0 .7-.1 1.1-.3l.2-1c-.3.1-.6.2-1 .2-.5 0-.8-.3-.8-.8 0-.4.2-.8.5-1.1.4-.4.9-.6 1.4-.6.4 0 .8.1 1.1.3l.2-1c-.4-.2-.9-.3-1.4-.3-1.5 0-2.8 1.1-2.8 2.6 0 1.2.8 2 2.5 2zm-21.4 0c.6 0 1.1-.2 1.5-.5l.3-1.1c-.4.2-.8.3-1.2.3-.6 0-1-.4-1-1 0-.8.5-1.4 1.2-1.4.4 0 .7.1 1 .3l.3-1.1c-.3-.2-.8-.4-1.3-.4-1.4 0-2.7 1-2.7 2.5 0 1.3.8 2.4 2.9 2.4z'/%3E%3C/svg%3E" alt="Visa" className="h-8 w-auto" />
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 30'%3E%3Cpath fill='%23000' d='M7.2 0h33.6C44.2 0 48 3.8 48 8.4v13.2c0 4.6-3.8 8.4-8.4 8.4H7.2C2.6 30 0 26.2 0 21.6V8.4C0 3.8 2.6 0 7.2 0z'/%3E%3Cpath fill='%23fff' d='M24 7.2c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 14.4c-3.6 0-6.4-2.8-6.4-6.4s2.8-6.4 6.4-6.4 6.4 2.8 6.4 6.4-2.8 6.4-6.4 6.4z'/%3E%3Cpath fill='%23fff' d='M27.6 13.6h-1.2v-1.2h-4.8v1.2h-1.2v4.8h1.2v1.2h4.8v-1.2h1.2v-4.8z'/%3E%3C/svg%3E" alt="Apple Pay" className="h-8 w-auto" />
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 30'%3E%3Cpath fill='%234285f4' d='M24 12v6h11.4c-.5 2.8-2.9 5.2-6 6.4L24 30c6.6 0 12-5.4 12-12 0-.8-.1-1.6-.3-2.4H24z'/%3E%3Cpath fill='%2334a853' d='M12 15c0-1.7.3-3.3 1-4.8L7.2 6C4.9 9.1 4.9 20.9 7.2 24l5.8-4.2c-.7-1.5-1-3.1-1-4.8z'/%3E%3Cpath fill='%23fbbc05' d='M24 6c3.1 0 5.9 1.1 8.1 3.1l6.1-6.1C34.6 0.4 29.6-1.2 24 6'/%3E%3Cpath fill='%23ea4335' d='M12 15c0 1.7.3 3.3 1 4.8L7.2 24C4.9 20.9 4.9 9.1 7.2 6l5.8 4.2c-.7 1.5-1 3.1-1 4.8z'/%3E%3C/svg%3E" alt="Google Pay" className="h-8 w-auto" />
                </div>
              )}
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 lg:sticky lg:top-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Order Summary</h3>
              <p className="text-base text-gray-600 mb-4">Please review your details before completing your reservation</p>

              {/* Info Banner */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
                <p className="text-sm text-blue-800">
                  <strong>Tip:</strong> You can save your order summary for your records before completing the reservation.
                </p>
              </div>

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
                    <div>
                      <span className="text-gray-900 text-base font-semibold block">{getLocationName(bookingData?.from || 'venice-airport')}</span>
                      {(bookingData?.from === 'venice-city' || bookingData?.from === 'trieste-hotels' || bookingData?.from === 'ravenna-hotels') && formData?.fromAddress && (
                        <span className="text-sm text-gray-600 mt-1 block">{formData.fromAddress}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center ml-3">
                    <div className="w-0.5 h-6 bg-teal-300"></div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <ToIcon className="h-6 w-6 text-teal-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-gray-900 text-base font-semibold block">{getLocationName(bookingData?.to || 'trieste-port')}</span>
                      {(bookingData?.to === 'venice-city' || bookingData?.to === 'trieste-hotels' || bookingData?.to === 'ravenna-hotels') && formData?.toAddress && (
                        <span className="text-sm text-gray-600 mt-1 block">{formData.toAddress}</span>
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
                      <span className="text-base font-semibold text-gray-900">{formData?.arrivalDate ? parseLocalDate(formData.arrivalDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase() : '20 NOV 2025'}</span>
                    </div>
                  </div>
                  {formData?.arrivalTime && (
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
                {formData?.returnTrip && (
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
                          {(bookingData?.to === 'venice-city' || bookingData?.to === 'trieste-hotels' || bookingData?.to === 'ravenna-hotels') && formData?.returnFromAddress && (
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
                          {(bookingData?.from === 'venice-city' || bookingData?.from === 'trieste-hotels' || bookingData?.from === 'ravenna-hotels') && formData?.returnToAddress && (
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
                          <span className="text-base font-semibold text-gray-900">{formData?.returnDate ? parseLocalDate(formData.returnDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase() : 'Not set'}</span>
                        </div>
                      </div>
                      {formData?.returnTime && (
                        <div className="flex items-center space-x-3">
                          <Clock className="h-5 w-5 text-teal-500 flex-shrink-0" />
                          <div>
                            <span className="text-sm text-gray-500 block">Return time</span>
                            <span className="text-base font-semibold text-gray-900">{formData.returnTime}</span>
                          </div>
                        </div>
                      )}
                      {formData?.returnFlightNumber && (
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
                      <span className="text-base font-semibold text-gray-900">{formData?.passengers || bookingData?.passengers}</span>
                    </div>
                  </div>

                  {formData?.childSeats > 0 && (
                    <div className="flex items-center space-x-3">
                      <Baby className="h-5 w-5 text-teal-500 flex-shrink-0" />
                      <div className="flex-1">
                        <span className="text-sm text-gray-500 block">Child seats (9-18 kg)</span>
                        <span className="text-base font-semibold text-gray-900">{formData.childSeats}</span>
                      </div>
                      <span className="text-base font-semibold text-teal-600">Free</span>
                    </div>
                  )}

                  {formData?.boosterSeats > 0 && (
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
                  {formData?.returnTrip && (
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
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl p-8 sm:p-12 max-w-md mx-4 text-center animate-scaleIn">
            <div className="mb-6">
              <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto animate-checkmark">
                <CheckCircle className="h-12 w-12 text-teal-500" strokeWidth={2.5} />
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Reservation Confirmed!
            </h2>
            <p className="text-lg text-gray-700 mb-2">
              Your reservation was completed successfully!
            </p>
            <p className="text-sm text-gray-500">
              We've sent your confirmation details to your email.
            </p>
            <div className="mt-6 flex items-center justify-center gap-2 text-teal-600">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="text-sm">Redirecting to homepage...</span>
            </div>
          </div>
        </div>
      )}

      {/* Order Summary Modal */}
      <OrderSummaryModal
        isOpen={showSummaryModal}
        onClose={() => setShowSummaryModal(false)}
        summaryData={getSummaryData()}
      />
    </div>
  );
};

export default Payment;