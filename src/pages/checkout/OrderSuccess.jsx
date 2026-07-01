import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
  // Generate a random mock order number like "AEST-84920"
  const orderNumber = `AEST-${Math.floor(10000 + Math.random() * 90000)}`;

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      
      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-8">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>

      <h1 className="text-4xl font-serif text-black mb-4">
        Thank You
      </h1>
      
      <p className="text-gray-500 mb-2">
        Your order has been placed successfully.
      </p>
      
      <p className="text-sm font-medium tracking-widest uppercase text-black mb-10">
        Order Number: {orderNumber}
      </p>

      <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed mb-10">
        We've sent a confirmation email to you with the order details. You will receive another email when your items have shipped.
      </p>
      
      <Link 
        to="/" 
        className="inline-block bg-black text-white px-10 py-4 text-xs font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccess;
