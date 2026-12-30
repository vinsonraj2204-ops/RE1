import { Link } from 'react-router-dom';
import { Award, Eye, Compass, ShieldCheck, ArrowRight } from 'lucide-react';
import { IMG } from '../data/properties';
import Reveal from '../components/Reveal';
import EnquiryForm from '../components/EnquiryForm';

const VALUES = [
  { icon: Eye, title: 'Editorial Curation', text: 'Every listing is photographed and written like a magazine feature — not a classified ad.' },
  { icon: Compass, title: 'Effortless Discovery', text: 'Powerful filters, smart compare and wishlists turn hours of scrolling into minutes of deciding.' },
  { icon: ShieldCheck, title: 'Trust First', text: 'Transparent details, clear demo labeling and local-first privacy — no dark patterns.' },
  { icon: Award, title: 'Luxury Standard', text: 'From farm acreage to penthouses, the bar for entry is uncompromising.' },
];

export default function About() {
  return (
    <div className="pt-[72px] min-h-screen bg-ivory-50">
      {/* Hero */}
      <section className="relative bg-navy-950 text-ivory-50 overflow-hidden">
        <img src={IMG.heroAlt} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 to-navy-950" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-px bg-gold-500" />
              <span className="text-gold-400 tracking-[0.3em] uppercase text-xs">Our Story</span>
            </div>
            <h1 className="font-serif-display text-4xl md:text-6xl max-w-3xl leading-tight">
              We believe property search should feel like <span className="italic text-gold-gradient">flipping a luxury magazine</span>
            </h1>
            <p className="text-ivory-200/70 mt-6 max-w-xl font-light text-lg">
              ESTATE AVENUE is a design-led demo marketplace imagining the future of real estate discovery — where every listing is an experience.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="relative">
            <img src={IMG.interiors[0]} alt="Estate Avenue interior" className="rounded-2xl shadow-luxe w-full h-[420px] object-cover" loading="lazy" />
            <div className="absolute -bottom-6 -right-4 md:-right-6 w-44 h-44 rounded-2xl overflow-hidden border-4 border-ivory-50 shadow-luxe hidden sm:block">
              <img src={IMG.villas[3]} alt="" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif-display text-3xl md:text-4xl text-navy-900 leading-tight">Born from a frustration with <span className="italic text-gold-700">ordinary portals</span></h2>
          <div className="mt-6 space-y-4 text-charcoal-700/80 leading-relaxed font-light">
            <p>Property portals promised choice but delivered clutter — grainy photos, hidden charges, endless scrolling. ESTATE AVENUE was imagined as the antidote: a curated, magazine-grade marketplace where design is the differentiator.</p>
            <p>Today, this demo experience showcases 100+ illustrative listings across six categories — searchable, comparable, wishlisted and enquiry-ready, entirely in your browser.</p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[['100+', 'Demo Listings'], ['6', 'Categories'], ['27', 'Localities']].map(([v, l]) => (
              <div key={l} className="bg-white rounded-xl border border-ivory-200 p-4 text-center">
                <div className="font-serif-display text-2xl text-navy-900">{v}</div>
                <div className="text-[10px] tracking-[0.15em] uppercase text-charcoal-700/50 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-ivory-100 py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Reveal className="text-center mb-14">
            <h2 className="font-serif-display text-4xl text-navy-900">What we <span className="italic text-gold-700">stand for</span></h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-7 border border-ivory-200 hover:shadow-luxe hover:-translate-y-1 transition-all duration-500 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-5">
                    <v.icon className="w-6 h-6 text-gold-600" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif-display text-lg text-navy-900">{v.title}</h3>
                  <p className="text-sm text-charcoal-700/70 mt-2 font-light leading-relaxed">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Enquiry */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-px bg-gold-500" />
              <span className="text-gold-700 tracking-[0.3em] uppercase text-xs">Get in Touch</span>
            </div>
            <h2 className="font-serif-display text-4xl text-navy-900 leading-tight">Talk to a <span className="italic text-gold-700">property advisor</span></h2>
            <p className="text-charcoal-700/70 mt-5 font-light leading-relaxed max-w-md">
              Whether you're buying, selling or simply exploring, our (demo) advisors are here to help you find the address that fits your ambition.
            </p>
            <div className="mt-8 space-y-4">
              {[
                ['Headquarters', 'Hyderabad, Telangana, India (demo office)'],
                ['Phone', '+91 90000 00000'],
                ['Email', 'hello@estateavenue.demo'],
                ['Hours', 'Mon – Sat, 10:00 AM – 7:00 PM IST'],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 items-start">
                  <span className="text-[11px] tracking-[0.15em] uppercase font-semibold text-gold-700 w-28 shrink-0 pt-1">{k}</span>
                  <span className="text-sm text-charcoal-700/80">{v}</span>
                </div>
              ))}
            </div>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-[13px] tracking-[0.15em] uppercase font-semibold text-navy-900 group">
              Full Contact Page <ArrowRight className="w-4 h-4 text-gold-600 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
