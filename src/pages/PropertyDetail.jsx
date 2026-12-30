
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin, Heart, GitCompareArrows, BedDouble, Bath, Ruler, Calendar,
  Building2, BadgeCheck, ArrowLeft, Send, Check, Landmark, TrainFront,
  GraduationCap, Hospital, Trees, Star, Phone, Plane,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { inr, fmtArea, LOCALITY_COORDS, LOCALITY_TIER } from '../data/properties';
import Gallery from '../components/Gallery';
import Reveal from '../components/Reveal';
import EnquiryForm from '../components/EnquiryForm';
import PropertyCard from '../components/PropertyCard';

const LANDMARKS_BY_TIER = {
  luxury: [
    { icon: Landmark, name: 'Financial District towers & business spine' },
    { icon: Trees, name: 'Jubilee Hills–Banjara Hills green belt' },
    { icon: Star, name: 'Upmarket retail & dining — Banjara Hills' },
    { icon: GraduationCap, name: 'Premium schools & international curriculum' },
    { icon: TrainFront, name: 'Metro & ORR connectivity' },
  ],
  residential: [
    { icon: GraduationCap, name: 'Schools & colleges across the western corridors' },
    { icon: Hospital, name: 'Multi-speciality hospitals & clinics' },
    { icon: TrainFront, name: 'Metro corridor & bus connectivity' },
    { icon: Trees, name: 'Local parks & community spaces' },
    { icon: Landmark, name: 'Neighbourhood retail & markets' },
  ],
  emerging: [
    { icon: Plane, name: 'Shamshabad (RGIA) airport corridor' },
    { icon: TrainFront, name: 'Outer Ring Road & metro extensions' },
    { icon: Landmark, name: 'Developing social infrastructure' },
    { icon: Trees, name: 'Open surroundings & planned layouts' },
    { icon: Hospital, name: 'Upcoming healthcare facilities' },
  ],
};

