import React from 'react';
import { Link } from 'react-router-dom';

const Checkout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Checkout</h2>
        <p className="text-gray-600 mb-6">Checkout process coming soon...</p>
        <Link
          to="/cart"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Cart
        </Link>
      </div>
    </div>
  );
};

export default Checkout; 