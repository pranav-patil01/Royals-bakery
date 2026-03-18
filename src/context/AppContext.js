import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';
import { themes } from '../themes/themes';
import { INITIAL_CAKES } from '../data/cakes';

const AppContext = createContext();

// Admin credentials — hardcoded for Vercel (no backend)
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'royals123';

const DEFAULT_SETTINGS = {
  shopName: 'Royals Bakery',
  ownerName: '9866767656',
  phone: '+91 98667 67656',
  whatsapp: '919866767656',
  email: 'orders@royalsbakery.com',
  address: 'Hyderabad, Telangana',
  instagram: '@royalsbakery',
  deliveryNote: 'Orders placed before 6 PM delivered next day.',
  upiId: 'royalsbakery@upi',
};

function loadLS(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}

export function AppProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
  const [themeName, setThemeName] = useState(localStorage.getItem('theme') || 'berry');
  const [cart, setCart] = useState(() => loadLS('rb_cart', []));
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('rb_admin') === 'true');
  const [cakes, setCakes] = useState(() => loadLS('rb_cakes', INITIAL_CAKES));
  const [settings, setSettings] = useState(() => loadLS('rb_settings', DEFAULT_SETTINGS));

  const t = translations[lang] || translations.en;
  const theme = themes[themeName] || themes.berry;

  useEffect(() => { localStorage.setItem('lang', lang); }, [lang]);
  useEffect(() => { localStorage.setItem('theme', themeName); }, [themeName]);
  useEffect(() => { localStorage.setItem('rb_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('rb_cakes', JSON.stringify(cakes)); }, [cakes]);
  useEffect(() => { localStorage.setItem('rb_settings', JSON.stringify(settings)); }, [settings]);

  // Cart
  const addToCart = (cake) => {
    setCart(prev => {
      const exists = prev.find(i => i._id === cake._id);
      if (exists) return prev.map(i => i._id === cake._id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...cake, qty: 1 }];
    });
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i._id !== id));
  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i._id === id ? { ...i, qty } : i));
  };
  const clearCart = () => setCart([]);
  const cartTotal = cart.reduce((s, i) => s + (i.discountPrice || i.price) * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // Admin auth
  const login = (user, pass) => {
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      setIsAdmin(true);
      localStorage.setItem('rb_admin', 'true');
      return true;
    }
    return false;
  };
  const logout = () => { setIsAdmin(false); localStorage.removeItem('rb_admin'); };

  // Cake CRUD
  const addCake = (cake) => {
    const newCake = { ...cake, _id: Date.now().toString(), createdAt: new Date().toISOString() };
    setCakes(prev => [newCake, ...prev]);
  };
  const updateCake = (id, data) => setCakes(prev => prev.map(c => c._id === id ? { ...c, ...data } : c));
  const deleteCake = (id) => setCakes(prev => prev.filter(c => c._id !== id));
  const toggleCake = (id) => setCakes(prev => prev.map(c => c._id === id ? { ...c, isAvailable: !c.isAvailable } : c));

  // Settings
  const saveSettings = (s) => setSettings(s);

  return (
    <AppContext.Provider value={{
      lang, setLang, t, themeName, setThemeName, theme,
      cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount,
      isAdmin, login, logout,
      cakes, addCake, updateCake, deleteCake, toggleCake,
      settings, saveSettings,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
