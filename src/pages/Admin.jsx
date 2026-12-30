import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Building2, Plus, Pencil, Trash2, X, Search,
  Mail, CalendarCheck, Heart, Tag, Eye, AlertTriangle, CheckCircle2,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { CATEGORIES, IMG, inr, fmtArea } from '../data/properties';
import Reveal from '../components/Reveal';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'properties', label: 'Properties', icon: Building2 },
  { id: 'enquiries', label: 'Enquiries', icon: Mail },
  { id: 'visits', label: 'Site Visits', icon: CalendarCheck },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'categories', label: 'Categories', icon: Tag },
];

const inputCls = 'w-full bg-ivory-50 border border-ivory-200 rounded-lg px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-500';
const labelCls = 'block text-[10px] tracking-[0.18em] uppercase font-semibold text-charcoal-700/60 mb-1.5';

const CAT_IMAGES = {
  'residential-lands': IMG.lands,
  'farm-lands': IMG.farms,
  'luxury-buildings': IMG.buildings,
  'luxury-villas': IMG.villas,
  apartments: IMG.apartments,
  commercial: IMG.commercial,
};

export default function Admin() {
  const [tab, setTab] = useState('overview');
  return (
    <div className="pt-[72px] min-h-screen bg-ivory-100">
      <div className="bg-navy-950 text-ivory-50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-10 h-px bg-gold-500" />
                  <span className="text-gold-400 tracking-[0.3em] uppercase text-xs">Admin Console</span>
                </div>
                <h1 className="font-serif-display text-3xl md:text-4xl">Demo Dashboard</h1>
              </div>
              <span className="text-[11px] tracking-[0.15em] uppercase px-4 py-2 rounded-full border border-amber-400/50 text-amber-300 bg-amber-400/10">
                Demo Interface — Local Data Only
              </span>
            </div>
          </Reveal>
          <div className="flex gap-1 mt-8 overflow-x-auto pb-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase font-semibold whitespace-nowrap transition-all ${
                  tab === t.id ? 'bg-gold-500 text-navy-950' : 'text-ivory-200/70 hover:text-ivory-50 hover:bg-white/5'
                }`}
              >
                <t.icon className="w-4 h-4" /> {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {tab === 'overview' && <Overview />}
            {tab === 'properties' && <PropertiesTab />}
            {tab === 'enquiries' && <EnquiriesTab />}
            {tab === 'visits' && <VisitsTab />}
            {tab === 'wishlist' && <WishlistTab />}
            {tab === 'categories' && <CategoriesTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Overview ---------- */
function Stat({ icon: Icon, label, value, hint }) {
  return (
    <div className="bg-white rounded-2xl border border-ivory-200 p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] tracking-[0.2em] uppercase text-charcoal-700/50">{label}</div>
          <div className="font-serif-display text-3xl text-navy-900 mt-2">{value}</div>
          {hint && <div className="text-xs text-charcoal-700/50 mt-1">{hint}</div>}
        </div>
        <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
          <Icon className="w-6 h-6 text-gold-600" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}

function Overview() {
  const { properties, enquiries, visits, wishlist, compare } = useApp();
  const perCat = useMemo(() => {
    const m = {};
    properties.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1; });
    return m;
  }, [properties]);
  const maxCat = Math.max(...Object.values(perCat), 1);
  const recentEnq = enquiries.slice(0, 5);
  const recentVisits = visits.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={Building2} label="Total Properties" value={properties.length} hint="demo listings" />
        <Stat icon={Mail} label="Enquiries" value={enquiries.length} hint="demo submissions" />
        <Stat icon={CalendarCheck} label="Site Visits" value={visits.length} hint="demo requests" />
        <Stat icon={Heart} label="Wishlisted" value={wishlist.length} hint={`${compare.length}/4 comparing`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-ivory-200 p-6 shadow-card">
          <h3 className="font-serif-display text-lg text-navy-900 mb-6">Properties by Category</h3>
          <div className="space-y-4">
            {CATEGORIES.map((c) => (
              <div key={c.id}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-navy-900">{c.name}</span>
                  <span className="text-charcoal-700/60">{perCat[c.id] || 0}</span>
                </div>
                <div className="h-2 bg-ivory-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((perCat[c.id] || 0) / maxCat) * 100}%` }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-ivory-200 p-6 shadow-card">
          <h3 className="font-serif-display text-lg text-navy-900 mb-4">Recent Enquiries</h3>
          {recentEnq.length === 0 ? (
            <p className="text-sm text-charcoal-700/50 py-8 text-center">No enquiries yet — submit one from a property page.</p>
          ) : (
            <div className="divide-y divide-ivory-200">
              {recentEnq.map((e) => (
                <div key={e.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-navy-900 truncate">{e.name}</div>
                    <div className="text-xs text-charcoal-700/50 truncate">{e.propertyName || 'General enquiry'}</div>
                  </div>
                  <div className="text-xs text-charcoal-700/50 shrink-0">{new Date(e.createdAt).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-ivory-200 p-6 shadow-card">
        <h3 className="font-serif-display text-lg text-navy-900 mb-4">Recent Site Visit Requests</h3>
        {recentVisits.length === 0 ? (
          <p className="text-sm text-charcoal-700/50 py-8 text-center">No visit requests yet.</p>
        ) : (
          <div className="divide-y divide-ivory-200">
            {recentVisits.map((v) => (
              <div key={v.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-navy-900">{v.name} <span className="text-charcoal-700/50 font-normal">· {v.propertyName}</span></div>
                  <div className="text-xs text-charcoal-700/50 mt-0.5">{v.date} at {v.time}</div>
                </div>
                <span className={`text-[10px] tracking-[0.15em] uppercase font-semibold px-3 py-1 rounded-full ${
                  v.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700'
                  : v.status === 'Completed' ? 'bg-navy-900 text-gold-300'
                  : v.status === 'Cancelled' ? 'bg-red-100 text-red-700'
                  : 'bg-amber-100 text-amber-700'
                }`}>{v.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Properties ---------- */
function PropertyModal({ initial, onClose, onSave }) {
  const isNew = !initial;
  const [f, setF] = useState(initial || {
    name: '', category: 'apartments', location: '', state: 'Telangana',
    price: '', area: '', unit: 'sq.ft', bhk: '', baths: '', availability: 'New Launch',
    featured: false, description: '', developer: 'Estate Avenue Developments', possession: '2026',
  });
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const cat = CATEGORIES.find((c) => c.id === f.category);
    const images = (CAT_IMAGES[f.category] || IMG.apartments).concat(IMG.interiors).slice(0, 5);
    const prop = {
      ...f,
      id: initial?.id || `custom-${Date.now()}`,
      price: +f.price, area: +f.area,
      bhk: f.bhk ? +f.bhk : null, baths: f.baths ? +f.baths : null,
      unit: f.category === 'farm-lands' ? 'acres' : 'sq.ft',
      images,
      amenities: cat ? [...cat.tagline.split(' ').slice(0, 3), 'Gated community', 'Power backup', '24x7 security'] : ['Gated community'],
      rating: 4.5, createdAt: Date.now(), demo: true,
      floors: null, yearBuilt: f.category === 'farm-lands' || f.category === 'residential-lands' ? null : 2024,
    };
    onSave(prop);
    onClose();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-ivory-50 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-7"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-serif-display text-2xl text-navy-900">{isNew ? 'Add Property' : 'Edit Property'}</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-ivory-200" aria-label="Close"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><label className={labelCls}>Property Name</label><input required className={inputCls} value={f.name} onChange={set('name')} /></div>
          <div><label className={labelCls}>Category</label>
            <select className={inputCls} value={f.category} onChange={set('category')}>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div><label className={labelCls}>Location</label><input required className={inputCls} value={f.location} onChange={set('location')} placeholder="Area, City" /></div>
          <div><label className={labelCls}>State</label><input className={inputCls} value={f.state} onChange={set('state')} /></div>
          <div><label className={labelCls}>Price (₹)</label><input required type="number" className={inputCls} value={f.price} onChange={set('price')} /></div>
          <div><label className={labelCls}>Area</label><input required type="number" className={inputCls} value={f.area} onChange={set('area')} /></div>
          <div><label className={labelCls}>Bedrooms</label><input type="number" className={inputCls} value={f.bhk ?? ''} onChange={set('bhk')} /></div>
          <div><label className={labelCls}>Bathrooms</label><input type="number" className={inputCls} value={f.baths ?? ''} onChange={set('baths')} /></div>
          <div><label className={labelCls}>Availability</label>
            <select className={inputCls} value={f.availability} onChange={set('availability')}>
              <option>Ready to Move</option><option>Under Construction</option><option>New Launch</option>
            </select>
          </div>
          <div><label className={labelCls}>Possession</label><input className={inputCls} value={f.possession} onChange={set('possession')} /></div>
          <div className="sm:col-span-2"><label className={labelCls}>Description</label><textarea rows={3} className={inputCls} value={f.description} onChange={set('description')} /></div>
          <label className="sm:col-span-2 flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={!!f.featured} onChange={set('featured')} className="w-4 h-4 accent-gold-600" />
            <span className="text-sm text-navy-900">Mark as featured</span>
          </label>
          <div className="sm:col-span-2 flex gap-3 pt-2">
            <button type="submit" className="flex-1 bg-navy-900 text-ivory-50 py-3 rounded-xl text-xs tracking-[0.15em] uppercase font-semibold hover:bg-gold-600 hover:text-navy-950 transition-all">
              {isNew ? 'Create Property' : 'Save Changes'}
            </button>
            <button type="button" onClick={onClose} className="px-6 border border-ivory-200 rounded-xl text-xs tracking-[0.15em] uppercase font-semibold text-charcoal-700/70 hover:border-navy-900">Cancel</button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

function PropertiesTab() {
  const { properties, adminDeleteProperty, adminSaveProperty, catLabel } = useApp();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [modal, setModal] = useState(null); // 'new' | property object
  const [confirmDel, setConfirmDel] = useState(null);

  const list = properties.filter((p) =>
    (!q || `${p.name} ${p.location}`.toLowerCase().includes(q.toLowerCase())) &&
    (!cat || p.category === cat)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-gold-600 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search properties…" className={`${inputCls} pl-9`} />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className={`${inputCls} w-auto`}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button onClick={() => setModal('new')} className="flex items-center gap-2 bg-gold-500 text-navy-950 px-5 py-2.5 rounded-xl text-xs tracking-[0.15em] uppercase font-semibold hover:bg-gold-400 transition-all">
          <Plus className="w-4 h-4" /> Add Property
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-ivory-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-ivory-200 bg-ivory-50/60 text-left">
                {['Property', 'Category', 'Location', 'Price', 'Area', 'Status', ''].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-[10px] tracking-[0.18em] uppercase font-semibold text-charcoal-700/50">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {list.map((p) => (
                <tr key={p.id} className="hover:bg-ivory-50/50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover" loading="lazy" />
                      <div>
                        <div className="text-sm font-semibold text-navy-900">{p.name}</div>
                        <div className="text-xs text-charcoal-700/50">{p.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-charcoal-700/80">{catLabel(p.category)}</td>
                  <td className="px-5 py-3 text-sm text-charcoal-700/80">{p.location}</td>
                  <td className="px-5 py-3 text-sm font-semibold text-navy-900">{inr(p.price)}</td>
                  <td className="px-5 py-3 text-sm text-charcoal-700/80">{fmtArea(p)}</td>
                  <td className="px-5 py-3">
                    <span className={`text-[10px] tracking-[0.12em] uppercase font-semibold px-2.5 py-1 rounded-full ${
                      p.availability === 'Ready to Move' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>{p.availability}</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1.5 justify-end">
                      <Link to={`/property/${p.id}`} className="p-2 rounded-lg hover:bg-ivory-100 text-charcoal-700/60 hover:text-navy-900 transition-colors" title="View"><Eye className="w-4 h-4" /></Link>
                      <button onClick={() => setModal(p)} className="p-2 rounded-lg hover:bg-ivory-100 text-charcoal-700/60 hover:text-navy-900 transition-colors" title="Edit"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => setConfirmDel(p)} className="p-2 rounded-lg hover:bg-red-50 text-charcoal-700/60 hover:text-red-600 transition-colors" title="Delete"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-ivory-200 text-xs text-charcoal-700/50">{list.length} properties</div>
      </div>

      <AnimatePresence>
        {modal && <PropertyModal initial={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSave={adminSaveProperty} />}
      </AnimatePresence>

      <AnimatePresence>
        {confirmDel && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setConfirmDel(null)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-ivory-50 rounded-2xl p-7 max-w-sm w-full text-center" onClick={(e) => e.stopPropagation()}>
              <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" strokeWidth={1.4} />
              <h3 className="font-serif-display text-xl text-navy-900">Delete “{confirmDel.name}”?</h3>
              <p className="text-sm text-charcoal-700/60 mt-2">This removes the demo listing locally. You can re-add it by refreshing seed data.</p>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setConfirmDel(null)} className="flex-1 border border-ivory-200 rounded-xl py-2.5 text-xs tracking-widest uppercase font-semibold text-charcoal-700/70">Cancel</button>
                <button onClick={() => { adminDeleteProperty(confirmDel.id); setConfirmDel(null); }} className="flex-1 bg-red-600 text-white rounded-xl py-2.5 text-xs tracking-widest uppercase font-semibold hover:bg-red-500">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Enquiries ---------- */
function EnquiriesTab() {
  const { enquiries, removeEnquiry, properties } = useApp();
  const [q, setQ] = useState('');
  const list = enquiries.filter((e) => !q || `${e.name} ${e.email} ${e.propertyName}`.toLowerCase().includes(q.toLowerCase()));
  const propName = (id) => properties.find((p) => p.id === id)?.name || e_prop(id);
  function e_prop(id) { return id || '—'; }

  return (
    <div className="space-y-5">
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-gold-600 absolute left-3 top-1/2 -translate-y-1/2" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search enquiries…" className={`${inputCls} pl-9`} />
      </div>
      <div className="bg-white rounded-2xl border border-ivory-200 shadow-card overflow-hidden">
        {list.length === 0 ? (
          <p className="py-16 text-center text-sm text-charcoal-700/50">No enquiries yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead>
                <tr className="border-b border-ivory-200 bg-ivory-50/60 text-left">
                  {['Name', 'Contact', 'Property', 'Message', 'Date', ''].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-[10px] tracking-[0.18em] uppercase font-semibold text-charcoal-700/50">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {list.map((e) => (
                  <tr key={e.id} className="hover:bg-ivory-50/50">
                    <td className="px-5 py-3 text-sm font-semibold text-navy-900">{e.name}</td>
                    <td className="px-5 py-3 text-sm text-charcoal-700/80"><div>{e.phone}</div><div className="text-xs text-charcoal-700/50">{e.email}</div></td>
                    <td className="px-5 py-3 text-sm text-charcoal-700/80 max-w-[180px] truncate">{e.propertyName || propName(e.propertyId)}</td>
                    <td className="px-5 py-3 text-sm text-charcoal-700/80 max-w-[200px] truncate">{e.message || '—'}</td>
                    <td className="px-5 py-3 text-xs text-charcoal-700/50 whitespace-nowrap">{new Date(e.createdAt).toLocaleString()}</td>
                    <td className="px-5 py-3 text-right">
                      <button onClick={() => removeEnquiry(e.id)} className="p-2 rounded-lg hover:bg-red-50 text-charcoal-700/50 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Visits ---------- */
function VisitsTab() {
  const { visits, removeVisit, updateVisitStatus, properties } = useApp();
  const [filter, setFilter] = useState('All');
  const statuses = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];
  const list = visits.filter((v) => filter === 'All' || v.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex gap-2 flex-wrap">
        {statuses.map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-semibold transition-all ${filter === s ? 'bg-navy-900 text-ivory-50' : 'bg-white border border-ivory-200 text-charcoal-700/70 hover:border-navy-900'}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-ivory-200 shadow-card overflow-hidden">
        {list.length === 0 ? (
          <p className="py-16 text-center text-sm text-charcoal-700/50">No site visit requests.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead>
                <tr className="border-b border-ivory-200 bg-ivory-50/60 text-left">
                  {['Customer', 'Property', 'Date & Time', 'Contact', 'Status', ''].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-[10px] tracking-[0.18em] uppercase font-semibold text-charcoal-700/50">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {list.map((v) => (
                  <tr key={v.id} className="hover:bg-ivory-50/50">
                    <td className="px-5 py-3 text-sm font-semibold text-navy-900">{v.name}</td>
                    <td className="px-5 py-3 text-sm text-charcoal-700/80 max-w-[200px] truncate">{v.propertyName}</td>
                    <td className="px-5 py-3 text-sm text-charcoal-700/80 whitespace-nowrap">{v.date} · {v.time}</td>
                    <td className="px-5 py-3 text-sm text-charcoal-700/80"><div>{v.phone}</div><div className="text-xs text-charcoal-700/50">{v.email}</div></td>
                    <td className="px-5 py-3">
                      <select
                        value={v.status}
                        onChange={(e) => updateVisitStatus(v.id, e.target.value)}
                        className="text-xs border border-ivory-200 rounded-lg px-2 py-1.5 bg-ivory-50 focus:outline-none focus:border-gold-500"
                      >
                        {statuses.slice(1).map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button onClick={() => removeVisit(v.id)} className="p-2 rounded-lg hover:bg-red-50 text-charcoal-700/50 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Wishlist ---------- */
function WishlistTab() {
  const { wishlist, byId, toggleWishlist } = useApp();
  const items = wishlist.map(byId).filter(Boolean);
  return (
    <div className="space-y-5">
      <p className="text-sm text-charcoal-700/60">Properties wishlisted in this browser session (local demo data).</p>
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-ivory-200 py-16 text-center text-sm text-charcoal-700/50">
          <Heart className="w-10 h-10 text-ivory-200 mx-auto mb-3" /> No wishlisted properties.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-ivory-200 overflow-hidden shadow-card flex">
              <img src={p.images[0]} alt="" className="w-24 h-full object-cover" />
              <div className="p-4 flex-1 min-w-0">
                <div className="font-semibold text-sm text-navy-900 truncate">{p.name}</div>
                <div className="text-xs text-charcoal-700/50 mt-1 truncate">{p.location}</div>
                <div className="text-sm font-serif-display text-navy-900 mt-2">{inr(p.price)}</div>
                <button onClick={() => toggleWishlist(p.id)} className="mt-2 text-[10px] tracking-[0.15em] uppercase font-semibold text-red-500 hover:text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Categories ---------- */
function CategoriesTab() {
  const { properties, renameCategory, catNames, catLabel } = useApp();
  const [editing, setEditing] = useState(null);
  const [val, setVal] = useState('');

  const counts = useMemo(() => {
    const m = {};
    properties.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1; });
    return m;
  }, [properties]);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {CATEGORIES.map((c) => (
        <div key={c.id} className="bg-white rounded-2xl border border-ivory-200 overflow-hidden shadow-card">
          <div className="relative h-40">
            <img src={c.image} alt={c.name} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              {editing === c.id ? (
                <input
                  autoFocus
                  value={val}
                  onChange={(e) => setVal(e.target.value)}
                  onBlur={() => { if (val.trim()) renameCategory(c.id, val.trim()); setEditing(null); }}
                  onKeyDown={(e) => { if (e.key === 'Enter') { if (val.trim()) renameCategory(c.id, val.trim()); setEditing(null); } if (e.key === 'Escape') setEditing(null); }}
                  className="bg-white/90 rounded-lg px-2 py-1 text-sm font-semibold text-navy-900 w-full"
                />
              ) : (
                <button
                  onClick={() => { setEditing(c.id); setVal(catLabel(c.id)); }}
                  className="font-serif-display text-lg text-ivory-50 text-left hover:text-gold-300 transition-colors"
                  title="Click to rename"
                >
                  {catLabel(c.id)}
                </button>
              )}
              <span className="text-[10px] tracking-[0.15em] uppercase text-gold-300 bg-navy-950/60 px-2.5 py-1 rounded-full">{counts[c.id] || 0} listings</span>
            </div>
          </div>
          <div className="p-4">
            <p className="text-xs text-charcoal-700/60 leading-relaxed">{c.tagline}</p>
            <div className="mt-3 flex items-center justify-between text-[11px] text-charcoal-700/50">
              <span>ID: {c.id}</span>
              {catNames[c.id] && <button onClick={() => renameCategory(c.id, '')} className="text-gold-700 hover:underline">Reset name</button>}
            </div>
          </div>
        </div>
      ))}
      <div className="sm:col-span-2 lg:col-span-3 bg-navy-950 text-ivory-200/70 rounded-2xl p-5 text-sm flex items-center gap-3">
        <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0" />
        Category renames are stored locally and reflected across the site. Category structure itself is fixed in this demo.
      </div>
    </div>
  );
}
