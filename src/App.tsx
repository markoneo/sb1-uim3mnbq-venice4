import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import PricingPage from './pages/PricingPage';
import DolomitesPage from './pages/DolomitesPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import VeniceTriesteBlogPage from './pages/VeniceTriesteBlogPage';
import VeniceAirportTransferBlogPage from './pages/VeniceAirportTransferBlogPage';
import DolomitesDayTripBlogPage from './pages/DolomitesDayTripBlogPage';
import AccessibilityCheckerPage from './pages/AccessibilityCheckerPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/dolomites" element={<DolomitesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/blog/venice-airport-to-trieste-cruise-port" element={<VeniceTriesteBlogPage />} />
        <Route path="/blog/venice-airport-trieste-transfer" element={<VeniceAirportTransferBlogPage />} />
        <Route path="/blog/venice-to-dolomites-day-trip" element={<DolomitesDayTripBlogPage />} />
        <Route path="/venice-hotel-accessibility-checker" element={<AccessibilityCheckerPage />} />
      </Routes>
    </Router>
  );
};

export default App;