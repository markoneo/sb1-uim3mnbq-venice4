# EmailJS Template Setup for Venice2Trieste Transfer

## Step 1: Create New Template in EmailJS Dashboard

1. Go to your EmailJS dashboard (https://dashboard.emailjs.com/)
2. Click on "Email Templates" 
3. Click "Create New Template"
4. Use the template content below

## Step 2: Email Template Configuration

**Template Name:** `booking_notification`
**Subject:** `New Booking - {{booking_number}} - Venice2Trieste Transfer`

**Email Template Content:**
```html
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9fafb; padding: 20px;">
  
  <!-- Header -->
  <div style="background: linear-gradient(135deg, #4ECDC4 0%, #3DB5AC 100%); color: white; padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
    <h1 style="margin: 0; font-size: 28px; font-weight: bold;">🚗 New Transfer Booking</h1>
    <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Venice2Trieste Transfer Service</p>
  </div>

  <!-- Booking Number -->
  <div style="background-color: #065f46; color: white; padding: 15px; text-align: center;">
    <h2 style="margin: 0; font-size: 20px;">Booking: {{booking_number}}</h2>
  </div>

  <!-- Main Content -->
  <div style="background-color: white; padding: 30px; border-radius: 0 0 12px 12px;">
    
    <!-- Customer Information -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">👤 Customer Details</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">Name:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{customer_name}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Email:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{customer_email}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Phone:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{customer_phone}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Alt. Phone:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{alternative_phone}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Driver Contact:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{driver_contact}}</td>
        </tr>
      </table>
    </div>

    <!-- Transfer Details -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">🚗 Transfer Details</h3>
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
      </table>
    </div>

    <!-- Vehicle & Passengers -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">👥 Vehicle & Passengers</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">Passengers:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{passengers}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Vehicle:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{vehicle_type}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Description:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{vehicle_description}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Child Seats:</td>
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
      <p style="color: #6b7280; font-size: 13px; margin: 0 0 12px 0;">(Only applicable if Return Trip = Yes)</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">Return From:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_from_location}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return From Address:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_from_address}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return To:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{return_to_location}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Return To Address:</td>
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
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151; width: 140px;">Total Price:</td>
          <td style="padding: 8px 0; color: #1f2937; font-size: 18px; font-weight: bold;">€{{total_price}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold; color: #374151;">Payment Method:</td>
          <td style="padding: 8px 0; color: #1f2937;">{{payment_method}}</td>
        </tr>
      </table>
    </div>

    <!-- Special Requests -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1f2937; font-size: 18px; margin-bottom: 15px; border-bottom: 2px solid #4ECDC4; padding-bottom: 5px;">📝 Special Requests</h3>
      <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; color: #1f2937;">
        {{comments}}
      </div>
    </div>

    <!-- Action Required -->
    <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; margin-bottom: 20px; border-radius: 8px;">
      <h4 style="color: #92400e; margin: 0 0 10px 0; font-size: 16px;">⚠️ Action Required</h4>
      <p style="color: #92400e; margin: 0; font-size: 14px;">
        Please review this booking and contact the customer if needed. Make sure to confirm pickup details and any special requirements.
      </p>
    </div>

    <!-- Contact Customer -->
    <div style="text-align: center; margin-top: 30px;">
      <p style="color: #6b7280; font-size: 14px; margin-bottom: 15px;">Quick Actions:</p>
      <div style="display: inline-block; margin: 0 10px;">
        <a href="mailto:{{customer_email}}" style="background-color: #4ECDC4; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold;">📧 Email Customer</a>
      </div>
      <div style="display: inline-block; margin: 0 10px;">
        <a href="https://wa.me/{{customer_phone}}" style="background-color: #25d366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold;">💬 WhatsApp</a>
      </div>
    </div>

    <!-- Footer -->
    <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
      <p style="color: #6b7280; font-size: 12px; margin: 0;">
        This email was automatically generated from your Venice2Trieste Transfer website.<br>
        Booking created on {{arrival_date}} at {{arrival_time}}
      </p>
    </div>

  </div>
</div>
```

## Step 3: Template Variables

Make sure these variables are available in your template:
- {{booking_number}}
- {{customer_name}}
- {{customer_email}}
- {{customer_phone}}
- {{alternative_phone}}
- {{driver_contact}}
- {{flight_number}}
- {{from_location}}
- {{to_location}}
- {{arrival_date}}
- {{arrival_time}}
- {{passengers}}
- {{vehicle_type}}
- {{vehicle_description}}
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
- {{payment_method}}
- {{comments}}
- {{from_address}}
- {{to_address}}

## Step 4: Test Your Template

After creating the template, copy the Template ID and update it in `src/services/emailService.ts`

## Step 5: Add Your Public Key

Get your public key from EmailJS dashboard and update `EMAILJS_PUBLIC_KEY` in the same file.