export default function PropertyDetail() {
  const { id } = useParams();
  const { byId, wishlist, toggleWishlist, compare, toggleCompare, properties, catLabel } = useApp();
  const p = byId(id);
  const navigate = useNavigate();


  if (!p) {
    return (
      <div className="pt-40 pb-24 min-h-screen bg-ivory-50 text-center">
        <h1 className="font-serif-display text-4xl text-navy-900">Property not found</h1>
        <Link to="/properties" className="mt-6 inline-block bg-navy-900 text-ivory-50 px-8 py-3 rounded-full text-sm tracking-widest uppercase">Browse Properties</Link>
      </div>
    );
  }

  const wished = wishlist.includes(p.id);
  const compared = compare.includes(p.id);
  const similar = properties
    .filter((x) => x.id !== p.id && x.category === p.category)
    .slice(0, 4);

  const [lat, lon] = LOCALITY_COORDS[p.locality] || [17.385, 78.487];
  const d = 0.055;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - d}%2C${lat - d * 0.75}%2C${lon + d}%2C${lat + d * 0.75}&layer=mapnik&marker=${lat}%2C${lon}`;
  const tier = LOCALITY_TIER[p.locality] || 'residential';
  const landmarks = LANDMARKS_BY_TIER[tier];

  return (
    <div className="pt-[72px] min-h-screen bg-ivory-50">
      {/* breadcrumb */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-8">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-charcoal-700/60 hover:text-navy-900 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 mt-5">
        <Gallery images={p.images} name={p.name} />
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12 grid lg:grid-cols-3 gap-10">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-12">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] tracking-[0.2em] uppercase font-semibold px-3.5 py-1.5 rounded-full bg-gold-500/15 text-gold-700 border border-gold-500/40">
                {catLabel(p.category)}
              </span>
              <span className="text-[11px] tracking-[0.2em] uppercase font-semibold px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/30">
                {p.availability}
              </span>
              {p.featured && <span className="text-[11px] tracking-[0.2em] uppercase font-semibold px-3.5 py-1.5 rounded-full bg-navy-900 text-gold-300">Featured</span>}
            </div>
            <h1 className="font-serif-display text-4xl md:text-5xl text-navy-900 mt-4 leading-tight">{p.name}</h1>
            <div className="flex items-center gap-2 mt-3 text-charcoal-700/70">
              <MapPin className="w-4 h-4 text-gold-600" /> {p.location}, {p.state}
              <span className="mx-2">·</span>
              <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-gold-500 text-gold-500" /> {p.rating} rating</span>
            </div>
          </Reveal>

          {/* Price card */}
          <Reveal delay={0.05}>
            <div className="bg-navy-900 rounded-2xl p-7 text-ivory-50 flex flex-wrap items-center justify-between gap-6 shadow-luxe">
              <div>
                <div className="text-[11px] tracking-[0.25em] uppercase text-gold-300">Total Price</div>
                <div className="font-serif-display text-4xl mt-1">{inr(p.price)}</div>
                <div className="text-ivory-200/60 text-sm mt-1">{fmtArea(p)} · {inr(Math.round(p.price / (p.unit === 'acres' ? p.area * 43560 : p.area)))}/sq.ft approx</div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => toggleWishlist(p.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs tracking-[0.15em] uppercase font-semibold border transition-all ${wished ? 'bg-gold-500 border-gold-500 text-navy-950' : 'border-white/25 text-ivory-50 hover:border-gold-400'}`}
                >
                  <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} /> {wished ? 'Saved' : 'Wishlist'}
                </button>
                <button
                  onClick={() => toggleCompare(p.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs tracking-[0.15em] uppercase font-semibold border transition-all ${compared ? 'bg-gold-500 border-gold-500 text-navy-950' : 'border-white/25 text-ivory-50 hover:border-gold-400'}`}
                >
                  <GitCompareArrows className="w-4 h-4" /> {compared ? 'Comparing' : 'Compare'}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Key facts */}
          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                p.bhk && { icon: BedDouble, label: 'Bedrooms', value: `${p.bhk} BHK` },
                p.baths && { icon: Bath, label: 'Bathrooms', value: `${p.baths}` },
                { icon: Ruler, label: p.unit === 'acres' ? 'Land Area' : 'Built-up Area', value: fmtArea(p) },
                { icon: Calendar, label: 'Possession', value: p.possession },
                p.floors && { icon: Building2, label: 'Floors', value: `#${p.floors}` },
                p.yearBuilt && { icon: BadgeCheck, label: 'Year Built', value: p.yearBuilt },
                { icon: Landmark, label: 'Category', value: catLabel(p.category) },
                { icon: Star, label: 'Rating', value: `${p.rating} / 5` },
              ].filter(Boolean).map((f, i) => (
                <div key={i} className="bg-white rounded-xl border border-ivory-200 p-4 text-center">
                  <f.icon className="w-5 h-5 text-gold-600 mx-auto mb-2" strokeWidth={1.5} />
                  <div className="text-[10px] tracking-[0.15em] uppercase text-charcoal-700/50">{f.label}</div>
                  <div className="font-semibold text-navy-900 text-sm mt-1">{f.value}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Description */}
          <Reveal>
            <h2 className="font-serif-display text-2xl text-navy-900 mb-4">About this property</h2>
            <p className="text-charcoal-700/80 leading-relaxed font-light">{p.description}</p>
            <p className="text-charcoal-700/80 leading-relaxed font-light mt-4">
              Developed by <span className="font-semibold text-navy-900">{p.developer}</span>, this is an illustrative demo listing presented by ESTATE AVENUE. Details, imagery and availability are representative and intended for demonstration purposes only.
            </p>
          </Reveal>

          {/* Amenities */}
          <Reveal>
            <h2 className="font-serif-display text-2xl text-navy-900 mb-5">Amenities & Facilities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {p.amenities.map((a) => (
                <div key={a} className="flex items-center gap-2.5 bg-white border border-ivory-200 rounded-xl px-4 py-3">
                  <Check className="w-4 h-4 text-gold-600 shrink-0" />
                  <span className="text-sm text-navy-900">{a}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Map */}
          <Reveal>
            <h2 className="font-serif-display text-2xl text-navy-900 mb-2">Location — {p.locality}, Hyderabad</h2>
            <p className="text-sm text-charcoal-700/60 mb-5 font-light">Approximate locality position shown for demo purposes.</p>
            <div className="rounded-2xl overflow-hidden border border-ivory-200 shadow-card">
              <iframe
                title={`Map of ${p.locality}, Hyderabad`}
                src={mapSrc}
                className="w-full h-80 grayscale-[30%] contrast-[1.05]"
                loading="lazy"
              />
            </div>
            <div className="mt-5 space-y-2.5">
              {landmarks.map((l) => (
                <div key={l.name} className="flex items-center gap-3 bg-white border border-ivory-200 rounded-xl px-4 py-3">
                  <l.icon className="w-4 h-4 text-gold-600" />
                  <span className="text-sm text-navy-900">{l.name}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Developer */}
          <Reveal>
            <div className="bg-white rounded-2xl border border-ivory-200 p-7 flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-navy-900 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-gold-400" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.2em] uppercase text-charcoal-700/50">Developer / Seller</div>
                  <div className="font-serif-display text-xl text-navy-900">{p.developer}</div>
                </div>
              </div>
              <div className="flex gap-3">
                <a href={`tel:+919000000000`} className="flex items-center gap-2 border border-ivory-200 px-5 py-2.5 rounded-full text-xs tracking-widest uppercase font-semibold text-navy-900 hover:border-gold-500 hover:text-gold-700 transition-all">
                  <Phone className="w-4 h-4" /> Call
                </a>
                <button onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center gap-2 bg-navy-900 text-ivory-50 px-5 py-2.5 rounded-full text-xs tracking-widest uppercase font-semibold hover:bg-gold-600 hover:text-navy-950 transition-all">
                  <Send className="w-4 h-4" /> Enquire
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div id="enquiry" className="sticky top-24 space-y-5">
            <EnquiryForm fixedProperty={p} />
            <div className="bg-navy-950 text-ivory-200 rounded-2xl p-6 text-sm">
              <div className="flex items-center gap-2 text-gold-300 font-semibold text-xs tracking-[0.2em] uppercase mb-3">
                <BadgeCheck className="w-4 h-4" /> Demo Listing
              </div>
              <p className="leading-relaxed text-ivory-200/70 text-[13px]">
                This is an illustrative demo property created for the ESTATE AVENUE showcase. It does not represent a real, available listing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Similar */}
      {similar.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 lg:px-8 pb-24">
          <Reveal>
            <h2 className="font-serif-display text-3xl text-navy-900 mb-8">Similar {catLabel(p.category)}</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similar.map((s, i) => <PropertyCard key={s.id} property={s} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
