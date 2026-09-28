import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Award, ShieldCheck, Sparkles, Trees, HeartHandshake } from 'lucide-react';

export const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      <Breadcrumb items={[{ label: 'About Atelier' }]} />

      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold-700 block">
          Since 1988 — Copenhagen & Tuscany
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-onyx-950 font-normal leading-tight">
          The Poetry of Fine Timber & Natural Stone
        </h1>
        <p className="text-sm sm:text-base text-onyx-600 font-light leading-relaxed">
          AURA & OAK was founded on a simple thesis: living spaces should be calm sanctuaries built with natural materials that gain beauty through age and quiet daily ritual.
        </p>
      </div>

      {/* Main Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-sand-200">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop"
            alt="Atelier Workshop"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-gold-700">
            Heritage & Joinery
          </span>
          <h2 className="font-serif text-3xl font-normal text-onyx-900 leading-snug">
            Where Scandinavian Minimalism Meets Italian Craftsmanship
          </h2>
          <p className="text-xs sm:text-sm text-onyx-600 leading-relaxed font-light">
            Every piece in our collection is conceived in our Copenhagen design studio and brought to life in small, family-owned workshops across Northern Italy and Scandinavia.
          </p>
          <p className="text-xs sm:text-sm text-onyx-600 leading-relaxed font-light">
            We work exclusively with solid FSC-certified beech, smoked white oak, Spanish alabaster, and hand-selected Tuscan marble monoliths.
          </p>

          <div className="pt-4 grid grid-cols-2 gap-4 border-t border-sand-200">
            <div>
              <strong className="font-serif text-2xl text-gold-700 block">38+ Years</strong>
              <span className="text-xs text-onyx-500">Unbroken Artisan Lineage</span>
            </div>
            <div>
              <strong className="font-serif text-2xl text-gold-700 block">100% Organic</strong>
              <span className="text-xs text-onyx-500">Zero Synthetic Compounds</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sustainable Commitment */}
      <div className="bg-onyx-950 text-sand-50 rounded-3xl p-10 md:p-16 border border-gold-500/20 text-center space-y-6">
        <Trees className="w-10 h-10 text-gold-400 mx-auto" />
        <h2 className="font-serif text-3xl md:text-4xl text-sand-50">
          Our Environmental Pledge
        </h2>
        <p className="text-xs sm:text-sm text-sand-200/80 max-w-2xl mx-auto font-light leading-relaxed">
          For every tree harvested for our solid hardwood frames, we plant three saplings in protected European forestry reserves. We prioritize non-toxic organic oil finishes and zero-plastic recyclable cotton packaging.
        </p>
      </div>

    </div>
  );
};
