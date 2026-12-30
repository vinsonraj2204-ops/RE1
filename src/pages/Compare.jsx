import { Link } from 'react-router-dom';
import { GitCompareArrows, X, ArrowRight, MapPin, BedDouble, Bath, Ruler, Star, Check, Minus } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { inr, fmtArea } from '../data/properties';
import Reveal from '../components/Reveal';

const ROWS = [
  { key: 'image', label: 'Photo' },
  { key: 'price', label: 'Price' },
  { key: 'location', label: 'Location' },
  { key: 'category', label: 'Category' },
  { key: 'area', label: 'Area' },
  { key: 'bhk', label: 'Bedrooms' },
  { key: 'baths', label: 'Bathrooms' },
  { key: 'availability', label: 'Availability' },
  { key: 'possession', label: 'Possession' },
  { key: 'rating', label: 'Rating' },
  { key: 'amenities', label: 'Amenities' },
  { key: 'developer', label: 'Developer' },
];

export default function Compare() {
  const { compare, byId, toggleCompare, properties, catLabel } = useApp();
  const items = compare.map(byId).filter(Boolean);
  const available = properties.filter((p) => !compare.includes(p.id)).slice(0, 8);

  const cell = (p, key) => {
    switch (key) {
      case 'image': return <img src={p.images[0]} alt={p.name} className="w-full h-40 object-cover rounded-xl" />;
      case 'price': return <span className="font-serif-display text-xl text-navy-900">{inr(p.price)}</span>;
      case 'location': return <span className="flex items-center gap-1.5 text-sm"><MapPin className="w-3.5 h-3.5 text-gold-600" />{p.location}, {p.state}</span>;
      case 'category': return <span className="text-sm">{catLabel(p.category)}</span>;
      case 'area': return <span className="text-sm">{fmtArea(p)}</span>;
      case 'bhk': return p.bhk ? <span className="text-sm flex items-center gap-1.5"><BedDouble className="w-4 h-4 text-gold-600" />{p.bhk} Beds</span> : <Minus className="w-4 h-4 text-ivory-200 mx-auto" />;
      case 'baths': return p.baths ? <span className="text-sm flex items-center gap-1.5"><Bath className="w-4 h-4 text-gold-600" />{p.baths}</span> : <Minus className="w-4 h-4 text-ivory-200 mx-auto" />;
      case 'availability': return <span className="text-xs px-2.5 py-1 rounded-full bg-ivory-100 text-navy-900">{p.availability}</span>;
      case 'possession': return <span className="text-sm">{p.possession}</span>;
      case 'rating': return <span className="text-sm flex items-center gap-1 justify-center"><Star className="w-4 h-4 fill-gold-500 text-gold-500" />{p.rating}</span>;
      case 'amenities': return (
        <div className="flex flex-wrap gap-1.5 justify-center">
          {p.amenities.slice(0, 4).map((a) => (
            <span key={a} className="text-[11px] bg-ivory-100 px-2 py-1 rounded-full text-charcoal-700/80">{a}</span>
          ))}
          {p.amenities.length > 4 && <span className="text-[11px] text-charcoal-700/50">+{p.amenities.length - 4}</span>}
        </div>
      );
      case 'developer': return <span className="text-sm">{p.developer}</span>;
      default: return null;
    }
  };

  return (
    <div className="pt-[72px] min-h-screen bg-ivory-50">
      <section className="bg-navy-950 text-ivory-50 py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-px bg-gold-500" />
              <span className="text-gold-400 tracking-[0.3em] uppercase text-xs">Side by Side</span>
            </div>
            <h1 className="font-serif-display text-4xl md:text-5xl">Compare Properties</h1>
            <p className="text-ivory-200/60 mt-3 font-light">Up to 4 properties · {items.length} selected</p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-ivory-200 py-24 text-center">
            <GitCompareArrows className="w-14 h-14 text-ivory-200 mx-auto mb-5" strokeWidth={1.2} />
            <h3 className="font-serif-display text-2xl text-navy-900">Nothing to compare</h3>
            <p className="text-charcoal-700/60 text-sm mt-2 font-light">Add up to four properties using the compare icon on any listing.</p>
            <Link to="/properties" className="mt-7 inline-flex items-center gap-2 bg-navy-900 text-ivory-50 px-7 py-3 rounded-full text-xs tracking-[0.15em] uppercase font-semibold hover:bg-gold-600 hover:text-navy-950 transition-all">
              Browse Properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Add more */}
            {items.length < 4 && available.length > 0 && (
              <div className="mb-8">
                <div className="text-[11px] tracking-[0.2em] uppercase text-charcoal-700/60 mb-3">Add another property</div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {available.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => toggleCompare(p.id)}
                      className="shrink-0 flex items-center gap-2 bg-white border border-ivory-200 rounded-full pl-1.5 pr-4 py-1.5 hover:border-gold-500 transition-all"
                    >
                      <img src={p.images[0]} alt="" className="w-8 h-8 rounded-full object-cover" />
                      <span className="text-xs text-navy-900 font-medium whitespace-nowrap">{p.name}</span>
                      <span className="text-gold-600 font-bold">+</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="overflow-x-auto rounded-2xl border border-ivory-200 bg-white shadow-card">
              <table className="w-full min-w-[640px] border-collapse">
                <thead>
                  <tr>
                    <th className="w-40 p-5 text-left align-bottom">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-charcoal-700/50">Property</span>
                    </th>
                    {items.map((p) => (
                      <th key={p.id} className="p-4 align-top min-w-[220px]">
                        <div className="relative">
                          <button onClick={() => toggleCompare(p.id)} className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-navy-900 text-ivory-50 flex items-center justify-center hover:bg-red-600 transition-colors z-10" aria-label="Remove">
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <Link to={`/property/${p.id}`} className="block">
                            <img src={p.images[0]} alt={p.name} className="w-full h-36 object-cover rounded-xl mb-3 hover:scale-[1.02] transition-transform" />
                            <div className="font-serif-display text-base text-navy-900 hover:text-gold-700 transition-colors text-center leading-snug">{p.name}</div>
                          </Link>
                        </div>
                      </th>
                    ))}
                    {Array.from({ length: 4 - items.length }).map((_, i) => (
                      <th key={i} className="p-4 min-w-[220px]">
                        <div className="border-2 border-dashed border-ivory-200 rounded-xl h-36 flex items-center justify-center text-charcoal-700/30 text-xs tracking-widest uppercase">
                          Empty slot
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row.key} className="border-t border-ivory-200">
                      <td className="p-5 text-[11px] tracking-[0.18em] uppercase font-semibold text-charcoal-700/60 align-top bg-ivory-50/60">{row.label}</td>
                      {items.map((p) => (
                        <td key={p.id} className="p-5 text-center align-top">{cell(p, row.key)}</td>
                      ))}
                      {Array.from({ length: 4 - items.length }).map((_, i) => (
                        <td key={i} className="p-5"><div className="h-6 bg-ivory-100 rounded" /></td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t border-ivory-200">
                    <td className="p-5 bg-ivory-50/60" />
                    {items.map((p) => (
                      <td key={p.id} className="p-5 text-center">
                        <div className="flex gap-2 justify-center">
                          <Link to={`/property/${p.id}`} className="text-[11px] tracking-[0.15em] uppercase font-semibold text-navy-900 border-b border-gold-500 pb-0.5 hover:text-gold-700">Details</Link>
                          <Link to="/contact" className="text-[11px] tracking-[0.15em] uppercase font-semibold text-charcoal-700/60 hover:text-navy-900">Enquire</Link>
                        </div>
                      </td>
                    ))}
                    {Array.from({ length: 4 - items.length }).map((_, i) => <td key={i} />)}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-charcoal-700/50">
              <Check className="w-4 h-4 text-emerald-600" /> Comparison data is illustrative demo information.
            </div>
          </>
        )}
      </div>
    </div>
  );
}
