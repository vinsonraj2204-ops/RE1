import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Mail, Phone, MapPin, Globe, AtSign, Send, Share2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '../data/properties';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <footer className="bg-navy-950 text-ivory-200 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 gold-hairline opacity-60" />
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-sm bg-gold-500/15 border border-gold-500/40 flex items-center justify-center">
              <Landmark className="w-5 h-5 text-gold-400" strokeWidth={1.5} />
            </span>
            <span className="font-serif-display text-xl text-ivory-50">
              ESTATE <span className="text-gold-400">AVENUE</span>
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-ivory-200/70">
            A curated marketplace for extraordinary properties in Hyderabad. Discover, compare and own spaces across Jubilee Hills, Gachibowli, Kokapet and beyond.
          </p>
          <div className="mt-6 flex gap-3">
            {[Globe, AtSign, Send, Share2].map((Icon, i) => (
              <a key={i} href="#" onClick={(e) => e.preventDefault()} aria-label="Social link"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-navy-950 transition-all duration-300">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif-display text-lg text-ivory-50 mb-5">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {[
              ['Home', '/'],
              ['Properties', '/properties'],
              ['Luxury Collection', '/properties?featured=1'],
              ['Wishlist', '/wishlist'],
              ['Compare Properties', '/compare'],
              ['About Us', '/about'],
              ['Contact', '/contact'],
              ['Admin Demo', '/admin'],
            ].map(([label, to]) => (
              <li key={label}>
                <Link to={to} className="text-ivory-200/70 hover:text-gold-300 transition-colors inline-flex items-center gap-2 group">
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif-display text-lg text-ivory-50 mb-5">Categories</h4>
          <ul className="space-y-3 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link to={`/properties?category=${c.id}`} className="text-ivory-200/70 hover:text-gold-300 transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif-display text-lg text-ivory-50 mb-5">Stay Inspired</h4>
          <p className="text-sm text-ivory-200/70 mb-4">Receive curated property collections and market insights.</p>
          {subscribed ? (
            <div className="flex items-center gap-2 text-gold-300 text-sm">
              <CheckCircle2 className="w-4 h-4" /> Subscribed (demo)
            </div>
          ) : (
            <form onSubmit={subscribe} className="flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 min-w-0 bg-white/5 border border-white/15 rounded-l-full px-4 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:outline-none focus:border-gold-500/60"
              />
              <button className="bg-gold-500 text-navy-950 px-5 rounded-r-full hover:bg-gold-400 transition-colors" aria-label="Subscribe">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
          <div className="mt-6 space-y-2.5 text-sm text-ivory-200/70">
            <div className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-gold-500" /> Hyderabad, Telangana, India (demo office)</div>
            <div className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-gold-500" /> +91 90000 00000</div>
            <div className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-gold-500" /> hello@estateavenue.demo</div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ivory-200/50">
          <p>© {new Date().getFullYear()} ESTATE AVENUE. All rights reserved. Demo website — listings are illustrative only.</p>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-gold-300 transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-gold-300 transition-colors">Terms & Conditions</Link>
            <Link to="/admin" className="hover:text-gold-300 transition-colors">Admin Demo</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
