import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Checkout from '../components/Checkout';

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;

  const handleBack = () => {
    navigate('/');
  };

  const handleSubmit = (data: any) => {
    navigate('/payment', { state: { bookingData, checkoutData: data } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Checkout
        bookingData={bookingData}
        onBack={handleBack}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default CheckoutPage;
