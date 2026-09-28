import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { testimonials } from '../data/blogs';
import { ProductCard } from '../components/ProductCard';
import { RevealSection } from '../components/RevealSection';
import { FloatingElements } from '../components/FloatingElements';
import { PremiumDivider } from '../components/PremiumDivider';
import { CounterAnimation } from '../components/CounterAnimation';
import { MagneticButton } from '../components/MagneticButton';
import { ArrowRight, Sparkles, ShieldCheck, Award, Star, Clock, ChevronRight, Eye } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Home = () => {
  const { setQuickViewProduct } = useShop();
  const featuredProducts = products.filter(p => p.isFeatured);
  const bestSellers = products.filter(p => p.isBestSeller);
  const flashSaleProduct = products.find(p => p.isFlashSale) || products[1];

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-0">
      
      {/* LUXURY HERO SECTION */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center bg-onyx-950 overflow-hidden">
        {/* Grain texture overlay */}
        <div className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")' }} />

        {/* Parallax Background Image */}
        <motion.div className="absolute inset-0 z-0" style={{ y: heroImageY }}>
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" alt="Luxury Interior" className="w-full h-[130%] object-cover opacity-30 scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx-950 via-onyx-950/70 to-onyx-950/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-onyx-950/50 to-transparent" />
        </motion.div>

        <FloatingElements />

        {/* Hero Content */}
        <motion.div style={{ y: heroTextY, opacity: heroOpacity }} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-gold-400 text-[11px] font-semibold uppercase tracking-[0.3em] mb-8 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2026 Atelier Collection</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }} className="font-serif text-4xl sm:text-6xl md:text-8xl font-normal leading-[1.05] text-sand-50 tracking-tight mb-6">
            Sculpting Space Into{' '}
            <br className="hidden md:inline" />
            <span className="italic font-light bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 bg-clip-text text-transparent">Timeless Sanctuaries</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="text-sm sm:text-base md:text-lg text-sand-200/70 font-light max-w-2xl mx-auto leading-relaxed mb-10">
            Hand-carved Italian marble, organic wool bouclé, and smoked European oak. Designed for architectural distinction and generational endurance.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <MagneticButton className="w-full sm:w-auto px-10 py-4 bg-gold-600 hover:bg-gold-500 text-white font-semibold text-xs uppercase tracking-[0.25em] rounded-full transition-all duration-300 shadow-[0_0_40px_rgba(197,168,128,0.3)] hover:shadow-[0_0_60px_rgba(197,168,128,0.5)] flex items-center justify-center gap-2 group">
              <Link to="/shop" className="flex items-center gap-2">
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </MagneticButton>
            <Link to="/about" className="w-full sm:w-auto px-10 py-4 bg-white/5 hover:bg-white/10 text-sand-100 font-semibold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300 backdrop-blur-md border border-white/10 hover:border-white/20">
              Our Craftsmanship
            </Link>
          </motion.div>

          {/* Animated Stats */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto border-t border-white/10 pt-10">
            <div><span className="block font-serif text-3xl md:text-4xl text-gold-400 font-medium"><CounterAnimation target={35} suffix="+" /></span><span className="text-[10px] uppercase tracking-widest text-sand-300">Master Artisans</span></div>
            <div><span className="block font-serif text-3xl md:text-4xl text-gold-400 font-medium"><CounterAnimation target={100} suffix="%" /></span><span className="text-[10px] uppercase tracking-widest text-sand-300">FSC Hardwood</span></div>
            <div><span className="block font-serif text-3xl md:text-4xl text-gold-400 font-medium"><CounterAnimation target={15} suffix="-Year" /></span><span className="text-[10px] uppercase tracking-widest text-sand-300">Structural Warranty</span></div>
            <div><span className="block font-serif text-3xl md:text-4xl text-gold-400 font-medium">Global</span><span className="text-[10px] uppercase tracking-widest text-sand-300">White-Glove Delivery</span></div>
          </motion.div>
        </motion.div>

        {/* Mouse scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-[9px] uppercase tracking-[0.3em] text-sand-400">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }} className="w-5 h-8 border border-sand-400/40 rounded-full flex items-start justify-center pt-1.5">
            <div className="w-1 h-1.5 bg-gold-400 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* CATEGORIES GRID */}
      <section className="py-24 md:py-32 bg-sand-50 relative">
        <FloatingElements />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold-600 block mb-2">Curated Spaces</span>
                <h2 className="font-serif text-3xl md:text-5xl text-onyx-950 font-normal leading-tight">Explore Atelier Categories</h2>
              </div>
              <Link to="/categories" className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-onyx-900 hover:text-gold-700 transition-colors group">
                <span>View All</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <RevealSection key={cat.id} delay={idx * 0.1}>
                <Link to={`/shop?category=${cat.slug}`} className="group relative h-[420px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-700 block">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx-950/90 via-onyx-950/40 to-transparent" />
                  <div className="absolute inset-0 bg-gold-600/0 group-hover:bg-gold-600/10 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400 mb-2 block">{cat.itemCount} Creations</span>
                    <h3 className="font-serif text-2xl font-normal text-white mb-1">{cat.name}</h3>
                    <p className="text-xs text-sand-200/70 font-light line-clamp-2 mb-4">{cat.subtitle}</p>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 group-hover:text-gold-200 transition-all">
                      <span>Explore Atelier</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 md:py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold-600 block mb-2">Masterpieces</span>
              <h2 className="font-serif text-3xl md:text-5xl text-onyx-950 font-normal mb-4">Featured Creations</h2>
              <PremiumDivider className="mb-4" />
              <p className="text-xs sm:text-sm text-onyx-500 font-light leading-relaxed">Handcrafted with meticulous precision. Each piece reflects architectural balance and superior craftsmanship.</p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p, idx) => (
              <RevealSection key={p.id} delay={idx * 0.1}>
                <ProductCard product={p} />
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FLASH SALE */}
      <section className="py-24 md:py-32 bg-sand-50 relative">
        <FloatingElements />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="bg-onyx-950 text-sand-50 rounded-3xl p-8 md:p-16 relative overflow-hidden border border-gold-500/20 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
              {/* Grain texture */}
              <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")' }} />

              <div className="space-y-6 max-w-xl text-center lg:text-left z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 text-gold-400 text-[10px] font-semibold uppercase tracking-[0.3em] border border-gold-500/20">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Limited Flash Event</span>
                </div>

                <h2 className="font-serif text-3xl md:text-5xl font-normal leading-tight">
                  The Vanguard Calacatta<br />
                  <span className="italic bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">Marble Collection</span>
                </h2>

                <p className="text-sm text-sand-200/60 font-light leading-relaxed">
                  Harvested directly from Tuscan quarries. Enjoy 15% off this week only with complimentary white-glove setup.
                </p>

                <div className="flex items-center justify-center lg:justify-start gap-3">
                  {[timeLeft.hours, timeLeft.minutes, timeLeft.seconds].map((val, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <span className="text-2xl font-serif text-gold-500/60">:</span>}
                      <div className="bg-white/5 backdrop-blur-md px-4 py-3 rounded-xl text-center border border-white/10 min-w-[72px]">
                        <span className="block font-serif text-2xl text-gold-400 font-bold">{String(val).padStart(2, '0')}</span>
                        <span className="text-[9px] uppercase tracking-widest text-sand-400">{['Hours', 'Mins', 'Secs'][i]}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <MagneticButton className="px-8 py-3.5 bg-gold-600 hover:bg-gold-500 text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_30px_rgba(197,168,128,0.3)] hover:shadow-[0_0_50px_rgba(197,168,128,0.5)]">
                    <Link to={`/product/${flashSaleProduct.slug}`} className="flex items-center gap-2">
                      Claim Flash Offer (${flashSaleProduct.price.toLocaleString()})
                    </Link>
                  </MagneticButton>
                  <button onClick={() => setQuickViewProduct(flashSaleProduct)} className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-sand-200 font-semibold text-xs uppercase tracking-wider rounded-xl transition-all border border-white/10 flex items-center justify-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    <span>Quick View</span>
                  </button>
                </div>
              </div>

              <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 z-10">
                <img src={flashSaleProduct.images[0]} alt={flashSaleProduct.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="py-24 md:py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold-600 block mb-2">Collector Favorites</span>
                <h2 className="font-serif text-3xl md:text-5xl text-onyx-950 font-normal">Most Coveted Best Sellers</h2>
              </div>
              <Link to="/shop" className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-onyx-900 hover:text-gold-700 transition-colors group">
                <span>Browse Full Catalog</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestSellers.slice(0, 3).map((p, idx) => (
              <RevealSection key={p.id} delay={idx * 0.15}>
                <ProductCard product={p} />
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 md:py-32 bg-sand-100 border-y border-sand-200 relative">
        <FloatingElements />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold-600 block mb-2">Uncompromising Standards</span>
              <h2 className="font-serif text-3xl md:text-5xl text-onyx-950 font-normal mb-4">The AURA & OAK Distinction</h2>
              <PremiumDivider className="mb-4" />
              <p className="text-xs sm:text-sm text-onyx-500 font-light">We bridge European heritage joinery with forward-thinking sustainable design.</p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Artisanal Purity', desc: 'Handcrafted using traditional mortise-and-tenon dovetail joinery. No mass-market synthetic composites or cheap veneers.' },
              { icon: ShieldCheck, title: 'Sustainable Provenance', desc: 'Every log harvested from certified sustainable forests. We plant three trees for every piece created.' },
              { icon: Sparkles, title: 'Bespoke Customization', desc: 'Over 120 Italian wool, leather, and marble finishes. Tailored to your exact architectural dimensions.' }
            ].map((item, idx) => (
              <RevealSection key={idx} delay={idx * 0.15}>
                <div className="bg-white p-10 rounded-2xl border border-sand-200 shadow-sm text-center space-y-5 hover:shadow-luxury hover:border-gold-500/20 transition-all duration-500 group h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-gold-500/10 to-gold-500/5 text-gold-700 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-sm">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-xl font-normal text-onyx-900">{item.title}</h3>
                  <p className="text-xs text-onyx-500 leading-relaxed font-light">{item.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32 bg-onyx-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold-400 block mb-2">Endorsements</span>
              <h2 className="font-serif text-3xl md:text-5xl text-sand-50 font-normal">Voices of Collectors & Architects</h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <RevealSection key={t.id} delay={idx * 0.15}>
                <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6 hover:border-gold-500/20 transition-all duration-500 h-full">
                  <div className="space-y-4">
                    <div className="flex text-gold-400 gap-1">{[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
                    <p className="text-xs sm:text-sm text-sand-200/80 italic font-serif leading-relaxed">"{t.quote}"</p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full object-cover ring-2 ring-gold-500/30" />
                    <div>
                      <h4 className="text-xs font-semibold text-sand-100">{t.author}</h4>
                      <p className="text-[10px] text-sand-400">{t.role} — {t.location}</p>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM GALLERY */}
      <section className="py-24 md:py-32 bg-sand-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <span className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold-600 block mb-2">@AuraAndOakAtelier</span>
              <h2 className="font-serif text-2xl md:text-4xl text-onyx-950 font-normal">Curated Spaces on Instagram</h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop"
            ].map((img, idx) => (
              <RevealSection key={idx} delay={idx * 0.1}>
                <div className="group relative aspect-square rounded-2xl overflow-hidden bg-sand-200 shadow-sm hover:shadow-xl transition-all duration-500">
                  <img src={img} alt="Instagram" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-onyx-950/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <span className="text-xs font-semibold uppercase tracking-widest text-white border-b-2 border-gold-400 pb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">View Post</span>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
