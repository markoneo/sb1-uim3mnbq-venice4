import React, { useState } from 'react';
import { Mail, Settings, Copy, Check, ExternalLink } from 'lucide-react';
import { EMAILJS_SETUP_INSTRUCTIONS } from '../services/emailService';

const EmailSetup = () => {
  const [copied, setCopied] = useState(false);

  const copyInstructions = () => {
    navigator.clipboard.writeText(EMAILJS_SETUP_INSTRUCTIONS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const emailTemplate = `
Subject: New Venice2Trieste Transfer Booking - {{booking_number}}

Dear Venice2Trieste Transfer Team,

You have received a new booking request:

{{booking_summary}}

Please review this booking and contact the customer if needed.

Best regards,
Venice2Trieste Transfer Website
  `.trim();

  const copyTemplate = () => {
    navigator.clipboard.writeText(emailTemplate);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg">
      <div className="flex items-center space-x-3 mb-6">
        <Mail className="h-8 w-8 text-teal-500" />
        <h2 className="text-2xl font-bold text-gray-900">EmailJS Setup Instructions</h2>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">Important</h3>
        <p className="text-blue-700">
          To receive booking notifications automatically, you need to configure EmailJS. 
          This is a one-time setup that will allow you to receive emails whenever customers make reservations.
        </p>
      </div>

      <div className="space-y-8">
        {/* Step 1 */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Step 1: Create EmailJS Account</h3>
          <p className="text-gray-600 mb-4">
            Go to EmailJS and create a free account (100 emails/month free).
          </p>
          <a
            href="https://www.emailjs.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors"
          >
            <span>Go to EmailJS</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Step 2 */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Step 2: Configure Email Service</h3>
          <p className="text-gray-600 mb-4">
            Add your Gmail account as an email service in EmailJS dashboard.
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">
              <strong>Recommended:</strong> Use venice2trieste@gmail.com as the receiving email address
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Step 3: Create Email Template</h3>
          <p className="text-gray-600 mb-4">
            Create a new email template in EmailJS with this content:
          </p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg relative">
            <button
              onClick={copyTemplate}
              className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 p-2 rounded"
            >
              <Copy className="h-4 w-4" />
            </button>
            <pre className="text-sm whitespace-pre-wrap overflow-x-auto">{emailTemplate}</pre>
          </div>
        </div>

        {/* Step 4 */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Step 4: Update Configuration</h3>
          <p className="text-gray-600 mb-4">
            After setting up EmailJS, update the configuration in <code className="bg-gray-100 px-2 py-1 rounded">src/services/emailService.ts</code>:
          </p>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <p className="text-sm"><strong>EMAILJS_SERVICE_ID:</strong> Found in EmailJS dashboard under "Email Services"</p>
            <p className="text-sm"><strong>EMAILJS_TEMPLATE_ID:</strong> Found in EmailJS dashboard under "Email Templates"</p>
            <p className="text-sm"><strong>EMAILJS_PUBLIC_KEY:</strong> Found in EmailJS dashboard under "Account" → "API Keys"</p>
          </div>
        </div>

        {/* Full Instructions */}
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Complete Setup Instructions</h3>
            <button
              onClick={copyInstructions}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                copied ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied!' : 'Copy All'}</span>
            </button>
          </div>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg">
            <pre className="text-sm whitespace-pre-wrap overflow-x-auto">{EMAILJS_SETUP_INSTRUCTIONS}</pre>
          </div>
        </div>
      </div>

      <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-lg">
        <h4 className="text-lg font-semibold text-green-800 mb-2">What You'll Receive</h4>
        <p className="text-green-700 mb-2">
          Once configured, you'll automatically receive an email notification for every booking containing:
        </p>
        <ul className="text-sm text-green-600 space-y-1">
          <li>• Complete customer contact information</li>
          <li>• Transfer route and timing details</li>
          <li>• Vehicle type and passenger count</li>
          <li>• Special requests and comments</li>
          <li>• Payment method and total amount</li>
          <li>• Unique booking reference number</li>
        </ul>
      </div>
    </div>
  );
};

export default EmailSetup;