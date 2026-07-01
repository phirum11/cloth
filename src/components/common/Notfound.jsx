import React from 'react';
import { Link } from 'react-router-dom';

const Notfound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-8xl md:text-9xl font-serif text-gray-100 mb-6 tracking-widest">
        404
      </h1>
      <h2 className="text-2xl font-serif text-black mb-4 tracking-wide">
        Page Not Found
      </h2>
      <p className="text-sm text-gray-500 mb-10 max-w-md mx-auto leading-relaxed">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      
      <Link 
        to="/" 
        className="inline-block bg-black text-white px-10 py-4 text-xs font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
};

export default Notfound;
