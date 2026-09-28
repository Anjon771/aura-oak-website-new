import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Clock, Award, Instagram, Facebook, Twitter, Linkedin, ArrowRight, CheckCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { addNotification } = useShop();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      addNotification('Thank you for subscribing to the AURA & OAK Atelier Gazette.', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="bg-onyx-950 text-sand-100 border-t border-gold-500/15 relative grain-texture">
      {/* Brand Value Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 border-b border-white/[0.06]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center sm:text-left">
          {[
            { icon: Truck, title: 'White-Glove Delivery', desc: 'Worldwide insured freight, room-of-choice placement, and eco-packaging removal.' },
            { icon: Award, title: 'Master Craftsmanship', desc: 'Hand-carved in Tuscany & Copenhagen by third-generation master artisans.' },
            { icon: ShieldCheck, title: '15-Year Warranty', desc: 'Uncompromising durability backed by our structural guarantee on hardwood frames.' },
            { icon: Clock, title: 'Concierge Service', desc: 'Dedicated interior design advisors available 7 days a week for bespoke requests.' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 group">
              <div className="p-3 bg-white/[0.04] text-gold-400 rounded-xl shrink-0 group-hover:bg-gold-500/10 transition-colors duration-300">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-normal text-sand-50 mb-1">{item.title}</h4>
                <p className="text-[10px] text-onyx-400 leading-relaxed font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl tracking-[0.18em] text-sand-50 uppercase font-normal">Aura & Oak</span>
              <span className="block text-[7.5px] uppercase tracking-[0.45em] text-gold-400/70 font-medium -mt-0.5">Atelier & Fine Furniture</span>
            </Link>
            <p className="text-[10px] text-onyx-400 leading-relaxed max-w-sm font-light">Creating quiet sanctuaries through architectural proportions, organic natural materials, and timeless Scandinavian & Italian design heritage.</p>

            <div className="pt-1">
              <h5 className="text-[9px] font-bold uppercase tracking-[0.25em] text-sand-200 mb-3">Join the Private Collector Gazette</h5>
              {subscribed ? (
                <div className="flex items-center gap-2 text-[10px] text-gold-400 bg-gold-500/[0.08] p-3 rounded-xl border border-gold-500/15">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Welcome to the AURA & OAK inner circle.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input type="email" required placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-white/[0.04] text-sand-100 border border-white/[0.08] rounded-xl px-4 py-2.5 text-[11px] focus:outline-none focus:border-gold-500/40 flex-grow placeholder:text-onyx-500 transition-colors" />
                  <button type="submit" className="px-5 py-2.5 bg-gold-600 hover:bg-gold-500 text-white rounded-xl text-[10px] font-bold uppercase tracking-[0.15em] transition-colors flex items-center gap-1.5 shrink-0">
                    <span>Join</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Link Columns */}
          {[
            { title: 'Collections', links: [['Living Room', '/shop'], ['Marble & Walnut Dining', '/shop'], ['Bedroom Suites', '/shop'], ['Executive Desks', '/shop'], ['Lighting Sculptures', '/shop'], ['Outdoor Sanctuaries', '/shop']] },
            { title: 'Client Experience', links: [['Private Appointments', '/about'], ['White-Glove Delivery', '/about'], ['Care & Maintenance', '/contact'], ['Material Swatches', '/contact'], ['Trade Program', '/about'], ['Sustainability', '/about']] },
            { title: 'Showrooms', links: [] },
          ].map((col, i) => (
            <div key={i}>
              <h5 className="text-[9px] font-bold uppercase tracking-[0.25em] text-gold-400/80 mb-4">{col.title}</h5>
              {col.links.length > 0 ? (
                <ul className="space-y-2 text-[10px] text-onyx-400">
                  {col.links.map(([label, to], j) => (
                    <li key={j}><Link to={to} className="hover:text-sand-100 transition-colors duration-200">{label}</Link></li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-3 text-[10px] text-onyx-400">
                  <div>
                    <strong className="block text-sand-200 text-[10px]">New York Flagship</strong>
                    <span>485 Madison Avenue, 12th Fl</span>
                  </div>
                  <div>
                    <strong className="block text-sand-200 text-[10px]">Copenhagen Atelier</strong>
                    <span>Bredgade 34, 1260 København</span>
                  </div>
                  <div className="pt-1">
                    <a href="tel:+18005558899" className="text-gold-400 hover:text-gold-300 transition-colors text-[10px] font-semibold">+1 (800) 555-AURA</a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between text-[9px] text-onyx-500 gap-4">
        <p>&copy; 2026 AURA & OAK Atelier Inc. All rights reserved.</p>
        <div className="flex items-center gap-5">
          {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
            <a key={i} href="#" className="hover:text-gold-400 transition-colors duration-300"><Icon className="w-3.5 h-3.5" /></a>
          ))}
        </div>
      </div>
    </footer>
  );
};
