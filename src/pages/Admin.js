import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Plus, Edit2, Trash2, ToggleLeft, ToggleRight, LogOut,
  Settings, LayoutDashboard, Package, Save, X, Eye, EyeOff, Crown, Menu
} from 'lucide-react';

const EMPTY = {
  name: '', nameHi: '', nameMr: '',
  description: '', descriptionHi: '',
  price: '', discountPrice: '',
  category: 'Strawberry', flavour: 'Strawberry',
  image: '', weight: '500g',
  rating: 4.5, reviewCount: 0,
  isAvailable: true, isEggless: false, isBestseller: false,
};

const CATEGORIES = ['Strawberry', 'Chocolate', 'Vanilla', 'Blueberry', 'Red Velvet', 'Custom'];

export default function Admin() {
  const { t, theme, isAdmin, login, logout, cakes, addCake, updateCake, deleteCake, toggleCake, settings, saveSettings } = useApp();
  const [tab, setTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [settForm, setSettForm] = useState(settings || {});
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginErr, setLoginErr] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [toast, setToast] = useState('');

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2200); };

  const inputS = {
    width: '100%', padding: '10px 12px', border: `1.5px solid ${theme.border}`,
    borderRadius: 10, outline: 'none', background: theme.bg, color: theme.text,
    fontFamily: "'Lato', sans-serif", fontSize: 14, boxSizing: 'border-box', marginTop: 4,
  };
  const labelS = {
    fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 700,
    color: theme.textSecondary, display: 'block', marginTop: 10,
  };

  // ── LOGIN ─────────────────────────────────────────────────────────────────
  if (!isAdmin) {
    return (
      <div style={{ minHeight: '100vh', background: theme.heroGradient, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <div style={{ background: theme.card, borderRadius: 22, padding: '36px 28px', width: '100%', maxWidth: 400, border: `2px solid ${theme.border}`, boxShadow: theme.shadow }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ width: 60, height: 60, borderRadius: 16, background: theme.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <Crown size={28} color="#fff" />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 900, color: theme.text, margin: 0 }}>Royals Bakery</h2>
            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 13, color: theme.textSecondary, marginTop: 5 }}>Admin Login</p>
          </div>

          <form onSubmit={e => {
            e.preventDefault();
            setLoginErr('');
            const ok = login(loginForm.username, loginForm.password);
            if (!ok) setLoginErr('Invalid username or password');
          }}>
            <label style={labelS}>{t.username}</label>
            <input
              type="text" value={loginForm.username} autoComplete="username"
              onChange={e => setLoginForm(p => ({ ...p, username: e.target.value }))}
              style={inputS} placeholder="admin"
              onFocus={e => e.target.style.borderColor = theme.primary}
              onBlur={e => e.target.style.borderColor = theme.border}
            />
            <label style={labelS}>{t.password}</label>
            <div style={{ position: 'relative', marginTop: 4 }}>
              <input
                type={showPw ? 'text' : 'password'} value={loginForm.password} autoComplete="current-password"
                onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
                style={{ ...inputS, marginTop: 0, paddingRight: 44 }} placeholder="••••••••"
                onFocus={e => e.target.style.borderColor = theme.primary}
                onBlur={e => e.target.style.borderColor = theme.border}
              />
              <button type="button" onClick={() => setShowPw(p => !p)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: theme.textSecondary, display: 'flex' }}>
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {loginErr && (
              <div style={{ marginTop: 12, padding: '9px 14px', background: '#fff0f0', color: '#c62828', borderRadius: 9, fontFamily: "'Lato', sans-serif", fontSize: 13 }}>
                ⚠️ {loginErr}
              </div>
            )}

            <button type="submit" style={{
              marginTop: 20, width: '100%', padding: '13px', background: theme.gradient, border: 'none',
              borderRadius: 12, cursor: 'pointer', color: '#fff',
              fontFamily: "'Lato', sans-serif", fontSize: 15, fontWeight: 800,
              boxShadow: `0 4px 18px ${theme.primary}44`,
            }}>
              {t.login} →
            </button>
          </form>
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 11.5, color: theme.textSecondary, textAlign: 'center', marginTop: 14 }}>
            Default credentials: <strong>admin</strong> / <strong>royals123</strong>
          </p>
        </div>
      </div>
    );
  }

  // ── ADMIN PANEL ───────────────────────────────────────────────────────────
  const stats = {
    total: cakes.length,
    available: cakes.filter(c => c.isAvailable).length,
    unavailable: cakes.filter(c => !c.isAvailable).length,
    bestsellers: cakes.filter(c => c.isBestseller).length,
  };

  const openAdd = () => { setForm(EMPTY); setEditId(null); setShowForm(true); };
  const openEdit = (cake) => { setForm({ ...EMPTY, ...cake }); setEditId(cake._id); setShowForm(true); };

  const handleSave = () => {
    if (!form.name || !form.price) return flash('Name and price are required!');
    const data = {
      ...form,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      rating: Number(form.rating) || 4.5,
      reviewCount: Number(form.reviewCount) || 0,
    };
    if (editId) updateCake(editId, data);
    else addCake(data);
    flash(editId ? 'Cake updated!' : 'Cake added!');
    setShowForm(false); setEditId(null); setForm(EMPTY);
  };

  const handleDelete = (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    deleteCake(id);
    flash('Cake deleted');
  };

  const TABS = [
    { key: 'dashboard', label: t.dashboard, icon: <LayoutDashboard size={15} /> },
    { key: 'cakes', label: 'Manage Cakes', icon: <Package size={15} /> },
    { key: 'settings', label: t.shopSettings, icon: <Settings size={15} /> },
  ];

  const Sidebar = () => (
    <div style={{
      background: theme.card, borderRight: `2px solid ${theme.border}`,
      display: 'flex', flexDirection: 'column', padding: '20px 0',
      width: 210, flexShrink: 0,
    }}>
      <div style={{ padding: '0 16px 18px', borderBottom: `1px solid ${theme.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: theme.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Crown size={16} color="#fff" />
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 800, color: theme.text }}>Royals Bakery</div>
            <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 10.5, color: theme.textSecondary }}>Admin Panel</div>
          </div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: '12px 10px' }}>
        {TABS.map(tb => (
          <button key={tb.key} onClick={() => { setTab(tb.key); setSidebarOpen(false); }} style={{
            display: 'flex', alignItems: 'center', gap: 9, width: '100%',
            padding: '10px 13px', borderRadius: 10, border: 'none',
            background: tab === tb.key ? theme.gradient : 'transparent',
            color: tab === tb.key ? '#fff' : theme.text,
            fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: tab === tb.key ? 700 : 400,
            cursor: 'pointer', marginBottom: 3, textAlign: 'left',
          }}>
            {tb.icon} {tb.label}
          </button>
        ))}
      </nav>
      <div style={{ padding: '0 10px 12px' }}>
        <button onClick={logout} style={{
          display: 'flex', alignItems: 'center', gap: 8, width: '100%',
          padding: '10px 13px', borderRadius: 10, border: `1.5px solid ${theme.border}`,
          background: 'transparent', color: theme.textSecondary,
          fontFamily: "'Lato', sans-serif", fontSize: 13, cursor: 'pointer',
        }}>
          <LogOut size={14} /> {t.logout}
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ background: theme.bg, minHeight: '100vh', display: 'flex', position: 'relative' }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 16, right: 16, background: theme.primary, color: '#fff',
          padding: '11px 18px', borderRadius: 12, zIndex: 9999,
          fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700,
          boxShadow: theme.shadow, animation: 'fadeIn 0.2s ease',
        }}>
          ✓ {toast}
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="admin-sidebar-desktop" style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <>
          <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 800 }} />
          <div style={{ position: 'fixed', top: 0, left: 0, height: '100%', zIndex: 900 }}>
            <Sidebar />
          </div>
        </>
      )}

      {/* Main content */}
      <div style={{ flex: 1, overflowY: 'auto', minWidth: 0 }}>
        {/* Mobile top bar */}
        <div className="admin-topbar-mobile" style={{
          display: 'none', padding: '12px 16px', background: theme.card,
          borderBottom: `1px solid ${theme.border}`, alignItems: 'center', gap: 12,
          position: 'sticky', top: 0, zIndex: 100,
        }}>
          <button onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.text, display: 'flex' }}>
            <Menu size={22} />
          </button>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 800, color: theme.text }}>
            {TABS.find(tb => tb.key === tab)?.label}
          </span>
        </div>

        <div style={{ padding: 'clamp(16px,3vw,28px)' }}>

          {/* DASHBOARD */}
          {tab === 'dashboard' && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 900, color: theme.text, marginBottom: 20 }}>
                {t.dashboard}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
                {[
                  { label: t.totalCakes, val: stats.total, emoji: '🎂', color: theme.primary },
                  { label: t.availableCakes, val: stats.available, emoji: '✅', color: '#16a34a' },
                  { label: t.unavailableCakes, val: stats.unavailable, emoji: '❌', color: '#dc2626' },
                  { label: 'Bestsellers', val: stats.bestsellers, emoji: '⭐', color: '#d97706' },
                ].map(s => (
                  <div key={s.label} style={{ background: theme.card, borderRadius: 14, padding: '16px 18px', border: `1.5px solid ${theme.border}` }}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{s.emoji}</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.val}</div>
                    <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: theme.textSecondary, marginTop: 3 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: theme.text, marginBottom: 12 }}>Recent Cakes</h3>
              <div style={{ background: theme.card, borderRadius: 14, border: `1.5px solid ${theme.border}`, overflow: 'hidden' }}>
                {cakes.slice(0, 6).map((c, i) => (
                  <div key={c._id} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '11px 16px',
                    borderBottom: i < 5 ? `1px solid ${theme.border}` : 'none',
                  }}>
                    <img src={c.image} alt={c.name} loading="lazy" style={{ width: 42, height: 42, borderRadius: 8, objectFit: 'cover', flexShrink: 0, background: theme.bg }} onError={e => e.target.style.display = 'none'} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 13, color: theme.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</div>
                      <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: theme.primary, fontWeight: 700 }}>₹{c.discountPrice || c.price}</div>
                    </div>
                    <span style={{
                      padding: '3px 10px', borderRadius: 50, fontSize: 11, fontWeight: 700, fontFamily: "'Lato', sans-serif", flexShrink: 0,
                      background: c.isAvailable ? '#dcfce7' : '#fee2e2', color: c.isAvailable ? '#15803d' : '#dc2626',
                    }}>
                      {c.isAvailable ? t.available : t.notAvailable}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MANAGE CAKES */}
          {tab === 'cakes' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, gap: 10 }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 900, color: theme.text, margin: 0 }}>
                  Manage Cakes
                </h2>
                <button onClick={openAdd} style={{
                  display: 'flex', alignItems: 'center', gap: 7, padding: '9px 16px',
                  background: theme.gradient, border: 'none', borderRadius: 10,
                  color: '#fff', fontFamily: "'Lato', sans-serif", fontSize: 13, fontWeight: 700,
                  cursor: 'pointer', boxShadow: `0 3px 14px ${theme.primary}44`, flexShrink: 0,
                }}>
                  <Plus size={15} /> {t.addCake}
                </button>
              </div>

              {/* Cake form modal */}
              {showForm && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '20px 16px', overflowY: 'auto' }}>
                  <div style={{
                    background: theme.card, borderRadius: 18, width: '100%', maxWidth: 560,
                    padding: '22px 20px', border: `2px solid ${theme.border}`, boxShadow: theme.shadow, margin: 'auto',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 800, color: theme.text, margin: 0 }}>
                        {editId ? t.editCake : t.addCake}
                      </h3>
                      <button onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textSecondary }}>
                        <X size={20} />
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px' }}>
                      {[
                        { key: 'name', label: 'Name (English) *' },
                        { key: 'nameHi', label: 'Name (Hindi)' },
                        { key: 'nameMr', label: 'Name (Marathi)' },
                        { key: 'price', label: 'Price (₹) *', type: 'number' },
                        { key: 'discountPrice', label: 'Discount Price (₹)', type: 'number' },
                        { key: 'weight', label: 'Weight (e.g. 500g)' },
                        { key: 'rating', label: 'Rating (1-5)', type: 'number' },
                        { key: 'reviewCount', label: 'Review Count', type: 'number' },
                      ].map(f => (
                        <div key={f.key}>
                          <label style={labelS}>{f.label}</label>
                          <input type={f.type || 'text'} value={form[f.key] || ''}
                            onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                            style={inputS}
                            onFocus={e => e.target.style.borderColor = theme.primary}
                            onBlur={e => e.target.style.borderColor = theme.border}
                          />
                        </div>
                      ))}
                    </div>

                    <label style={labelS}>Description (English)</label>
                    <textarea value={form.description || ''} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={2} style={{ ...inputS, resize: 'vertical' }} />

                    <label style={labelS}>Description (Hindi)</label>
                    <textarea value={form.descriptionHi || ''} onChange={e => setForm(p => ({ ...p, descriptionHi: e.target.value }))} rows={2} style={{ ...inputS, resize: 'vertical' }} />

                    <label style={labelS}>Image URL</label>
                    <input value={form.image || ''} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} style={inputS} placeholder="https://images.unsplash.com/..." />

                    <label style={labelS}>Category</label>
                    <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value, flavour: e.target.value }))} style={inputS}>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>

                    <div style={{ display: 'flex', gap: 18, marginTop: 14, flexWrap: 'wrap' }}>
                      {[
                        { key: 'isAvailable', label: '✅ Available' },
                        { key: 'isEggless', label: '🌱 Eggless' },
                        { key: 'isBestseller', label: '⭐ Bestseller' },
                      ].map(f => (
                        <label key={f.key} style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontFamily: "'Lato', sans-serif", fontSize: 13, color: theme.text, userSelect: 'none' }}>
                          <input type="checkbox" checked={!!form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.checked }))} style={{ accentColor: theme.primary, width: 15, height: 15 }} />
                          {f.label}
                        </label>
                      ))}
                    </div>

                    {form.image && (
                      <div style={{ marginTop: 12 }}>
                        <img src={form.image} alt="preview" style={{ width: 100, height: 75, objectFit: 'cover', borderRadius: 8 }} onError={e => e.target.style.display = 'none'} />
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                      <button onClick={handleSave} style={{
                        flex: 1, padding: '12px', background: theme.gradient, border: 'none',
                        borderRadius: 10, cursor: 'pointer', color: '#fff',
                        fontFamily: "'Lato', sans-serif", fontSize: 14, fontWeight: 800,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                      }}>
                        <Save size={15} /> {t.saveCake}
                      </button>
                      <button onClick={() => { setShowForm(false); setEditId(null); setForm(EMPTY); }} style={{
                        padding: '12px 18px', border: `1.5px solid ${theme.border}`, borderRadius: 10,
                        background: 'transparent', cursor: 'pointer', color: theme.text,
                        fontFamily: "'Lato', sans-serif", fontSize: 14,
                      }}>
                        {t.cancel}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Cards grid (mobile) / table (desktop) */}
              <div className="cakes-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: 12 }}>
                {cakes.map(cake => (
                  <div key={cake._id} style={{ background: theme.card, borderRadius: 14, border: `1.5px solid ${theme.border}`, overflow: 'hidden' }}>
                    <div style={{ position: 'relative', paddingBottom: '56%', background: theme.bg }}>
                      <img src={cake.image} alt={cake.name} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.src = 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&q=60'} />
                      <span style={{
                        position: 'absolute', top: 8, right: 8, padding: '3px 10px', borderRadius: 50,
                        fontSize: 11, fontWeight: 700, fontFamily: "'Lato', sans-serif",
                        background: cake.isAvailable ? '#dcfce7' : '#fee2e2',
                        color: cake.isAvailable ? '#15803d' : '#dc2626',
                      }}>
                        {cake.isAvailable ? '✅ ' + t.available : '❌ ' + t.notAvailable}
                      </span>
                    </div>
                    <div style={{ padding: '12px 14px' }}>
                      <div style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 14, color: theme.text, marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cake.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 900, color: theme.primary }}>
                          ₹{cake.discountPrice || cake.price}
                          {cake.discountPrice && <span style={{ fontSize: 11, color: theme.textSecondary, textDecoration: 'line-through', marginLeft: 4, fontFamily: "'Lato', sans-serif", fontWeight: 400 }}>₹{cake.price}</span>}
                        </div>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, color: theme.textSecondary }}>{cake.weight} · ⭐{cake.rating}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => toggleCake(cake._id)} style={{
                          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                          padding: '7px 10px', borderRadius: 8, border: 'none', cursor: 'pointer',
                          background: cake.isAvailable ? '#fee2e2' : '#dcfce7',
                          color: cake.isAvailable ? '#dc2626' : '#15803d',
                          fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 700,
                        }}>
                          {cake.isAvailable ? <ToggleRight size={13} /> : <ToggleLeft size={13} />}
                          {cake.isAvailable ? 'Mark Unavailable' : 'Mark Available'}
                        </button>
                        <button onClick={() => openEdit(cake)} style={{
                          width: 34, height: 34, borderRadius: 8, border: `1.5px solid ${theme.border}`,
                          background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.primary,
                        }}>
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => handleDelete(cake._id, cake.name)} style={{
                          width: 34, height: 34, borderRadius: 8, border: 'none',
                          background: '#fee2e2', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#dc2626',
                        }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {cakes.length === 0 && (
                <div style={{ textAlign: 'center', padding: '48px 20px', color: theme.textSecondary, fontFamily: "'Lato', sans-serif" }}>
                  No cakes yet. Click "Add Cake" to get started!
                </div>
              )}
            </div>
          )}

          {/* SETTINGS */}
          {tab === 'settings' && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 900, color: theme.text, marginBottom: 20 }}>
                {t.shopSettings}
              </h2>
              <div style={{ background: theme.card, borderRadius: 16, border: `1.5px solid ${theme.border}`, padding: '22px 20px', maxWidth: 520 }}>
                {[
                  { key: 'shopName', label: '🏪 Shop Name' },
                  { key: 'ownerName', label: '📞 Owner / Contact Number' },
                  { key: 'phone', label: '☎️ Phone (with country code)' },
                  { key: 'whatsapp', label: '💬 WhatsApp Number (e.g. 919866767656)' },
                  { key: 'email', label: '📧 Email' },
                  { key: 'address', label: '📍 Address' },
                  { key: 'instagram', label: '📸 Instagram' },
                  { key: 'upiId', label: '💳 UPI ID' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={labelS}>{f.label}</label>
                    <input value={settForm[f.key] || ''} onChange={e => setSettForm(p => ({ ...p, [f.key]: e.target.value }))} style={inputS}
                      onFocus={e => e.target.style.borderColor = theme.primary}
                      onBlur={e => e.target.style.borderColor = theme.border}
                    />
                  </div>
                ))}
                <label style={labelS}>📦 Delivery / Order Note</label>
                <textarea value={settForm.deliveryNote || ''} onChange={e => setSettForm(p => ({ ...p, deliveryNote: e.target.value }))} rows={3} style={{ ...inputS, resize: 'vertical' }} />

                <button onClick={() => { saveSettings(settForm); flash('Settings saved!'); }} style={{
                  marginTop: 20, width: '100%', padding: '13px', background: theme.gradient, border: 'none',
                  borderRadius: 12, cursor: 'pointer', color: '#fff',
                  fontFamily: "'Lato', sans-serif", fontSize: 14, fontWeight: 800,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  boxShadow: `0 4px 18px ${theme.primary}44`,
                }}>
                  <Save size={16} /> {t.saveSettings}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 640px) {
          .admin-sidebar-desktop { display: none !important; }
          .admin-topbar-mobile { display: flex !important; }
        }
        @media (min-width: 641px) {
          .admin-sidebar-desktop { display: flex !important; }
          .admin-topbar-mobile { display: none !important; }
        }
      `}</style>
    </div>
  );
}
