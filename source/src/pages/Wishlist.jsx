import React from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumb } from '../components/Breadcrumb';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Wishlist = () => {
  const { wishlist } = useShop();
  const wishedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Saved Wishlist' }]} />

      <div className="flex items-center justify-between pb-6 border-b border-sand-300">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-onyx-950 font-normal">
            Your Private Curated Wishlist
          </h1>
          <p className="text-xs text-onyx-500 mt-1">
            {wishedProducts.length}Saved Atelier Creations
          </p>
        </div>

        <Link
          to="/shop"
          className="px-5 py-2.5 bg-onyx-950 text-sand-50 hover:bg-gold-600 text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors"
        >
          Explore Catalog
        </Link>
      </div>

      {wishedProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-sand-200 space-y-4 max-w-lg mx-auto my-12">
          <Heart className="w-12 h-12 text-gold-500/40 mx-auto" />
          <h2 className="font-serif text-2xl text-onyx-900">Your wishlist is empty</h2>
          <p className="text-xs text-onyx-500">Save your favorite furniture pieces to review before placing a white-glove order.</p>
          <Link
            to="/shop"
            className="inline-block px-8 py-3 bg-onyx-950 text-sand-50 hover:bg-gold-600 font-semibold text-xs uppercase tracking-widest rounded-xl transition-colors shadow-md"
          >
            Discover Creations
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
