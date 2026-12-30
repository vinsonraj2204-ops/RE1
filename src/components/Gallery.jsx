import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';

export default function Gallery({ images, name }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = () => setActive((a) => (a - 1 + images.length) % images.length);
  const next = () => setActive((a) => (a + 1) % images.length);

  return (
    <>
      <div className="grid grid-cols-4 gap-3 h-[300px] md:h-[480px]">
        <motion.button
          onClick={() => setLightbox(true)}
          className="col-span-4 md:col-span-2 relative rounded-2xl overflow-hidden group"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              src={images[active]}
              alt={name}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/30 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-navy-950/70 text-ivory-50 text-xs tracking-[0.15em] uppercase px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur">
              <Expand className="w-4 h-4" /> View All Photos
            </span>
          </div>
        </motion.button>

        <div className="hidden md:grid grid-cols-2 gap-3 col-span-2 grid-rows-2">
          {images.slice(1, 5).map((src, i) => (
            <button
              key={i}
              onClick={() => { setActive(i + 1); setLightbox(true); }}
              className="relative rounded-xl overflow-hidden group"
            >
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </button>
          ))}
          {images.length < 5 && <div className="rounded-xl bg-ivory-100" />}
        </div>
      </div>

      {/* mobile thumbs */}
      <div className="flex gap-2 mt-3 md:hidden overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button key={i} onClick={() => setActive(i)} className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${active === i ? 'border-gold-500' : 'border-transparent opacity-60'}`}>
            <img src={src} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* desktop controls */}
      <div className="hidden md:flex items-center justify-between mt-3">
        <div className="flex gap-2">
          {images.slice(0, 5).map((src, i) => (
            <button key={i} onClick={() => setActive(i)} className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${active === i ? 'border-gold-500' : 'border-transparent opacity-50 hover:opacity-90'}`}>
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={prev} className="w-10 h-10 rounded-full border border-ivory-200 flex items-center justify-center hover:bg-navy-900 hover:text-ivory-50 hover:border-navy-900 transition-all" aria-label="Previous"><ChevronLeft className="w-5 h-5" /></button>
          <button onClick={next} className="w-10 h-10 rounded-full border border-ivory-200 flex items-center justify-center hover:bg-navy-900 hover:text-ivory-50 hover:border-navy-900 transition-all" aria-label="Next"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-navy-950/95 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setLightbox(false)}
          >
            <button onClick={() => setLightbox(false)} className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-ivory-50 hover:bg-gold-500 hover:text-navy-950 transition-all" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-ivory-50 hover:bg-gold-500 hover:text-navy-950 transition-all" aria-label="Previous">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <motion.img
              key={active}
              src={images[active]}
              alt={name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[92vw] max-h-[85vh] rounded-xl object-contain"
            />
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-ivory-50 hover:bg-gold-500 hover:text-navy-950 transition-all" aria-label="Next">
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-6 text-ivory-200/70 text-sm tracking-widest">
              {active + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
