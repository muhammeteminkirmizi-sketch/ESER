import React, { useState, useEffect } from 'react';
import { Shield, Siren, Award, Calendar, Flame, Trees, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/audio';

export default function Header({ totalTrees, totalStudyHours, streakDays, soundEnabled, setSoundEnabled }) {
  const [sirenActive, setSirenActive] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Targeted Exam Date (Dynamic countdown, default set to ~90 days out or customizable)
  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 84); // 12 Weeks target

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleSiren = () => {
    setSirenActive(!sirenActive);
    if (!sirenActive && soundEnabled) {
      soundFx.playSirenPulse();
    }
  };

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundFx.enabled = nextState;
    if (nextState) soundFx.playClick();
  };

  // Rank Calculation based on total study hours & trees
  const getRank = () => {
    if (totalTrees >= 10 || totalStudyHours >= 100) {
      return { title: 'Komiser Yardımcısı (HEDEFE ULAŞILDI!)', level: 4, progress: 100, color: '#ffd700' };
    } else if (totalTrees >= 5 || totalStudyHours >= 50) {
      return { title: 'Komiser Adayı (Yüksek Tempoda)', level: 3, progress: 75, color: '#00f0ff' };
    } else if (totalTrees >= 2 || totalStudyHours >= 20) {
      return { title: 'Yunus Ekip Amiri (Baskı Altında Sınav Hazırlığı)', level: 2, progress: 45, color: '#10b981' };
    } else {
      return { title: 'Yunus Polis Memuru (Yolculuk Başladı)', level: 1, progress: 20, color: '#94a3b8' };
    }
  };

  const rankInfo = getRank();

  return (
    <header className={`glass-panel ${sirenActive ? 'siren-active' : ''}`} style={{ marginBottom: '24px', padding: '24px 32px' }}>
      {/* Top Banner Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        
        {/* Title & Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Police Avatar Photo */}
          <div style={{
            position: 'relative',
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid #00f0ff',
            boxShadow: '0 0 24px rgba(0,240,255,0.6), 0 0 48px rgba(0,240,255,0.25)',
            flexShrink: 0,
            background: '#a8d8ff',
          }} className="animate-float">
            <img
              src="/polis-emoji.png"
              alt="Eeser Yunus Polis"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 28%',
              }}
            />
          </div>

          <div>


            <h1 style={{
              fontSize: '1.85rem',
              fontWeight: '800',
              letterSpacing: '-0.5px',
              margin: '4px 0 2px 0',
              background: 'linear-gradient(90deg, #ffffff 0%, #00f0ff 60%, #ffd700 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              EESER YUNUS'UN KOMİSERLİK YOLCULUĞU
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>"Disiplin, Polis Ruhunun Çeliğidir. Hedef: Komiser Yardımcılığı!"</span>
              <Sparkles size={15} color="#ffd700" />
            </p>
          </div>
        </div>

        {/* Controls & Sound / Siren Toggles */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            onClick={toggleSiren} 
            className={`btn-secondary ${sirenActive ? 'active' : ''}`}
            title="Tepe Lambası Siren Efekti"
            style={{ 
              borderColor: sirenActive ? '#ff2a5f' : 'rgba(255,255,255,0.15)',
              boxShadow: sirenActive ? '0 0 15px rgba(255,42,95,0.4)' : 'none'
            }}
          >
            <Siren size={18} color={sirenActive ? '#ff2a5f' : 'var(--text-muted)'} />
            <span style={{ fontSize: '0.85rem' }}>{sirenActive ? 'Siren Açık' : 'Siren Kapalı'}</span>
          </button>

          <button 
            onClick={toggleSound} 
            className="btn-secondary"
            title="Ses Efektleri"
          >
            {soundEnabled ? <Volume2 size={18} color="#00f0ff" /> : <VolumeX size={18} color="var(--text-muted)" />}
          </button>
        </div>
      </div>

      {/* Rütbe & Sınav Sayacı Row */}
      <div style={{
        marginTop: '20px',
        paddingTop: '20px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        alignItems: 'center'
      }}>
        
        {/* Rütbe İlerleme Kartı */}
        <div style={{
          background: 'rgba(0, 0, 0, 0.25)',
          padding: '14px 18px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid rgba(255, 215, 0, 0.2)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Award size={16} color="#ffd700" /> Güncel Mevki & Rütbe
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: rankInfo.color }}>
              {rankInfo.title}
            </span>
          </div>

          <div style={{
            height: '8px',
            width: '100%',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${rankInfo.progress}%`,
              background: `linear-gradient(90deg, #0066ff, ${rankInfo.color})`,
              borderRadius: '4px',
              transition: 'width 0.5s ease-in-out'
            }} />
          </div>
        </div>

        {/* Sınav Geri Sayım Kutusu */}
        <div style={{
          background: 'rgba(0, 102, 255, 0.08)',
          padding: '12px 18px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid rgba(0, 240, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Calendar size={22} color="#00f0ff" />
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Komiserlik Sınavına Kalan
              </div>
              <div style={{ fontSize: '1.15rem', fontWeight: '800', color: '#ffffff' }}>
                {timeLeft.days} Gün {timeLeft.hours}s {timeLeft.minutes}d {timeLeft.seconds}sn
              </div>
            </div>
          </div>
        </div>

        {/* İstatistik Özet Rozetleri */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
            minWidth: '85px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: '#10b981' }}>
              <Trees size={16} />
              <span style={{ fontWeight: '800', fontSize: '1.1rem' }}>{totalTrees}</span>
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Orman Ağacı</span>
          </div>

          <div style={{
            background: 'rgba(255, 215, 0, 0.12)',
            border: '1px solid rgba(255, 215, 0, 0.3)',
            padding: '10px 14px',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
            minWidth: '85px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: '#ffd700' }}>
              <Flame size={16} />
              <span style={{ fontWeight: '800', fontSize: '1.1rem' }}>{streakDays}</span>
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Gün Seri 🔥</span>
          </div>
        </div>

      </div>
    </header>
  );
}
