import React, { useState, useEffect } from 'react';
import { Clock, Plus, Trash2, Edit3, Check, Sparkles, Shield } from 'lucide-react';
import { soundFx } from '../utils/audio';

const DEFAULT_SLICES = [
  { id: '1', startHour: 0,  endHour: 7,  label: 'Uyku & Hücresel Yenilenme',          category: 'Uyku',     color: '#6366f1', notes: 'Günü zinde karşılamak için kaliteli uyku.' },
  { id: '2', startHour: 7,  endHour: 8,  label: 'Sabah Hazırlığı & Kahvaltı',          category: 'Beslenme', color: '#f59e0b', notes: 'Protein ve zihin açıcı beslenme.' },
  { id: '3', startHour: 8,  endHour: 12, label: 'Gündüz Görevi / Nöbet',               category: 'Görev',    color: '#0066ff', notes: 'Yunusal Asayiş devriyesi.' },
  { id: '4', startHour: 12, endHour: 13, label: 'Öğle Arası & Dinlenme',               category: 'Beslenme', color: '#10b981', notes: 'Öğle yemeği ve zihin boşaltma.' },
  { id: '5', startHour: 13, endHour: 17, label: 'Komiserlik Ders Çalışma (Mevzuat)',   category: 'Ders',     color: '#8b5cf6', notes: 'PVSK, Anayasa ve Ceza Hukuku konu anlatımı.' },
  { id: '6', startHour: 17, endHour: 19, label: 'Spor & Kondisyon Parkuru',            category: 'Spor',     color: '#ff2a5f', notes: 'Komiserlik fiziki yeterlilik parkur antrenmanı.' },
  { id: '7', startHour: 19, endHour: 22, label: 'Soru Çözümü & Deneme Takibi',         category: 'Ders',     color: '#00f0ff', notes: 'Çıkmış sorular ve branş denemesi.' },
  { id: '8', startHour: 22, endHour: 24, label: 'Serbest Zaman & Günü Değerlendirme', category: 'Serbest',  color: '#14b8a6', notes: 'Zihni dinlendirme, çay ve günün özeti.' },
];

const CAT_COLORS = {
  Ders: '#8b5cf6', Spor: '#ff2a5f', Uyku: '#6366f1',
  Görev: '#0066ff', Beslenme: '#10b981', Serbest: '#14b8a6', Özel: '#ffd700',
};

