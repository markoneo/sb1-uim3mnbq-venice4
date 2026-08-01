# Customer Confirmation Email Template - Venice2Trieste Transfer

## Overview
This template is sent to customers after they complete their booking. It confirms their reservation details and provides important information about the transfer.

## Step 1: Create New Template in EmailJS Dashboard

1. Go to your EmailJS dashboard (https://dashboard.emailjs.com/)
2. Click on "Email Templates"
3. Click "Create New Template"
4. Use the template content below

## Step 2: Email Template Configuration

**Template Name:** `customer_confirmation`
**Subject:** `Booking Confirmed - {{booking_number}} - Venice2Trieste Transfer`

**IMPORTANT:** After creating this template, copy the Template ID and update `EMAILJS_CUSTOMER_TEMPLATE_ID` in `src/services/emailService.ts`

**Email Template Content:**

```html
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9fafb; padding: 20px;">

  <!-- Header -->
  <div style="background: linear-gradient(135deg, #4ECDC4 0%, #3DB5AC 100%); color: white; padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
    <h1 style="margin: 0; font-size: 28px; font-weight: bold;">✅ Booking Confirmed!</h1>
    <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Venice2Trieste Transfer Service</p>
  </div>

  <!-- Booking Number -->
  <div style="background-color: #065f46; color: white; padding: 15px; text-align: center;">
    <h2 style="margin: 0; font-size: 20px;">Booking Reference: {{booking_number}}</h2>
  </div>

  <!-- Main Content -->
  <div style="background-color: white; padding: 30px; border-radius: 0 0 12px 12px;">

    <!-- Welcome Message -->
    <div style="margin-bottom: 30px; text-align: center;">
      <p style="color: #1f2937; font-size: 16px; line-height: 1.6; margin: 0;">
        Dear {{customer_name}},<br><br>
        Thank you for choosing Venice2Trieste Transfer! Your booking has been confirmed and we're excited to provide you with a comfortable and reliable transfer service.
      </p>
    </div>

    <!-- Transfer Details -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">🚗 Your Transfer Details</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">From:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{from_location}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">To:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{to_location}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Date:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{arrival_date}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Time:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{arrival_time}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Flight:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{flight_number}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Passengers:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{passengers}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Vehicle:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{vehicle_type}}</td>
        </tr>
      </table>
    </div>

    <!-- Additional Services -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">👶 Additional Services</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">Child Seats:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{child_seats}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Booster Seats:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{booster_seats}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return Trip:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_trip}}</td>
        </tr>
      </table>
    </div>

    <!-- Return Trip Details (only if return trip selected) -->
    <div style="margin-bottom: 30px; background-color: #ecfeff; border: 1px solid #a5f3fc; border-radius: 8px; padding: 20px;">
      <h3 style="color: #0e7490; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">↩️ Return Trip Details</h3>
      <p style="color: #6b7280; font-size: 13px; margin: 0 0 12px 0;">(These fields are only populated if you booked a return trip)</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">Return From:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_from_location}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return Pickup Address:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_from_address}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return To:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_to_location}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return Drop-off Address:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_to_address}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return Date:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_date}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return Time:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_time}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return Flight:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_flight_number}}</td>
        </tr>
      </table>
    </div>

    <!-- Payment Information -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">💳 Payment Information</h3>
      <div style="background-color: #f0fdf4; border: 2px solid #4ECDC4; padding: 20px; border-radius: 8px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">Total Price:</td>
            <td style="padding: 8px 0; color: #065f46; font-size: 24px; font-weight: bold;">€{{total_price}}</td>
          </tr>
        </table>
        <div style="margin-top: 15px; padding: 15px; background-color: #dbeafe; border-radius: 8px;">
          <p style="color: #1e40af; font-size: 14px; margin: 0; line-height: 1.6;">
            <strong>Payment Instructions:</strong><br>
            We will email you a secure payment link. To keep your reservation guaranteed, the payment must be completed at least 48 hours before pickup. This gives you flexibility while ensuring your transfer is securely reserved.
          </p>
        </div>
      </div>
    </div>

    <!-- Important Payment Notice -->
    <div style="background-color: #fef2f2; border: 3px solid #dc2626; padding: 20px; margin-bottom: 30px; border-radius: 8px; text-align: center;">
      <h4 style="color: #991b1b; margin: 0 0 10px 0; font-size: 18px; font-weight: bold;">⚠️ Important Payment Reminder</h4>
      <p style="color: #991b1b; margin: 0; font-size: 16px; line-height: 1.6; font-weight: 600;">
        Please ensure your payment is completed at least 48 hours before pickup to secure your booking.
      </p>
    </div>

    <!-- Special Requests -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">📝 Your Special Requests</h3>
      <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; color: #1f2937;">
        {{comments}}
      </div>
    </div>

    <!-- What to Expect -->
    <div style="background-color: #eff6ff; border-left: 4px solid #3b82f6; padding: 20px; margin-bottom: 20px; border-radius: 8px;">
      <h4 style="color: #1e40af; margin: 0 0 10px 0; font-size: 16px;">📋 What to Expect</h4>
      <ul style="color: #1e40af; margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.8;">
        <li>You will receive a payment link via email</li>
        <li>Please complete payment at least 48 hours before pickup</li>
        <li>Our driver will contact you 24 hours before your transfer</li>
        <li>Your driver will be waiting at the agreed pickup location with a name sign</li>
        <li>If you have any questions, feel free to contact us anytime</li>
      </ul>
    </div>

    <!-- Contact Information -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">📞 Your Contact Information</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">Email:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{customer_email}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Phone:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{customer_phone}}</td>
        </tr>
      </table>
    </div>

    <!-- Need Help -->
    <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; margin-bottom: 20px; border-radius: 8px;">
      <h4 style="color: #92400e; margin: 0 0 10px 0; font-size: 16px;">❓ Need Help?</h4>
      <p style="color: #92400e; margin: 0; font-size: 14px; line-height: 1.6;">
        If you need to modify your booking or have any questions, please contact us at:
      </p>
      <p style="color: #92400e; margin: 10px 0 0 0; font-size: 14px;">
        <strong>Email:</strong> info@venice2trieste.com<br>
        <strong>Phone:</strong> +39 XXX XXX XXXX
      </p>
    </div>

    <!-- Thank You Message -->
    <div style="text-align: center; margin-top: 30px; padding: 20px; background-color: #f0fdf4; border-radius: 8px;">
      <p style="color: #065f46; font-size: 16px; font-weight: bold; margin: 0 0 10px 0;">
        Thank you for choosing Venice2Trieste Transfer!
      </p>
      <p style="color: #059669; font-size: 14px; margin: 0;">
        We look forward to serving you and making your journey comfortable and memorable.
      </p>
    </div>

    <!-- Footer -->
    <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
      <p style="color: #6b7280; font-size: 12px; margin: 0 0 10px 0;">
        This is an automated confirmation email for booking {{booking_number}}<br>
        Please save this email for your records.
      </p>
      <p style="color: #9ca3af; font-size: 11px; margin: 0;">
        © 2025 Venice2Trieste Transfer. All rights reserved.<br>
        Professional transfer services between Venice and Trieste
      </p>
    </div>

  </div>
</div>
```

## Step 3: EmailJS Template Settings

When creating the template in EmailJS dashboard:

1. **To Email:** Use `{{customer_email}}` - This will send to the customer's email address
2. **From Name:** Use `Venice2Trieste Transfer` or your company name
3. **From Email:** Use your verified sender email address in EmailJS
4. **Reply-To:** Use your business email (e.g., info@venice2trieste.com)

## Step 4: Template Variables

These variables are automatically populated from the booking form:

- {{booking_number}}
- {{customer_name}}
- {{customer_email}}
- {{customer_phone}}
- {{flight_number}}
- {{from_location}}
- {{to_location}}
- {{arrival_date}}
- {{arrival_time}}
- {{passengers}}
- {{vehicle_type}}
- {{child_seats}}
- {{booster_seats}}
- {{total_price}}
- {{return_trip}}
- {{return_from_location}}
- {{return_to_location}}
- {{return_from_address}}
- {{return_to_address}}
- {{return_date}}
- {{return_time}}
- {{return_flight_number}}
- {{comments}}

## Step 5: Update Template ID

After creating the template:

1. Copy the Template ID from EmailJS dashboard
2. Open `src/services/emailService.ts`
3. Update line 6:
   ```typescript
   const EMAILJS_CUSTOMER_TEMPLATE_ID = 'YOUR_TEMPLATE_ID_HERE';
   ```

## Step 6: Test the System

1. Complete a test booking on your website
2. Check that TWO emails are sent:
   - One to your business email (existing template)
   - One to the customer's email (new template)
3. Verify all details are correct in both emails

## Important Notes

- The customer will receive this email immediately after completing the booking form
- This email serves as their booking confirmation and reference
- Make sure to update your business contact information in the template
- Test thoroughly before going live with real customers
