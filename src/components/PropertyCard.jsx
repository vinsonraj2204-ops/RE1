import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, GitCompareArrows, MapPin, ArrowUpRight, BedDouble, Bath, Ruler, BadgeCheck } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { inr, fmtArea } from '../data/properties';

export default function PropertyCard({ property: p, index = 0 }) {
  const { wishlist, toggleWishlist, compare, toggleCompare, catLabel } = useApp();
  const [hover, setHover] = useState(false);
  const ref = useRef(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  const wished = wishlist.includes(p.id);
  const compared = compare.includes(p.id);
  const compareFull = compare.length >= 4 && !compared;
  const altImg = p.images[1] || p.images[0];

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); mx.set(0.5); my.set(0.5); }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 900 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-luxe transition-shadow duration-500 will-change-transform"
    >
      {/* Image */}
      <Link to={`/property/${p.id}`} className="block relative aspect-[4/3] overflow-hidden" style={{ transform: 'translateZ(20px)' }}>
        <img
          src={hover ? altImg : p.images[0]}
          alt={p.name}
          loading="lazy"
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/20 opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="text-[10px] tracking-[0.18em] uppercase font-semibold px-3 py-1.5 rounded-full bg-navy-950/70 backdrop-blur text-gold-300 border border-gold-500/30">
            {catLabel(p.category)}
          </span>
          {p.featured && (
            <span className="text-[10px] tracking-[0.18em] uppercase font-semibold px-3 py-1.5 rounded-full bg-gold-500 text-navy-950 w-fit">
              Featured
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(p.id); }}
            aria-label="Wishlist"
            className={`w-9 h-9 rounded-full backdrop-blur flex items-center justify-center border transition-all duration-300 ${
              wished ? 'bg-gold-500 border-gold-500 text-navy-950' : 'bg-navy-950/50 border-white/25 text-white hover:bg-gold-500 hover:text-navy-950'
            }`}
          >
            <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); toggleCompare(p.id); }}
            aria-label="Compare"
            disabled={compareFull}
            className={`w-9 h-9 rounded-full backdrop-blur flex items-center justify-center border transition-all duration-300 ${
              compared ? 'bg-gold-500 border-gold-500 text-navy-950' : 'bg-navy-950/50 border-white/25 text-white hover:bg-gold-500 hover:text-navy-950'
            } ${compareFull ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <GitCompareArrows className="w-4 h-4" />
          </button>
        </div>

        {/* Availability pill bottom-left */}
        <div className="absolute bottom-4 left-4">
          <span className={`text-[10px] tracking-[0.15em] uppercase font-medium px-3 py-1.5 rounded-full backdrop-blur ${
            p.availability === 'Ready to Move'
              ? 'bg-emerald-500/90 text-white'
              : p.availability === 'New Launch'
              ? 'bg-gold-500 text-navy-950'
              : 'bg-white/15 text-white border border-white/30'
          }`}>
            {p.availability}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-4 right-4 text-right">
          <div className="font-serif-display text-xl text-ivory-50">{inr(p.price)}</div>
          <div className="text-[11px] text-ivory-200/80">{fmtArea(p)}</div>
        </div>
      </Link>

      {/* Body */}
      <div className="p-5" style={{ transform: 'translateZ(30px)' }}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to={`/property/${p.id}`}>
              <h3 className="font-serif-display text-lg text-navy-900 group-hover:text-gold-700 transition-colors leading-snug">
                {p.name}
              </h3>
            </Link>
            <div className="flex items-center gap-1.5 mt-1.5 text-sm text-charcoal-700/70">
              <MapPin className="w-3.5 h-3.5 text-gold-600" />
              {p.location}
            </div>
          </div>
          <div className="flex items-center gap-1 text-gold-600 text-sm font-medium shrink-0">
            <BadgeCheck className="w-4 h-4" /> {p.rating}
          </div>
        </div>

        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-ivory-200 text-[13px] text-charcoal-700/80">
          {p.bhk && (
            <span className="flex items-center gap-1.5"><BedDouble className="w-4 h-4 text-gold-600" />{p.bhk} Beds</span>
          )}
          {p.baths && (
            <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-gold-600" />{p.baths} Baths</span>
          )}
          <span className="flex items-center gap-1.5"><Ruler className="w-4 h-4 text-gold-600" />{p.unit}</span>
        </div>

        <Link
          to={`/property/${p.id}`}
          className="mt-4 inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase font-semibold text-navy-900 group/link"
        >
          <span className="relative">
            View Details
            <span className="absolute -bottom-0.5 left-0 w-full h-px bg-gold-500 scale-x-0 group-hover/link:scale-x-100 origin-left transition-transform duration-300" />
          </span>
          <ArrowUpRight className="w-4 h-4 text-gold-600 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </Link>
      </div>

      {/* gold border glow on hover */}
      <div className={`pointer-events-none absolute inset-0 rounded-2xl border border-gold-500/0 transition-all duration-500 ${hover ? 'border-gold-500/40 shadow-gold' : ''}`} />
    </motion.article>
  );
}
