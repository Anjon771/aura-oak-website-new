import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { categories } from '../data/categories';
import { motion, AnimatePresence } from 'framer-motion';

export const Header = () => {
  const { cartCount, wishlist, setIsCartOpen, isSearchOpen, setIsSearchOpen, products, searchQuery, setSearchQuery } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setIsSearchOpen(false); }, [location]);

  const filteredProducts = searchQuery.trim() ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())) : [];

  return (
    <>
      {/* Announcement Bar */}
      <motion.div
        initial={{ y: -40 }}
        animate={{ y: 0 }}
        className="bg-onyx-950 text-sand-200 text-[9px] uppercase tracking-[0.25em] py-2.5 px-4 text-center font-medium border-b border-gold-500/15 flex items-center justify-center gap-2"
      >
        <Sparkles className="w-3 h-3 text-gold-400 animate-pulse" />
        <span>Complimentary White-Glove Delivery on Orders Over $3,000</span>
        <span className="hidden sm:inline text-gold-400 font-bold ml-2">Code: AURA2026</span>
      </motion.div>

      {/* Floating Glassmorphism Navbar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`sticky top-0 z-40 transition-all duration-700 ${
          scrolled
            ? 'bg-sand-50/60 backdrop-blur-2xl saturate-[180%] shadow-[0_1px_60px_rgba(0,0,0,0.04)] border-b border-sand-200/50 py-2'
            : 'bg-sand-50/0 backdrop-blur-none border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-onyx-800 hover:text-gold-600 transition-colors">
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center lg:items-start group">
            <span className="font-serif text-2xl sm:text-[1.75rem] tracking-[0.18em] text-onyx-950 font-normal uppercase group-hover:text-gold-700 transition-colors duration-500">Aura & Oak</span>
            <span className="text-[7.5px] uppercase tracking-[0.45em] text-gold-600/80 font-medium -mt-0.5 group-hover:text-gold-700 transition-colors duration-500">Atelier & Fine Furniture</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-9 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-onyx-700">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop', hasDropdown: true },
              { to: '/categories', label: 'Categories' },
              { to: '/about', label: 'About' },
              { to: '/blog', label: 'Journal' },
              { to: '/contact', label: 'Contact' },
            ].map(item => (
              <div key={item.label} className="relative group py-1">
                <Link to={item.to} className="hover:text-gold-600 transition-colors duration-300 flex items-center gap-1">
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown className="w-3 h-3 text-gold-500/60 group-hover:text-gold-600 transition-colors" />}
                </Link>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-gold-500 to-gold-300 group-hover:w-full transition-all duration-500 ease-out" />
                {item.hasDropdown && (
                  <div className="absolute top-full left-0 w-52 bg-white/95 backdrop-blur-2xl border border-sand-200/60 rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <Link to="/shop" className="block px-4 py-2 text-[10.5px] font-semibold text-onyx-900 hover:bg-sand-100 hover:text-gold-600 rounded-lg mx-1 transition-colors">All Collections</Link>
                    <div className="my-1 border-t border-sand-100" />
                    {categories.map(c => <Link key={c.id} to="/categories" className="block px-4 py-1.5 text-[10px] text-onyx-500 hover:bg-sand-100 hover:text-gold-600 rounded-lg mx-1 transition-colors">{c.name}</Link>)}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button onClick={() => setIsSearchOpen(true)} className="p-2.5 text-onyx-700 hover:text-gold-600 transition-colors duration-300 rounded-full hover:bg-gold-500/5">
              <Search className="w-[18px] h-[18px]" />
            </button>
            <Link to="/wishlist" className="p-2.5 text-onyx-700 hover:text-gold-600 transition-colors duration-300 relative rounded-full hover:bg-gold-500/5">
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && <span className="absolute top-1 right-1 w-[15px] h-[15px] bg-gold-600 text-white rounded-full text-[8px] font-bold flex items-center justify-center shadow-sm">{wishlist.length}</span>}
            </Link>
            <button onClick={() => setIsCartOpen(true)} className="p-2.5 text-onyx-700 hover:text-gold-600 transition-colors duration-300 relative rounded-full hover:bg-gold-500/5">
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && <span className="absolute top-1 right-1 w-[15px] h-[15px] bg-onyx-950 text-sand-50 rounded-full text-[8px] font-bold flex items-center justify-center shadow-sm">{cartCount}</span>}
            </button>
            <Link to="/login" className="hidden sm:flex p-2.5 text-onyx-700 hover:text-gold-600 transition-colors duration-300 rounded-full hover:bg-gold-500/5">
              <User className="w-[18px] h-[18px]" />
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
            <div onClick={() => setIsSearchOpen(false)} className="fixed inset-0 bg-onyx-950/60 backdrop-blur-xl" />
            <motion.div initial={{ opacity: 0, y: -30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -30, scale: 0.96 }} transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }} className="relative bg-white/95 backdrop-blur-2xl rounded-2xl max-w-2xl w-full p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.2)] z-10 border border-sand-200/40">
              <div className="flex items-center gap-3 pb-4 border-b border-sand-100">
                <Search className="w-5 h-5 text-gold-500 shrink-0" />
                <input type="text" placeholder="Search luxury furniture..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} autoFocus className="w-full text-base font-serif text-onyx-900 placeholder:text-onyx-300 focus:outline-none bg-transparent" />
                <button onClick={() => setIsSearchOpen(false)} className="p-2 text-onyx-400 hover:text-onyx-900 transition-colors"><X className="w-5 h-5" /></button>
              </div>
              <div className="mt-4 max-h-80 overflow-y-auto space-y-1.5">
                {searchQuery.trim() === '' ? (
                  <p className="text-[10px] text-onyx-300 uppercase tracking-[0.3em] py-8 text-center">Type to discover atelier creations</p>
                ) : filteredProducts.length === 0 ? (
                  <p className="text-center py-8 text-onyx-400 text-sm">No pieces matching "{searchQuery}"</p>
                ) : filteredProducts.map(p => (
                  <Link key={p.id} to={`/product/${p.slug}`} onClick={() => setIsSearchOpen(false)} className="flex items-center gap-4 p-3 hover:bg-sand-100/80 rounded-xl transition-all duration-200 group">
                    <img src={p.images[0]} alt={p.name} className="w-11 h-11 object-cover rounded-lg bg-sand-200" />
                    <div className="flex-grow min-w-0">
                      <h4 className="font-serif text-sm font-medium text-onyx-900 group-hover:text-gold-600 transition-colors truncate">{p.name}</h4>
                      <p className="text-[10px] text-onyx-400">{p.category}</p>
                    </div>
                    <span className="font-semibold text-sm text-onyx-800 shrink-0">${p.price.toLocaleString()}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-onyx-950/50 backdrop-blur-md" />
            <motion.div initial={{ x: -320 }} animate={{ x: 0 }} exit={{ x: -320 }} transition={{ type: 'spring', damping: 28, stiffness: 220 }} className="fixed inset-y-0 left-0 w-[300px] bg-sand-50 shadow-[20px_0_60px_-15px_rgba(0,0,0,0.15)] p-6 flex flex-col justify-between z-10 border-r border-sand-200/50">
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-sand-200/50">
                  <div>
                    <span className="font-serif text-lg font-normal uppercase text-onyx-900 tracking-[0.15em]">Aura & Oak</span>
                    <span className="block text-[7px] uppercase tracking-[0.4em] text-gold-600/70 font-medium">Atelier</span>
                  </div>
                  <button onClick={() => setMobileOpen(false)} className="p-2 text-onyx-400 hover:text-onyx-900 transition-colors"><X className="w-5 h-5" /></button>
                </div>
                <nav className="mt-6 space-y-0.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-onyx-700">
                  {[['/', 'Home'], ['/shop', 'Shop All'], ['/categories', 'Categories'], ['/about', 'About'], ['/blog', 'Journal'], ['/contact', 'Contact'], ['/login', 'Account']].map(([to, label]) => (
                    <Link key={to} to={to} className="block py-3 hover:text-gold-600 border-b border-sand-200/30 transition-colors duration-300">{label}</Link>
                  ))}
                </nav>
              </div>
              <div className="pt-6 border-t border-sand-200/50 text-center">
                <p className="text-[9px] text-onyx-400 mb-1 uppercase tracking-[0.2em]">Private Appointments</p>
                <a href="tel:+18005558899" className="text-xs font-semibold text-gold-700 hover:text-gold-800 transition-colors">+1 (800) 555-AURA</a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
