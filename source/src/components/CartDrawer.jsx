import React from 'react';
import { useShop } from '../context/ShopContext';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, cartTotal } = useShop();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 3000;
  const progressPercent = Math.min(100, (cartTotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = freeShippingThreshold - cartTotal;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-onyx-950/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-sand-50 shadow-2xl flex flex-col justify-between border-l border-gold-500/20">
          
          {/* Header */}
          <div className="p-6 bg-white border-b border-sand-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-gold-600" />
              <h2 className="font-serif text-xl font-normal text-onyx-900">Your Shopping Bag</h2>
              <span className="text-xs bg-sand-200 text-onyx-800 px-2 py-0.5 rounded-full font-semibold">
                {cart.length}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-onyx-500 hover:text-onyx-900 rounded-full hover:bg-sand-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Bar */}
          <div className="bg-sand-100 p-4 border-b border-sand-200">
            <div className="text-xs text-onyx-700 font-medium mb-1.5 flex justify-between">
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add <strong className="text-gold-700">${remainingForFreeShipping.toLocaleString()}</strong> more for complimentary white-glove delivery
                </span>
              ) : (
                <span className="text-gold-700 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> You've unlocked Complimentary White-Glove Delivery!
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-sand-300 rounded-full overflow-hidden">
              <div
                className="h-full bg-gold-600 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-grow p-6 overflow-y-auto space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-onyx-500 py-12">
                <ShoppingBag className="w-12 h-12 text-sand-300 mb-3" />
                <p className="font-serif text-lg text-onyx-800 mb-1">Your bag is currently empty</p>
                <p className="text-xs text-onyx-400 mb-6">Discover handcrafted furniture pieces for your residence.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-onyx-900 text-sand-50 text-xs uppercase font-semibold tracking-wider rounded-lg hover:bg-gold-600 transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedColor.name}-${idx}`}
                  className="bg-white p-4 rounded-xl border border-sand-200 flex gap-4 shadow-sm relative group"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg bg-sand-100 shrink-0"
                  />

                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif text-base text-onyx-900 font-medium hover:text-gold-600 line-clamp-1 pr-6"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedColor.name)}
                          className="text-onyx-400 hover:text-red-600 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-onyx-500 mt-0.5">
                        Finish: <span className="font-semibold text-onyx-800">{item.selectedColor.name}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-sand-100">
                      <div className="inline-flex items-center border border-sand-300 rounded bg-sand-50">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedColor.name, -1)}
                          className="px-2 py-0.5 text-xs text-onyx-700 hover:text-gold-600"
                        >
                          -
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-semibold text-onyx-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedColor.name, 1)}
                          className="px-2 py-0.5 text-xs text-onyx-700 hover:text-gold-600"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-semibold text-sm text-onyx-900">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 bg-white border-t border-sand-200 space-y-4">
              <div className="space-y-1.5 text-sm text-onyx-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-onyx-900">${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-onyx-500">
                  <span>White-Glove Delivery & Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="pt-3 border-t border-sand-100 flex justify-between items-baseline">
                <span className="font-serif text-lg text-onyx-900 font-semibold">Total</span>
                <span className="text-2xl font-bold text-gold-700">${cartTotal.toLocaleString()}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="py-3 text-center bg-sand-200 text-onyx-900 hover:bg-sand-300 font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors"
                >
                  View Bag
                </Link>

                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="py-3 text-center bg-onyx-900 text-sand-50 hover:bg-gold-600 font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-1 shadow-lg"
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
