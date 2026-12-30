import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, GitCompareArrows, Menu, X, Landmark } from 'lucide-react';
import { useApp } from '../store/AppContext';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/properties?category=luxury-villas', label: 'Categories' },
  { to: '/properties?featured=1', label: 'Luxury Collection' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { wishlist, compare } = useApp();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const solid = scrolled || !isHome || open;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          solid
            ? 'bg-navy-950/90 backdrop-blur-xl border-b border-white/10 shadow-luxe'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-sm bg-gold-500/15 border border-gold-500/40 flex items-center justify-center group-hover:bg-gold-500/25 transition-colors">
              <Landmark className="w-5 h-5 text-gold-400" strokeWidth={1.5} />
            </span>
            <span className={`font-serif-display text-lg tracking-wide transition-colors ${solid ? 'text-ivory-50' : 'text-ivory-50'}`}>
              ESTATE <span className="text-gold-400">AVENUE</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {LINKS.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                className={({ isActive }) =>
                  `relative text-[13px] tracking-[0.14em] uppercase font-medium transition-colors ${
                    isActive ? 'text-gold-300' : 'text-ivory-100/80 hover:text-ivory-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-gold-400 transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 text-ivory-100" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold-500 text-navy-950 text-[10px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to="/compare"
              className="relative p-2.5 rounded-full hover:bg-white/10 transition-colors hidden sm:block"
              aria-label="Compare"
            >
              <GitCompareArrows className="w-5 h-5 text-ivory-100" strokeWidth={1.6} />
              {compare.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold-500 text-navy-950 text-[10px] font-semibold flex items-center justify-center">
                  {compare.length}
                </span>
              )}
            </Link>
            <Link
              to="/admin"
              className="hidden md:inline-flex text-[12px] tracking-[0.12em] uppercase px-4 py-2 border border-gold-500/50 text-gold-300 rounded-full hover:bg-gold-500/10 transition-colors"
            >
              Admin
            </Link>
            <Link
              to="/contact"
              className="hidden sm:inline-flex text-[12px] tracking-[0.12em] uppercase px-5 py-2.5 bg-gold-500 text-navy-950 font-semibold rounded-full hover:bg-gold-400 transition-colors shadow-gold"
            >
              Login / Sign Up
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2.5 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6 text-ivory-50" /> : <Menu className="w-6 h-6 text-ivory-50" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-navy-950/98 backdrop-blur-2xl flex flex-col pt-28 px-8"
          >
            <nav className="flex flex-col gap-2">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `block py-3 font-serif-display text-3xl ${isActive ? 'text-gold-400' : 'text-ivory-100'}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto pb-10 flex flex-col gap-3">
              <Link to="/wishlist" className="flex items-center gap-3 text-ivory-200 py-2">
                <Heart className="w-5 h-5 text-gold-400" /> Wishlist ({wishlist.length})
              </Link>
              <Link to="/compare" className="flex items-center gap-3 text-ivory-200 py-2">
                <GitCompareArrows className="w-5 h-5 text-gold-400" /> Compare ({compare.length}/4)
              </Link>
              <Link to="/admin" className="text-gold-400 tracking-[0.15em] uppercase text-sm py-2">Admin Demo →</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
