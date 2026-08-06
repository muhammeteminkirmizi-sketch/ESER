import React from 'react';
import { Trees, Award, Calendar, Sparkles, Trophy, Trash2, RefreshCw } from 'lucide-react';
import { soundFx } from '../utils/audio';

export default function ForestGallery({ forestTrees, setForestTrees }) {
  const totalTreesCount = forestTrees.length;

  const handleClearForest = () => {
    if (window.confirm('Komiserlik Ormanı’ndaki tüm dikilmiş ağaçları silmek/sıfırlamak istediğinize emin misiniz?')) {
      soundFx.playClick();
      setForestTrees([]);
    }
  };

  const handleDeleteSingleTree = (id) => {
    soundFx.playClick();
    setForestTrees(forestTrees.filter(t => t.id !== id));
  };

  // Calculate Badges unlocked
  const getBadges = () => {
    return [
      { id: 'b1', title: 'İlk Fidan', desc: '1. Ağacını Ormana Diktin', icon: '🌱', unlocked: totalTreesCount >= 1 },
      { id: 'b2', title: 'Yunus Korusu', desc: '3 Ağaç Ormana Kazandırıldı', icon: '🌲', unlocked: totalTreesCount >= 3 },
      { id: 'b3', title: 'Komiserlik Ormanı', desc: '5 Ağaç Ormana Kazandırıldı', icon: '🌳', unlocked: totalTreesCount >= 5 },
      { id: 'b4', title: 'Yeşil Vatan Kahramanı', desc: '10 Ağaçlik Büyük Orman!', icon: '🏆', unlocked: totalTreesCount >= 10 }
    ];
  };

  const badges = getBadges();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Stat Banner */}
      <div className="glass-panel glass-gold" style={{ padding: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <span className="badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Trophy size={14} /> ŞAMPİYONLUK KOLEKSİYONU
          </span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginTop: '6px', color: '#ffffff' }}>
            EESER YUNUS'UN KOMİSERLİK ORMANI
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '2px' }}>
            Tamamladığınız her 7 günlük hedef vazodan buraya dikilir. Başarılarınız burada ölümsüzleşir!
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{
            background: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid var(--police-gold)',
            padding: '12px 20px',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#ffd700' }}>{totalTreesCount}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Dikilen Ağaç</div>
          </div>

          {totalTreesCount > 0 && (
            <button
              onClick={handleClearForest}
              className="btn-danger"
              style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}
            >
              <RefreshCw size={16} /> Ormanı Sıfırla
            </button>
          )}
        </div>
      </div>

      {/* Unlocked Badges Row */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '14px', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Award size={18} color="#00f0ff" /> KAZANILAN BAŞARI NİŞANLARI
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
          {badges.map((b) => (
            <div
              key={b.id}
              style={{
                background: b.unlocked ? 'rgba(0, 240, 255, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                border: b.unlocked ? '1px solid rgba(0, 240, 255, 0.3)' : '1px dashed rgba(255, 255, 255, 0.1)',
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                opacity: b.unlocked ? 1 : 0.4
              }}
            >
              <span style={{ fontSize: '2rem' }}>{b.icon}</span>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: '800', color: b.unlocked ? '#ffffff' : 'var(--text-dim)' }}>
                  {b.title}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{b.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Forest Trees Display Grid */}
      <div className="glass-panel" style={{ padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trees size={22} color="#10b981" /> ORMAN MANZARASI ({totalTreesCount} Ağaç)
          </h3>
          {totalTreesCount > 0 && (
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              İstediğiniz ağacı kart üzerindeki çöp kutusu butonuyla silebilirsiniz.
            </span>
          )}
        </div>

        {forestTrees.length === 0 ? (
          <div style={{
            padding: '48px',
            textAlign: 'center',
            background: 'rgba(0,0,0,0.2)',
            borderRadius: 'var(--radius-md)',
            border: '1px dashed rgba(255,255,255,0.1)'
          }}>
            <Trees size={48} color="var(--text-dim)" style={{ marginBottom: '12px', opacity: 0.5 }} />
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '4px' }}>Ormanda Henüz Ağaç Yok</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Vazodaki 7 günlük hedefinizi tamamlayarak ilk şampiyon ağacınızı buraya dikebilirsiniz!
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
            {forestTrees.map((tree, idx) => (
              <div
                key={tree.id}
                style={{
                  background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.08) 0%, rgba(15, 25, 48, 0.6) 100%)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '18px 14px',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                  position: 'relative'
                }}
                className="animate-pulse-glow"
              >
                {/* Delete Single Tree Button */}
                <button
                  onClick={() => handleDeleteSingleTree(tree.id)}
                  title="Bu ağacı ormandan kaldır"
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: 'rgba(255, 42, 95, 0.15)',
                    border: '1px solid rgba(255, 42, 95, 0.3)',
                    color: '#ff4d6d',
                    borderRadius: '50%',
                    width: '26px',
                    height: '26px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 42, 95, 0.4)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 42, 95, 0.15)'}
                >
                  <Trash2 size={13} />
                </button>

                {/* Visual Tree */}
                <div style={{ fontSize: '3.5rem', marginBottom: '8px', filter: 'drop-shadow(0 0 10px rgba(16,185,129,0.4))' }}>
                  🌳
                </div>

                <span className="badge-gold" style={{ fontSize: '0.65rem' }}>
                  {forestTrees.length - idx}. Ağaç
                </span>

                <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#ffffff', marginTop: '6px' }}>
                  {tree.title}
                </h4>

                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <Calendar size={12} /> {tree.completedDate}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
