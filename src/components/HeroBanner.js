import React, { useEffect, useState, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    emoji: '👑',
    title: 'Royals Bakery',
    subtitle: 'Premium cakes crafted fresh daily with the finest ingredients',
    img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=480&q=75',
    stat1: { val: '200+', lbl: 'Cakes' }, stat2: { val: '4.9★', lbl: 'Rating' }, stat3: { val: '24h', lbl: 'Fresh' },
  },
  {
    emoji: '🍓',
    title: 'Fresh Strawberry Collection',
    subtitle: 'Made with real strawberries, delivered to your door',
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=480&q=75',
    stat1: { val: '12+', lbl: 'Flavours' }, stat2: { val: '500g', lbl: 'Min Wt' }, stat3: { val: 'Daily', lbl: 'Baked' },
  },
  {
    emoji: '🎂',
    title: 'Custom Celebration Cakes',
    subtitle: 'Made to order for birthdays, weddings and special occasions',
    img: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=480&q=75',
    stat1: { val: '100%', lbl: 'Fresh' }, stat2: { val: 'Same', lbl: 'Day' }, stat3: { val: '₹399', lbl: 'From' },
  },
];

export default function HeroBanner({ onShopNow }) {
  const { theme } = useApp();
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = useCallback((dir) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setIdx(i => (i + dir + SLIDES.length) % SLIDES.length);
      setAnimating(false);
    }, 200);
  }, [animating]);

  useEffect(() => {
    const t = setInterval(() => go(1), 4500);
    return () => clearInterval(t);
  }, [go]);

  const s = SLIDES[idx];

  return (
    <div style={{
      background: theme.heroGradient, borderRadius: 20, overflow: 'hidden',
      margin: '16px 16px 0', position: 'relative',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 'clamp(20px,4vw,40px) clamp(20px,5vw,48px)', gap: 20, flexWrap: 'wrap',
        opacity: animating ? 0 : 1, transition: 'opacity 0.2s ease',
      }}>
        {/* Text */}
        <div style={{ flex: '1 1 260px', minWidth: 0 }}>
          <div style={{ fontSize: 'clamp(28px,5vw,48px)', marginBottom: 6, lineHeight: 1 }}>{s.emoji}</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(20px,3.5vw,36px)',
            fontWeight: 900, color: theme.text, marginBottom: 10, lineHeight: 1.2,
          }}>
            {s.title}
          </h1>
          <p style={{
            fontFamily: "'Lato', sans-serif", fontSize: 'clamp(13px,1.5vw,15px)',
            color: theme.textSecondary, marginBottom: 20, lineHeight: 1.6,
            maxWidth: 360,
          }}>
            {s.subtitle}
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <button onClick={onShopNow} style={{
              padding: '11px 24px', background: theme.gradient,
              border: 'none', borderRadius: 50, cursor: 'pointer', color: '#fff',
              fontFamily: "'Lato', sans-serif", fontSize: 14, fontWeight: 800,
              boxShadow: `0 4px 18px ${theme.primary}44`,
              transition: 'transform 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              🎂 Shop Now
            </button>
            {/* Stats */}
            <div style={{ display: 'flex', gap: 8 }}>
              {[s.stat1, s.stat2, s.stat3].map((st, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(6px)',
                  borderRadius: 10, padding: '7px 12px', textAlign: 'center',
                  border: `1px solid ${theme.border}`,
                }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 13, color: theme.primary, lineHeight: 1 }}>{st.val}</div>
                  <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 9.5, color: theme.textSecondary, marginTop: 2 }}>{st.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Image */}
        <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: 'clamp(130px,22vw,220px)', height: 'clamp(130px,22vw,220px)',
            borderRadius: '50%', overflow: 'hidden',
            border: `3px solid ${theme.primary}55`,
            boxShadow: `0 6px 30px ${theme.primary}33`,
            background: theme.border,
          }}>
            <img src={s.img} alt={s.title} loading="eager"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={e => e.target.style.display = 'none'}
            />
          </div>
        </div>
      </div>

      {/* Nav arrows */}
      {[{ dir: -1, icon: <ChevronLeft size={16} />, side: 'left' }, { dir: 1, icon: <ChevronRight size={16} />, side: 'right' }].map(a => (
        <button key={a.side} onClick={() => go(a.dir)} style={{
          position: 'absolute', top: '50%', [a.side]: 10, transform: 'translateY(-50%)',
          background: 'rgba(255,255,255,0.7)', border: 'none', borderRadius: '50%',
          width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: theme.primary, boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}>
          {a.icon}
        </button>
      ))}

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 5 }}>
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} style={{
            width: i === idx ? 20 : 6, height: 6, borderRadius: 50,
            background: i === idx ? theme.primary : theme.border,
            border: 'none', cursor: 'pointer', padding: 0,
            transition: 'all 0.3s',
          }} />
        ))}
      </div>
    </div>
  );
}
