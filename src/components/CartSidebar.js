import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Phone, MessageCircle, Mail, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CartSidebar({ open, onClose }) {
  const { t, theme, cart, removeFromCart, updateQty, cartTotal, clearCart, lang, settings } = useApp();
  const [showContact, setShowContact] = useState(false);

  const buildWhatsAppMsg = () => {
    const items = cart.map(i => {
      const name = lang === 'hi' ? (i.nameHi || i.name) : lang === 'mr' ? (i.nameMr || i.name) : i.name;
      return `• ${name} ×${i.qty} = ₹${(i.discountPrice || i.price) * i.qty}`;
    }).join('\n');
    return encodeURIComponent(`🎂 *Order from Royals Bakery*\n\n${items}\n\n*Total: ₹${cartTotal}*\n\nPlease confirm my order!`);
  };

  const waNum = settings?.whatsapp || '919866767656';
  const phone = settings?.phone || '+91 98667 67656';
  const email = settings?.email || 'orders@royalsbakery.com';

  return (
    <>
      {open && (
        <div onClick={onClose} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
          zIndex: 1100, backdropFilter: 'blur(2px)',
          animation: 'fadeIn 0.2s ease',
        }} />
      )}

      <div style={{
        position: 'fixed', top: 0, right: 0, height: '100%',
        width: 'min(420px, 100vw)',
        background: theme.card, zIndex: 1200,
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '-6px 0 32px rgba(0,0,0,0.18)',
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px', background: theme.gradient,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} color="#fff" />
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 800, color: '#fff' }}>
              {t.yourCart}
            </span>
            {cart.length > 0 && (
              <span style={{
                background: 'rgba(255,255,255,0.25)', color: '#fff',
                borderRadius: 50, padding: '2px 9px', fontSize: 12, fontWeight: 700,
                fontFamily: "'Lato', sans-serif",
              }}>
                {cart.reduce((s, i) => s + i.qty, 0)} {t.quantity}
              </span>
            )}
          </div>
          <button onClick={onClose} style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%',
            width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', flexShrink: 0,
          }}>
            <X size={16} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', WebkitOverflowScrolling: 'touch' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: theme.textSecondary }}>
              <div style={{ fontSize: 52, marginBottom: 12 }}>🎂</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: theme.text, marginBottom: 6 }}>
                {t.emptyCart}
              </div>
              <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 13 }}>Browse our fresh cakes!</div>
            </div>
          ) : (
            <>
              {cart.map(item => {
                const name = lang === 'hi' ? (item.nameHi || item.name) : lang === 'mr' ? (item.nameMr || item.name) : item.name;
                return (
                  <div key={item._id} style={{
                    display: 'flex', gap: 12, padding: '12px 0',
                    borderBottom: `1px solid ${theme.border}`, alignItems: 'center',
                  }}>
                    <img src={item.image} alt={name} loading="lazy" style={{
                      width: 64, height: 64, borderRadius: 10, objectFit: 'cover', flexShrink: 0,
                      background: theme.bg,
                    }} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=100&q=60'; }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 13, color: theme.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 2 }}>
                        {name}
                      </div>
                      <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 13, color: theme.primary, fontWeight: 800, marginBottom: 7 }}>
                        ₹{(item.discountPrice || item.price) * item.qty}
                        <span style={{ fontSize: 11, fontWeight: 400, color: theme.textSecondary, marginLeft: 4 }}>
                          (₹{item.discountPrice || item.price} each)
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <button onClick={() => updateQty(item._id, item.qty - 1)} style={{
                          width: 26, height: 26, borderRadius: '50%', border: `1.5px solid ${theme.border}`,
                          background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.text,
                        }}><Minus size={11} /></button>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 800, fontSize: 13, color: theme.text, minWidth: 18, textAlign: 'center' }}>{item.qty}</span>
                        <button onClick={() => updateQty(item._id, item.qty + 1)} style={{
                          width: 26, height: 26, borderRadius: '50%', border: `1.5px solid ${theme.border}`,
                          background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.text,
                        }}><Plus size={11} /></button>
                        <button onClick={() => removeFromCart(item._id)} style={{
                          marginLeft: 'auto', background: '#fff0f0', border: 'none', borderRadius: 7,
                          width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', color: '#e53935',
                        }}><Trash2 size={11} /></button>
                      </div>
                    </div>
                  </div>
                );
              })}
              <button onClick={clearCart} style={{
                marginTop: 10, display: 'block', width: '100%', padding: 8, background: 'transparent',
                border: 'none', cursor: 'pointer', color: theme.textSecondary,
                fontFamily: "'Lato', sans-serif", fontSize: 12, textDecoration: 'underline',
              }}>
                Clear cart
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '14px 16px', borderTop: `2px solid ${theme.border}`, background: theme.bg, flexShrink: 0 }}>
            {/* Total */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 14, color: theme.textSecondary, fontWeight: 600 }}>{t.total}</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 900, color: theme.primary }}>
                ₹{cartTotal}
              </span>
            </div>

            {!showContact ? (
              <button onClick={() => setShowContact(true)} style={{
                width: '100%', padding: '13px', background: theme.gradient,
                border: 'none', borderRadius: 12, cursor: 'pointer', color: '#fff',
                fontFamily: "'Lato', sans-serif", fontSize: 14, fontWeight: 800,
                boxShadow: `0 4px 18px ${theme.primary}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                {t.orderNow} <ChevronRight size={16} />
              </button>
            ) : (
              <div style={{ background: theme.card, borderRadius: 14, border: `2px solid ${theme.border}`, padding: 14 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700, color: theme.text, marginBottom: 10 }}>
                  📞 {t.contactOwner}
                </div>
                <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700, color: theme.textSecondary, marginBottom: 10 }}>
                  👑 Royals Bakery — {settings?.ownerName || '9866767656'}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <a href={`https://wa.me/${waNum}?text=${buildWhatsAppMsg()}`} target="_blank" rel="noreferrer" style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px',
                    background: '#25d366', borderRadius: 10, color: '#fff', textDecoration: 'none',
                    fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700,
                  }}>
                    <MessageCircle size={16} /> {t.whatsappOrder}
                  </a>
                  <a href={`tel:${phone}`} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px',
                    background: theme.primary, borderRadius: 10, color: '#fff', textDecoration: 'none',
                    fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700,
                  }}>
                    <Phone size={16} /> {phone}
                  </a>
                  <a href={`mailto:${email}`} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px',
                    background: theme.bg, borderRadius: 10, color: theme.text, textDecoration: 'none',
                    fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 600,
                    border: `1.5px solid ${theme.border}`,
                  }}>
                    <Mail size={16} /> {email}
                  </a>
                  {settings?.deliveryNote && (
                    <div style={{
                      padding: '9px 12px', background: theme.badgeBg, borderRadius: 8,
                      fontFamily: "'Lato', sans-serif", fontSize: 11.5, color: theme.badgeText, lineHeight: 1.4,
                    }}>
                      ℹ️ {settings.deliveryNote}
                    </div>
                  )}
                </div>
                <button onClick={() => setShowContact(false)} style={{
                  marginTop: 10, width: '100%', padding: '9px', background: 'transparent',
                  border: `1.5px solid ${theme.border}`, borderRadius: 10, cursor: 'pointer',
                  color: theme.textSecondary, fontFamily: "'Lato', sans-serif", fontSize: 13,
                }}>
                  {t.close}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
