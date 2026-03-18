import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Globe, Palette, Menu, X, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { themes } from '../themes/themes';

export default function Navbar({ onSearch, onCartOpen }) {
  const { t, theme, lang, setLang, themeName, setThemeName, cartCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const handleSearch = (val) => {
    setSearchVal(val);
    onSearch && onSearch(val);
  };

  const langs = [
    { code: 'en', label: 'English', native: 'EN' },
    { code: 'hi', label: 'हिंदी', native: 'HI' },
    { code: 'mr', label: 'मराठी', native: 'MR' },
  ];

  const inputBase = {
    width: '100%', padding: '11px 16px 11px 40px',
    border: `2px solid ${theme.border}`, borderRadius: 50,
    outline: 'none', background: theme.bg, color: theme.text,
    fontFamily: "'Lato', sans-serif", fontSize: 15, boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  };

  return (
    <>
      <nav style={{
        background: theme.navBg, borderBottom: `2px solid ${theme.border}`,
        position: 'sticky', top: 0, zIndex: 1000, boxShadow: theme.shadow,
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', height: 62, gap: 8 }}>

            {/* Logo */}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 9, flexShrink: 0 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: theme.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 2px 12px ${theme.primary}55`, flexShrink: 0,
              }}>
                <Crown size={20} color="#fff" strokeWidth={2.5} />
              </div>
              <div style={{ lineHeight: 1.15 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 900, color: theme.primary }}>
                  Royals Bakery
                </div>
                <div style={{ fontSize: 9.5, color: theme.textSecondary, fontFamily: "'Lato', sans-serif", letterSpacing: 0.4, display: 'none' }}
                  className="tagline"
                >
                  {t.tagline}
                </div>
              </div>
            </Link>

            {/* Desktop Search */}
            <form onSubmit={e => e.preventDefault()} style={{ flex: 1, maxWidth: 380, margin: '0 12px', position: 'relative' }}
              className="desktop-only">
              <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: theme.textSecondary, pointerEvents: 'none' }} />
              <input
                value={searchVal}
                onChange={e => handleSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                style={inputBase}
                onFocus={e => e.target.style.borderColor = theme.primary}
                onBlur={e => e.target.style.borderColor = theme.border}
              />
              {searchVal && (
                <button onClick={() => handleSearch('')} type="button" style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: theme.textSecondary, display: 'flex',
                }}>
                  <X size={14} />
                </button>
              )}
            </form>

            <div style={{ flex: 1 }} className="desktop-only" />

            {/* Desktop controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} className="desktop-only">
              {/* Lang dropdown */}
              <div style={{ position: 'relative' }}>
                <button onClick={() => { setLangOpen(o => !o); setThemeOpen(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 12px', border: `1.5px solid ${theme.border}`, borderRadius: 50, background: 'transparent', cursor: 'pointer', color: theme.text, fontSize: 13, fontFamily: "'Lato', sans-serif", fontWeight: 600 }}>
                  <Globe size={14} /> {lang.toUpperCase()}
                </button>
                {langOpen && (
                  <div style={{ position: 'absolute', top: 42, right: 0, background: theme.card, border: `1.5px solid ${theme.border}`, borderRadius: 12, boxShadow: theme.shadow, zIndex: 300, overflow: 'hidden', minWidth: 130 }}>
                    {langs.map(l => (
                      <button key={l.code} onClick={() => { setLang(l.code); setLangOpen(false); }}
                        style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '10px 14px', border: 'none', background: lang === l.code ? theme.bg : 'transparent', cursor: 'pointer', color: theme.text, fontSize: 13, fontFamily: "'Lato', sans-serif", fontWeight: lang === l.code ? 700 : 400 }}>
                        {l.native} {l.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Theme dropdown */}
              <div style={{ position: 'relative' }}>
                <button onClick={() => { setThemeOpen(o => !o); setLangOpen(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 12px', border: `1.5px solid ${theme.border}`, borderRadius: 50, background: 'transparent', cursor: 'pointer', color: theme.text, fontSize: 13, fontFamily: "'Lato', sans-serif", fontWeight: 600 }}>
                  <Palette size={14} /> {t.theme}
                </button>
                {themeOpen && (
                  <div style={{ position: 'absolute', top: 42, right: 0, background: theme.card, border: `1.5px solid ${theme.border}`, borderRadius: 12, boxShadow: theme.shadow, zIndex: 300, overflow: 'hidden', minWidth: 160 }}>
                    {Object.entries(themes).map(([key, th]) => (
                      <button key={key} onClick={() => { setThemeName(key); setThemeOpen(false); }}
                        style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '10px 14px', border: 'none', background: themeName === key ? theme.bg : 'transparent', cursor: 'pointer', color: theme.text, fontSize: 13, fontFamily: "'Lato', sans-serif", fontWeight: themeName === key ? 700 : 400 }}>
                        <span style={{ width: 12, height: 12, borderRadius: '50%', background: th.primary, flexShrink: 0 }} />
                        {th.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/admin" style={{ padding: '7px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 50, textDecoration: 'none', color: theme.textSecondary, fontSize: 13, fontFamily: "'Lato', sans-serif" }}>
                {t.adminPanel}
              </Link>
            </div>

            {/* Cart button — always visible */}
            <button onClick={onCartOpen} style={{
              position: 'relative', display: 'flex', alignItems: 'center', gap: 7,
              padding: '9px 16px', background: theme.gradient, border: 'none',
              borderRadius: 50, cursor: 'pointer', color: '#fff',
              fontFamily: "'Lato', sans-serif", fontSize: 14, fontWeight: 800,
              boxShadow: `0 3px 14px ${theme.primary}44`, flexShrink: 0,
            }}>
              <ShoppingCart size={17} />
              <span className="desktop-only" style={{ display: 'inline' }}>{t.cart}</span>
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute', top: -6, right: -6, background: '#ff3333',
                  color: '#fff', borderRadius: '50%', width: 20, height: 20,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 900, lineHeight: 1,
                }}>
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>

            {/* Mobile icons */}
            <div style={{ display: 'flex', gap: 4 }} className="mobile-only">
              <button onClick={() => { setSearchOpen(o => !o); setMobileMenuOpen(false); }}
                style={{ width: 38, height: 38, borderRadius: 10, border: `1.5px solid ${theme.border}`, background: searchOpen ? theme.bg : 'transparent', cursor: 'pointer', color: theme.text, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Search size={18} />
              </button>
              <button onClick={() => { setMobileMenuOpen(o => !o); setSearchOpen(false); }}
                style={{ width: 38, height: 38, borderRadius: 10, border: `1.5px solid ${theme.border}`, background: mobileMenuOpen ? theme.bg : 'transparent', cursor: 'pointer', color: theme.text, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search bar */}
        {searchOpen && (
          <div style={{ padding: '0 16px 12px', background: theme.navBg }} className="mobile-only">
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: theme.textSecondary, pointerEvents: 'none' }} />
              <input
                ref={searchRef}
                value={searchVal}
                onChange={e => handleSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                style={inputBase}
              />
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div style={{ padding: '12px 16px 16px', background: theme.navBg, borderTop: `1px solid ${theme.border}` }} className="mobile-only">
            {/* Lang row */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: theme.textSecondary, fontFamily: "'Lato', sans-serif", marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Language
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {langs.map(l => (
                  <button key={l.code} onClick={() => { setLang(l.code); }} style={{
                    padding: '7px 14px', borderRadius: 50, border: `1.5px solid ${lang === l.code ? theme.primary : theme.border}`,
                    background: lang === l.code ? theme.primary : 'transparent',
                    color: lang === l.code ? '#fff' : theme.text, cursor: 'pointer',
                    fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 600,
                  }}>
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
            {/* Theme row */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: theme.textSecondary, fontFamily: "'Lato', sans-serif", marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Theme
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {Object.entries(themes).map(([key, th]) => (
                  <button key={key} onClick={() => { setThemeName(key); }} style={{
                    display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px',
                    borderRadius: 50, border: `1.5px solid ${themeName === key ? theme.primary : theme.border}`,
                    background: themeName === key ? theme.primary : 'transparent',
                    color: themeName === key ? '#fff' : theme.text, cursor: 'pointer',
                    fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 600,
                  }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: th.primary, flexShrink: 0 }} />
                    {th.name}
                  </button>
                ))}
              </div>
            </div>
            <Link to="/admin" onClick={() => setMobileMenuOpen(false)} style={{
              display: 'inline-block', padding: '8px 18px', border: `1.5px solid ${theme.border}`,
              borderRadius: 50, textDecoration: 'none', color: theme.text,
              fontFamily: "'Lato', sans-serif", fontSize: 13,
            }}>
              🔧 {t.adminPanel}
            </Link>
          </div>
        )}
      </nav>

      {/* Responsive CSS */}
      <style>{`
        .desktop-only { display: flex !important; }
        .mobile-only { display: none !important; }
        @media (max-width: 640px) {
          .desktop-only { display: none !important; }
          .mobile-only { display: flex !important; }
        }
      `}</style>
    </>
  );
}
