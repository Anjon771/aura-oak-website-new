import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Star, Heart, ShoppingBag, Check, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const QuickViewModal = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist } = useShop();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const currentColor = selectedColor || quickViewProduct.colors[0];
  const isWished = isInWishlist(quickViewProduct.id);

  const handleClose = () => {
    setQuickViewProduct(null);
    setSelectedImage(0);
    setSelectedColor(null);
    setQuantity(1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-onyx-950/70 backdrop-blur-md transition-opacity"
      />

      {/* Modal Box */}
      <div className="relative bg-sand-50 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl z-10 border border-gold-500/20 max-h-[90vh] flex flex-col md:flex-row">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 text-onyx-900 hover:bg-gold-500 hover:text-white transition-all shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Section */}
        <div className="w-full md:w-1/2 p-6 bg-white flex flex-col justify-between">
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-sand-100 mb-4 border border-sand-200">
            <img
              src={quickViewProduct.images[selectedImage] || quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
            {quickViewProduct.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                  selectedImage === idx ? 'border-gold-600 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[80vh] md:max-h-none">
          <div>
            <div className="flex items-center justify-between text-xs text-onyx-500 tracking-wider uppercase mb-2">
              <span>{quickViewProduct.category}</span>
              <span className="text-gold-700 font-medium">SKU: {quickViewProduct.sku}</span>
            </div>

            <h2 className="font-serif text-2xl md:text-3xl text-onyx-900 font-normal mb-3 leading-tight">
              {quickViewProduct.name}
            </h2>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-onyx-900">
                  ${quickViewProduct.price.toLocaleString()}
                </span>
                {quickViewProduct.oldPrice && (
                  <span className="text-sm text-onyx-400 line-through">
                    ${quickViewProduct.oldPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 text-gold-600 text-sm font-semibold pl-4 border-l border-sand-300">
                <Star className="w-4 h-4 fill-current" />
                <span>{quickViewProduct.rating}</span>
                <span className="text-onyx-400 text-xs">({quickViewProduct.reviewsCount} reviews)</span>
              </div>
            </div>

            <p className="text-sm text-onyx-600 leading-relaxed mb-6">
              {quickViewProduct.shortDescription}
            </p>

            {/* Colors */}
            {quickViewProduct.colors && (
              <div className="mb-6">
                <label className="block text-xs uppercase tracking-widest font-semibold text-onyx-700 mb-2">
                  Finish / Upholstery: <span className="text-gold-700">{currentColor.name}</span>
                </label>
                <div className="flex items-center gap-3">
                  {quickViewProduct.colors.map((color, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(color)}
                      title={color.name}
                      className={`w-8 h-8 rounded-full border-2 p-0.5 transition-all ${
                        currentColor.name === color.name ? 'border-gold-600 scale-110 shadow-md' : 'border-transparent hover:scale-105'
                      }`}
                    >
                      <span className="block w-full h-full rounded-full border border-black/10" style={{ backgroundColor: color.hex }} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-xs uppercase tracking-widest font-semibold text-onyx-700 mb-2">
                Quantity
              </label>
              <div className="inline-flex items-center border border-sand-300 rounded-lg bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-onyx-700 hover:text-gold-600 font-semibold"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-sm font-semibold text-onyx-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-onyx-700 hover:text-gold-600 font-semibold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-sand-200">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  addToCart(quickViewProduct, currentColor, quantity);
                  handleClose();
                }}
                className="flex-1 py-3 px-6 bg-onyx-900 text-sand-50 hover:bg-gold-600 transition-colors font-semibold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>

              <button
                onClick={() => toggleWishlist(quickViewProduct)}
                className={`p-3 rounded-xl border transition-colors ${
                  isWished ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white text-onyx-800 border-sand-300 hover:border-gold-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWished ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={handleClose}
              className="block text-center text-xs font-semibold uppercase tracking-widest text-gold-700 hover:text-gold-900 py-1 underline"
            >
              View Full Atelier Specifications & Details
            </Link>

            <div className="flex items-center justify-between text-[11px] text-onyx-500 pt-2">
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-gold-600" />
                <span>White-Glove Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold-600" />
                <span>15-Year Structural Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
