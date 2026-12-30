import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, SlidersHorizontal, X, Grid3X3, List, ChevronDown,
  MapPin, ArrowUpDown, RotateCcw, SearchX,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { CATEGORIES, ALL_LOCALITIES, HYD_LOCALITIES, inr, fmtArea } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import Reveal from '../components/Reveal';

const EMPTY = {
  q: '', category: '', locality: '', min: '', max: '', minArea: '', maxArea: '',
  bhk: '', baths: '', availability: '', featured: false, sort: 'featured',
};

const selectCls = 'w-full bg-ivory-50 border border-ivory-200 rounded-lg px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-500 appearance-none';
const inputCls = 'w-full bg-ivory-50 border border-ivory-200 rounded-lg px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-500';
const labelCls = 'block text-[10px] tracking-[0.18em] uppercase font-semibold text-charcoal-700/60 mb-1.5';

export default function Properties() {
  const { properties, catLabel } = useApp();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...EMPTY,
    q: params.get('q') || '',
    category: params.get('category') || '',
    max: params.get('max') || '',
    featured: params.get('featured') === '1',
    sort: 'featured',
  }));
  const [drawer, setDrawer] = useState(false);
  const [view, setView] = useState('grid');

  useEffect(() => {
    setFilters((f) => ({
      ...EMPTY,
      q: params.get('q') || '',
      category: params.get('category') || '',
      max: params.get('max') || '',
      featured: params.get('featured') === '1',
      sort: f.sort || 'featured',
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const set = (k) => (e) => setFilters((f) => ({ ...f, [k]: e.target.value }));

  const results = useMemo(() => {
    let list = properties.filter((p) => {
      if (filters.q) {
        const s = filters.q.toLowerCase();
        if (!(`${p.name} ${p.location} ${p.locality || ''} ${p.state}`.toLowerCase().includes(s))) return false;
      }
      if (filters.category && p.category !== filters.category) return false;
      if (filters.locality && p.locality !== filters.locality) return false;
      if (filters.min && p.price < +filters.min) return false;
      if (filters.max && p.price > +filters.max) return false;
      if (filters.minArea && p.area < +filters.minArea) return false;
      if (filters.maxArea && p.area > +filters.maxArea) return false;
      if (filters.bhk && p.bhk !== +filters.bhk) return false;
      if (filters.baths && p.baths !== +filters.baths) return false;
      if (filters.availability && p.availability !== filters.availability) return false;
      if (filters.featured && !p.featured) return false;
      return true;
    });
    if (filters.sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (filters.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (filters.sort === 'area') list = [...list].sort((a, b) => b.area - a.area);
    else if (filters.sort === 'newest') list = [...list].sort((a, b) => b.createdAt - a.createdAt);
    else if (filters.sort === 'popular') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [properties, filters]);

  const activeCount = ['category', 'locality', 'min', 'max', 'minArea', 'maxArea', 'bhk', 'baths', 'availability'].filter((k) => filters[k]).length + (filters.featured ? 1 : 0) + (filters.q ? 1 : 0);

  const clear = () => {
    setFilters(EMPTY);
    setParams({});
  };

  const FilterPanel = ({ mobile = false }) => (
    <div className={`space-y-5 ${mobile ? '' : ''}`}>
      <div>
        <label className={labelCls}>Search</label>
        <div className="relative">
          <Search className="w-4 h-4 text-gold-600 absolute left-3 top-1/2 -translate-y-1/2" />
          <input className={`${inputCls} pl-9`} placeholder="Name, locality, project…" value={filters.q} onChange={set('q')} list="prop-localities" />
          <datalist id="prop-localities">
            <option value="Hyderabad" />
            {ALL_LOCALITIES.map((l) => <option key={l} value={l} />)}
          </datalist>
        </div>
      </div>
      <div>
        <label className={labelCls}>Locality</label>
        <div className="relative">
          <select className={selectCls} value={filters.locality} onChange={set('locality')}>
            <option value="">All Hyderabad Localities</option>
            <optgroup label="Luxury & Premium">
              {HYD_LOCALITIES.luxury.map((l) => <option key={l} value={l}>{l}</option>)}
            </optgroup>
            <optgroup label="Residential">
              {HYD_LOCALITIES.residential.map((l) => <option key={l} value={l}>{l}</option>)}
            </optgroup>
            <optgroup label="Emerging Investment">
              {HYD_LOCALITIES.emerging.map((l) => <option key={l} value={l}>{l}</option>)}
            </optgroup>
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal-700/50" />
        </div>
      </div>
      <div>
        <label className={labelCls}>Category</label>
        <div className="relative">
          <select className={selectCls} value={filters.category} onChange={set('category')}>
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal-700/50" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Min Price (₹)</label>
          <input type="number" className={inputCls} placeholder="0" value={filters.min} onChange={set('min')} />
        </div>
        <div>
          <label className={labelCls}>Max Price (₹)</label>
          <input type="number" className={inputCls} placeholder="Any" value={filters.max} onChange={set('max')} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Min Area</label>
          <input type="number" className={inputCls} placeholder="0" value={filters.minArea} onChange={set('minArea')} />
        </div>
        <div>
          <label className={labelCls}>Max Area</label>
          <input type="number" className={inputCls} placeholder="Any" value={filters.maxArea} onChange={set('maxArea')} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Bedrooms</label>
          <div className="relative">
            <select className={selectCls} value={filters.bhk} onChange={set('bhk')}>
              <option value="">Any</option>
              {[2, 3, 4, 5].map((b) => <option key={b} value={b}>{b} BHK</option>)}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal-700/50" />
          </div>
        </div>
        <div>
          <label className={labelCls}>Bathrooms</label>
          <div className="relative">
            <select className={selectCls} value={filters.baths} onChange={set('baths')}>
              <option value="">Any</option>
              {[2, 3, 4, 5].map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal-700/50" />
          </div>
        </div>
      </div>
      <div>
        <label className={labelCls}>Availability</label>
        <div className="relative">
          <select className={selectCls} value={filters.availability} onChange={set('availability')}>
            <option value="">All</option>
            <option>Ready to Move</option>
            <option>Under Construction</option>
            <option>New Launch</option>
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal-700/50" />
        </div>
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.featured}
          onChange={(e) => setFilters((f) => ({ ...f, featured: e.target.checked }))}
          className="w-4 h-4 accent-gold-600"
        />
        <span className="text-sm text-navy-900">Featured properties only</span>
      </label>
      <button onClick={clear} className="w-full flex items-center justify-center gap-2 text-[12px] tracking-[0.15em] uppercase font-semibold text-charcoal-700/70 border border-ivory-200 rounded-lg py-2.5 hover:border-gold-500 hover:text-gold-700 transition-all">
        <RotateCcw className="w-4 h-4" /> Clear Filters
      </button>
    </div>
  );

  return (
    <div className="pt-[72px] min-h-screen bg-ivory-50">
      {/* Header */}
      <section className="bg-navy-950 text-ivory-50 py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-px bg-gold-500" />
              <span className="text-gold-400 tracking-[0.3em] uppercase text-xs">The Collection</span>
            </div>
            <h1 className="font-serif-display text-4xl md:text-5xl">All Properties</h1>
            <p className="text-ivory-200/60 mt-3 font-light">{results.length} {results.length === 1 ? 'listing' : 'listings'} · Hyderabad demo inventory</p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <button
            onClick={() => setDrawer(true)}
            className="lg:hidden flex items-center gap-2 border border-ivory-200 bg-white px-4 py-2.5 rounded-full text-sm text-navy-900"
          >
            <SlidersHorizontal className="w-4 h-4 text-gold-600" /> Filters {activeCount > 0 && <span className="bg-gold-500 text-navy-950 text-xs rounded-full px-1.5">{activeCount}</span>}
          </button>
          <div className="hidden lg:flex gap-2 flex-wrap">
            {filters.category && (
              <button onClick={() => setFilters({ ...filters, category: '' })} className="flex items-center gap-1.5 bg-navy-900 text-ivory-50 text-xs px-3 py-1.5 rounded-full">
                {catLabel(filters.category)} <X className="w-3 h-3" />
              </button>
            )}
            {filters.locality && (
              <button onClick={() => setFilters({ ...filters, locality: '' })} className="flex items-center gap-1.5 bg-navy-900 text-ivory-50 text-xs px-3 py-1.5 rounded-full">
                {filters.locality}, Hyderabad <X className="w-3 h-3" />
              </button>
            )}
            {activeCount > 1 && (
              <button onClick={clear} className="text-xs text-charcoal-700/60 underline">Clear all</button>
            )}
          </div>
          <div className="flex-1" />
          <div className="relative">
            <ArrowUpDown className="w-4 h-4 text-gold-600 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={filters.sort}
              onChange={set('sort')}
              className="bg-white border border-ivory-200 rounded-full pl-9 pr-8 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-500 appearance-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area">Largest Area</option>
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal-700/50" />
          </div>
          <div className="flex border border-ivory-200 rounded-full overflow-hidden bg-white">
            <button onClick={() => setView('grid')} className={`p-2.5 ${view === 'grid' ? 'bg-navy-900 text-ivory-50' : 'text-charcoal-700/60'}`} aria-label="Grid view"><Grid3X3 className="w-4 h-4" /></button>
            <button onClick={() => setView('list')} className={`p-2.5 ${view === 'list' ? 'bg-navy-900 text-ivory-50' : 'text-charcoal-700/60'}`} aria-label="List view"><List className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="flex gap-10">
          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="bg-white rounded-2xl border border-ivory-200 p-6 sticky top-24">
              <h3 className="font-serif-display text-lg text-navy-900 mb-5 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gold-600" /> Refine Search
              </h3>
              <FilterPanel />
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1 min-w-0">
            {results.length === 0 ? (
              <div className="bg-white rounded-2xl border border-ivory-200 py-24 text-center">
                <SearchX className="w-14 h-14 text-ivory-200 mx-auto mb-5" strokeWidth={1.2} />
                <h3 className="font-serif-display text-2xl text-navy-900">No properties match</h3>
                <p className="text-charcoal-700/60 text-sm mt-2 font-light">Try widening your budget or clearing a few filters.</p>
                <button onClick={clear} className="mt-6 inline-flex items-center gap-2 bg-navy-900 text-ivory-50 px-6 py-3 rounded-full text-xs tracking-[0.15em] uppercase font-semibold hover:bg-gold-600 hover:text-navy-950 transition-all">
                  <RotateCcw className="w-4 h-4" /> Reset Filters
                </button>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {results.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
              </div>
            ) : (
              <div className="space-y-4">
                {results.map((p, i) => (
                  <Reveal key={p.id} delay={Math.min(i * 0.04, 0.3)}>
                    <ListRow p={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-[70] bg-navy-950/60 backdrop-blur-sm lg:hidden" />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-[80] w-[85vw] max-w-sm bg-ivory-50 p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif-display text-xl text-navy-900">Filters</h3>
                <button onClick={() => setDrawer(false)} className="p-2 rounded-full hover:bg-ivory-200" aria-label="Close"><X className="w-5 h-5" /></button>
              </div>
              <FilterPanel mobile />
              <button onClick={() => setDrawer(false)} className="mt-6 w-full bg-navy-900 text-ivory-50 py-3 rounded-xl text-xs tracking-[0.15em] uppercase font-semibold">
                Show {results.length} Results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function ListRow({ p }) {
  const { catLabel } = useApp();
  return (
    <div className="bg-white rounded-2xl border border-ivory-200 overflow-hidden flex flex-col sm:flex-row hover:shadow-card transition-shadow">
      <a href={`/property/${p.id}`} className="sm:w-64 h-48 sm:h-auto shrink-0 overflow-hidden">
        <img src={p.images[0]} alt={p.name} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
      </a>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <a href={`/property/${p.id}`} className="font-serif-display text-lg text-navy-900 hover:text-gold-700 transition-colors">{p.name}</a>
            <div className="flex items-center gap-1.5 text-sm text-charcoal-700/60 mt-1"><MapPin className="w-3.5 h-3.5 text-gold-600" />{p.location}</div>
          </div>
          <div className="text-right shrink-0">
            <div className="font-serif-display text-lg text-navy-900">{inr(p.price)}</div>
            <div className="text-xs text-charcoal-700/60">{fmtArea(p)}</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-[13px] text-charcoal-700/80">
          <span className="text-gold-700 font-medium">{catLabel(p.category)}</span>
          {p.bhk && <span>{p.bhk} Beds</span>}
          {p.baths && <span>{p.baths} Baths</span>}
          <span>{p.availability}</span>
        </div>
        <p className="text-sm text-charcoal-700/60 mt-3 line-clamp-2 font-light">{p.description}</p>
        <div className="mt-auto pt-3">
          <a href={`/property/${p.id}`} className="text-[11px] tracking-[0.18em] uppercase font-semibold text-navy-900 border-b border-gold-500 pb-0.5 hover:text-gold-700 transition-colors">View Details →</a>
        </div>
      </div>
    </div>
  );
}
