import emailjs from '@emailjs/browser';

// EmailJS configuration - Updated with correct template ID
const EMAILJS_SERVICE_ID = 'service_kvi964b';
const EMAILJS_TEMPLATE_ID = 'template_76qsa4b'; // Business notification template
const EMAILJS_CUSTOMER_TEMPLATE_ID = 'template_2jsm3cg'; // Customer confirmation template
const EMAILJS_PUBLIC_KEY = '1a6k3FL9ZNX46EV59';

console.log('🔧 EmailJS Service Configuration Loaded:', {
  serviceId: EMAILJS_SERVICE_ID,
  templateId: EMAILJS_TEMPLATE_ID,
  publicKey: EMAILJS_PUBLIC_KEY ? EMAILJS_PUBLIC_KEY.substring(0, 8) + '...' : 'MISSING'
});

// Initialize EmailJS when the service is used
let isInitialized = false;

const initializeEmailJS = () => {
  if (!isInitialized) {
    try {
      emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY,
        blockHeadless: false,
        limitRate: {
          id: 'app',
          throttle: 1000,
        },
      });
      isInitialized = true;
      console.log('✅ EmailJS initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize EmailJS:', error);
      throw new Error('Failed to initialize EmailJS');
    }
  }
};

export interface BookingEmailData {
  bookingNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  flightNumber: string;
  fromLocation: string;
  toLocation: string;
  arrivalDate: string;
  arrivalTime: string;
  passengers: number;
  vehicleType: string;
  vehicleDescription: string;
  totalPrice: number;
  returnTrip: boolean;
  childSeats: number;
  boosterSeats: number;
  comments: string;
  paymentMethod: string;
  alternativePhone?: string;
  driverContact: boolean;
  fromAddress?: string;
  toAddress?: string;
  returnDate?: string;
  returnTime?: string;
  returnFlightNumber?: string;
  returnFromAddress?: string;
  returnToAddress?: string;
}

export const sendBookingNotification = async (bookingData: BookingEmailData): Promise<{ success: boolean; error?: any; response?: any }> => {
  console.log('🚀 Starting email notification process...');
  console.log('📊 Current EmailJS Configuration:', {
    serviceId: EMAILJS_SERVICE_ID,
    businessTemplateId: EMAILJS_TEMPLATE_ID,
    customerTemplateId: EMAILJS_CUSTOMER_TEMPLATE_ID,
    publicKey: EMAILJS_PUBLIC_KEY
  });

  try {
    // Initialize EmailJS
    initializeEmailJS();

    // Validate required fields
    if (!bookingData.customerName || !bookingData.customerEmail) {
      throw new Error('Missing required customer information');
    }

    // Prepare email template parameters
    const templateParams = {
      booking_number: bookingData.bookingNumber,
      customer_name: bookingData.customerName,
      customer_email: bookingData.customerEmail,
      customer_phone: bookingData.customerPhone,
      alternative_phone: bookingData.alternativePhone || 'Not provided',
      driver_contact: bookingData.driverContact ? 'Yes' : 'No',
      flight_number: bookingData.flightNumber || 'Not provided',
      from_location: bookingData.fromLocation,
      to_location: bookingData.toLocation,
      arrival_date: bookingData.arrivalDate,
      arrival_time: bookingData.arrivalTime || 'Not provided',
      passengers: String(bookingData.passengers),
      vehicle_type: bookingData.vehicleType,
      vehicle_description: bookingData.vehicleDescription,
      child_seats: String(bookingData.childSeats),
      booster_seats: String(bookingData.boosterSeats),
      total_price: String(bookingData.totalPrice),
      return_trip: bookingData.returnTrip ? 'Yes' : 'No',
      payment_method: bookingData.paymentMethod,
      comments: bookingData.comments || 'No special requests',
      from_address: bookingData.fromAddress || 'Standard pickup location',
      to_address: bookingData.toAddress || 'Standard destination location',
      // Return trip fields (populated only when returnTrip is true)
      return_from_location: bookingData.returnTrip ? bookingData.toLocation : '',
      return_to_location: bookingData.returnTrip ? bookingData.fromLocation : '',
      return_from_address: bookingData.returnTrip ? (bookingData.returnFromAddress || bookingData.toAddress || 'Standard pickup location') : '',
      return_to_address: bookingData.returnTrip ? (bookingData.returnToAddress || bookingData.fromAddress || 'Standard destination location') : '',
      return_date: bookingData.returnTrip ? (bookingData.returnDate || 'Not provided') : '',
      return_time: bookingData.returnTrip ? (bookingData.returnTime || 'Not provided') : '',
      return_flight_number: bookingData.returnTrip ? (bookingData.returnFlightNumber || 'Not provided') : ''
    };

    console.log('📝 Template parameters prepared:', templateParams);

    // Send email to business (owner notification) - This is the critical email
    console.log('📤 Sending business notification email...');
    const businessResponse = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );
    console.log('✅ Business notification sent successfully!', businessResponse);

    // Wait before sending customer email to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Try to send confirmation email to customer (non-blocking)
    let customerResponse = null;
    let customerEmailError = null;

    try {
      console.log('📤 Sending customer confirmation email...');
      customerResponse = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CUSTOMER_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      console.log('✅ Customer confirmation sent successfully!', customerResponse);
    } catch (customerError: any) {
      console.warn('⚠️ Customer confirmation email failed (booking still successful):', customerError);
      customerEmailError = customerError;
    }

    return {
      success: true,
      response: {
        businessEmail: {
          status: businessResponse.status,
          text: businessResponse.text
        },
        customerEmail: customerResponse ? {
          status: customerResponse.status,
          text: customerResponse.text
        } : {
          status: 'skipped',
          text: 'Customer email template not configured',
          error: customerEmailError?.message
        }
      }
    };

  } catch (error: any) {
    console.error('❌ EmailJS Error Details:');
    console.error('- Error type:', typeof error);
    console.error('- Error message:', error?.message);
    console.error('- Error status:', error?.status);
    console.error('- Error text:', error?.text);
    console.error('- Full error:', error);

    return {
      success: false,
      error: {
        message: error?.message || 'Unknown EmailJS error',
        status: error?.status,
        text: error?.text,
        details: error
      }
    };
  }
};

// Setup instructions
export const EMAILJS_SETUP_INSTRUCTIONS = `
EmailJS Setup Instructions:

1. Service ID: ${EMAILJS_SERVICE_ID}
2. Business Template ID: ${EMAILJS_TEMPLATE_ID}
3. Customer Template ID: ${EMAILJS_CUSTOMER_TEMPLATE_ID}
4. Public Key: ${EMAILJS_PUBLIC_KEY}

Two emails are sent when a booking is made:
1. Business Notification (to owner) - See EMAILJS_TEMPLATE_INSTRUCTIONS.md
2. Customer Confirmation (to customer) - See CUSTOMER_CONFIRMATION_TEMPLATE.md

Make sure both templates include these variables:
{{booking_number}}, {{customer_name}}, {{customer_email}}, {{customer_phone}},
{{from_location}}, {{to_location}}, {{arrival_date}}, {{total_price}}, etc.
`;