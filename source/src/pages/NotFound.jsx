import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, ShoppingBag } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
      <span className="font-serif text-8xl md:text-9xl text-gold-500/30 block font-bold tracking-tighter">
        404
      </span>

      <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold-700 block -mt-4">
        Page Not Found
      </span>

      <h1 className="font-serif text-3xl sm:text-4xl text-onyx-950 font-normal">
        This Sanctuary View Does Not Exist
      </h1>

      <p className="text-xs sm:text-sm text-onyx-600 font-light max-w-md mx-auto leading-relaxed">
        The requested address could not be located in our furniture atelier directory. Please explore our main collections below.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to="/"
          className="w-full sm:w-auto px-8 py-3.5 bg-onyx-950 text-sand-50 hover:bg-gold-600 font-semibold text-xs uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </Link>

        <Link
          to="/shop"
          className="w-full sm:w-auto px-8 py-3.5 bg-sand-200 hover:bg-sand-300 text-onyx-900 font-semibold text-xs uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Browse Furniture</span>
        </Link>
      </div>
    </div>
  );
};