export default function Scheduler24Hour({ slices, setSlices }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [editingSlice, setEditingSlice] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTimeAngle, setCurrentTimeAngle] = useState(0);
  const [currentRealTime, setCurrentRealTime] = useState('');
  const [currentActiveSlice, setCurrentActiveSlice] = useState(null);
  const [formData, setFormData] = useState({ id: '', startHour: 8, endHour: 10, label: '', category: 'Ders', color: '#00f0ff', notes: '' });

  const CX = 280; // center x
  const CY = 280; // center y
  const R_OUT = 235; // outer radius
  const R_IN  = 115; // inner radius (donut hole)

  /* ── Clock Update ── */
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes();
      const total = h + m / 60;
      setCurrentTimeAngle((total / 24) * 360 - 90);
      setCurrentRealTime(now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
      setCurrentActiveSlice(
        slices.find(s => {
          const dur = s.endHour - s.startHour;
          if (dur > 0) return h >= s.startHour && h < s.endHour;
          return h >= s.startHour || h < s.endHour;
        }) || null
      );
    };
    update();
    const t = setInterval(update, 15000);
    return () => clearInterval(t);
  }, [slices]);

  /* ── Arc Path Helper ── */
  const arcPath = (startH, endH, rIn = R_IN, rOut = R_OUT) => {
    const toRad = (h) => (h / 24) * 2 * Math.PI - Math.PI / 2;
    let s = toRad(startH);
    let e = toRad(endH <= startH ? endH + 24 : endH);

    const cos = Math.cos, sin = Math.sin;
    const sx = CX + rOut * cos(s), sy = CY + rOut * sin(s);
    const ex = CX + rOut * cos(e), ey = CY + rOut * sin(e);
    const ix = CX + rIn  * cos(s), iy = CY + rIn  * sin(s);
    const jx = CX + rIn  * cos(e), jy = CY + rIn  * sin(e);

    const large = (e - s) > Math.PI ? 1 : 0;
    return `M${sx},${sy} A${rOut},${rOut} 0 ${large} 1 ${ex},${ey} L${jx},${jy} A${rIn},${rIn} 0 ${large} 0 ${ix},${iy} Z`;
  };

  /* ── Label position (midpoint of arc) ── */
  const labelPos = (startH, endH) => {
    let mid = (startH + endH) / 2;
    if (endH <= startH) mid = (startH + endH + 24) / 2;
    if (mid >= 24) mid -= 24;
    const angle = (mid / 24) * 2 * Math.PI - Math.PI / 2;
    const r = (R_IN + R_OUT) / 2;
    return { x: CX + r * Math.cos(angle), y: CY + r * Math.sin(angle) };
  };

  /* ── Clock hand coords ── */
  const handAngleRad = (currentTimeAngle * Math.PI) / 180;
  const handX = CX + R_OUT * Math.cos(handAngleRad);
  const handY = CY + R_OUT * Math.sin(handAngleRad);

  /* ── Modal helpers ── */
  const openAdd = () => {
    soundFx.playClick();
    setEditingSlice(null);
    setFormData({ id: Date.now().toString(), startHour: 14, endHour: 16, label: 'Yeni Dilim', category: 'Ders', color: '#00f0ff', notes: '' });
    setIsModalOpen(true);
  };
  const openEdit = (slice) => { soundFx.playClick(); setEditingSlice(slice); setFormData({ ...slice }); setIsModalOpen(true); };
  const save = (e) => {
    e.preventDefault(); soundFx.playWaterDrop();
    setSlices(editingSlice ? slices.map(s => s.id === editingSlice.id ? formData : s) : [...slices, formData]);
    setIsModalOpen(false);
  };
  const del = (id) => { soundFx.playClick(); setSlices(slices.filter(s => s.id !== id)); setIsModalOpen(false); };

  const loadPreset = (type) => {
    soundFx.playTriumph();
    if (type === 'default') setSlices(DEFAULT_SLICES);
    else setSlices([
      { id: '1', startHour: 0,  endHour: 7,  label: 'Uyku & Hücresel Yenilenme',     category: 'Uyku',     color: '#6366f1' },
      { id: '2', startHour: 7,  endHour: 9,  label: 'Sabah Sporu & Parkur',          category: 'Spor',     color: '#ff2a5f' },
      { id: '3', startHour: 9,  endHour: 13, label: 'Yoğun Mevzuat Çalışması',       category: 'Ders',     color: '#8b5cf6' },
      { id: '4', startHour: 13, endHour: 14, label: 'Öğle Yemeği & Nefes',           category: 'Beslenme', color: '#10b981' },
      { id: '5', startHour: 14, endHour: 18, label: 'Ceza & Anayasa Hukuku',         category: 'Ders',     color: '#00f0ff' },
      { id: '6', startHour: 18, endHour: 21, label: '300 Soru Çözümü & Analiz',      category: 'Ders',     color: '#ffd700' },
      { id: '7', startHour: 21, endHour: 24, label: 'Serbest Dinlenme & Kitap',      category: 'Serbest',  color: '#14b8a6' },
    ]);
  };

  /* ── Category totals ── */
  const catTotals = slices.reduce((acc, s) => {
    let d = s.endHour - s.startHour; if (d <= 0) d += 24;
    acc[s.category] = (acc[s.category] || 0) + d; return acc;
  }, {});

  const svgSize = 560;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* ── Top header panel ── */}
      <div className="glass-panel" style={{ padding: '22px 26px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <span className="badge-police"><Clock size={12} /> 24 SAATLİK DİNAMİK ÇARK</span>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginTop: '6px' }}>GÜNLÜK ZAMAN DİLİMLERİ</h2>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button onClick={() => loadPreset('default')} className="btn-secondary" style={{ fontSize: '0.82rem' }}>🎯 Standart Rutin</button>
            <button onClick={() => loadPreset('exam')} className="btn-secondary" style={{ fontSize: '0.82rem', borderColor: 'var(--police-gold)', color: 'var(--police-gold)' }}>📚 Sınav Kampı</button>
            <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Dilim Ekle</button>
          </div>
        </div>

        {/* Live time banner */}
        <div style={{
          marginTop: '16px', background: 'rgba(0,240,255,0.07)',
          border: '1px solid rgba(0,240,255,0.2)', borderRadius: 'var(--radius-md)',
          padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap'
        }}>
          <span style={{ fontSize: '1.6rem' }}>⏱️</span>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Şu Anki Zaman ({currentRealTime})</div>
            <div style={{ fontSize: '1rem', fontWeight: '700', color: '#00f0ff' }}>
              {currentActiveSlice ? `${currentActiveSlice.label} (${currentActiveSlice.startHour}:00 – ${currentActiveSlice.endHour}:00)` : 'Planlanmamış Zaman'}
            </div>
          </div>
          <span className="badge-gold" style={{ marginLeft: 'auto' }}>CANLI TAKİP</span>
        </div>
      </div>

      {/* ── Main two-column: chart + list ── */}
      <div className="scheduler-grid">

        {/* ── BIG SVG Chart ── */}
        <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg
            viewBox={`0 0 ${svgSize} ${svgSize}`}
            width="100%"
            style={{ maxWidth: '640px', filter: 'drop-shadow(0 0 35px rgba(0,0,0,0.65))' }}
          >
            <defs>
              <filter id="glowSlice" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <radialGradient id="innerGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0d1b3e" />
                <stop offset="100%" stopColor="#07101f" />
              </radialGradient>
            </defs>

            {/* Outer decorative ring */}
            <circle cx={CX} cy={CY} r={R_OUT + 12} fill="none" stroke="rgba(0,240,255,0.08)" strokeWidth="3" />
            {/* Inner shadow ring */}
            <circle cx={CX} cy={CY} r={R_IN} fill="url(#innerGrad)" stroke="rgba(0,240,255,0.2)" strokeWidth="2" />

            {/* Slices */}
            {slices.map(slice => {
              const isHov = hoveredId === slice.id;
              const isCur = currentActiveSlice?.id === slice.id;
              const lp    = labelPos(slice.startHour, slice.endHour);
              const dur   = slice.endHour > slice.startHour ? slice.endHour - slice.startHour : 24 - slice.startHour + slice.endHour;
              const showLabel = dur >= 1.5;

              return (
                <g key={slice.id}
                  onMouseEnter={() => setHoveredId(slice.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => openEdit(slice)}
                  style={{ cursor: 'pointer' }}
                >
                  <path
                    d={arcPath(slice.startHour, slice.endHour)}
                    fill={slice.color}
                    opacity={isHov ? 1 : isCur ? 0.92 : 0.72}
                    stroke="#07101f"
                    strokeWidth="2.5"
                    style={{
                      filter: isHov || isCur ? 'url(#glowSlice)' : 'none',
                      transform: isHov ? `scale(1.025)` : 'scale(1)',
                      transformOrigin: `${CX}px ${CY}px`,
                      transition: 'all 0.2s ease',
                    }}
                  />
                  {showLabel && (
                    <text
                      x={lp.x} y={lp.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#ffffff"
                      fontSize={isHov ? "10" : "9"}
                      fontWeight="700"
                      opacity="0.92"
                      style={{ pointerEvents: 'none', textShadow: '0 0 4px rgba(0,0,0,0.8)' }}
                    >
                      {slice.label.length > 14 ? slice.label.slice(0, 12) + '…' : slice.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Hour ticks */}
            {Array.from({ length: 24 }, (_, i) => {
              const angle = (i / 24) * 2 * Math.PI - Math.PI / 2;
              const r1 = R_OUT + 1, r2 = R_OUT + (i % 6 === 0 ? 16 : 8);
              const tx = CX + (R_OUT + 24) * Math.cos(angle);
              const ty = CY + (R_OUT + 24) * Math.sin(angle);
              return (
                <g key={i}>
                  <line x1={CX + r1 * Math.cos(angle)} y1={CY + r1 * Math.sin(angle)}
                        x2={CX + r2 * Math.cos(angle)} y2={CY + r2 * Math.sin(angle)}
                        stroke={i % 6 === 0 ? '#ffd700' : 'rgba(255,255,255,0.25)'}
                        strokeWidth={i % 6 === 0 ? 2 : 1} />
                  {i % 3 === 0 && (
                    <text x={tx} y={ty + 1} textAnchor="middle" dominantBaseline="middle"
                          fill={i % 6 === 0 ? '#ffd700' : 'rgba(255,255,255,0.5)'}
                          fontSize={i % 6 === 0 ? '10' : '8.5'} fontWeight="700">
                      {String(i).padStart(2, '0')}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Clock hand */}
            <line x1={CX} y1={CY} x2={handX} y2={handY}
              stroke="#ffd700" strokeWidth="4" strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 8px #ffd700)', transition: 'all 0.5s ease' }} />
            <circle cx={handX} cy={handY} r="7" fill="#ffd700" style={{ filter: 'drop-shadow(0 0 6px #ffd700)' }} />
            <circle cx={CX} cy={CY} r="6" fill="#ffd700" />

            {/* Center hub */}
            <foreignObject x={CX - 75} y={CY - 75} width="150" height="150">
              <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                {hoveredId ? (() => {
                  const s = slices.find(x => x.id === hoveredId);
                  if (!s) return null;
                  const dur = s.endHour > s.startHour ? s.endHour - s.startHour : 24 - s.startHour + s.endHour;
                  return <>
                    <div style={{ fontSize: '0.65rem', color: s.color, fontWeight: '800', textTransform: 'uppercase' }}>{s.category}</div>
                    <div style={{ fontSize: '0.78rem', fontWeight: '800', color: '#fff', margin: '2px 0' }}>{s.label}</div>
                    <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)' }}>{s.startHour}:00 – {s.endHour}:00</div>
                    <div style={{ fontSize: '0.65rem', color: '#ffd700', marginTop: '2px' }}>{dur} Saat</div>
                  </>;
                })() : <>
                  <Shield size={22} color="#00f0ff" />
                  <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#fff', marginTop: '4px' }}>24 SAAT ÇARKI</div>
                  <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)' }}>Dilime dokun</div>
                </>}
              </div>
            </foreignObject>
          </svg>
        </div>

        {/* ── Right panel: stats + list ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Category Totals */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={15} color="#ffd700" /> KATEGORİ DAĞILIMI
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {Object.entries(catTotals).map(([cat, total]) => (
                <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: CAT_COLORS[cat] || '#94a3b8', display: 'inline-block' }} />
                      {cat}
                    </span>
                    <span style={{ fontWeight: '700', color: '#fff' }}>{total} s</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(total / 24) * 100}%`, background: CAT_COLORS[cat] || '#94a3b8', borderRadius: '2px', transition: 'width 0.4s' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slice List */}
          <div className="glass-panel" style={{ padding: '18px', flex: 1, overflowY: 'auto', maxHeight: '380px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '12px' }}>DİLİM LİSTESİ ({slices.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {slices.map(s => (
                <div key={s.id} onClick={() => openEdit(s)} style={{
                  background: 'rgba(255,255,255,0.03)', borderLeft: `4px solid ${s.color}`,
                  padding: '10px 12px', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  transition: 'background 0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                >
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#fff' }}>{s.label}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{s.startHour}:00 – {s.endHour}:00</div>
                  </div>
                  <Edit3 size={14} color="var(--text-muted)" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Modal ── */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>{editingSlice ? 'Dilimi Düzenle' : 'Yeni Dilim Ekle'}</h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>
            <form onSubmit={save} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Başlık</label>
                <input required className="form-input" value={formData.label} onChange={e => setFormData({ ...formData, label: e.target.value })} placeholder="Örn: Mevzuat Konu Çalışması" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Başlangıç</label>
                  <select className="form-input" value={formData.startHour} onChange={e => setFormData({ ...formData, startHour: +e.target.value })}>
                    {Array.from({ length: 24 }, (_, i) => <option key={i} value={i}>{i}:00</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Bitiş</label>
                  <select className="form-input" value={formData.endHour} onChange={e => setFormData({ ...formData, endHour: +e.target.value })}>
                    {Array.from({ length: 25 }, (_, i) => <option key={i} value={i}>{i}:00</option>)}
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Kategori</label>
                  <select className="form-input" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                    <option value="Ders">📚 Ders Çalışma</option>
                    <option value="Spor">🏋️‍♀️ Spor & Kondisyon</option>
                    <option value="Uyku">😴 Uyku & Dinlenme</option>
                    <option value="Görev">🚓 Nöbet & Görev</option>
                    <option value="Serbest">☕ Serbest Zaman</option>
                    <option value="Beslenme">🍽️ Beslenme</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Renk</label>
                  <input type="color" value={formData.color} onChange={e => setFormData({ ...formData, color: e.target.value })} style={{ width: '100%', height: '40px', background: 'none', border: 'none', cursor: 'pointer' }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Notlar</label>
                <textarea className="form-input" value={formData.notes || ''} onChange={e => setFormData({ ...formData, notes: e.target.value })} style={{ minHeight: '56px' }} placeholder="Çalışılacak konular veya detaylar..." />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '6px' }}>
                {editingSlice && <button type="button" onClick={() => del(editingSlice.id)} className="btn-danger" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Trash2 size={14} /> Sil</button>}
                <div style={{ display: 'flex', gap: '8px', marginLeft: 'auto' }}>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">İptal</button>
                  <button type="submit" className="btn-primary"><Check size={16} /> Kaydet</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
