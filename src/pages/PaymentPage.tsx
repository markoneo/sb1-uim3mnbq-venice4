import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Payment from '../components/Payment';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingData, checkoutData } = location.state || {};

  const handleBack = () => {
    navigate('/checkout', { state: { bookingData } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Payment
        bookingData={bookingData}
        formData={checkoutData}
        onBack={handleBack}
      />
    </div>
  );
};

export default PaymentPage;
