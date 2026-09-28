import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Breadcrumb } from '../components/Breadcrumb';
import { CheckCircle, ShieldCheck, CreditCard, Lock, ArrowRight, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Checkout = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const [formData, setFormData] = useState({
    firstName: 'Victoria',
    lastName: 'Sterling',
    email: 'victoria.sterling@manhattan.com',
    phone: '+1 (212) 555-0199',
    address: '740 Park Avenue, Apt 14B',
    city: 'New York',
    state: 'NY',
    zip: '10021',
    country: 'United States',
    cardNumber: '•••• •••• •••• 8892',
    cardExp: '12/28',
    cardCvc: '884'
  });

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const generatedId = `AO-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(generatedId);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 bg-gold-500/10 text-gold-600 rounded-full flex items-center justify-center mx-auto border border-gold-500/30 animate-pulse-slow">
          <CheckCircle className="w-10 h-10" />
        </div>

        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold-700 block">
          Commission Confirmed
        </span>

        <h1 className="font-serif text-4xl sm:text-5xl text-onyx-950 font-normal">
          Thank You For Your Order
        </h1>

        <p className="text-sm text-onyx-600 max-w-md mx-auto leading-relaxed">
          Order Reference: <strong className="text-onyx-900 font-mono">{orderId}</strong>. A private white-glove logistics coordinator will contact you to schedule your white-glove delivery date.
        </p>

        <div className="pt-6">
          <Link
            to="/shop"
            className="px-8 py-3.5 bg-onyx-950 text-sand-50 hover:bg-gold-600 text-xs font-semibold uppercase tracking-widest rounded-xl transition-colors shadow-lg"
          >
            Return to Atelier
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Bag', link: '/cart' }, { label: 'Secure Checkout' }]} />

      <h1 className="font-serif text-3xl sm:text-4xl text-onyx-950 font-normal pb-4 border-b border-sand-300">
        White-Glove Commission Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Form Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Shipping Address */}
          <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-onyx-900 font-serif text-xl border-b border-sand-200 pb-3">
              <Truck className="w-5 h-5 text-gold-600" />
              <h2>1. Delivery Address</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">First Name</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">Telephone</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">Street Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">State</label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                />
              </div>
              <div>
                <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">Zip Code</label>
                <input
                  type="text"
                  value={formData.zip}
                  onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-onyx-900 font-serif text-xl border-b border-sand-200 pb-3">
              <Lock className="w-5 h-5 text-gold-600" />
              <h2>2. Payment & Settlement</h2>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 ${
                  paymentMethod === 'card' ? 'border-gold-600 bg-gold-500/10 text-gold-700' : 'border-sand-300 text-onyx-700'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Credit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('apple')}
                className={`p-3 rounded-xl border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 ${
                  paymentMethod === 'apple' ? 'border-gold-600 bg-gold-500/10 text-gold-700' : 'border-sand-300 text-onyx-700'
                }`}
              >
                <span>Apple Pay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('wire')}
                className={`p-3 rounded-xl border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 ${
                  paymentMethod === 'wire' ? 'border-gold-600 bg-gold-500/10 text-gold-700' : 'border-sand-300 text-onyx-700'
                }`}
              >
                <span>Bank Wire</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">Card Number</label>
                  <input
                    type="text"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600 font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">Expiry Date</label>
                    <input
                      type="text"
                      value={formData.cardExp}
                      onChange={(e) => setFormData({ ...formData, cardExp: e.target.value })}
                      className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-semibold text-onyx-700 mb-1">CVC Code</label>
                    <input
                      type="text"
                      value={formData.cardCvc}
                      onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                      className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Order Summary Sidebar */}
        <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-md space-y-6 h-fit">
          <h2 className="font-serif text-xl font-medium text-onyx-900 pb-4 border-b border-sand-200">
            Commission Summary
          </h2>

          <div className="space-y-3">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <div className="line-clamp-1 pr-4">
                  <span className="font-medium text-onyx-900">{item.product.name}</span>
                  <span className="block text-onyx-400">Qty: {item.quantity} • {item.selectedColor.name}</span>
                </div>
                <span className="font-semibold text-onyx-900 shrink-0">
                  ${(item.product.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-sand-200 flex justify-between items-baseline">
            <span className="font-serif text-xl text-onyx-900 font-semibold">Total Amount</span>
            <span className="text-2xl font-bold text-gold-700">${cartTotal.toLocaleString()}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full py-4 bg-onyx-950 hover:bg-gold-600 text-sand-50 font-semibold text-xs uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xl"
          >
            <Lock className="w-4 h-4 text-gold-400" />
            <span>Complete Order & Authorize</span>
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[10px] text-onyx-400">
            <ShieldCheck className="w-4 h-4 text-gold-600" />
            <span>Encrypted 256-bit AES Bank-Level Security</span>
          </div>
        </div>

      </div>
    </div>
  );
};
