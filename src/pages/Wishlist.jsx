import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../store/AppContext';
import PropertyCard from '../components/PropertyCard';
import Reveal from '../components/Reveal';

export default function Wishlist() {
  const { wishlist, byId } = useApp();
  const items = wishlist.map(byId).filter(Boolean);

  return (
    <div className="pt-[72px] min-h-screen bg-ivory-50">
      <section className="bg-navy-950 text-ivory-50 py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-px bg-gold-500" />
              <span className="text-gold-400 tracking-[0.3em] uppercase text-xs">Saved</span>
            </div>
            <h1 className="font-serif-display text-4xl md:text-5xl">Your Wishlist</h1>
            <p className="text-ivory-200/60 mt-3 font-light">{items.length} {items.length === 1 ? 'property' : 'properties'} saved · stored locally in this browser</p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-ivory-200 py-24 text-center">
            <Heart className="w-14 h-14 text-ivory-200 mx-auto mb-5" strokeWidth={1.2} />
            <h3 className="font-serif-display text-2xl text-navy-900">Nothing saved yet</h3>
            <p className="text-charcoal-700/60 text-sm mt-2 font-light">Tap the heart on any property to build your shortlist.</p>
            <Link to="/properties" className="mt-7 inline-flex items-center gap-2 bg-navy-900 text-ivory-50 px-7 py-3 rounded-full text-xs tracking-[0.15em] uppercase font-semibold hover:bg-gold-600 hover:text-navy-950 transition-all">
              Explore Properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
