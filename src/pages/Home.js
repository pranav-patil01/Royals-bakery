import React, { useState, useRef, useMemo } from 'react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CakeCard from '../components/CakeCard';
import HeroBanner from '../components/HeroBanner';

const CATS = ['All', 'Strawberry', 'Chocolate', 'Vanilla', 'Blueberry', 'Red Velvet'];
const CAT_EMOJI = { All:'🎂', Strawberry:'🍓', Chocolate:'🍫', Vanilla:'🍦', Blueberry:'🫐', 'Red Velvet':'❤️' };

const FILTERS = [
  { key: 'all', label: (t) => t.allCakes },
  { key: 'bestsellers', label: (t) => t.bestsellers },
  { key: 'eggless', label: (t) => t.eggless },
];

const SORTS = [
  { key: 'default', label: () => 'Default' },
  { key: 'priceLoHi', label: (t) => t.priceLoHi },
  { key: 'priceHiLo', label: (t) => t.priceHiLo },
  { key: 'topRated', label: (t) => t.topRated },
];

export default function Home({ searchQuery, onCartOpen }) {
  const { t, theme, cakes } = useApp();
  const [cat, setCat] = useState('All');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('default');
  const [sortOpen, setSortOpen] = useState(false);
  const gridRef = useRef(null);

  const displayed = useMemo(() => {
    let list = [...cakes];
    if (cat !== 'All') list = list.filter(c => c.category === cat || c.flavour === cat);
    if (filter === 'bestsellers') list = list.filter(c => c.isBestseller);
    else if (filter === 'eggless') list = list.filter(c => c.isEggless);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        (c.nameHi || '').includes(q) ||
        (c.description || '').toLowerCase().includes(q)
      );
    }
    if (sort === 'priceLoHi') list.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    else if (sort === 'priceHiLo') list.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    else if (sort === 'topRated') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [cakes, cat, filter, sort, searchQuery]);

  const btnBase = (active) => ({
    padding: '7px 14px', borderRadius: 50,
    border: `1.5px solid ${active ? theme.primary : theme.border}`,
    background: active ? theme.primary : theme.card,
    color: active ? '#fff' : theme.text,
    fontFamily: "'Lato', sans-serif", fontSize: 12.5, fontWeight: active ? 700 : 400,
    cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
    transition: 'all 0.15s',
  });

  return (
    <div style={{ background: theme.bg, minHeight: '100vh' }}>
      <HeroBanner onShopNow={() => gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })} />

      {/* Category scroll */}
      <div style={{ padding: '14px 16px 0', overflowX: 'auto', display: 'flex', gap: 8, scrollbarWidth: 'none' }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{
            ...btnBase(cat === c),
            padding: '7px 16px',
            background: cat === c ? theme.gradient : theme.card,
            boxShadow: cat === c ? `0 3px 12px ${theme.primary}33` : 'none',
          }}>
            {CAT_EMOJI[c] || '🎂'} {c}
          </button>
        ))}
      </div>

      {/* Filter + Sort bar */}
      <div ref={gridRef} style={{ padding: '12px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {FILTERS.map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)} style={btnBase(filter === f.key)}>
              {filter === f.key && '✓ '}{f.label(t)}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', flexShrink: 0 }}>
          <button onClick={() => setSortOpen(o => !o)} style={{
            display: 'flex', alignItems: 'center', gap: 5, padding: '7px 14px',
            border: `1.5px solid ${theme.border}`, borderRadius: 50,
            background: theme.card, cursor: 'pointer', color: theme.text,
            fontFamily: "'Lato', sans-serif", fontSize: 12.5,
          }}>
            <SlidersHorizontal size={13} />
            {t.sortBy}
            <ChevronDown size={12} style={{ transform: sortOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>
          {sortOpen && (
            <div style={{
              position: 'absolute', top: 40, right: 0, background: theme.card,
              border: `1.5px solid ${theme.border}`, borderRadius: 12,
              boxShadow: theme.shadow, zIndex: 200, overflow: 'hidden', minWidth: 190,
            }}>
              {SORTS.map(s => (
                <button key={s.key} onClick={() => { setSort(s.key); setSortOpen(false); }} style={{
                  display: 'block', width: '100%', padding: '10px 14px', border: 'none',
                  background: sort === s.key ? theme.bg : 'transparent',
                  cursor: 'pointer', color: theme.text, fontFamily: "'Lato', sans-serif",
                  fontSize: 13, textAlign: 'left', fontWeight: sort === s.key ? 700 : 400,
                }}>
                  {sort === s.key && '✓ '}{s.label(t)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Count */}
      <div style={{ padding: '8px 16px 0', fontFamily: "'Lato', sans-serif", fontSize: 12.5, color: theme.textSecondary }}>
        <strong style={{ color: theme.primary }}>{displayed.length}</strong> {t.cakesFound}
        {searchQuery && <> {t.searchFor} "<strong style={{ color: theme.text }}>{searchQuery}</strong>"</>}
      </div>

      {/* Grid */}
      <div style={{ padding: '12px 16px 24px' }}>
        {displayed.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '70px 20px', color: theme.textSecondary }}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>🔍</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: theme.text, marginBottom: 6 }}>{t.noResults}</div>
            <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 13 }}>Try a different filter or search</div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
            gap: 14,
          }}>
            {displayed.map(cake => (
              <CakeCard key={cake._id} cake={cake} onCartOpen={onCartOpen} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
