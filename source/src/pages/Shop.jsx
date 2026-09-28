import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumb } from '../components/Breadcrumb';
import { SlidersHorizontal, Grid, List, Sparkles } from 'lucide-react';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategoryParam = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(selectedCategoryParam);
  const [sortBy, setSortBy] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(8000);
  const [isListView, setIsListView] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = selectedCategory === 'all' || p.categorySlug === selectedCategory;
      const matchPrice = p.price <= maxPrice;
      return matchCategory && matchPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });
  }, [selectedCategory, maxPrice, sortBy]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <Breadcrumb items={[{ label: 'Shop Atelier Catalog' }]} />

      {/* Banner Header */}
      <div className="bg-onyx-950 text-sand-50 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl border border-gold-500/20">
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-400 font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Masterwork Catalogue</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
            The Complete Atelier Furniture Collection
          </h1>
          <p className="text-xs sm:text-sm text-sand-200/80 font-light leading-relaxed">
            Discover architectural seating, sculpted marble dining tables, hand-loomed rugs, and ambient illumination crafted in Europe.
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-sand-300">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-onyx-900 text-sand-50 shadow-md'
                : 'bg-white text-onyx-700 hover:bg-sand-200 border border-sand-300'
            }`}
          >
            All Pieces ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shrink-0 ${
                selectedCategory === cat.slug
                  ? 'bg-onyx-900 text-sand-50 shadow-md'
                  : 'bg-white text-onyx-700 hover:bg-sand-200 border border-sand-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort & Controls */}
        <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-onyx-700">
            <SlidersHorizontal className="w-4 h-4 text-gold-600" />
            <span className="hidden sm:inline">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-sand-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gold-500 font-medium"
            >
              <option value="featured">Featured Order</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Customer Rating</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>

          <div className="hidden sm:flex items-center bg-white border border-sand-300 rounded-lg p-0.5">
            <button
              onClick={() => setIsListView(false)}
              className={`p-1.5 rounded transition-colors ${!isListView ? 'bg-sand-200 text-onyx-900' : 'text-onyx-400'}`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsListView(true)}
              className={`p-1.5 rounded transition-colors ${isListView ? 'bg-sand-200 text-onyx-900' : 'text-onyx-400'}`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Price Filter */}
        <div className="bg-white p-6 rounded-2xl border border-sand-200 h-fit space-y-6">
          <div>
            <h3 className="font-serif text-lg font-medium text-onyx-900 mb-4 pb-2 border-b border-sand-200">
              Filter by Price
            </h3>
            <div className="space-y-3">
              <input
                type="range"
                min="1000"
                max="8000"
                step="250"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-gold-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs font-semibold text-onyx-700">
                <span>$1,000</span>
                <span className="text-gold-700 font-bold">${maxPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium text-onyx-900 mb-4 pb-2 border-b border-sand-200">
              Material Provenance
            </h3>
            <div className="space-y-2 text-xs text-onyx-600">
              <label className="flex items-center gap-2 cursor-pointer hover:text-gold-700">
                <input type="checkbox" defaultChecked className="accent-gold-600" />
                <span>Calacatta & Nero Marble</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gold-700">
                <input type="checkbox" defaultChecked className="accent-gold-600" />
                <span>Italian Bouclé & Alpaca</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gold-700">
                <input type="checkbox" defaultChecked className="accent-gold-600" />
                <span>Smoked European Walnut</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gold-700">
                <input type="checkbox" defaultChecked className="accent-gold-600" />
                <span>Unlacquered Brass</span>
              </label>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedCategory('all');
              setMaxPrice(8000);
            }}
            className="w-full py-2.5 bg-sand-100 hover:bg-sand-200 text-onyx-800 text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors"
          >
            Reset Filters
          </button>
        </div>

        {/* Product Display Area */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-sand-200 space-y-3">
              <h3 className="font-serif text-xl text-onyx-900">No matching creations found</h3>
              <p className="text-xs text-onyx-500">Try adjusting your price threshold or category filter.</p>
            </div>
          ) : (
            <div className={isListView ? "space-y-6" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
