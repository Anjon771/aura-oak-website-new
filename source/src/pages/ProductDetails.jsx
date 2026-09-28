import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';
import { Star, Heart, ShoppingBag, Truck, ShieldCheck, Award, ChevronDown, Check, Sparkles } from 'lucide-react';

export const ProductDetails = () => {
  const { slug } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const product = products.find(p => p.slug === slug) || products[0];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');

  const isWished = isInWishlist(product.id);
  const relatedProducts = products.filter(p => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      <Breadcrumb
        items={[
          { label: 'Shop', link: '/shop' },
          { label: product.category, link: `/shop?category=${product.categorySlug}` },
          { label: product.name }
        ]}
      />

      {/* Main Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Gallery Column */}
        <div className="space-y-4">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-sand-100 border border-sand-200 shadow-md group relative">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 px-3.5 py-1 bg-onyx-900 text-sand-50 text-[10px] font-semibold tracking-widest uppercase rounded-full shadow-md">
                New Atelier
              </span>
            )}
          </div>

          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                  selectedImage === idx ? 'border-gold-600 shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Information Column */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs text-onyx-500 uppercase tracking-widest mb-2 font-medium">
              <span>{product.category}</span>
              <span className="text-gold-700">SKU: {product.sku}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl text-onyx-950 font-normal leading-tight mb-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-4">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-onyx-900">
                  ${product.price.toLocaleString()}
                </span>
                {product.oldPrice && (
                  <span className="text-base text-onyx-400 line-through">
                    ${product.oldPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 text-gold-600 font-semibold pl-4 border-l border-sand-300">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm">{product.rating}</span>
                <span className="text-xs text-onyx-400">({product.reviewsCount} reviews)</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-onyx-700 leading-relaxed font-light">
            {product.fullDescription}
          </p>

          {/* Color Finish Swatches */}
          {product.colors && (
            <div className="space-y-2 pt-2">
              <label className="block text-xs uppercase tracking-widest font-semibold text-onyx-800">
                Select Finish: <span className="text-gold-700 font-bold">{selectedColor.name}</span>
              </label>
              <div className="flex items-center gap-3">
                {product.colors.map((c, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(c)}
                    title={c.name}
                    className={`w-9 h-9 rounded-full border-2 p-0.5 transition-all ${
                      selectedColor.name === c.name ? 'border-gold-600 scale-110 shadow-md' : 'border-transparent hover:scale-105'
                    }`}
                  >
                    <span className="block w-full h-full rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & CTA Buttons */}
          <div className="pt-4 space-y-4">
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center border border-sand-300 rounded-xl bg-white p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-onyx-700 hover:text-gold-600 font-semibold"
                >
                  -
                </button>
                <span className="px-5 py-2 text-sm font-semibold text-onyx-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-onyx-700 hover:text-gold-600 font-semibold"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => addToCart(product, selectedColor, quantity)}
                className="flex-1 py-4 px-8 bg-onyx-950 text-sand-50 hover:bg-gold-600 transition-colors font-semibold uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-2 shadow-xl"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag — ${(product.price * quantity).toLocaleString()}</span>
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-4 rounded-xl border transition-colors ${
                  isWished ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white text-onyx-800 border-sand-300 hover:border-gold-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWished ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Service Guarantee Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 text-xs text-onyx-600 border-t border-sand-200">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-gold-600" />
                <span>White-Glove Insured Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-600" />
                <span>15-Year Structural Guarantee</span>
              </div>
            </div>
          </div>

          {/* Accordions */}
          <div className="pt-6 border-t border-sand-200 space-y-3">
            <div className="bg-white rounded-xl border border-sand-200 overflow-hidden">
              <button
                onClick={() => setActiveTab(activeTab === 'specs' ? '' : 'specs')}
                className="w-full p-4 text-left font-serif text-base text-onyx-900 font-medium flex items-center justify-between"
              >
                <span>Specifications & Dimensions</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${activeTab === 'specs' ? 'rotate-180' : ''}`} />
              </button>
              {activeTab === 'specs' && (
                <div className="p-4 pt-0 text-xs text-onyx-600 space-y-2 border-t border-sand-100">
                  <p><strong>Dimensions:</strong> {product.dimensions}</p>
                  <p><strong>Primary Materials:</strong> {product.materials.join(', ')}</p>
                  {product.specifications && Object.entries(product.specifications).map(([k, v]) => (
                    <p key={k}><strong>{k}:</strong> {v}</p>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl border border-sand-200 overflow-hidden">
              <button
                onClick={() => setActiveTab(activeTab === 'features' ? '' : 'features')}
                className="w-full p-4 text-left font-serif text-base text-onyx-900 font-medium flex items-center justify-between"
              >
                <span>Craftsmanship & Features</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${activeTab === 'features' ? 'rotate-180' : ''}`} />
              </button>
              {activeTab === 'features' && (
                <div className="p-4 pt-0 text-xs text-onyx-600 space-y-2 border-t border-sand-100">
                  <ul className="list-disc pl-4 space-y-1">
                    {product.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="pt-12 border-t border-sand-200 space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold-700 block mb-1">
              Harmonious Pairings
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-onyx-950 font-normal">
              Complete the Atelier Look
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
