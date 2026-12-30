import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { PROPERTIES, CATEGORY_LABEL } from '../data/properties';

const Ctx = createContext(null);

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const save = (key, val) => localStorage.setItem(key, JSON.stringify(val));

export function AppProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => load('ea_wishlist', []));
  const [compare, setCompare] = useState(() => load('ea_compare', []));
  const [customProps, setCustomProps] = useState(() => load('ea_properties', []));
  const [removedIds, setRemovedIds] = useState(() => load('ea_removed', []));
  const [enquiries, setEnquiries] = useState(() => load('ea_enquiries', []));
  const [visits, setVisits] = useState(() => load('ea_visits', []));
  const [catNames, setCatNames] = useState(() => load('ea_catnames', {}));

  useEffect(() => { save('ea_wishlist', wishlist); }, [wishlist]);
  useEffect(() => { save('ea_compare', compare); }, [compare]);
  useEffect(() => { save('ea_properties', customProps); }, [customProps]);
  useEffect(() => { save('ea_removed', removedIds); }, [removedIds]);
  useEffect(() => { save('ea_enquiries', enquiries); }, [enquiries]);
  useEffect(() => { save('ea_visits', visits); }, [visits]);
  useEffect(() => { save('ea_catnames', catNames); }, [catNames]);

  const properties = useMemo(() => {
    const base = PROPERTIES.filter((p) => !removedIds.includes(p.id));
    const merged = [...base];
    customProps.forEach((cp) => {
      const idx = merged.findIndex((p) => p.id === cp.id);
      if (idx >= 0) merged[idx] = { ...merged[idx], ...cp };
      else merged.push(cp);
    });
    return merged;
  }, [customProps, removedIds]);

  const byId = useCallback((id) => properties.find((p) => p.id === id), [properties]);

  const toggleWishlist = useCallback((id) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }, []);

  const toggleCompare = useCallback((id) => {
    setCompare((c) => {
      if (c.includes(id)) return c.filter((x) => x !== id);
      if (c.length >= 4) return c;
      return [...c, id];
    });
  }, []);

  const addEnquiry = useCallback((e) => {
    setEnquiries((list) => [{ ...e, id: `enq-${Date.now()}`, createdAt: new Date().toISOString() }, ...list]);
  }, []);
  const addVisit = useCallback((v) => {
    setVisits((list) => [{ ...v, id: `vis-${Date.now()}`, status: 'Pending', createdAt: new Date().toISOString() }, ...list]);
  }, []);
  const removeEnquiry = useCallback((id) => setEnquiries((l) => l.filter((e) => e.id !== id)), []);
  const removeVisit = useCallback((id) => setVisits((l) => l.filter((v) => v.id !== id)), []);
  const updateVisitStatus = useCallback((id, status) =>
    setVisits((l) => l.map((v) => (v.id === id ? { ...v, status } : v))), []);
  const renameCategory = useCallback((id, name) =>
    setCatNames((c) => ({ ...c, [id]: name })), []);
  const catLabel = useCallback((id) => catNames[id] || CATEGORY_LABEL[id] || id, [catNames]);

  const adminDeleteProperty = useCallback((id) => {
    if (PROPERTIES.some((p) => p.id === id)) setRemovedIds((r) => [...r, id]);
    setCustomProps((c) => c.filter((p) => p.id !== id));
    setWishlist((w) => w.filter((x) => x !== id));
    setCompare((c) => c.filter((x) => x !== id));
  }, []);

  const adminSaveProperty = useCallback((prop) => {
    setCustomProps((c) => {
      const idx = c.findIndex((p) => p.id === prop.id);
      if (idx >= 0) { const next = [...c]; next[idx] = prop; return next; }
      return [...c, prop];
    });
    setRemovedIds((r) => r.filter((x) => x !== prop.id));
  }, []);

  const value = {
    properties, byId,
    wishlist, toggleWishlist,
    compare, toggleCompare,
    enquiries, addEnquiry, removeEnquiry,
    visits, addVisit, removeVisit, updateVisitStatus,
    adminDeleteProperty, adminSaveProperty,
    catNames, renameCategory, catLabel,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useApp = () => useContext(Ctx);
