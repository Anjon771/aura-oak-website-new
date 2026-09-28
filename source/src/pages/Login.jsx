import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { useShop } from '../context/ShopContext';
import { Lock, User, ArrowRight } from 'lucide-react';

export const Login = () => {
  const navigate = useNavigate();
  const { addNotification } = useShop();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    addNotification('Signed in successfully as Private Client.', 'success');
    navigate('/shop');
  };

  const autofillDemo = () => {
    setEmail('victoria.sterling@manhattan.com');
    setPassword('AtelierSecret2026');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      <Breadcrumb items={[{ label: 'Client Sign In' }]} />

      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-sand-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-gold-700 block">
            Aura & Oak Atelier
          </span>
          <h1 className="font-serif text-3xl text-onyx-950 font-normal">
            Private Client Sign In
          </h1>
          <p className="text-xs text-onyx-500 font-light">
            Access your order history, custom specs, and VIP concierge portal.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="victoria@sterling.com"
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-onyx-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-gold-600 rounded" />
              <span>Remember this device</span>
            </label>
            <a href="#" className="text-gold-700 font-semibold hover:underline">Forgot password?</a>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-onyx-950 hover:bg-gold-600 text-sand-50 text-xs font-semibold uppercase tracking-widest rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <span>Sign In to Account</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <button
          onClick={autofillDemo}
          className="w-full py-2 bg-sand-100 hover:bg-sand-200 text-onyx-800 text-[11px] font-semibold uppercase tracking-wider rounded-xl transition-colors"
        >
          Auto-fill Demo Credentials
        </button>

        <div className="pt-4 border-t border-sand-100 text-center text-xs text-onyx-500">
          New to AURA & OAK?{' '}
          <Link to="/register" className="text-gold-700 font-semibold uppercase tracking-wider hover:underline">
            Register Account
          </Link>
        </div>
      </div>
    </div>
  );
};
