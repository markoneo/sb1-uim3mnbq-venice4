import React from 'react';
import { X, Download, MapPin, Car, Euro, CreditCard, User, Calendar, Clock, Plane, Ship, Users, Baby } from 'lucide-react';

interface OrderSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  summaryData: {
    tripDetails: {
      from: string;
      to: string;
      fromAddress?: string;
      toAddress?: string;
      pickupDate: string;
      pickupTime: string;
      travelTime: string;
    };
    vehicleInfo: {
      type: string;
      description: string;
      passengers: number;
      childSeats: number;
      boosterSeats: number;
    };
    pricing: {
      basePrice: number;
      returnTrip: boolean;
      returnPrice: number;
      total: number;
    };
    customerInfo?: {
      name: string;
      email: string;
      phone: string;
      flightNumber: string;
    };
    paymentMethod?: string;
  };
}

const OrderSummaryModal: React.FC<OrderSummaryModalProps> = ({ isOpen, onClose, summaryData }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const FromIconSvg = getLocationIcon(summaryData.tripDetails.from);
    const ToIconSvg = getLocationIcon(summaryData.tripDetails.to);

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Venice2Trieste Order Summary</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #111827;
      background: #f9fafb;
      padding: 20px 10px;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }

    .header {
      background: linear-gradient(to right, #14b8a6, #0d9488);
      color: white;
      padding: 24px 20px;
      border-bottom: 4px solid #0d9488;
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .logo-circle {
      width: 50px;
      height: 50px;
      background: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .logo-circle svg {
      width: 28px;
      height: 28px;
      color: #14b8a6;
    }

    .header-text h1 {
      font-size: 22px;
      font-weight: bold;
      margin-bottom: 4px;
    }

    .header-text p {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.9);
    }

    .success-banner {
      background: #ecfdf5;
      border-left: 4px solid #14b8a6;
      padding: 12px 20px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .success-icon {
      width: 20px;
      height: 20px;
      color: #14b8a6;
    }

    .success-text {
      font-size: 13px;
      font-weight: 500;
      color: #047857;
    }

    .content {
      padding: 20px 16px;
    }

    .section {
      background: #f9fafb;
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 16px;
      border: 1px solid #e5e7eb;
    }

    .section-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding-bottom: 12px;
      margin-bottom: 16px;
      border-bottom: 2px solid #d1d5db;
    }

    .section-icon {
      width: 20px;
      height: 20px;
      color: #14b8a6;
    }

    .section-title {
      font-size: 16px;
      font-weight: bold;
      color: #111827;
    }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
    }

    .info-item {
      margin-bottom: 8px;
    }

    .info-label {
      font-size: 12px;
      color: #6b7280;
      margin-bottom: 4px;
    }

    .info-value {
      font-size: 15px;
      font-weight: 600;
      color: #111827;
      word-break: break-word;
    }

    .route-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 12px;
    }

    .route-icon {
      width: 24px;
      height: 24px;
      color: #14b8a6;
      margin-top: 4px;
      flex-shrink: 0;
    }

    .route-connector {
      width: 2px;
      height: 24px;
      background: #a5f3fc;
      margin-left: 11px;
      margin-bottom: 8px;
    }

    .vehicle-box {
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 12px;
    }

    .vehicle-type {
      font-size: 18px;
      font-weight: bold;
      color: #111827;
      margin-bottom: 4px;
    }

    .vehicle-desc {
      font-size: 13px;
      color: #374151;
    }

    .price-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 0;
    }

    .price-label {
      font-size: 14px;
      color: #374151;
    }

    .price-value {
      font-size: 16px;
      font-weight: 600;
      color: #111827;
    }

    .total-box {
      background: linear-gradient(to right, #14b8a6, #0d9488);
      border-radius: 12px;
      padding: 16px;
      margin-top: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }

    .total-label {
      font-size: 16px;
      font-weight: bold;
      color: white;
    }

    .total-value {
      font-size: 28px;
      font-weight: bold;
      color: white;
    }

    .footer {
      background: #f3f4f6;
      padding: 20px 16px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
    }

    .footer-title {
      font-size: 14px;
      font-weight: 600;
      color: #111827;
      margin-bottom: 4px;
    }

    .footer-subtitle {
      font-size: 12px;
      color: #6b7280;
      margin-bottom: 8px;
    }

    .footer-timestamp {
      font-size: 11px;
      color: #9ca3af;
    }

    .free-badge {
      font-size: 13px;
      font-weight: normal;
      color: #14b8a6;
    }

    @media (min-width: 640px) {
      body {
        padding: 40px 20px;
      }

      .header {
        padding: 40px;
      }

      .header-text h1 {
        font-size: 28px;
      }

      .header-text p {
        font-size: 14px;
      }

      .logo-circle {
        width: 60px;
        height: 60px;
      }

      .logo-circle svg {
        width: 36px;
        height: 36px;
      }

      .success-banner {
        padding: 16px 40px;
      }

      .success-text {
        font-size: 14px;
      }

      .content {
        padding: 40px;
      }

      .section {
        padding: 24px;
        margin-bottom: 24px;
      }

      .section-title {
        font-size: 18px;
      }

      .info-grid {
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 16px;
      }

      .info-value {
        font-size: 16px;
      }

      .route-item {
        gap: 16px;
      }

      .route-icon {
        width: 28px;
        height: 28px;
      }

      .route-connector {
        height: 32px;
        margin-left: 13px;
        margin-bottom: 12px;
      }

      .vehicle-box {
        padding: 16px;
        margin-bottom: 16px;
      }

      .vehicle-type {
        font-size: 20px;
      }

      .vehicle-desc {
        font-size: 14px;
      }

      .price-row {
        padding: 8px 0;
      }

      .price-label {
        font-size: 16px;
      }

      .price-value {
        font-size: 18px;
      }

      .total-box {
        padding: 20px;
        margin-top: 16px;
      }

      .total-label {
        font-size: 20px;
      }

      .total-value {
        font-size: 36px;
      }

      .footer {
        padding: 24px 40px;
      }

      .free-badge {
        font-size: 14px;
      }
    }

    @media print {
      body {
        padding: 0;
        background: white;
      }

      .container {
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <div class="header-content">
        <div class="logo-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
            <circle cx="7" cy="17" r="2"></circle>
            <circle cx="17" cy="17" r="2"></circle>
          </svg>
        </div>
        <div class="header-text">
          <h1>Order Summary</h1>
          <p>Venice2Trieste Transfer Service</p>
        </div>
      </div>
    </div>

    <!-- Success Banner -->
    <div class="success-banner">
      <svg class="success-icon" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
      </svg>
      <span class="success-text">Your order details have been successfully generated.</span>
    </div>

    <!-- Content -->
    <div class="content">
      ${summaryData.customerInfo ? `
      <!-- Customer Information -->
      <div class="section">
        <div class="section-header">
          <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <h2 class="section-title">Customer Information</h2>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">Full Name</div>
            <div class="info-value">${summaryData.customerInfo.name}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Email Address</div>
            <div class="info-value">${summaryData.customerInfo.email}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Phone Number</div>
            <div class="info-value">${summaryData.customerInfo.phone}</div>
          </div>
          <div class="info-item">
            <div class="info-label">Flight Number</div>
            <div class="info-value">${summaryData.customerInfo.flightNumber}</div>
          </div>
        </div>
      </div>
      ` : ''}

      <!-- Trip Details -->
      <div class="section">
        <div class="section-header">
          <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <h2 class="section-title">Trip Details</h2>
        </div>

        <div class="route-item">
          ${summaryData.tripDetails.from.toLowerCase().includes('airport') ?
            '<svg class="route-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>' :
            summaryData.tripDetails.from.toLowerCase().includes('port') ?
            '<svg class="route-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"></path><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path><path d="M12 10v4"></path><path d="M12 2v3"></path></svg>' :
            '<svg class="route-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>'
          }
          <div>
            <div class="info-label">Pick-up Location</div>
            <div class="info-value">${summaryData.tripDetails.from}</div>
            ${summaryData.tripDetails.fromAddress ? `<div style="font-size: 14px; color: #6b7280; margin-top: 4px;">${summaryData.tripDetails.fromAddress}</div>` : ''}
          </div>
        </div>

        <div class="route-connector"></div>

        <div class="route-item">
          ${summaryData.tripDetails.to.toLowerCase().includes('airport') ?
            '<svg class="route-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>' :
            summaryData.tripDetails.to.toLowerCase().includes('port') ?
            '<svg class="route-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"></path><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path><path d="M12 10v4"></path><path d="M12 2v3"></path></svg>' :
            '<svg class="route-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>'
          }
          <div>
            <div class="info-label">Drop-off Location</div>
            <div class="info-value">${summaryData.tripDetails.to}</div>
            ${summaryData.tripDetails.toAddress ? `<div style="font-size: 14px; color: #6b7280; margin-top: 4px;">${summaryData.tripDetails.toAddress}</div>` : ''}
          </div>
        </div>

        <div style="margin-top: 24px; padding-top: 16px; border-top: 2px solid #d1d5db;">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">📅 Pick-up Date</div>
              <div class="info-value">${summaryData.tripDetails.pickupDate}</div>
            </div>
            <div class="info-item">
              <div class="info-label">🕐 Pick-up Time</div>
              <div class="info-value">${summaryData.tripDetails.pickupTime}</div>
            </div>
            <div class="info-item">
              <div class="info-label">⏱️ Travel Time</div>
              <div class="info-value">${summaryData.tripDetails.travelTime}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Vehicle Information -->
      <div class="section">
        <div class="section-header">
          <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
            <circle cx="7" cy="17" r="2"></circle>
            <circle cx="17" cy="17" r="2"></circle>
          </svg>
          <h2 class="section-title">Vehicle Information</h2>
        </div>

        <div class="vehicle-box">
          <div class="vehicle-type">${summaryData.vehicleInfo.type}</div>
          <div class="vehicle-desc">${summaryData.vehicleInfo.description}</div>
        </div>

        <div class="info-grid">
          <div class="info-item">
            <div class="info-label">👥 Passengers</div>
            <div class="info-value">${summaryData.vehicleInfo.passengers}</div>
          </div>
          ${summaryData.vehicleInfo.childSeats > 0 ? `
          <div class="info-item">
            <div class="info-label">👶 Child Seats (9-18 kg)</div>
            <div class="info-value">${summaryData.vehicleInfo.childSeats} <span class="free-badge">(Free)</span></div>
          </div>
          ` : ''}
          ${summaryData.vehicleInfo.boosterSeats > 0 ? `
          <div class="info-item">
            <div class="info-label">👶 Booster Seats (15-36 kg)</div>
            <div class="info-value">${summaryData.vehicleInfo.boosterSeats} <span class="free-badge">(Free)</span></div>
          </div>
          ` : ''}
        </div>
      </div>

      <!-- Price Summary -->
      <div class="section">
        <div class="section-header">
          <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
          </svg>
          <h2 class="section-title">Price Summary</h2>
        </div>

        <div class="price-row">
          <span class="price-label">${summaryData.vehicleInfo.type}</span>
          <span class="price-value">€${summaryData.pricing.basePrice}</span>
        </div>
        ${summaryData.pricing.returnTrip ? `
        <div class="price-row">
          <span class="price-label">Return Trip</span>
          <span class="price-value">€${summaryData.pricing.returnPrice}</span>
        </div>
        ` : ''}

        <div class="total-box">
          <span class="total-label">Total Amount</span>
          <span class="total-value">€${summaryData.pricing.total}</span>
        </div>
      </div>

      ${summaryData.paymentMethod ? `
      <!-- Payment Method -->
      <div class="section">
        <div class="section-header">
          <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
            <line x1="1" y1="10" x2="23" y2="10"></line>
          </svg>
          <h2 class="section-title">Payment Method</h2>
        </div>
        <div class="info-value">${summaryData.paymentMethod}</div>
      </div>
      ` : ''}
    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="footer-title">Venice2Trieste Transfer Service</div>
      <div class="footer-subtitle">Premium transfer service between Venice and Trieste</div>
      <div class="footer-timestamp">Generated on ${new Date().toLocaleString('en-GB')}</div>
    </div>
  </div>
</body>
</html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Venice2Trieste-Order-Summary-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getLocationIcon = (location: string) => {
    if (location.toLowerCase().includes('airport')) return Plane;
    if (location.toLowerCase().includes('port')) return Ship;
    return MapPin;
  };

  const FromIcon = getLocationIcon(summaryData.tripDetails.from);
  const ToIcon = getLocationIcon(summaryData.tripDetails.to);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto print:overflow-visible">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75 print:hidden" onClick={onClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

        <div className="inline-block w-full max-w-3xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-2xl rounded-2xl print:shadow-none print:max-w-full">
          {/* Header with Close Button */}
          <div className="relative bg-gradient-to-r from-teal-500 to-teal-600 px-8 py-6 print:hidden">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white hover:bg-teal-600 rounded-full p-2 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-full p-3">
                <Car className="h-8 w-8 text-teal-500" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Order Summary</h2>
                <p className="text-teal-50 text-sm">Venice2Trieste Transfer Service</p>
              </div>
            </div>
          </div>

          {/* Print Header - Only visible when printing */}
          <div className="hidden print:block px-8 py-6 border-b-4 border-teal-500">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-teal-50 rounded-full p-3 border-2 border-teal-500">
                  <Car className="h-8 w-8 text-teal-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Order Summary</h2>
                  <p className="text-gray-600 text-sm">Venice2Trieste Transfer Service</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Generated</p>
                <p className="text-sm font-semibold text-gray-900">{new Date().toLocaleString('en-GB')}</p>
              </div>
            </div>
          </div>

          {/* Success Banner */}
          <div className="bg-teal-50 border-l-4 border-teal-500 px-8 py-4 print:py-6">
            <div className="flex items-center gap-2">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-teal-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-sm font-medium text-teal-800">
                Your order details have been successfully generated.
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="px-8 py-6 space-y-6">
            {/* Customer Information */}
            {summaryData.customerInfo && (
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-300">
                  <User className="h-5 w-5 text-teal-500" />
                  <h3 className="text-lg font-bold text-gray-900">Customer Information</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Full Name</p>
                    <p className="text-base font-semibold text-gray-900">{summaryData.customerInfo.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Email Address</p>
                    <p className="text-base font-semibold text-gray-900 break-all">{summaryData.customerInfo.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Phone Number</p>
                    <p className="text-base font-semibold text-gray-900">{summaryData.customerInfo.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Flight Number</p>
                    <p className="text-base font-semibold text-gray-900">{summaryData.customerInfo.flightNumber}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Trip Details */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-300">
                <MapPin className="h-5 w-5 text-teal-500" />
                <h3 className="text-lg font-bold text-gray-900">Trip Details</h3>
              </div>

              {/* Route */}
              <div className="mb-6">
                <div className="flex items-start gap-4 mb-3">
                  <div className="mt-1">
                    <FromIcon className="h-7 w-7 text-teal-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Pick-up Location</p>
                    <p className="text-lg font-bold text-gray-900">{summaryData.tripDetails.from}</p>
                    {summaryData.tripDetails.fromAddress && (
                      <p className="text-sm text-gray-600 mt-1">{summaryData.tripDetails.fromAddress}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center ml-3.5 mb-3">
                  <div className="w-0.5 h-8 bg-teal-300"></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <ToIcon className="h-7 w-7 text-teal-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Drop-off Location</p>
                    <p className="text-lg font-bold text-gray-900">{summaryData.tripDetails.to}</p>
                    {summaryData.tripDetails.toAddress && (
                      <p className="text-sm text-gray-600 mt-1">{summaryData.tripDetails.toAddress}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-300">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-teal-500" />
                    <p className="text-xs text-gray-500">Pick-up Date</p>
                  </div>
                  <p className="text-base font-bold text-gray-900">{summaryData.tripDetails.pickupDate}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-teal-500" />
                    <p className="text-xs text-gray-500">Pick-up Time</p>
                  </div>
                  <p className="text-base font-bold text-gray-900">{summaryData.tripDetails.pickupTime}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-teal-500" />
                    <p className="text-xs text-gray-500">Travel Time</p>
                  </div>
                  <p className="text-base font-bold text-gray-900">{summaryData.tripDetails.travelTime}</p>
                </div>
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-300">
                <Car className="h-5 w-5 text-teal-500" />
                <h3 className="text-lg font-bold text-gray-900">Vehicle Information</h3>
              </div>
              <div className="bg-teal-50 rounded-lg p-4 mb-4 border border-teal-200">
                <p className="text-xl font-bold text-gray-900 mb-1">{summaryData.vehicleInfo.type}</p>
                <p className="text-sm text-gray-700">{summaryData.vehicleInfo.description}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-teal-500" />
                    <p className="text-xs text-gray-500">Passengers</p>
                  </div>
                  <p className="text-base font-bold text-gray-900">{summaryData.vehicleInfo.passengers}</p>
                </div>
                {summaryData.vehicleInfo.childSeats > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Baby className="h-4 w-4 text-teal-500" />
                      <p className="text-xs text-gray-500">Child Seats (9-18 kg)</p>
                    </div>
                    <p className="text-base font-bold text-gray-900">{summaryData.vehicleInfo.childSeats} <span className="text-sm font-normal text-teal-600">(Free)</span></p>
                  </div>
                )}
                {summaryData.vehicleInfo.boosterSeats > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Baby className="h-4 w-4 text-teal-500" />
                      <p className="text-xs text-gray-500">Booster Seats (15-36 kg)</p>
                    </div>
                    <p className="text-base font-bold text-gray-900">{summaryData.vehicleInfo.boosterSeats} <span className="text-sm font-normal text-teal-600">(Free)</span></p>
                  </div>
                )}
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-300">
                <Euro className="h-5 w-5 text-teal-500" />
                <h3 className="text-lg font-bold text-gray-900">Price Summary</h3>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-base text-gray-700">{summaryData.vehicleInfo.type}</span>
                  <span className="text-lg font-semibold text-gray-900">€{summaryData.pricing.basePrice}</span>
                </div>
                {summaryData.pricing.returnTrip && (
                  <div className="flex justify-between items-center">
                    <span className="text-base text-gray-700">Return Trip</span>
                    <span className="text-lg font-semibold text-gray-900">€{summaryData.pricing.returnPrice}</span>
                  </div>
                )}
              </div>
              <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl p-5 border-2 border-teal-400 shadow-lg">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-white">Total Amount</span>
                  <span className="text-4xl font-bold text-white">€{summaryData.pricing.total}</span>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            {summaryData.paymentMethod && (
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-300">
                  <CreditCard className="h-5 w-5 text-teal-500" />
                  <h3 className="text-lg font-bold text-gray-900">Payment Method</h3>
                </div>
                <p className="text-base font-semibold text-gray-900">{summaryData.paymentMethod}</p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 print:hidden">
            <button
              onClick={handleDownload}
              className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg text-lg"
            >
              <Download className="h-6 w-6" />
              Download Order Summary
            </button>
            <p className="text-center text-sm text-gray-600 mt-3">
              Opens as HTML file. Use your browser's Print → Save as PDF to create a PDF.
            </p>
          </div>

          {/* Footer */}
          <div className="bg-gray-100 px-8 py-4 border-t border-gray-200">
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-900">Venice2Trieste Transfer Service</p>
              <p className="text-xs text-gray-600 mt-1">Premium transfer service between Venice and Trieste</p>
              <p className="text-xs text-gray-500 mt-2">Generated on {new Date().toLocaleString('en-GB')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryModal;
