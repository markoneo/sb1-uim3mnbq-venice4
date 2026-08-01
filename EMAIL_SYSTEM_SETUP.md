# Email Notification System - Setup Guide

## Overview

Your Venice2Trieste Transfer booking system now sends **TWO emails** when a customer completes a booking:

1. **Business Notification** - Sent to you (the business owner) with all booking details
2. **Customer Confirmation** - Sent to the customer confirming their booking

## Current Status

✅ Code is updated and ready
⚠️ You need to create the customer confirmation template in EmailJS

## Setup Steps

### Step 1: Create Customer Confirmation Template

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/)
2. Navigate to **Email Templates**
3. Click **Create New Template**
4. Follow the instructions in `CUSTOMER_CONFIRMATION_TEMPLATE.md` to set up the template
5. **Important:** Copy the new Template ID

### Step 2: Update Template ID

After creating the template in EmailJS:

1. Open `src/services/emailService.ts`
2. Find line 6:
   ```typescript
   const EMAILJS_CUSTOMER_TEMPLATE_ID = 'template_customer_confirmation';
   ```
3. Replace `'template_customer_confirmation'` with your actual Template ID from EmailJS
4. Save the file

### Step 3: Test the System

1. Go to your website and complete a test booking
2. Verify that **two emails** are sent:
   - One to your business email (you should already be receiving this)
   - One to the customer's email address (NEW)
3. Check both emails to ensure all information displays correctly

## Email Templates

### Business Notification Email
- **Template ID:** `template_76qsa4b` (Already configured)
- **Recipient:** Your business email
- **Purpose:** Notifies you of new bookings
- **Setup Guide:** `EMAILJS_TEMPLATE_INSTRUCTIONS.md`

### Customer Confirmation Email
- **Template ID:** `UPDATE THIS` (You need to create this)
- **Recipient:** Customer's email address
- **Purpose:** Confirms booking to customer
- **Setup Guide:** `CUSTOMER_CONFIRMATION_TEMPLATE.md`

## What the Customer Sees

When a customer completes a booking, they will receive a professional confirmation email that includes:

✅ Booking reference number
✅ Transfer details (from/to, date, time)
✅ Vehicle and passenger information
✅ Total price
✅ Payment instructions
✅ What to expect next
✅ Contact information for support

## Technical Details

### Email Service Configuration
- Service: EmailJS
- Service ID: `service_kvi964b`
- Public Key: `1a6k3FL9ZNX46EV59`

### How It Works

1. Customer fills out booking form
2. System validates the information
3. EmailJS sends two emails simultaneously:
   - Business notification to you
   - Confirmation to customer
4. Both emails contain the same booking data but formatted differently

### Error Handling

The system includes robust error handling:
- Validates customer email and name before sending
- Logs detailed error information to console
- Returns success/failure status
- Continues to attempt sending both emails even if one fails

## Troubleshooting

### Customer not receiving emails?

1. Check spam/junk folder
2. Verify the customer email address is correct
3. Check EmailJS dashboard for delivery status
4. Ensure Template ID is correctly set in `emailService.ts`

### Only business email working?

1. Verify you created the customer confirmation template
2. Check that `EMAILJS_CUSTOMER_TEMPLATE_ID` is updated with the correct ID
3. Check browser console for error messages

### Need to modify email templates?

1. Go to EmailJS Dashboard
2. Find your template
3. Click Edit
4. Make changes and save
5. Changes take effect immediately (no code changes needed)

## Support

If you need help:
1. Check browser console for error messages (F12)
2. Review EmailJS dashboard logs
3. Verify all Template IDs match between EmailJS and your code
4. Ensure EmailJS account is active and templates are published

## Next Steps After Setup

Once both templates are working:

1. ✅ Test with multiple email addresses
2. ✅ Review and customize email content/branding
3. ✅ Set up email monitoring in EmailJS dashboard
4. ✅ Consider adding SMS notifications (future enhancement)
5. ✅ Monitor email delivery rates

---

**Important:** Don't forget to update the customer confirmation template ID in `src/services/emailService.ts` after creating it in EmailJS!
