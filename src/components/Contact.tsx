import React, { useState, useEffect, useCallback } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Star, ChevronLeft, ChevronRight, Instagram, Facebook, Play, Pause } from 'lucide-react';
import { businessInfo } from '../config/businessInfo';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const reviews = [
    {
      name: 'Jack_R',
      location: 'Transfer Service',
      date: 'Jul 2025',
      rating: 5,
      text: 'Patient and knowledgable driver and clean vehicle. Good communication during the pickup. Welcome rest stop en route to Venice hotel near airport.'
    },
    {
      name: 'Katherine_S',
      location: 'Trieste to Venice',
      date: 'Jul 2025',
      rating: 5,
      text: 'Benjamin was fantastic! We actually got off of our ship early and went for a coffee and a pastry. He came to our location rather than forcing us to go back to the original meeting point. He was extremely personable sharing information and answering all of our many curious questions about the region. The car was beautiful and very comfortable. Benjamin also made a point to drop us off right where we needed to go, which as tourists, we didn\'t even know we needed. Thank you so much, Benjamin, for an incredible journey from Trieste to Venice!'
    },
    {
      name: 'Wendy_C',
      location: 'Transfer Service',
      date: 'Jul 2025',
      rating: 5,
      text: 'Driver contacted me in advance and sent a picture of his car/license plate. He was on time, friendly, and a very safe driver. I would recommend!'
    },
    {
      name: 'Lawrence_m',
      location: 'Italian Customs Transfer',
      date: 'Jul 2025',
      rating: 5,
      text: 'Very nice air conditioned vehicle, smooth journey, excellent driver. We were delayed by over an hour getting through Italian customs, driver waited without any fuss, was very professional and polite.'
    }
  ];

  // Auto-advance functionality
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  // Auto-rotation effect
  useEffect(() => {
    if (!isAutoPlaying || isPaused) return;

    const interval = setInterval(nextSlide, 3000); // 3 seconds
    return () => clearInterval(interval);
  }, [nextSlide, isAutoPlaying, isPaused]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevSlide();
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), 5000); // Resume after 5 seconds
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextSlide();
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), 5000); // Resume after 5 seconds
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const handleManualNavigation = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      nextSlide();
    } else {
      prevSlide();
    }
    // Pause auto-rotation for 5 seconds after manual navigation
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleDotNavigation = (index: number) => {
    goToSlide(index);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create prefilled email
    const subject = encodeURIComponent('Custom Transfer Request - Venice2Trieste Transfer');
    const body = encodeURIComponent(`Hello Venice2Trieste Transfer,

I would like to request a custom transfer with the following details:

Name: ${formData.name}
Email: ${formData.email}

Transfer Request:
${formData.message}

Please contact me to discuss the details and pricing for this custom transfer.

Best regards,
${formData.name}`);

    const mailtoLink = `mailto:info@venice2trieste.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-20 bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Customer Reviews
          </h2>
          <div className="flex items-center justify-center mb-6">
            <Star className="h-8 w-8 text-teal-500 fill-current" />
            <span className="text-4xl font-bold ml-2">4.9</span>
          </div>
          <p className="text-gray-300 mb-8">from 5,000+ reviews</p>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
            See why our customers delighted about their experiences. Discover how we make every trip truly special!
          </p>
        </div>

        {/* Enhanced Carousel Container */}
        <div 
          className="relative max-w-4xl mx-auto mb-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          role="region"
          aria-label="Customer reviews carousel"
          tabIndex={0}
        >
          {/* Carousel Wrapper */}
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${currentSlide * (100 / reviews.length)}%)`,
                width: `${reviews.length * 100}%`
              }}
            >
              {reviews.map((review, index) => (
                <div 
                  key={index} 
                  className="w-full flex-shrink-0 px-3"
                  style={{ width: `${100 / reviews.length}%` }}
                >
                  <div className="bg-white rounded-2xl p-6 text-slate-800 h-full flex flex-col">
                    <div className="flex items-center mb-4">
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < review.rating ? 'text-teal-500 fill-current' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <h4 className="font-bold text-lg mb-1">{review.name}</h4>
                    <div className="flex justify-between text-sm text-gray-500 mb-4">
                      <span>{review.location}</span>
                      <span>{review.date}</span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                      {review.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center items-center space-x-3 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotNavigation(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white bg-opacity-40 hover:bg-opacity-60'
                }`}
                aria-label={`Go to review ${index + 1}`}
                aria-current={index === currentSlide ? 'true' : 'false'}
              />
            ))}
            
            {/* Auto-play indicator */}
            <div className="ml-4 flex items-center space-x-2">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                aria-label={isAutoPlaying ? 'Pause slideshow' : 'Start slideshow'}
              >
                {isAutoPlaying && !isPaused ? (
                  <Pause className="h-4 w-4 text-white" />
                ) : (
                  <Play className="h-4 w-4 text-white" />
                )}
              </button>
              <span className="text-xs text-gray-300">
                {isAutoPlaying && !isPaused ? 'Auto' : 'Manual'}
              </span>
            </div>
          </div>

          {/* Screen Reader Instructions */}
          <div className="sr-only">
            <p>Use arrow keys to navigate between reviews. Press left arrow for previous, right arrow for next.</p>
            <p>Currently showing review {currentSlide + 1} of {reviews.length}</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Get In Touch</h3>
            <p className="text-gray-300 mb-6">Ready to book your Venice to Trieste transfer? We're here to help you plan the perfect cruise ship journey.</p>
            <div className="bg-teal-600 bg-opacity-30 rounded-xl p-6 max-w-2xl mx-auto">
              <h4 className="text-lg font-semibold text-white mb-2">Need a Custom Transfer?</h4>
              <p className="text-gray-200 text-sm">
                Looking for transfers from airports, hotels, or any specific address? Special cruise ship requirements, or group bookings? 
                Fill out the form below and we'll create a personalized transfer quote just for you. 
                When you click "Send Message", your email client will open with a prefilled message ready to send.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Information */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Email Us</h4>
                  <p className="text-gray-300">{businessInfo.contact.email}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Phone / WhatsApp</h4>
                  <p className="text-gray-300">{businessInfo.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
                  <Instagram className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Instagram</h4>
                  <a
                    href={businessInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {businessInfo.social.instagramHandle}
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
                  <Facebook className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Facebook</h4>
                  <a
                    href={businessInfo.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Venice2Trieste
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p className="text-gray-300">{businessInfo.address.streetAddress}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Google Business Profile</h4>
                  <a
                    href={businessInfo.social.googleBusinessProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Your Name"
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-slate-800"
                  autoComplete="name"
                  required
                />
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Email Address"
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-slate-800"
                  autoComplete="email"
                  required
                />
                <textarea
                  name="message"
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={4}
                  placeholder="Tell us about your transfer needs..."
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 resize-none text-slate-800"
                  required
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-teal-500 text-white py-4 px-6 rounded-xl font-semibold hover:bg-teal-600 transition-colors duration-200 flex items-center justify-center space-x-2 group"
                >
                  <span>Send Message</span>
                  <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .carousel-slide {
            width: 100% !important;
          }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
          .carousel-slide {
            width: 50% !important;
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .carousel-slide.active {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Contact;