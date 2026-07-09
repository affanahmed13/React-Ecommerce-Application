import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import ProductCard from '../components/ui/ProductCard';
import ThreeHero from '../components/ui/ThreeHero';
import { getFeatured, getNewArrivals, getCategories, getPromos, getStores } from '../api/endpoints';

function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedCard({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FloatingOrb({ className, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute rounded-full blur-[80px] pointer-events-none ${className}`}
    />
  );
}

const stats = [
  { label: 'Products', value: '10K+' },
  { label: 'Happy Customers', value: '50K+' },
  { label: 'Brands', value: '100+' },
];

function Counter({ value }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const numeric = parseInt(value.replace(/[K+]/g, '')) * (value.includes('K') ? 1000 : 1);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(numeric / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= numeric) { setCount(numeric); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, numeric]);

  const display = count >= 1000 ? `${Math.floor(count / 1000)}K+` : `${Math.floor(count)}+`;
  return <span ref={ref}>{display}</span>;
}

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [promos, setPromos] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promoIdx, setPromoIdx] = useState(0);
  const [search, setSearch] = useState('');

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.92]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featRes, newRes, catRes, promoRes, storeRes] = await Promise.all([
          getFeatured(), getNewArrivals(), getCategories(),
          getPromos().catch(() => ({ data: [] })),
          getStores().catch(() => ({ data: [] })),
        ]);
        setFeatured(featRes.data);
        setNewArrivals(newRes.data);
        setCategories(catRes.data.categories || catRes.data.data || catRes.data || []);
        setPromos(promoRes.data || []);
        setStores(storeRes.data || []);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (promos.length <= 1) return;
    const timer = setInterval(() => setPromoIdx(prev => (prev + 1) % promos.length), 5000);
    return () => clearInterval(timer);
  }, [promos.length]);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* ─────── PARALLAX HERO ─────── */}
      <motion.section style={{ y: heroY, opacity: heroOpacity, scale: heroScale }} className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        <ThreeHero />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1222]/80 via-[#0f172a]/60 to-transparent" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="inline-block text-cyan-400 text-sm tracking-[0.25em] uppercase mb-4 font-semibold"
            >
              Discover Your Style
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6"
            >
              Elevate Your
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
                Everyday Look
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-lg text-white/60 mb-8 max-w-lg leading-relaxed"
            >
              Curated collections from the world&apos;s most sought-after brands.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="relative max-w-md mb-10"
            >
              <form onSubmit={(e) => { e.preventDefault(); if (search.trim()) window.location.href = `/shop?search=${search}`; }} className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-5 pr-14 py-4 bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/30 transition-all"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center hover:from-cyan-600 hover:to-blue-600 transition-all">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="flex items-center gap-4"
            >
              <Link to="/shop" className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/30 active:scale-[0.97]">
                Shop Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
              <Link to="/shop" className="inline-flex items-center gap-2 text-white/70 hover:text-white border border-white/15 hover:border-white/30 px-8 py-4 rounded-2xl transition-all duration-300 backdrop-blur-sm">
                Explore Collections
              </Link>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex gap-8 md:gap-14 mt-16"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-white">
                <p className="text-3xl md:text-4xl font-bold tracking-tight"><Counter value={s.value} /></p>
                <p className="text-xs md:text-sm text-white/50 mt-1 tracking-wide uppercase">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ─────── PROMO BANNERS CAROUSEL ─────── */}
      {promos.length > 0 && (
        <AnimatedSection>
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="relative rounded-3xl overflow-hidden h-72 md:h-96 group">
                {promos.map((promo, i) => (
                  <motion.div
                    key={promo._id}
                    initial={false}
                    animate={{ opacity: i === promoIdx ? 1 : 0, scale: i === promoIdx ? 1 : 1.05 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="absolute inset-0"
                    style={{ zIndex: i === promoIdx ? 10 : 0 }}
                  >
                    <img src={promo.image} alt={promo.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0c1222]/80 via-[#0c1222]/40 to-transparent" />
                    <div className="absolute inset-0 flex items-center">
                      <div className="px-10 md:px-16 max-w-lg">
                        {promo.discount > 0 && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={i === promoIdx ? { scale: 1 } : {}}
                            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                            className="inline-block bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4 shadow-lg shadow-cyan-500/30"
                          >
                            {promo.discount}% OFF
                          </motion.span>
                        )}
                        <motion.h3
                          initial={{ opacity: 0, y: 20 }}
                          animate={i === promoIdx ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 0.4, duration: 0.6 }}
                          className="text-3xl md:text-5xl font-bold text-white mb-2"
                        >
                          {promo.title}
                        </motion.h3>
                        <motion.p
                          initial={{ opacity: 0, y: 15 }}
                          animate={i === promoIdx ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 0.5, duration: 0.6 }}
                          className="text-white/60 text-lg mb-6"
                        >
                          {promo.subtitle}
                        </motion.p>
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={i === promoIdx ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 0.6, duration: 0.6 }}
                          className="flex items-center gap-3"
                        >
                          <Link to={promo.link || '/shop'} className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-cyan-500/30">
                            Shop Now
                          </Link>
                          {promo.code && (
                            <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-3 rounded-xl text-sm font-mono">
                              {promo.code}
                            </span>
                          )}
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {promos.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                    {promos.map((_, i) => (
                      <button key={i} onClick={() => setPromoIdx(i)} className={`h-2 rounded-full transition-all duration-300 ${i === promoIdx ? 'bg-cyan-400 w-8' : 'bg-white/30 w-2 hover:bg-white/50'}`} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </AnimatedSection>
      )}

      {/* ─────── FEATURED STORES ─────── */}
      {stores.length > 0 && (
        <AnimatedSection className="py-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-cyan-500 text-sm tracking-[0.2em] uppercase font-semibold">Marketplace</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Featured Stores</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stores.filter(s => s.isActive).slice(0, 2).map((store, i) => (
                <AnimatedCard key={store._id} delay={i * 0.15}>
                  <Link to={`/store/${store.slug}`} className="group relative rounded-3xl overflow-hidden h-52 bg-gray-100 block">
                    <img src={store.banner || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800'} alt={store.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1222]/80 via-[#0c1222]/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 flex items-center gap-4">
                      <img src={store.logo} alt={store.name} className="w-14 h-14 rounded-xl border-2 border-white/30 object-cover shadow-xl" />
                      <div>
                        <h3 className="text-white font-bold text-xl">{store.name}</h3>
                        <div className="flex items-center gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map(s => (
                            <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(store.rating) ? 'text-cyan-400' : 'text-white/20'}`} fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                          <span className="text-white/50 text-xs ml-1">{store.rating?.toFixed(1)} ({store.numReviews})</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </AnimatedSection>
      )}

      {/* ─────── CATEGORIES with Scroll Reveal ─────── */}
      <AnimatedSection className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-cyan-500 text-sm tracking-[0.2em] uppercase font-semibold">Browse</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Shop by Category</h2>
            </div>
            <Link to="/shop" className="hidden sm:inline-flex text-sm font-medium text-gray-900 hover:text-cyan-600 transition-colors items-center gap-1 group">
              View All
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.slice(0, 8).map((cat, i) => (
              <AnimatedCard key={cat._id || i} delay={i * 0.08}>
                <Link to={`/shop?category=${cat.slug || cat._id}`} className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 block">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1222]/70 via-[#0c1222]/10 to-transparent" />
                  <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="backdrop-blur-md bg-white/10 rounded-xl px-4 py-3 border border-white/15 group-hover:bg-white/20 transition-all duration-300">
                      <p className="text-white font-semibold text-sm md:text-base text-center truncate">{cat.name}</p>
                    </div>
                  </div>
                </Link>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─────── FEATURED PRODUCTS ─────── */}
      <AnimatedSection className="py-20 lg:py-28" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #f0f9ff 50%, #f8fafc 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-cyan-500 text-sm tracking-[0.2em] uppercase font-semibold">Collection</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Featured Products</h2>
            </div>
            <Link to="/shop" className="hidden sm:inline-flex text-sm font-medium text-gray-900 hover:text-cyan-600 transition-colors items-center gap-1 group">
              Show All
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse border border-gray-100/50">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 bg-gray-100 rounded w-1/3" />
                    <div className="h-4 bg-gray-100 rounded w-2/3" />
                    <div className="h-3 bg-gray-100 rounded w-1/4" />
                    <div className="h-5 bg-gray-100 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featured.slice(0, 8).map((product, i) => (
                <AnimatedCard key={product._id} delay={i * 0.08}>
                  <ProductCard product={product} />
                </AnimatedCard>
              ))}
            </div>
          )}
        </div>
      </AnimatedSection>

      {/* ─────── DEAL / BANNER ─────── */}
      <AnimatedSection className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 rounded-3xl overflow-hidden">
            <AnimatedCard delay={0}>
              <div className="relative p-10 md:p-14 flex flex-col justify-center min-h-[320px] rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #0c1222 0%, #1e1b4b 100%)' }}>
                <FloatingOrb className="w-64 h-64 bg-cyan-500/15 top-0 right-0 -translate-y-1/2 translate-x-1/2" />
                <FloatingOrb className="w-48 h-48 bg-purple-500/10 bottom-0 left-0 translate-y-1/2 -translate-x-1/2" delay={0.2} />
                <span className="relative text-cyan-400 text-sm tracking-[0.2em] uppercase font-semibold">Limited Time</span>
                <h3 className="relative text-3xl md:text-4xl font-bold text-white mt-3 leading-tight">
                  Summer Sale<br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-400">Up to 40% Off</span>
                </h3>
                <p className="relative text-white/50 mt-4 mb-8 max-w-sm">Exclusive deals on your favorite brands.</p>
                <Link to="/shop" className="relative inline-flex self-start items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-7 py-3 rounded-xl transition-all duration-300 active:scale-[0.97] shadow-lg shadow-cyan-500/25">
                  Shop Sale
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
              </div>
            </AnimatedCard>
            <AnimatedCard delay={0.15}>
              <div className="relative p-10 md:p-14 flex flex-col justify-center min-h-[320px] rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%)' }}>
                <FloatingOrb className="w-64 h-64 bg-cyan-200/40 top-0 right-0 -translate-y-1/2 translate-x-1/2" />
                <span className="relative text-cyan-600 text-sm tracking-[0.2em] uppercase font-semibold">Free Shipping</span>
                <h3 className="relative text-3xl md:text-4xl font-bold text-gray-900 mt-3 leading-tight">
                  Free Delivery<br />
                  <span className="text-gray-500">On Orders Over $50</span>
                </h3>
                <p className="relative text-gray-500 mt-4 mb-8 max-w-sm">Fast, free returns and tracking on every order.</p>
                <Link to="/shop" className="relative inline-flex self-start items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold px-7 py-3 rounded-xl transition-all duration-300 active:scale-[0.97]">
                  Learn More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </AnimatedSection>

      {/* ─────── NEW ARRIVALS ─────── */}
      <AnimatedSection className="py-20 lg:py-28" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #f0f9ff 50%, #f8fafc 100%)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-cyan-500 text-sm tracking-[0.2em] uppercase font-semibold">Fresh Picks</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">New Arrivals</h2>
            </div>
            <Link to="/shop" className="hidden sm:inline-flex text-sm font-medium text-gray-900 hover:text-cyan-600 transition-colors items-center gap-1 group">
              Show All
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {newArrivals.slice(0, 8).map((product, i) => (
              <AnimatedCard key={product._id} delay={i * 0.08}>
                <ProductCard product={product} />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─────── FEATURES ─────── */}
      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: '🔒', title: 'Secure Payment', desc: '100% secure checkout' },
              { icon: '↩️', title: 'Easy Returns', desc: '30-day return policy' },
              { icon: '💬', title: '24/7 Support', desc: 'Always here to help' },
            ].map((f, i) => (
              <AnimatedCard key={i} delay={i * 0.1}>
                <div className="glass-card p-6 text-center hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-500 hover:-translate-y-1">
                  <span className="text-4xl block mb-3">{f.icon}</span>
                  <h4 className="font-semibold text-gray-800 mb-1">{f.title}</h4>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─────── NEWSLETTER ─────── */}
      <AnimatedSection className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden px-8 py-16 md:p-20 text-center" style={{ background: 'linear-gradient(135deg, #0c1222 0%, #1e1b4b 50%, #0c1222 100%)' }}>
            <FloatingOrb className="w-[600px] h-[600px] bg-cyan-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <FloatingOrb className="w-[400px] h-[400px] bg-purple-500/10 top-0 right-0 -translate-y-1/2 translate-x-1/4" delay={0.3} />
            <div className="relative max-w-xl mx-auto">
              <span className="text-cyan-400 text-sm tracking-[0.2em] uppercase font-semibold">Stay Connected</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">Join Our Community</h2>
              <p className="text-white/50 mb-8 max-w-md mx-auto">Subscribe for exclusive access to new drops and 15% off your first order.</p>
              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input type="email" placeholder="Enter your email" className="flex-1 px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all" />
                <button type="submit" className="px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-300 active:scale-[0.97] whitespace-nowrap shadow-lg shadow-cyan-500/25">
                  Subscribe
                </button>
              </form>
              <p className="text-white/30 text-xs mt-5">No spam, ever. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
