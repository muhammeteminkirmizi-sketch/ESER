import React, { useState } from 'react';
import { Plus, Check, RotateCcw, Trees, Sparkles, Droplets, Trash2, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/audio';

const STAGE_NAMES = [
  { level: 1, name: '1. Gün — Nemli Toprak & Tohum',      desc: 'Toprak hazır, tohum filizlenmeyi bekliyor.',      emoji: '🌰' },
  { level: 2, name: '2. Gün — Yeşil Fide',                desc: 'Tohum çatladı, ilk filiz topraktan çıktı.',        emoji: '🌱' },
  { level: 3, name: '3. Gün — İlk Yaprak',                desc: 'Güneşe uzanan ilk taze yeşil yapraklar!',          emoji: '🍃' },
  { level: 4, name: '4. Gün — Büyüyen Fidan',             desc: 'Gövde güçleniyor, yaprak sayısı artıyor.',         emoji: '🪴' },
  { level: 5, name: '5. Gün — Tomurcuklu Bitki',          desc: 'Çiçek tomurcukları belirdi, hedef çok yakın!',    emoji: '🌿' },
  { level: 6, name: '6. Gün — Çiçek Açan Ağaççık',       desc: 'Renkli çiçekler açtı, harika bir tempo!',          emoji: '🌸' },
  { level: 7, name: '7. Gün — Görkemli Şampiyon Ağacı!', desc: '1 Haftalık hedef başarıyla tamamlandı!',           emoji: '🌳' },
];

/* ══════════════════════════════════════════════════════════
   BEAUTIFUL VASE & PLANT SVG ILLUSTRATION
   Each stage adds more detail to both the vase and the plant
   ══════════════════════════════════════════════════════════ */
function PlantInVase({ stage, color, isAnimating }) {
  const W = 200, H = 230;
  const cx = W / 2;

  // Vase body path – elegant narrow-waist ceramic shape
  const vasePath = `
    M ${cx - 42} 138
    Q ${cx - 48} 148 ${cx - 44} 172
    Q ${cx - 40} 192 ${cx - 32} 200
    L ${cx + 32} 200
    Q ${cx + 40} 192 ${cx + 44} 172
    Q ${cx + 48} 148 ${cx + 42} 138
    Q ${cx + 36} 128 ${cx + 38} 120
    Q ${cx + 40} 110 ${cx + 32} 105
    Q ${cx + 20} 100 ${cx}    100
    Q ${cx - 20} 100 ${cx - 32} 105
    Q ${cx - 40} 110 ${cx - 38} 120
    Q ${cx - 36} 128 ${cx - 42} 138 Z
  `;

  // Vase rim (top opening) – elliptical
  // Rim Y is at ~100, inner at 105
  const rimColor = stage === 7 ? '#ffd700' : color;

  return (
    <div style={{ position: 'relative', width: `${W}px`, height: `${H}px` }}>
      {/* Animated water drops on progress */}
      {isAnimating && (
        <div style={{ position: 'absolute', top: 0, left: cx - 18, display: 'flex', gap: '10px', animation: 'floatYunus 0.8s ease-out', zIndex: 5 }}>
          <Droplets size={22} color="#00f0ff" />
          <Sparkles size={22} color="#ffd700" />
        </div>
      )}

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <defs>
          {/* Vase gradient – ceramic feel */}
          <linearGradient id={`vaseGrad-${stage}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor={stage === 7 ? '#92400e' : '#1e3a5f'} />
            <stop offset="25%"  stopColor={stage === 7 ? '#b45309' : '#2563a8'} />
            <stop offset="50%"  stopColor={stage === 7 ? '#d97706' : '#3b82f6'} />
            <stop offset="75%"  stopColor={stage === 7 ? '#b45309' : '#2563a8'} />
            <stop offset="100%" stopColor={stage === 7 ? '#92400e' : '#1e3a5f'} />
          </linearGradient>

          {/* Vase shine overlay */}
          <linearGradient id={`vaseShine-${stage}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="rgba(255,255,255,0)" />
            <stop offset="30%"  stopColor="rgba(255,255,255,0.18)" />
            <stop offset="50%"  stopColor="rgba(255,255,255,0.28)" />
            <stop offset="70%"  stopColor="rgba(255,255,255,0.10)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          {/* Soil gradient */}
          <radialGradient id="soilGrad" cx="50%" cy="30%" r="60%">
            <stop offset="0%"   stopColor="#7c3f00" />
            <stop offset="100%" stopColor="#3d1a00" />
          </radialGradient>

          {/* Leaf gradient */}
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          {/* Glow filter for tree */}
          <filter id="plantGlow">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* ── VASE BODY ── */}
        <path d={vasePath} fill={`url(#vaseGrad-${stage})`} stroke={rimColor} strokeWidth="1.5" />

        {/* Vase shine */}
        <path d={vasePath} fill={`url(#vaseShine-${stage})`} />

        {/* Vase decorative stripe (polis badge detail) */}
        <path d={`M ${cx - 40} 145 Q ${cx} 140 ${cx + 40} 145`} fill="none" stroke={rimColor} strokeWidth="1.5" opacity="0.5" />
        <path d={`M ${cx - 38} 155 Q ${cx} 150 ${cx + 38} 155`} fill="none" stroke={rimColor} strokeWidth="1" opacity="0.35" />

        {/* Vase police star badge */}
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const r = 8, ra = (deg * Math.PI) / 180;
          const bx = cx + r * Math.cos(ra), by = 175 + r * Math.sin(ra) * 0.4;
          return <circle key={i} cx={bx} cy={by} r="1.5" fill={rimColor} opacity="0.6" />;
        })}

        {/* Vase rim (top) */}
        <ellipse cx={cx} cy="104" rx="39" ry="8" fill={`url(#vaseGrad-${stage})`} stroke={rimColor} strokeWidth="1.5" />
        <ellipse cx={cx} cy="103" rx="35" ry="5.5" fill="url(#soilGrad)" />

        {/* ── SOIL SURFACE ── */}
        <ellipse cx={cx} cy="103" rx="33" ry="5" fill="url(#soilGrad)" />

        {/* Small stones on soil */}
        {stage >= 1 && <>
          <ellipse cx={cx - 14} cy="105" rx="4" ry="2" fill="#5a3a1a" opacity="0.7" />
          <ellipse cx={cx + 12} cy="106" rx="3" ry="1.5" fill="#4a2e0f" opacity="0.7" />
        </>}

        {/* ── PLANT STAGES ── */}

        {/* Stage 1: Seed peeking */}
        {stage >= 1 && <>
          <ellipse cx={cx} cy="103" rx="5" ry="3" fill="#fbbf24" opacity="0.9" />
          <path d={`M${cx} 103 Q${cx + 2} 99 ${cx} 97`} stroke="#10b981" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>}

        {/* Stage 2: Seedling sprout */}
        {stage >= 2 && <>
          <path d={`M${cx} 103 Q${cx - 2} 82 ${cx} 73`} stroke="#22c55e" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={`M${cx} 82 Q${cx - 14} 76 ${cx - 12} 70 Q${cx - 4} 76 ${cx} 82`} fill="#4ade80" />
          <path d={`M${cx} 78 Q${cx + 14} 72 ${cx + 12} 66 Q${cx + 4} 72 ${cx} 78`} fill="#22c55e" />
        </>}

        {/* Stage 3: First real leaf */}
        {stage >= 3 && <>
          <path d={`M${cx} 73 Q${cx - 1} 58 ${cx} 50`} stroke="#16a34a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d={`M${cx} 60 Q${cx - 18} 53 ${cx - 15} 44 Q${cx - 4} 54 ${cx} 60`} fill="url(#leafGrad)" filter="url(#plantGlow)" />
          <path d={`M${cx} 55 Q${cx + 18} 48 ${cx + 16} 39 Q${cx + 5} 50 ${cx} 55`} fill="#22c55e" filter="url(#plantGlow)" />
        </>}

        {/* Stage 4: Thicker stem, more leaves */}
        {stage >= 4 && <>
          <path d={`M${cx} 50 Q${cx + 1} 38 ${cx} 28`} stroke="#15803d" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d={`M${cx} 42 Q${cx - 20} 34 ${cx - 18} 24 Q${cx - 5} 36 ${cx} 42`} fill="#4ade80" filter="url(#plantGlow)" />
          <path d={`M${cx} 36 Q${cx + 20} 28 ${cx + 18} 18 Q${cx + 5} 30 ${cx} 36`} fill="#16a34a" filter="url(#plantGlow)" />
        </>}

        {/* Stage 5: Buds appear */}
        {stage >= 5 && <>
          <path d={`M${cx} 28 Q${cx - 1} 16 ${cx} 8`} stroke="#14532d" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* Buds */}
          <circle cx={cx - 18} cy="25" r="5" fill={color} opacity="0.85" />
          <circle cx={cx + 18} cy="20" r="5" fill={color} opacity="0.85" />
          <circle cx={cx}      cy="8"  r="6" fill="#fbbf24" opacity="0.9" />
        </>}

        {/* Stage 6: Flowers */}
        {stage >= 6 && <>
          {/* Left flower petals */}
          {[0, 72, 144, 216, 288].map((d, i) => {
            const ar = (d * Math.PI) / 180;
            return <ellipse key={i} cx={cx - 18 + 8 * Math.cos(ar)} cy={25 + 8 * Math.sin(ar)} rx="5" ry="4" fill="#ff4d8d" opacity="0.9" style={{ transform: `rotate(${d}deg)`, transformOrigin: `${cx - 18}px 25px` }} />;
          })}
          <circle cx={cx - 18} cy="25" r="4" fill="#ffd700" />

          {/* Right flower petals */}
          {[0, 72, 144, 216, 288].map((d, i) => {
            const ar = (d * Math.PI) / 180;
            return <ellipse key={i} cx={cx + 18 + 8 * Math.cos(ar)} cy={20 + 8 * Math.sin(ar)} rx="5" ry="4" fill="#a78bfa" opacity="0.9" />;
          })}
          <circle cx={cx + 18} cy="20" r="4" fill="#ffd700" />

          {/* Top bloom */}
          {[0, 60, 120, 180, 240, 300].map((d, i) => {
            const ar = (d * Math.PI) / 180;
            return <ellipse key={i} cx={cx + 10 * Math.cos(ar)} cy={8 + 10 * Math.sin(ar)} rx="6" ry="5" fill="#00f0ff" opacity="0.85" />;
          })}
          <circle cx={cx} cy="8" r="5" fill="#ffffff" />
        </>}

        {/* Stage 7: Full glorious tree crown! */}
        {stage === 7 && <>
          {/* Dense foliage circles */}
          <circle cx={cx}      cy="30" r="38" fill="#10b981" opacity="0.88" filter="url(#plantGlow)" />
          <circle cx={cx - 24} cy="42" r="26" fill="#059669" opacity="0.9" />
          <circle cx={cx + 24} cy="42" r="26" fill="#34d399" opacity="0.9" />
          <circle cx={cx}      cy="12" r="20" fill="#a7f3d0" opacity="0.85" />

          {/* Glowing star badge on top */}
          {[0, 60, 120, 180, 240, 300].map((d, i) => {
            const ar = (d * Math.PI) / 180, r = 11;
            return <polygon key={i}
              points={`${cx + r * Math.cos(ar)},${-2 + r * Math.sin(ar)} ${cx + (r - 5) * Math.cos(ar + 0.5)},${-2 + (r - 5) * Math.sin(ar + 0.5)} ${cx + (r - 5) * Math.cos(ar - 0.5)},${-2 + (r - 5) * Math.sin(ar - 0.5)}`}
              fill="#ffd700" opacity="0.9" />;
          })}
          <circle cx={cx} cy={-2} r="7" fill="#ffd700" style={{ filter: 'drop-shadow(0 0 6px #ffd700)' }} />
          <text x={cx} y="2" textAnchor="middle" dominantBaseline="middle" fill="#07101f" fontSize="8" fontWeight="900">★</text>
        </>}

      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function TreeGamification({ habitTrees, setHabitTrees, onPlantTreeToForest }) {
  const [animatingId, setAnimatingId] = useState(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newIcon, setNewIcon] = useState('🌟');
  const [newColor, setNewColor] = useState('#10b981');

  const fireConfetti = () => {
    confetti({ particleCount: 140, spread: 80, origin: { y: 0.55 } });
  };

  const handleProgress = (tree) => {
    setAnimatingId(tree.id);
    soundFx.playWaterDrop();
    setTimeout(() => setAnimatingId(null), 900);

    if (tree.stage < 7) {
      const next = tree.stage + 1;
      setHabitTrees(habitTrees.map(t => t.id === tree.id ? { ...t, stage: next } : t));
      if (next === 7) { soundFx.playTriumph(); fireConfetti(); }
    }
  };

  const handlePlantToForest = (tree) => {
    soundFx.playTriumph();
    fireConfetti();
    onPlantTreeToForest({
      id: Date.now().toString(), treeId: tree.id, title: tree.title,
      icon: tree.icon, color: tree.color,
      completedDate: new Date().toLocaleDateString('tr-TR'),
      treeNumber: tree.totalTreesPlanted + 1,
    });
    setHabitTrees(habitTrees.map(t => t.id === tree.id ? { ...t, stage: 1, totalTreesPlanted: t.totalTreesPlanted + 1 } : t));
  };

  const handleUndo = (tree) => {
    soundFx.playClick();
    if (tree.stage > 1) setHabitTrees(habitTrees.map(t => t.id === tree.id ? { ...t, stage: t.stage - 1 } : t));
  };

  // Reset single tree to stage 1 (keeps totalTreesPlanted)
  const handleResetTree = (tree) => {
    soundFx.playClick();
    setHabitTrees(habitTrees.map(t => t.id === tree.id ? { ...t, stage: 1 } : t));
  };

  // Reset ALL trees to stage 1
  const handleResetAll = () => {
    if (window.confirm('Tüm ağaçlar 1. güne sıfırlansın mı? (Orman kayıtları silinmez)')) {
      soundFx.playClick();
      setHabitTrees(habitTrees.map(t => ({ ...t, stage: 1 })));
    }
  };

  const handleAddTree = (e) => {
    e.preventDefault();
    soundFx.playWaterDrop();
    setHabitTrees([...habitTrees, {
      id: Date.now().toString(), title: newTitle || 'Yeni Hedef Ağacı',
      category: 'Özel', targetDescription: newDesc || 'Günlük düzenli alışkanlık',
      stage: 1, totalTreesPlanted: 0, icon: newIcon, color: newColor,
    }]);
    setIsNewModalOpen(false);
    setNewTitle(''); setNewDesc('');
  };

  const handleDeleteTree = (id) => { soundFx.playClick(); setHabitTrees(habitTrees.filter(t => t.id !== id)); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Header */}
      <div className="glass-panel" style={{ padding: '22px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <span className="badge-gold"><Trees size={13} /> GÜNLÜK HEDEF & VAZO DÖNGÜSÜ</span>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginTop: '6px' }}>ÇİÇEK & AĞAÇ BÜYÜTME MERKEZİ</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '2px' }}>
            Her gün hedefinize ulaştıkça vazonuzdaki bitki büyür. 7 günde şampiyon ağacınız <strong>Komiserlik Ormanı</strong>'na dikilir!
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={handleResetAll} className="btn-secondary" style={{ borderColor: 'rgba(255,42,95,0.4)', color: '#ff7096' }}>
            <RefreshCw size={15} /> Hepsini Sıfırla
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="btn-gold"><Plus size={16} /> Yeni Hedef Ekle</button>
        </div>
      </div>

      {/* Tree Cards */}
      <div className="tree-cards-grid">
        {habitTrees.map(tree => {
          const stageInfo = STAGE_NAMES.find(s => s.level === tree.stage);
          const isMax     = tree.stage === 7;
          const isAnim    = animatingId === tree.id;

          return (
            <div key={tree.id} className={`glass-panel ${isMax ? 'glass-gold' : ''}`}
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative' }}>

              {/* Card header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.7rem' }}>{tree.icon}</span>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '800' }}>{tree.title}</h3>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{tree.targetDescription}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="badge-police" style={{ fontSize: '0.68rem' }}>🌳 {tree.totalTreesPlanted}</span>
                  {habitTrees.length > 1 && (
                    <button onClick={() => handleDeleteTree(tree.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px' }}>
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Progress dots */}
              <div style={{ display: 'flex', gap: '5px' }}>
                {Array.from({ length: 7 }, (_, i) => {
                  const s = i + 1, done = s <= tree.stage, cur = s === tree.stage;
                  return (
                    <div key={i} title={`Gün ${s}`} style={{
                      flex: 1, height: '7px', borderRadius: '4px',
                      background: done ? (isMax ? 'linear-gradient(90deg,#ffd700,#ff9900)' : `linear-gradient(90deg,#0066ff,#00f0ff)`) : 'rgba(255,255,255,0.08)',
                      boxShadow: cur ? '0 0 8px #00f0ff' : 'none',
                      transition: 'all 0.3s ease',
                    }} />
                  );
                })}
              </div>

              {/* Stage info */}
              <div style={{
                background: 'rgba(0,0,0,0.3)', padding: '10px 14px', borderRadius: 'var(--radius-sm)',
                border: isMax ? '1px solid #ffd700' : '1px solid rgba(255,255,255,0.06)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '1.2rem' }}>{stageInfo?.emoji}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: isMax ? '#ffd700' : '#00f0ff' }}>{stageInfo?.name}</span>
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', flexShrink: 0 }}>{tree.stage}/7</span>
              </div>

              {/* Beautiful plant illustration */}
              <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0 4px' }}>
                <PlantInVase stage={tree.stage} color={tree.color} isAnimating={isAnim} />
              </div>

              {/* Stage description */}
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center', fontStyle: 'italic', minHeight: '32px' }}>
                "{stageInfo?.desc}"
              </p>

              {/* Action buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {!isMax ? (
                  <button onClick={() => handleProgress(tree)} className="btn-primary" style={{ width: '100%' }}>
                    <Check size={16} /> HEDEFE ULAŞILDI! (+1 Gün Büyüt)
                  </button>
                ) : (
                  <button onClick={() => handlePlantToForest(tree)} className="btn-gold animate-pulse-glow" style={{ width: '100%' }}>
                    <Trees size={18} /> ORMANA DİK & YENİ AĞAÇ BAŞLAT!
                  </button>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                  <button onClick={() => handleUndo(tree)} disabled={tree.stage === 1} className="btn-secondary"
                    style={{ fontSize: '0.75rem', opacity: tree.stage === 1 ? 0.4 : 1, flex: 1 }}>
                    <RotateCcw size={13} /> −1 Gün
                  </button>
                  <button
                    onClick={() => handleResetTree(tree)}
                    disabled={tree.stage === 1}
                    className="btn-secondary"
                    title="Bu ağacı 1. güne sıfırla"
                    style={{
                      fontSize: '0.75rem',
                      opacity: tree.stage === 1 ? 0.4 : 1,
                      flex: 1,
                      borderColor: 'rgba(255,42,95,0.4)',
                      color: '#ff7096'
                    }}
                  >
                    <RefreshCw size={13} /> Sıfırla
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Tree Modal */}
      {isNewModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>Yeni Hedef Ağacı Tanımla</h3>
              <button onClick={() => setIsNewModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>✕</button>
            </div>
            <form onSubmit={handleAddTree} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Ağaç / Hedef Adı</label>
                <input required className="form-input" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Örn: Paragraf & Genel Kültür Ağacı" />
              </div>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Hedef Açıklaması</label>
                <input className="form-input" value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Örn: Günde 50 paragraf ve tarih tekrarı" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>İkon</label>
                  <select className="form-input" value={newIcon} onChange={e => setNewIcon(e.target.value)}>
                    <option value="📘">📘 Ders</option>
                    <option value="🏋️‍♀️">🏋️‍♀️ Spor</option>
                    <option value="✍️">✍️ Soru</option>
                    <option value="📜">📜 Mevzuat</option>
                    <option value="🧠">🧠 Zihin</option>
                    <option value="🎯">🎯 Hedef</option>
                    <option value="🐬">🐬 Yunus</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Renk</label>
                  <input type="color" value={newColor} onChange={e => setNewColor(e.target.value)} style={{ width: '100%', height: '40px', background: 'none', border: 'none', cursor: 'pointer' }} />
                </div>
              </div>
              <div style={{ display: 'flex', justify: 'flex-end', gap: '8px', marginTop: '6px' }}>
                <button type="button" onClick={() => setIsNewModalOpen(false)} className="btn-secondary">İptal</button>
                <button type="submit" className="btn-primary">Ağacı Ekle</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
