import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { useShop } from '../context/ShopContext';
import { ArrowRight } from 'lucide-react';

export const Register = () => {
  const navigate = useNavigate();
  const { addNotification } = useShop();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const handleRegister = (e) => {
    e.preventDefault();
    addNotification('Account created successfully. Welcome to AURA & OAK Atelier.', 'success');
    navigate('/shop');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      <Breadcrumb items={[{ label: 'Register Account' }]} />

      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-sand-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-gold-700 block">
            Aura & Oak Atelier
          </span>
          <h1 className="font-serif text-3xl text-onyx-950 font-normal">
            Create Client Account
          </h1>
          <p className="text-xs text-onyx-500 font-light">
            Enjoy complimentary white-glove shipping perks and bespoke consultations.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
                First Name
              </label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
                Last Name
              </label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-onyx-950 hover:bg-gold-600 text-sand-50 text-xs font-semibold uppercase tracking-widest rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <span>Create Account</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-sand-100 text-center text-xs text-onyx-500">
          Already have an account?{' '}
          <Link to="/login" className="text-gold-700 font-semibold uppercase tracking-wider hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
