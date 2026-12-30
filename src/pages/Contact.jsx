import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Reveal from '../components/Reveal';
import EnquiryForm from '../components/EnquiryForm';
import { IMG } from '../data/properties';

export default function Contact() {
  return (
    <div className="pt-[72px] min-h-screen bg-ivory-50">
      <section className="bg-navy-950 text-ivory-50 py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-px bg-gold-500" />
              <span className="text-gold-400 tracking-[0.3em] uppercase text-xs">Contact</span>
            </div>
            <h1 className="font-serif-display text-4xl md:text-5xl">Begin the Conversation</h1>
            <p className="text-ivory-200/60 mt-3 font-light">Enquiries and site-visit requests are demo submissions stored locally.</p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <Reveal>
            <div className="rounded-2xl overflow-hidden h-64 shadow-card">
              <img src={IMG.lands[4]} alt="Estate Avenue office" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          {[
            { icon: MapPin, title: 'Visit Us', lines: ['Hyderabad, Telangana', 'India (demo office)'] },
            { icon: Phone, title: 'Call Us', lines: ['+91 90000 00000', '+91 90000 00001'] },
            { icon: Mail, title: 'Write to Us', lines: ['hello@estateavenue.demo', 'careers@estateavenue.demo'] },
            { icon: Clock, title: 'Working Hours', lines: ['Mon – Sat: 10:00 AM – 7:00 PM', 'Sunday: By appointment'] },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="bg-white rounded-2xl border border-ivory-200 p-6 flex gap-4 items-start hover:shadow-card transition-shadow">
                <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center shrink-0">
                  <c.icon className="w-5 h-5 text-gold-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 text-sm">{c.title}</h3>
                  {c.lines.map((l) => <p key={l} className="text-sm text-charcoal-700/70 mt-1">{l}</p>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="lg:col-span-3">
          <EnquiryForm />
        </Reveal>
      </section>
    </div>
  );
}
