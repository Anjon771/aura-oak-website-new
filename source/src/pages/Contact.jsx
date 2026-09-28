import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Contact = () => {
  const { addNotification } = useShop();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Bespoke Furniture Inquiry',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    addNotification('Your concierge message has been received. An advisor will contact you within 24 hours.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <Breadcrumb items={[{ label: 'Contact & Concierge' }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold-700 block">
          Private Client Advisory
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-onyx-950 font-normal">
          Connect With Our Atelier Advisors
        </h1>
        <p className="text-xs sm:text-sm text-onyx-600 font-light leading-relaxed">
          Whether inquiring about custom marble dimensions, material swatches, or trade commissions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-3xl border border-sand-200 shadow-md">
          <h2 className="font-serif text-2xl text-onyx-900 mb-6">Send an Inquiry</h2>

          {submitted ? (
            <div className="bg-gold-500/10 border border-gold-500/30 p-6 rounded-2xl text-center space-y-3">
              <CheckCircle className="w-10 h-10 text-gold-600 mx-auto" />
              <h3 className="font-serif text-xl text-onyx-900">Message Received</h3>
              <p className="text-xs text-onyx-600">
                Thank you, {formData.name}. Our senior design director will review your request and reply shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Lady Victoria Sterling"
                    className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="victoria@sterling.com"
                    className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
                  Inquiry Topic
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-2.5 text-xs text-onyx-900 focus:outline-none focus:border-gold-600 font-medium"
                >
                  <option value="Bespoke Furniture Inquiry">Bespoke Furniture Customization</option>
                  <option value="Material Swatch Order">Request Swatch Sample Kit</option>
                  <option value="Trade Architect Account">Trade & Architect Account</option>
                  <option value="White-Glove Delivery Status">Delivery Concierge</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-onyx-700 mb-1">
                  Your Message *
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your architectural project or custom dimensions..."
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl p-4 text-xs text-onyx-900 focus:outline-none focus:border-gold-600 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-onyx-950 text-sand-50 hover:bg-gold-600 transition-colors text-xs font-semibold uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>Submit Concierge Inquiry</span>
              </button>
            </form>
          )}
        </div>

        {/* Showrooms Info */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-md space-y-6">
            <h2 className="font-serif text-2xl text-onyx-900">Showrooms & Contact Details</h2>

            <div className="space-y-4 text-xs text-onyx-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-onyx-900 font-serif text-base">New York Atelier</strong>
                  <p>485 Madison Avenue, 12th Floor, Manhattan, NY 10022</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-onyx-900 font-serif text-base">Copenhagen Showroom</strong>
                  <p>Bredgade 34, 1260 København K, Denmark</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Phone className="w-5 h-5 text-gold-600 shrink-0" />
                <div>
                  <strong className="block text-onyx-900">Direct Telephone</strong>
                  <a href="tel:+18005558899" className="text-gold-700 font-semibold hover:underline">+1 (800) 555-AURA</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-600 shrink-0" />
                <div>
                  <strong className="block text-onyx-900">Concierge Email</strong>
                  <span>concierge@auraandoak.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
