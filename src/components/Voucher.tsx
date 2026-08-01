import React from 'react';
import { MapPin, Plane, Ship, Calendar, Clock, Users, Phone, Mail, Check, Download, Printer as Print } from 'lucide-react';
import { parseLocalDate } from '../lib/utils';

interface VoucherProps {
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
  bookingNumber?: string;
}

const Voucher: React.FC<VoucherProps> = ({ bookingData, formData, bookingNumber = 'VVT-2025-0001' }) => {
  // Fire Google Ads conversion tracking when component mounts
  React.useEffect(() => {
    // Google Ads conversion tracking
    if (typeof gtag !== 'undefined') {
      const vehicleInfo = getVehicleByPassengers(formData?.passengers || parseInt(bookingData?.passengers || '1'), bookingData);
      const basePrice = vehicleInfo.price;
      const totalPrice = formData?.returnTrip ? basePrice * 2 : basePrice;
      
      gtag('event', 'conversion', {
        'send_to': 'AW-17505938008/ryNOCJvajI0bENjUvZtB',
        'value': totalPrice,
        'currency': 'EUR'
      });
    }
  }, []);

  const getLocationName = (value: string) => {
    const locations = {
      'venice-airport': 'Venice Marco Polo Airport (VCE)',
      'treviso-airport': 'Treviso Airport (TSF)',
      'venice-city': 'Venice City Center',
      'trieste-airport': 'Trieste Airport (TRS)',
      'trieste-port': 'Trieste Cruise Port',
      'trieste-hotels': 'Trieste Hotels'
    };
    return locations[value as keyof typeof locations] || value;
  };

  const getLocationIcon = (value: string) => {
    if (value.includes('airport')) return Plane;
    if (value.includes('port')) return Ship;
    return MapPin;
  };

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

  const FromIcon = getLocationIcon(bookingData?.from || '');
  const ToIcon = getLocationIcon(bookingData?.to || '');

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Create a new window with the voucher content for PDF generation
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    const voucherContent = document.querySelector('.voucher-content')?.innerHTML || '';
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Transfer Voucher - ${bookingNumber}</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              margin: 0; 
              padding: 20px; 
              background: white;
              color: black;
            }
            .voucher-header {
              background: linear-gradient(135deg, #4ECDC4 0%, #3DB5AC 100%);
              color: white;
              padding: 30px;
              border-radius: 12px 12px 0 0;
              text-align: center;
              margin-bottom: 0;
            }
            .voucher-body {
              background: white;
              padding: 30px;
              border-radius: 0 0 12px 12px;
              border: 1px solid #e5e7eb;
            }
            .section { margin-bottom: 25px; }
            .section h3 { 
              color: #1f2937; 
              font-size: 18px; 
              margin-bottom: 15px; 
              border-bottom: 2px solid #4ECDC4; 
              padding-bottom: 5px; 
            }
            .info-table { width: 100%; border-collapse: collapse; }
            .info-table td { 
              padding: 8px 0; 
              border-bottom: 1px solid #f3f4f6; 
            }
            .info-table td:first-child { 
              font-weight: bold; 
              color: #374151; 
              width: 140px; 
            }
            .info-table td:last-child { color: #1f2937; }
            .total-price { 
              font-size: 24px; 
              font-weight: bold; 
              color: #065f46; 
              text-align: center;
              margin: 20px 0;
            }
            .contact-info {
              background: #f9fafb;
              padding: 20px;
              border-radius: 8px;
              margin-top: 30px;
            }
            @media print {
              body { margin: 0; padding: 10px; }
              .no-print { display: none !important; }
            }
          </style>
        </head>
        <body>
          <div class="voucher-header">
            <h1>🚗 Transfer Voucher</h1>
            <p>Venice2Trieste Transfer Service</p>
            <h2>Booking: ${bookingNumber}</h2>
          </div>
          
          <div class="voucher-body">
            <div class="section">
              <h3>👤 Customer Details</h3>
              <table class="info-table">
                <tr><td>Name:</td><td>${formData?.fullName || 'Guest'}</td></tr>
                <tr><td>Email:</td><td>${formData?.email || ''}</td></tr>
                <tr><td>Phone:</td><td>${formData?.phone || ''}</td></tr>
                ${formData?.alternativePhone ? `<tr><td>Alt. Phone:</td><td>${formData?.alternativePhoneNumber || 'Not provided'}</td></tr>` : ''}
              </table>
            </div>
            
            <div class="section">
              <h3>🚗 Transfer Details</h3>
              <table class="info-table">
                <tr><td>From:</td><td>${getLocationName(bookingData?.from || 'venice-airport')}</td></tr>
                <tr><td>To:</td><td>${getLocationName(bookingData?.to || 'trieste-port')}</td></tr>
                <tr><td>Date:</td><td>${formData?.arrivalDate ? parseLocalDate(formData.arrivalDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'TBD'}</td></tr>
                <tr><td>Time:</td><td>${formData?.arrivalTime || 'TBD'}</td></tr>
                <tr><td>Flight:</td><td>${formData?.flightNumber || 'Not provided'}</td></tr>
              </table>
            </div>
            
            <div class="section">
              <h3>👥 Vehicle & Passengers</h3>
              <table class="info-table">
                <tr><td>Passengers:</td><td>${formData?.passengers || bookingData?.passengers}</td></tr>
                <tr><td>Vehicle:</td><td>${currentVehicle.type}</td></tr>
                <tr><td>Description:</td><td>${currentVehicle.vehicle}</td></tr>
                ${(formData?.childSeats || 0) > 0 ? `<tr><td>Child Seats:</td><td>${formData?.childSeats}</td></tr>` : ''}
                ${(formData?.boosterSeats || 0) > 0 ? `<tr><td>Booster Seats:</td><td>${formData?.boosterSeats}</td></tr>` : ''}
                <tr><td>Return Trip:</td><td>${formData?.returnTrip ? 'Yes' : 'No'}</td></tr>
              </table>
            </div>
            
            <div class="total-price">
              Total: €${totalPrice}
            </div>
            
            ${formData?.comments ? `
            <div class="section">
              <h3>📝 Special Requests</h3>
              <p>${formData.comments}</p>
            </div>
            ` : ''}
            
            <div class="contact-info">
              <h3>Contact Information</h3>
              <p><strong>Phone:</strong> +393518224532</p>
              <p><strong>Email:</strong> venice2trieste@gmail.com</p>
              <p><strong>Email:</strong> info@venice2trieste.com</p>
              <p><strong>Website:</strong> www.venice2trieste.com</p>
            </div>
          </div>
          
          <script>
            // Automatically trigger print dialog for PDF save
            window.onload = function() {
              setTimeout(() => {
                window.print();
                window.close();
              }, 500);
            };
          </script>
        </body>
      </html>
    `);
    
    printWindow.document.close();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 voucher-content">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mb-8">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 bg-white text-gray-700 px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <Print className="h-5 w-5" />
            <span>Print Voucher</span>
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 bg-teal-500 text-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <Download className="h-5 w-5" />
            <span>Download PDF</span>
          </button>
        </div>

        {/* Voucher */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden print:shadow-none print:border">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MapPin className="h-10 w-10" />
                <div>
                  <h1 className="text-2xl font-bold">Venice2Trieste Transfer</h1>
                  <p className="text-teal-100">Premium Transfer Service</p>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2 mb-2">
                  <p className="text-sm text-teal-100">Booking Number</p>
                  <p className="text-xl font-bold">{bookingNumber}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Confirmation Banner */}
          <div className="bg-green-50 border-l-4 border-green-400 px-8 py-6">
            <div className="flex items-center">
              <Check className="h-8 w-8 text-green-500 mr-4" />
              <div>
                <h2 className="text-xl font-semibold text-green-800">Booking Confirmed!</h2>
                <p className="text-green-600">Your transfer has been successfully reserved. Payment link will be sent 48 hours before pickup.</p>
              </div>
            </div>
          </div>

          <div className="px-8 py-8">
            {/* Transfer Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <MapPin className="h-5 w-5 text-teal-500 mr-2" />
                  Transfer Route
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <FromIcon className="h-6 w-6 text-teal-500" />
                    <div>
                      <p className="font-semibold text-gray-900">From</p>
                      <p className="text-gray-600">{getLocationName(bookingData?.from || 'venice-airport')}</p>
                    </div>
                  </div>
                  <div className="flex items-center ml-4">
                    <div className="w-px h-6 bg-teal-300"></div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <ToIcon className="h-6 w-6 text-teal-500" />
                    <div>
                      <p className="font-semibold text-gray-900">To</p>
                      <p className="text-gray-600">{getLocationName(bookingData?.to || 'trieste-port')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Calendar className="h-5 w-5 text-teal-500 mr-2" />
                  Date & Time
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">Pickup Date</p>
                    <p className="text-gray-600">{formData?.arrivalDate ?
                      parseLocalDate(formData.arrivalDate).toLocaleDateString('en-GB', {
                        weekday: 'long',
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      }) : '29 August 2025'}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">Pickup Time</p>
                    <p className="text-gray-600">{formData?.arrivalTime || 'TBD'}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">Flight Number</p>
                    <p className="text-gray-600">{formData?.flightNumber || 'Not provided'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Passenger & Vehicle Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Users className="h-5 w-5 text-teal-500 mr-2" />
                  Passenger Information
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">Primary Contact</p>
                    <p className="text-gray-600">{formData?.fullName || 'John Watson'}</p>
                    <p className="text-gray-600">{formData?.email || 'john@example.com'}</p>
                    <p className="text-gray-600">{formData?.phone || '+39 123 456 789'}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">Passengers</p>
                    <p className="text-gray-600">{formData?.passengers || bookingData?.passengers} passenger(s)</p>
                    {(formData?.childSeats || 0) > 0 && (
                      <p className="text-gray-600">Child seats (9-18 kg): {formData?.childSeats}</p>
                    )}
                    {(formData?.boosterSeats || 0) > 0 && (
                      <p className="text-gray-600">Booster seats (15-36 kg): {formData?.boosterSeats}</p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle & Pricing</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">Vehicle Type</p>
                    <p className="text-gray-600">{currentVehicle.type}</p>
                    <p className="text-sm text-gray-500">{currentVehicle.vehicle}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="font-semibold text-gray-900">Pricing</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">{currentVehicle.type}</span>
                        <span className="text-gray-900">€{basePrice}</span>
                      </div>
                      {formData?.returnTrip && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Return trip</span>
                          <span className="text-gray-900">€{basePrice}</span>
                        </div>
                      )}
                      <hr className="my-2" />
                      <div className="flex justify-between font-semibold">
                        <span className="text-gray-900">Total</span>
                        <span className="text-gray-900">€{totalPrice}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Payment Information</h3>
              <p className="text-blue-700 mb-2"><strong>Payment Status:</strong> Reserved (Pay Later)</p>
              <p className="text-blue-600 text-sm">
                You will receive a secure payment link via email 48 hours before your pickup date. 
                Complete your payment then to confirm your transfer.
              </p>
            </div>

            {/* Important Notes */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Notes</h3>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• Your driver will contact you 24 hours before pickup if requested</li>
                <li>• Free waiting time: 60 minutes from scheduled pickup time</li>
                <li>• Free cancellation up to 24 hours before pickup</li>
                <li>• Please keep this voucher for your records</li>
                {formData?.comments && <li>• Special requests: {formData.comments}</li>}
              </ul>
            </div>

            {/* Contact Information */}
            <div className="border-t pt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-teal-500" />
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">+393518224532</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-teal-500" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">info@venice2trieste.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-teal-500" />
                  <div>
                    <p className="font-semibold text-gray-900">Website</p>
                    <p className="text-gray-600">www.venice2trieste.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="bg-gray-50 px-8 py-6 border-t">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">
                  Booking Reference: <span className="font-mono font-semibold">{bookingNumber}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Generated on {new Date().toLocaleDateString('en-GB', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
              <div className="w-16 h-16 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center">
                <div className="w-12 h-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Voucher;