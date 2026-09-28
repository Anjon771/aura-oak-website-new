import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';

export const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useShop();
  const isWished = isInWishlist(product.id);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-sand-200/60 shadow-[0_2px_20px_-6px_rgba(0,0,0,0.04)] hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] transition-shadow duration-600 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-sand-100 overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-[800ms] ease-out" loading="lazy" />
        </Link>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-onyx-950/40 via-onyx-950/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && <span className="px-2.5 py-1 bg-onyx-900/90 backdrop-blur-md text-sand-50 text-[8px] font-bold tracking-[0.2em] uppercase rounded-md">New</span>}
          {product.isFlashSale && <span className="px-2.5 py-1 bg-gradient-to-r from-gold-500 to-gold-600 text-white text-[8px] font-bold tracking-[0.2em] uppercase rounded-md shadow-lg shadow-gold-500/20">-{product.discountPercent}%</span>}
          {product.isBestSeller && !product.isNew && !product.isFlashSale && <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md text-onyx-800 text-[8px] font-bold tracking-[0.2em] uppercase rounded-md border border-sand-200/50">Best Seller</span>}
        </div>

        {/* Quick Actions */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setQuickViewProduct(product)} className="p-2.5 bg-white/95 backdrop-blur-md text-onyx-800 rounded-full shadow-lg hover:bg-gold-500 hover:text-white transition-all duration-300">
            <Eye className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => toggleWishlist(product)} className={`p-2.5 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 ${isWished ? 'bg-red-500 text-white shadow-red-500/25' : 'bg-white/95 text-onyx-800 hover:bg-red-500 hover:text-white'}`}>
            <Heart className={`w-3.5 h-3.5 ${isWished ? 'fill-current' : ''}`} />
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => addToCart(product)} className="px-3.5 py-2.5 bg-onyx-900/95 backdrop-blur-md text-sand-50 text-[9px] font-bold uppercase tracking-[0.15em] rounded-full shadow-lg hover:bg-gold-600 transition-all duration-300 flex items-center gap-1.5">
            <ShoppingBag className="w-3 h-3" />
            <span>Add</span>
          </motion.button>
        </div>
      </div>

      {/* Details */}
      <div className="p-5 flex flex-col flex-grow justify-between bg-white">
        <div>
          <div className="flex items-center justify-between text-[9px] text-onyx-400 mb-1.5 font-medium tracking-[0.15em] uppercase">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-gold-500">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-onyx-800 font-bold">{product.rating}</span>
              <span className="text-onyx-300">({product.reviewsCount})</span>
            </div>
          </div>
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-[1.05rem] font-normal text-onyx-900 leading-snug line-clamp-1 mb-2 group-hover:text-gold-700 transition-colors duration-300">{product.name}</h3>
          </Link>
        </div>

        <div className="pt-3 border-t border-sand-100/80 flex items-center justify-between mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-[0.95rem] font-bold text-onyx-900">${product.price.toLocaleString()}</span>
            {product.oldPrice && <span className="text-[10px] text-onyx-300 line-through">${product.oldPrice.toLocaleString()}</span>}
          </div>
          <Link to={`/product/${product.slug}`} className="text-[9px] font-bold text-gold-600 hover:text-gold-800 transition-colors uppercase tracking-[0.15em] underline underline-offset-4 decoration-gold-400/30 hover:decoration-gold-600/50">Details</Link>
        </div>
      </div>
    </motion.div>
  );
};
