import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { Breadcrumb } from '../components/Breadcrumb';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Categories = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <Breadcrumb items={[{ label: 'Categories' }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold-700 block">
          Architectural Realms
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-onyx-950 font-normal">
          Explore Our Furniture Categories
        </h1>
        <p className="text-xs sm:text-sm text-onyx-600 font-light leading-relaxed">
          From living room lounge seating to sculpted marble dining tables and outdoor sanctuaries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="group bg-white rounded-3xl overflow-hidden border border-sand-200 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row"
          >
            <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden relative">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
            </div>

            <div className="w-full md:w-1/2 p-8 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-gold-700 block mb-1">
                  {cat.itemCount} Unique Pieces
                </span>
                <h3 className="font-serif text-2xl text-onyx-900 font-normal mb-2">
                  {cat.name}
                </h3>
                <p className="text-xs text-onyx-600 leading-relaxed font-light">
                  {cat.description}
                </p>
              </div>

              <Link
                to={`/shop?category=${cat.slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-onyx-900 hover:text-gold-700 transition-colors pt-2 border-t border-sand-100"
              >
                <span>Browse {cat.name}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
