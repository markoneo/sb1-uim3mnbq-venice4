import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import BlurText from './BlurText';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "When do I pay?",
      answer: "You'll receive a secure payment link by email after your reservation. To guarantee availability, payment is completed at least 48 hours before your pickup time. This protects both you and us."
    },
    {
      question: "Is this a private transfer?",
      answer: "Yes, absolutely! This is a private door-to-door transfer service. You'll have the entire vehicle to yourself and your group. No shared rides, no extra stops."
    },
    {
      question: "What if my cruise or flight is delayed?",
      answer: "We monitor flight and cruise arrivals. If your arrival is delayed, we'll adjust your pickup time automatically at no extra charge. Your driver will be there when you arrive."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <HelpCircle className="h-4 w-4" />
            Common Questions
          </div>
          <BlurText
            text="Everything you need to know"
            className="text-4xl font-bold text-gray-900 mb-4"
            delay={100}
            animateBy="words"
            direction="top"
          />
          <p className="text-lg text-gray-600">
            Quick answers to help you book with confidence
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-teal-600 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
          >
            Contact us for more information
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
