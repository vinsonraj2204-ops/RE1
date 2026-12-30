import { useState, lazy, Suspense } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Search, MapPin, ChevronDown, ArrowRight, ArrowUpRight, Sparkles,
  Trees, Building2, Castle, Building, Landmark, Store, Quote, Star,
  ShieldCheck, Compass, GitCompareArrows, ChevronLeft, ChevronRight, Sprout,
} from 'lucide-react';
import { CATEGORIES, IMG, ALL_LOCALITIES } from '../data/properties';
import { useApp } from '../store/AppContext';
import PropertyCard from '../components/PropertyCard';
import Reveal from '../components/Reveal';

const Hero3D = lazy(() => import('../components/Hero3D'));

const CAT_ICONS = {
  'residential-lands': Trees,
  'farm-lands': Sprout,
  'luxury-buildings': Building2,
  'luxury-villas': Castle,
  apartments: Building,
  commercial: Store,
};

const MARQUEE = ['Jubilee Hills Villas', 'Gachibowli Apartments', 'Financial District Offices', 'Kokapet Investment Plots', 'HITEC City Residences', 'Mokila Luxury Estates', 'Tellapur Communities', 'Banjara Hills Homes', 'Farm Lands near Shamshabad', 'Commercial Spaces on ORR'];

function Hero() {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 800], [0, 220]);
  const yText = useTransform(scrollY, [0, 800], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const navigate = useNavigate();
  const [q, setQ] = useState({ location: '', category: '', budget: '' });

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.location) params.set('q', q.location);
    if (q.category) params.set('category', q.category);
    if (q.budget) params.set('max', q.budget);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-navy-950">
      {/* Parallax bg */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 -bottom-40">
        <img src={IMG.hero} alt="Luxury villa" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-navy-950/30 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/70 via-transparent to-navy-950/40" />
      </motion.div>

      {/* 3D canvas */}
      <div className="absolute right-0 top-24 bottom-0 w-full md:w-[55%] pointer-events-none opacity-90">
        <Suspense fallback={<div className="w-full h-full" />}>
          <Hero3D />
        </Suspense>
      </div>

      {/* Content */}
      <motion.div style={{ y: yText, opacity }} className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 w-full pb-16 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-12 h-px bg-gold-400" />
          <span className="text-gold-300 tracking-[0.3em] uppercase text-xs">Hyderabad · Telangana · Est. 2025</span>
        </motion.div>

        <h1 className="font-serif-display text-ivory-50 leading-[1.05] text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5.2rem] max-w-4xl">
          {['Discover Hyderabad.', 'Discover Your Next Address.'].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.65 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {i === 1 ? <span className="text-gold-gradient italic">{line}</span> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="mt-6 max-w-xl text-ivory-200/85 text-base md:text-lg font-light leading-relaxed"
        >
          Explore exceptional homes, premium villas, residential plots, commercial spaces and investment opportunities across Hyderabad's most desirable locations.
        </motion.p>

        {/* Search bar */}
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.4 }}
          className="mt-10 bg-ivory-50/95 backdrop-blur rounded-2xl p-2 flex flex-col lg:flex-row gap-2 shadow-luxe max-w-4xl"
        >
          <div className="flex items-center gap-2 flex-1 px-4 py-3">
            <MapPin className="w-5 h-5 text-gold-600 shrink-0" />
            <input
              value={q.location}
              onChange={(e) => setQ({ ...q, location: e.target.value })}
              placeholder="Locality — e.g. Jubilee Hills, Gachibowli"
              list="hyd-localities"
              className="w-full bg-transparent text-navy-900 text-sm placeholder:text-charcoal-700/40 focus:outline-none"
            />
            <datalist id="hyd-localities">
              <option value="Hyderabad" />
              {ALL_LOCALITIES.map((l) => <option key={l} value={l} />)}
            </datalist>
          </div>
          <div className="hidden lg:block w-px bg-ivory-200 my-2" />
          <div className="relative flex items-center gap-2 px-4 py-3 lg:w-44">
            <Search className="w-5 h-5 text-gold-600 shrink-0" />
            <select
              value={q.category}
              onChange={(e) => setQ({ ...q, category: e.target.value })}
              className="w-full bg-transparent text-navy-900 text-sm focus:outline-none appearance-none cursor-pointer"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <ChevronDown className="w-4 h-4 text-charcoal-700/50 absolute right-3 pointer-events-none" />
          </div>
          <div className="hidden lg:block w-px bg-ivory-200 my-2" />
          <div className="relative flex items-center gap-2 px-4 py-3 lg:w-44">
            <select
              value={q.budget}
              onChange={(e) => setQ({ ...q, budget: e.target.value })}
              className="w-full bg-transparent text-navy-900 text-sm focus:outline-none appearance-none cursor-pointer"
            >
              <option value="">Any Budget</option>
              <option value="10000000">Under ₹1 Cr</option>
              <option value="30000000">Under ₹3 Cr</option>
              <option value="80000000">Under ₹8 Cr</option>
              <option value="200000000">Under ₹20 Cr</option>
            </select>
            <ChevronDown className="w-4 h-4 text-charcoal-700/50 absolute right-3 pointer-events-none" />
          </div>
          <button className="bg-navy-900 text-ivory-50 px-8 py-4 rounded-xl text-[13px] tracking-[0.15em] uppercase font-semibold hover:bg-gold-600 hover:text-navy-950 transition-all duration-300 flex items-center justify-center gap-2">
            <Search className="w-4 h-4" /> Search
          </button>
        </motion.form>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.55 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <Link to="/properties" className="group inline-flex items-center gap-3 bg-gold-500 text-navy-950 px-7 py-3.5 rounded-full text-[13px] tracking-[0.15em] uppercase font-semibold hover:bg-gold-400 transition-all shadow-gold">
            Explore Properties
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/properties?featured=1" className="inline-flex items-center gap-3 border border-ivory-50/40 text-ivory-50 px-7 py-3.5 rounded-full text-[13px] tracking-[0.15em] uppercase font-semibold hover:bg-ivory-50/10 hover:border-gold-400 transition-all backdrop-blur">
            <Sparkles className="w-4 h-4 text-gold-300" /> Discover Luxury Living
          </Link>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-14 flex flex-wrap gap-x-12 gap-y-6"
        >
          {[['102', 'Demo Properties'], ['6', 'Categories'], ['27', 'Hyderabad Localities'], ['4.6★', 'Avg. Rating']].map(([v, l]) => (
            <div key={l}>
              <div className="font-serif-display text-3xl text-ivory-50">{v}</div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-ivory-200/60 mt-1">{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-ivory-200/60">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-gold-400 to-transparent"
        />
      </motion.div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="bg-navy-900 border-y border-gold-500/20 py-5 overflow-hidden">
      <div className="flex w-max animate-marquee gap-0">
        {[...MARQUEE, ...MARQUEE].map((m, i) => (
          <span key={i} className="flex items-center gap-6 px-6 text-ivory-200/80 font-serif-display text-lg tracking-wide whitespace-nowrap">
            {m} <span className="w-1.5 h-1.5 rotate-45 bg-gold-500 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}

const CAT_LAYOUT = [
  'md:col-span-3 md:row-span-2',
  'md:col-span-3',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-3',
  'md:col-span-3',
];

function Categories() {
  return (
    <section className="py-24 lg:py-32 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-px bg-gold-500" />
              <span className="text-gold-700 tracking-[0.3em] uppercase text-xs">Collections</span>
            </div>
            <h2 className="font-serif-display text-4xl md:text-5xl text-navy-900 leading-tight">
              Six Worlds of <span className="italic text-gold-700"> Extraordinary Living</span>
            </h2>
          </div>
          <Link to="/properties" className="group inline-flex items-center gap-2 text-[13px] tracking-[0.15em] uppercase font-semibold text-navy-900 shrink-0">
            View All Properties
            <ArrowUpRight className="w-4 h-4 text-gold-600 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {CATEGORIES.map((c, i) => {
            const Icon = CAT_ICONS[c.id];
            return (
              <Reveal key={c.id} delay={i * 0.07} className={CAT_LAYOUT[i]}>
                <Link
                  to={`/properties?category=${c.id}`}
                  className="group relative block rounded-2xl overflow-hidden h-72 md:h-full min-h-[280px] shadow-card hover:shadow-luxe transition-all duration-500"
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" />
                  <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/10 transition-colors duration-500" />

                  <div className="absolute top-5 left-5 w-11 h-11 rounded-full bg-ivory-50/15 backdrop-blur border border-white/25 flex items-center justify-center opacity-0 -translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <Icon className="w-5 h-5 text-gold-300" strokeWidth={1.5} />
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="w-8 h-px bg-gold-400 mb-3 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                    <h3 className="font-serif-display text-2xl text-ivory-50 group-hover:text-gold-200 transition-colors">{c.name}</h3>
                    <p className="text-ivory-200/75 text-sm mt-1.5 max-w-xs opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-75">{c.tagline}</p>
                    <span className="inline-flex items-center gap-2 mt-4 text-[11px] tracking-[0.2em] uppercase font-semibold text-gold-300">
                      Explore Collection
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Featured() {
  const { properties } = useApp();
  const featured = properties.filter((p) => p.featured).slice(0, 8);
  return (
    <section className="py-24 lg:py-32 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-px bg-gold-500" />
            <span className="text-gold-700 tracking-[0.3em] uppercase text-xs">Handpicked</span>
            <span className="w-10 h-px bg-gold-500" />
          </div>
          <h2 className="font-serif-display text-4xl md:text-5xl text-navy-900">Featured <span className="italic text-gold-700">Properties</span></h2>
          <p className="text-charcoal-700/70 mt-4 max-w-xl mx-auto font-light">A rotating edit of the platform's most extraordinary addresses — each one a statement.</p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
        </div>
        <Reveal className="text-center mt-12">
          <Link to="/properties" className="inline-flex items-center gap-3 border border-navy-900/20 text-navy-900 px-8 py-3.5 rounded-full text-[13px] tracking-[0.15em] uppercase font-semibold hover:bg-navy-900 hover:text-ivory-50 transition-all duration-300">
            Browse All {properties.length} Properties <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const COLLECTIONS = [
  { title: 'Luxury Living in Jubilee Hills', sub: 'Architectural villas and penthouses in Hyderabad’s most coveted postcode', img: IMG.villas[1], q: 'Jubilee Hills' },
  { title: 'Premium Homes in Banjara Hills', sub: 'Leafy avenues, heritage charm and modern luxury residences', img: IMG.apartments[4], q: 'Banjara Hills' },
  { title: 'Modern Apartments in Gachibowli', sub: 'Resort-style towers minutes from the Financial District', img: IMG.apartments[1], q: 'Gachibowli' },
  { title: 'Investment Opportunities in Kokapet', sub: 'High-growth plots and residences along the metro corridor', img: IMG.lands[2], q: 'Kokapet' },
  { title: 'IT Corridor Properties in HITEC City', sub: 'Offices, residences and retail in the tech capital of Telangana', img: IMG.commercial[0], q: 'HITEC City' },
  { title: 'Luxury Villas in Mokila', sub: 'Expansive private estates on the city’s green eastern edge', img: IMG.villas[3], q: 'Mokila' },
  { title: 'Residential Communities in Tellapur', sub: 'Gated plotted developments for families and investors', img: IMG.lands[3], q: 'Tellapur' },
  { title: 'Commercial Spaces in Financial District', sub: 'Grade-A offices and flagship retail on the business spine', img: IMG.commercial[1], q: 'Financial District' },
];

const FEATURED_LOCS = [
  { title: 'Luxury Residential', desc: 'Jubilee Hills · Banjara Hills · Kokapet', img: IMG.villas[0], q: 'Jubilee Hills' },
  { title: 'IT Corridor', desc: 'Gachibowli · HITEC City · Madhapur', img: IMG.buildings[0], q: 'Gachibowli' },
  { title: 'Emerging Investment', desc: 'Mokila · Shankarpally · Patancheru', img: IMG.lands[1], q: 'Shankarpally' },
  { title: 'Villa Communities', desc: 'Kokapet · Nanakramguda · Kondapur', img: IMG.villas[2], q: 'Kokapet' },
  { title: 'Commercial Hubs', desc: 'Financial District · HITEC City · Kondapur', img: IMG.commercial[4], q: 'Financial District' },
];

function FeaturedLocations() {
  return (
    <section className="py-20 bg-ivory-50 border-b border-ivory-200">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-px bg-gold-500" />
            <span className="text-gold-700 tracking-[0.3em] uppercase text-xs">Hyderabad, Locality by Locality</span>
          </div>
          <h2 className="font-serif-display text-3xl md:text-4xl text-navy-900">Featured <span className="italic text-gold-700">Destinations</span></h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {FEATURED_LOCS.map((l, i) => (
            <Reveal key={l.title} delay={i * 0.06}>
              <Link to={`/properties?q=${encodeURIComponent(l.q)}`} className="group relative block rounded-2xl overflow-hidden h-44 md:h-52 shadow-card hover:shadow-luxe transition-all">
                <img src={l.img} alt={l.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 to-navy-950/10" />
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <div className="font-serif-display text-base text-ivory-50 group-hover:text-gold-200 transition-colors">{l.title}</div>
                  <div className="text-[11px] text-ivory-200/70 mt-1">{l.desc}</div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LuxuryCollections() {
  return (
    <section className="py-24 lg:py-32 bg-navy-950 text-ivory-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-px bg-gold-500" />
            <span className="text-gold-400 tracking-[0.3em] uppercase text-xs">Hyderabad Collections</span>
          </div>
          <h2 className="font-serif-display text-4xl md:text-6xl leading-tight">
            Curated by <span className="italic text-gold-gradient">locality</span>
          </h2>
          <p className="text-ivory-200/60 mt-5 max-w-xl font-light">Every collection is edited by our Hyderabad advisory board — fewer properties, finer choices.</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 4) * 0.08}>
              <Link to={`/properties?q=${encodeURIComponent(c.q)}`} className="group relative block rounded-2xl overflow-hidden h-[400px] shadow-luxe">
                <img src={c.img} alt={c.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                <div className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/30 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:bg-gold-500 group-hover:border-gold-500 group-hover:text-navy-950">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="text-[10px] tracking-[0.25em] uppercase text-gold-300 mb-2">{c.q}, Hyderabad</div>
                  <div className="font-serif-display text-xl text-ivory-50 group-hover:text-gold-200 transition-colors leading-snug">{c.title}</div>
                  <p className="text-ivory-200/70 text-[13px] mt-2 font-light line-clamp-2">{c.sub}</p>
                  <div className="mt-4 h-px w-12 bg-gold-500 group-hover:w-24 transition-all duration-500" />
                </div>
                <span className="absolute top-5 left-5 text-[10px] tracking-[0.25em] uppercase text-ivory-200/70 bg-navy-950/50 backdrop-blur px-3 py-1.5 rounded-full border border-white/15">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ to, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = (node) => {
    if (!node || node.dataset.done) return;
    node.dataset.done = '1';
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        obs.disconnect();
        const start = performance.now();
        const tick = (t) => {
          const p = Math.min((t - start) / 1800, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          setVal(Math.round(eased * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    obs.observe(node);
  };
  return <span ref={ref}>{val}{suffix}</span>;
}

function WhyUs() {
  const stats = [
    { icon: Building2, value: 120, suffix: '+', label: 'Demo Properties' },
    { icon: Landmark, value: 6, suffix: '', label: 'Property Categories' },
    { icon: Sparkles, value: 27, suffix: '', label: 'Hyderabad Localities' },
    { icon: GitCompareArrows, value: 4, suffix: '', label: 'Side-by-Side Compare' },
  ];
  return (
    <section className="py-24 lg:py-32 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-px bg-gold-500" />
            <span className="text-gold-700 tracking-[0.3em] uppercase text-xs">Why Estate Avenue</span>
          </div>
          <h2 className="font-serif-display text-4xl md:text-5xl text-navy-900 leading-tight">
            Property hunting, <span className="italic text-gold-700">beautifully simple</span>
          </h2>
          <p className="text-charcoal-700/70 mt-6 leading-relaxed font-light">
            ESTATE AVENUE was imagined as the antidote to chaotic property portals. Every listing is presented with editorial photography, transparent details and intelligent comparison — so you can shortlist with confidence, not confusion. Headquartered in Hyderabad, we know every locality from Jubilee Hills to Shamshabad.
          </p>
          <p className="text-charcoal-700/70 mt-4 leading-relaxed font-light">
            From farm acreage on the outskirts to penthouses above the Financial District, our Hyderabad demo marketplace lets you experience the full journey: discover, filter, compare, shortlist and enquire — all in one elegant address.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {['Verified-style listings', 'Side-by-side compare', 'Wishlist & shortlists', 'Site-visit booking'].map((t) => (
              <span key={t} className="inline-flex items-center gap-2 text-xs tracking-wide text-navy-800 bg-ivory-100 border border-ivory-200 px-4 py-2 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-600" /> {t}
              </span>
            ))}
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-card hover:shadow-luxe transition-shadow duration-500 border border-ivory-200 group">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors">
                  <s.icon className="w-6 h-6 text-gold-600" strokeWidth={1.5} />
                </div>
                <div className="font-serif-display text-4xl text-navy-900">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-charcoal-700/60 mt-2">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { name: 'Aarav Mehta', loc: 'Jubilee Hills', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', text: 'The comparison tool saved us weeks. We shortlisted three villas across two corridors and made a decision in a single weekend.', rating: 5 },
  { name: 'Priya Nair', loc: 'Gachibowli', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', text: 'As a first-time buyer, the detail pages felt like a private advisor. Every amenity, every number — right there.', rating: 5 },
  { name: 'Rohan Kapoor', loc: 'Kokapet', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', text: 'The farm land collection is unlike anything I have seen. Photographs that actually sell the land\u2019s character.', rating: 4 },
  { name: 'Sneha Reddy', loc: 'Tellapur', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80', text: 'Booked a site visit through the form and the demo flow was seamless. The whole experience feels genuinely premium.', rating: 5 },
];

function Testimonials() {
  const [idx, setIdx] = useState(0);
  return (
    <section className="py-24 lg:py-32 bg-ivory-100">
      <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
        <Reveal>
          <Quote className="w-10 h-10 text-gold-500 mx-auto mb-6" strokeWidth={1.2} />
          <div className="relative min-h-[220px] md:min-h-[190px]">
            {TESTIMONIALS.map((item, i) => (
              <motion.blockquote
                key={i}
                initial={false}
                animate={{ opacity: i === idx ? 1 : 0, y: i === idx ? 0 : 20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute inset-0 ${i === idx ? 'pointer-events-auto' : 'pointer-events-none'}`}
              >
                <p className="font-serif-display text-xl md:text-2xl text-navy-900 leading-relaxed italic">“{item.text}”</p>
                <footer className="mt-8 flex items-center justify-center gap-4">
                  <img src={item.img} alt={item.name} className="w-12 h-12 rounded-full object-cover border-2 border-gold-400" />
                  <div className="text-left">
                    <div className="font-semibold text-navy-900 text-sm">{item.name}</div>
                    <div className="text-xs text-charcoal-700/60">{item.loc}</div>
                  </div>
                  <div className="flex gap-0.5 ml-2">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s < item.rating ? 'fill-gold-500 text-gold-500' : 'text-ivory-200'}`} />
                    ))}
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
          <div className="flex items-center justify-center gap-3 mt-10">
            <button onClick={() => setIdx((idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="w-11 h-11 rounded-full border border-navy-900/20 flex items-center justify-center hover:bg-navy-900 hover:text-ivory-50 transition-all" aria-label="Previous testimonial"><ChevronLeft className="w-5 h-5" /></button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-8 bg-gold-500' : 'w-1.5 bg-navy-900/20 hover:bg-navy-900/40'}`} aria-label={`Testimonial ${i + 1}`} />
              ))}
            </div>
            <button onClick={() => setIdx((idx + 1) % TESTIMONIALS.length)} className="w-11 h-11 rounded-full border border-navy-900/20 flex items-center justify-center hover:bg-navy-900 hover:text-ivory-50 transition-all" aria-label="Next testimonial"><ChevronRight className="w-5 h-5" /></button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative py-28 overflow-hidden">
      <img src={IMG.heroAlt} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-navy-950/80" />
      <div className="relative max-w-3xl mx-auto px-5 text-center">
        <Reveal>
          <Compass className="w-10 h-10 text-gold-400 mx-auto mb-6" strokeWidth={1.2} />
          <h2 className="font-serif-display text-4xl md:text-5xl text-ivory-50 leading-tight">
            Your next Hyderabad address is <span className="italic text-gold-gradient">one search away</span>
          </h2>
          <p className="text-ivory-200/70 mt-5 font-light">Join thousands of buyers, investors and dreamers exploring ESTATE AVENUE.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/properties" className="inline-flex items-center gap-3 bg-gold-500 text-navy-950 px-8 py-4 rounded-full text-[13px] tracking-[0.15em] uppercase font-semibold hover:bg-gold-400 transition-all shadow-gold">
              Start Exploring <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-3 border border-ivory-50/40 text-ivory-50 px-8 py-4 rounded-full text-[13px] tracking-[0.15em] uppercase font-semibold hover:bg-ivory-50/10 transition-all">
              Talk to an Advisor
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <Featured />
      <FeaturedLocations />
      <LuxuryCollections />
      <WhyUs />
      <Testimonials />
      <CTA />
    </>
  );
}
