import React from 'react';
import { useApp } from '../context/AppContext';
import { Phone, Mail, MapPin, MessageCircle, Heart, Crown } from 'lucide-react';

export default function Footer() {
  const { theme, t, settings } = useApp();
  const s = settings || {};

  return (
    <footer style={{ background: theme.card, borderTop: `2px solid ${theme.border}`, marginTop: 56 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 20px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 28, marginBottom: 28 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: theme.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Crown size={18} color="#fff" />
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 900, color: theme.primary }}>Royals Bakery</div>
                <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 10, color: theme.textSecondary }}>{t.tagline}</div>
              </div>
            </div>
            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 12.5, color: theme.textSecondary, lineHeight: 1.7 }}>
              Premium handcrafted cakes for every occasion. Order fresh, taste royal.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: theme.text, marginBottom: 14 }}>
              {t.contactUs}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {[
                { icon: <Phone size={13} />, val: s.phone || '+91 98667 67656', href: `tel:${s.phone || '+919866767656'}` },
                { icon: <MessageCircle size={13} />, val: s.whatsapp || '9866767656', href: `https://wa.me/${(s.whatsapp || '919866767656').replace(/[^0-9]/g, '')}` },
                { icon: <Mail size={13} />, val: s.email || 'orders@royalsbakery.com', href: `mailto:${s.email}` },
                { icon: <MapPin size={13} />, val: s.address || 'Hyderabad, Telangana' },
              ].map((item, i) => (
                item.href
                  ? <a key={i} href={item.href} style={{ display: 'flex', alignItems: 'center', gap: 8, color: theme.textSecondary, textDecoration: 'none', fontFamily: "'Lato', sans-serif", fontSize: 12.5 }}>
                      <span style={{ color: theme.primary, flexShrink: 0 }}>{item.icon}</span> {item.val}
                    </a>
                  : <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, color: theme.textSecondary, fontFamily: "'Lato', sans-serif", fontSize: 12.5 }}>
                      <span style={{ color: theme.primary, flexShrink: 0, marginTop: 2 }}>{item.icon}</span> {item.val}
                    </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: theme.text, marginBottom: 14 }}>
              {t.deliveryNote}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['🎂 Fresh baked daily', '📦 Hygienic packaging', '🎁 Custom messages available', '💳 UPI / Cash accepted'].map(item => (
                <div key={item} style={{ fontFamily: "'Lato', sans-serif", fontSize: 12.5, color: theme.textSecondary }}>{item}</div>
              ))}
            </div>
            {s.deliveryNote && (
              <div style={{ marginTop: 12, padding: '9px 12px', background: theme.badgeBg, borderRadius: 9, fontFamily: "'Lato', sans-serif", fontSize: 11.5, color: theme.badgeText, lineHeight: 1.5 }}>
                ℹ️ {s.deliveryNote}
              </div>
            )}
          </div>

          {/* Payment */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: theme.text, marginBottom: 14 }}>
              Payment
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {['UPI', 'PhonePe', 'GPay', 'Paytm', 'Cash'].map(p => (
                <span key={p} style={{
                  padding: '3px 10px', background: theme.badgeBg, color: theme.badgeText,
                  borderRadius: 50, fontFamily: "'Lato', sans-serif", fontSize: 11, fontWeight: 600,
                }}>
                  {p}
                </span>
              ))}
            </div>
            {s.upiId && (
              <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12.5, color: theme.textSecondary }}>
                💳 UPI: <strong style={{ color: theme.text }}>{s.upiId}</strong>
              </div>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: theme.textSecondary }}>
            © {new Date().getFullYear()} Royals Bakery. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'Lato', sans-serif", fontSize: 12, color: theme.textSecondary }}>
            Made with <Heart size={12} fill={theme.primary} color={theme.primary} /> in Hyderabad
          </div>
        </div>
      </div>
    </footer>
  );
}
