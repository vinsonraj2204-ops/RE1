import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CalendarCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../store/AppContext';

const inputCls =
  'w-full bg-white/60 border border-ivory-200 rounded-xl px-4 py-3 text-sm text-navy-900 placeholder:text-charcoal-700/40 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all';
const labelCls = 'block text-[11px] tracking-[0.18em] uppercase font-semibold text-charcoal-700/70 mb-2';

function Field({ label, children, error }) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{error}</p>}
    </div>
  );
}

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const phoneOk = (v) => /^[+\d][\d\s-]{7,14}$/.test(v);

export default function EnquiryForm({ fixedProperty, compact = false }) {
  const { properties, addEnquiry, addVisit } = useApp();
  const [mode, setMode] = useState('enquiry'); // 'enquiry' | 'visit'
  const [done, setDone] = useState(null);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: '', phone: '', email: '', propertyId: fixedProperty?.id || '',
    message: '', date: '', time: '',
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const propOptions = fixedProperty ? [fixedProperty] : properties;

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!phoneOk(form.phone)) errs.phone = 'Enter a valid mobile number';
    if (!emailOk(form.email)) errs.email = 'Enter a valid email address';
    if (mode === 'visit') {
      if (!form.propertyId) errs.propertyId = 'Select a property';
      if (!form.date) errs.date = 'Select a visit date';
      if (!form.time) errs.time = 'Select a time slot';
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const prop = propOptions.find((p) => p.id === form.propertyId);
    if (mode === 'enquiry') {
      addEnquiry({ type: 'enquiry', name: form.name, phone: form.phone, email: form.email, propertyId: form.propertyId, propertyName: prop?.name || '', message: form.message });
      setDone('enquiry');
    } else {
      addVisit({ name: form.name, phone: form.phone, email: form.email, propertyId: form.propertyId, propertyName: prop?.name || '', date: form.date, time: form.time, message: form.message });
      setDone('visit');
    }
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-14 px-6"
      >
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }}>
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" strokeWidth={1.2} />
        </motion.div>
        <h3 className="font-serif-display text-2xl text-navy-900 mt-6">
          {done === 'enquiry' ? 'Enquiry Received' : 'Site Visit Requested'}
        </h3>
        <p className="text-sm text-charcoal-700/70 mt-3 max-w-sm mx-auto leading-relaxed">
          Thank you{form.name ? `, ${form.name.split(' ')[0]}` : ''}. Your {done === 'enquiry' ? 'enquiry' : 'site visit request'} has been recorded as a <span className="font-semibold text-gold-700">demo submission</span> and stored locally in this browser.
        </p>
        <button
          onClick={() => { setDone(null); setForm({ name: '', phone: '', email: '', propertyId: fixedProperty?.id || '', message: '', date: '', time: '' }); }}
          className="mt-6 text-[12px] tracking-[0.18em] uppercase font-semibold text-navy-900 border-b border-gold-500 pb-1 hover:text-gold-700 transition-colors"
        >
          Submit another
        </button>
      </motion.div>
    );
  }

  return (
    <div className={compact ? '' : 'bg-white rounded-2xl shadow-card border border-ivory-200 p-6 md:p-8'}>
      {!compact && (
        <div className="flex rounded-full bg-ivory-100 p-1 mb-6">
          {[['enquiry', 'Send Enquiry', Send], ['visit', 'Book Site Visit', CalendarCheck]].map(([m, label, Icon]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-[12px] tracking-[0.12em] uppercase font-semibold transition-all ${
                mode === m ? 'bg-navy-900 text-ivory-50 shadow' : 'text-charcoal-700/60 hover:text-navy-900'
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name" error={errors.name}>
            <input className={inputCls} placeholder="Your full name" value={form.name} onChange={set('name')} />
          </Field>
          <Field label="Mobile Number" error={errors.phone}>
            <input className={inputCls} placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')} />
          </Field>
        </div>
        <Field label="Email Address" error={errors.email}>
          <input type="email" className={inputCls} placeholder="you@example.com" value={form.email} onChange={set('email')} />
        </Field>
        <Field label="Preferred Property" error={errors.propertyId}>
          <select className={`${inputCls} appearance-none`} value={form.propertyId} onChange={set('propertyId')}>
            <option value="">Select a property…</option>
            {propOptions.slice(0, 200).map((p) => (
              <option key={p.id} value={p.id}>{p.name} — {p.location}</option>
            ))}
          </select>
        </Field>

        {mode === 'visit' && (
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Preferred Date" error={errors.date}>
              <input type="date" className={inputCls} value={form.date} onChange={set('date')} min={new Date().toISOString().split('T')[0]} />
            </Field>
            <Field label="Preferred Time" error={errors.time}>
              <select className={`${inputCls} appearance-none`} value={form.time} onChange={set('time')}>
                <option value="">Select time…</option>
                {['10:00 AM', '11:30 AM', '02:00 PM', '04:00 PM', '05:30 PM'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
          </div>
        )}

        <Field label="Message">
          <textarea rows={3} className={`${inputCls} resize-none`} placeholder="Tell us about your requirements…" value={form.message} onChange={set('message')} />
        </Field>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-navy-900 text-ivory-50 py-3.5 rounded-xl text-[13px] tracking-[0.15em] uppercase font-semibold hover:bg-gold-600 hover:text-navy-950 transition-all duration-300 group"
        >
          {mode === 'enquiry' ? 'Send Enquiry' : 'Request Site Visit'}
          <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
        </button>
        <p className="text-[11px] text-center text-charcoal-700/50">
          Demo form — submissions are stored locally in your browser only and are not sent to any server.
        </p>
      </form>

      {!compact && (
        <div className="mt-6 pt-5 border-t border-ivory-200 text-xs text-charcoal-700/60 leading-relaxed">
          <AnimatePresence mode="wait">
            <motion.p key={mode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {mode === 'enquiry'
                ? 'Our relationship managers typically respond within a few hours (demo).'
                : 'Choose a slot and our team will confirm your visit (demo).'}
            </motion.p>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
