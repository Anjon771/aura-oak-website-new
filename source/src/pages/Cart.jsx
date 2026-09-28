import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Breadcrumb } from '../components/Breadcrumb';
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck, Tag, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart, addNotification } = useShop();
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'AURA2026') {
      setDiscountPercent(10);
      setCouponApplied(true);
      addNotification('Coupon AURA2026 applied! 10% discount added to your subtotal.', 'success');
    } else {
      addNotification('Invalid coupon code. Try code "AURA2026"', 'info');
    }
  };

  const discountAmount = (cartTotal * discountPercent) / 100;
  const finalTotal = Math.max(0, cartTotal - discountAmount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Shopping Bag' }]} />

      <div className="pb-4 border-b border-sand-300 flex items-center justify-between">
        <h1 className="font-serif text-3xl sm:text-4xl text-onyx-950 font-normal">
          Your Shopping Bag ({cart.length} Items)
        </h1>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs font-semibold text-onyx-500 hover:text-red-600 uppercase tracking-wider transition-colors"
          >
            Clear Bag
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-sand-200 space-y-4 max-w-lg mx-auto my-12">
          <ShoppingBag className="w-12 h-12 text-sand-300 mx-auto" />
          <h2 className="font-serif text-2xl text-onyx-900">Your bag is empty</h2>
          <p className="text-xs text-onyx-500">Discover handcrafted furniture pieces for your residence.</p>
          <Link
            to="/shop"
            className="inline-block px-8 py-3 bg-onyx-950 text-sand-50 hover:bg-gold-600 font-semibold text-xs uppercase tracking-widest rounded-xl transition-colors"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Cart Table / Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedColor.name}-${idx}`}
                className="bg-white p-6 rounded-2xl border border-sand-200 shadow-sm flex flex-col sm:flex-row gap-6 items-center"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-24 h-24 object-cover rounded-xl bg-sand-100 shrink-0"
                />

                <div className="flex-grow space-y-2 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <Link
                      to={`/product/${item.product.slug}`}
                      className="font-serif text-lg font-medium text-onyx-900 hover:text-gold-600 transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedColor.name)}
                      className="text-onyx-400 hover:text-red-600 transition-colors self-center sm:self-auto p-1"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-onyx-500">
                    Finish: <span className="font-semibold text-onyx-800">{item.selectedColor.name}</span>
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <div className="inline-flex items-center border border-sand-300 rounded-lg bg-sand-50">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedColor.name, -1)}
                        className="px-2.5 py-1 text-xs text-onyx-700 hover:text-gold-600 font-bold"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-xs font-semibold text-onyx-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedColor.name, 1)}
                        className="px-2.5 py-1 text-xs text-onyx-700 hover:text-gold-600 font-bold"
                      >
                        +
                      </button>
                    </div>

                    <span className="font-serif text-lg font-semibold text-onyx-900">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-md space-y-6">
            <h2 className="font-serif text-xl font-medium text-onyx-900 pb-4 border-b border-sand-200">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs text-onyx-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-onyx-900">${cartTotal.toLocaleString()}</span>
              </div>

              {couponApplied && (
                <div className="flex justify-between text-gold-700 font-semibold">
                  <span>VIP Discount (10%)</span>
                  <span>-${discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>White-Glove Delivery</span>
                <span className="text-gold-700 font-semibold">COMPLIMENTARY</span>
              </div>
            </div>

            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="pt-2 border-t border-sand-100 flex gap-2">
              <input
                type="text"
                placeholder="Promo Code (AURA2026)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs text-onyx-900 focus:outline-none focus:border-gold-600 flex-grow uppercase"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-onyx-900 hover:bg-gold-600 text-sand-50 text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shrink-0"
              >
                Apply
              </button>
            </form>

            <div className="pt-4 border-t border-sand-200 flex justify-between items-baseline">
              <span className="font-serif text-xl text-onyx-900 font-semibold">Estimated Total</span>
              <span className="text-2xl font-bold text-gold-700">${finalTotal.toLocaleString()}</span>
            </div>

            <Link
              to="/checkout"
              className="w-full py-4 bg-onyx-950 hover:bg-gold-600 text-sand-50 font-semibold text-xs uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xl"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center gap-2 text-[11px] text-onyx-500 pt-2 justify-center">
              <ShieldCheck className="w-4 h-4 text-gold-600" />
              <span>Insured Global Freight & 15-Year Structural Guarantee</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
