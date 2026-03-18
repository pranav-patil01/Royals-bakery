import React, { useState } from 'react';
import { Star, ShoppingCart, Heart, Award, Leaf } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CakeCard({ cake, onCartOpen }) {
  const { t, theme, addToCart, lang } = useApp();
  const [liked, setLiked] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const name =
    lang === 'hi' ? (cake.nameHi || cake.name) :
    lang === 'mr' ? (cake.nameMr || cake.name) :
    cake.name;

  const discount = cake.discountPrice && cake.price > cake.discountPrice
    ? Math.round((1 - cake.discountPrice / cake.price) * 100)
    : null;

  const handleAdd = (e) => {
    e.stopPropagation();
    if (!cake.isAvailable || justAdded) return;
    addToCart(cake);
    setJustAdded(true);
    setTimeout(() => { setJustAdded(false); onCartOpen && onCartOpen(); }, 900);
  };

  return (
    <div style={{
      background: theme.card, borderRadius: 16, overflow: 'hidden',
      border: `1.5px solid ${theme.border}`,
      boxShadow: `0 2px 8px ${theme.primary}12`,
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      display: 'flex', flexDirection: 'column',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = theme.shadow; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 2px 8px ${theme.primary}12`; }}
    >
      {/* Image */}
      <div style={{ position: 'relative', paddingBottom: '72%', background: theme.bg, flexShrink: 0 }}>
        <img
          src={cake.image}
          alt={name}
          loading="lazy"
          decoding="async"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=60'; }}
        />

        {/* Top badges */}
        <div style={{ position: 'absolute', top: 8, left: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {cake.isBestseller && (
            <span style={{
              background: theme.gradient, color: '#fff', fontSize: 9, fontWeight: 800,
              padding: '3px 8px', borderRadius: 50, display: 'flex', alignItems: 'center', gap: 2,
              fontFamily: "'Lato', sans-serif", letterSpacing: 0.3, boxShadow: `0 2px 8px ${theme.primary}44`,
            }}>
              <Award size={9} strokeWidth={3} /> BESTSELLER
            </span>
          )}
          {cake.isEggless && (
            <span style={{
              background: '#e8f5e9', color: '#2e7d32', fontSize: 9, fontWeight: 700,
              padding: '3px 8px', borderRadius: 50, display: 'flex', alignItems: 'center', gap: 2,
              fontFamily: "'Lato', sans-serif",
            }}>
              <Leaf size={9} strokeWidth={3} /> EGGLESS
            </span>
          )}
        </div>

        {/* Discount */}
        {discount && (
          <span style={{
            position: 'absolute', top: 8, right: 8,
            background: '#ff3333', color: '#fff', fontSize: 10, fontWeight: 800,
            padding: '3px 7px', borderRadius: 7, fontFamily: "'Lato', sans-serif",
          }}>
            {discount}% {t.off}
          </span>
        )}

        {/* Out of stock overlay */}
        {!cake.isAvailable && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ background: '#ff3333', color: '#fff', padding: '6px 16px', borderRadius: 50, fontFamily: "'Lato', sans-serif", fontWeight: 800, fontSize: 12 }}>
              {t.outOfStock}
            </span>
          </div>
        )}

        {/* Wishlist */}
        <button
          onClick={e => { e.stopPropagation(); setLiked(l => !l); }}
          style={{
            position: 'absolute', bottom: 8, right: 8, background: 'rgba(255,255,255,0.92)',
            border: 'none', borderRadius: '50%', width: 32, height: 32,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: '0 1px 6px rgba(0,0,0,0.18)', transition: 'transform 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Heart size={14} fill={liked ? '#e91e8c' : 'none'} color={liked ? '#e91e8c' : '#666'} strokeWidth={2} />
        </button>
      </div>

      {/* Info */}
      <div style={{ padding: '12px 13px 13px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 4, lineHeight: 1.3 }}>
          {name}
        </div>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginBottom: 8 }}>
          <div style={{ display: 'flex', gap: 1 }}>
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={10} fill={s <= Math.round(cake.rating) ? '#ffd600' : 'none'} color={s <= Math.round(cake.rating) ? '#ffd600' : '#ccc'} strokeWidth={1.5} />
            ))}
          </div>
          <span style={{ fontSize: 10.5, color: theme.textSecondary, fontFamily: "'Lato', sans-serif" }}>
            {cake.rating} ({cake.reviewCount})
          </span>
        </div>

        {/* Price + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginTop: 'auto' }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 900, color: theme.primary, lineHeight: 1 }}>
              ₹{cake.discountPrice || cake.price}
            </div>
            {cake.discountPrice && (
              <div style={{ fontSize: 11, color: theme.textSecondary, textDecoration: 'line-through', fontFamily: "'Lato', sans-serif", lineHeight: 1.2 }}>
                ₹{cake.price}
              </div>
            )}
            <div style={{ fontSize: 10, color: theme.textSecondary, fontFamily: "'Lato', sans-serif", marginTop: 1 }}>{cake.weight}</div>
          </div>

          <button
            onClick={handleAdd}
            disabled={!cake.isAvailable}
            style={{
              display: 'flex', alignItems: 'center', gap: 5, padding: '8px 12px',
              background: !cake.isAvailable ? '#ddd' : justAdded ? '#22c55e' : theme.gradient,
              border: 'none', borderRadius: 50, cursor: cake.isAvailable ? 'pointer' : 'not-allowed',
              color: cake.isAvailable ? '#fff' : '#999',
              fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 800,
              boxShadow: cake.isAvailable ? `0 3px 12px ${theme.primary}44` : 'none',
              transition: 'background 0.25s, transform 0.15s', whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
            onMouseEnter={e => { if(cake.isAvailable) e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            {justAdded ? '✓' : <ShoppingCart size={12} strokeWidth={2.5} />}
            {justAdded ? 'Added!' : t.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}
