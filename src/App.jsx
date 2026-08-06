import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Scheduler24Hour from './components/24HourScheduler';
import TreeGamification from './components/TreeGamification';
import ForestGallery from './components/ForestGallery';
import ExamTracker from './components/ExamTracker';
import PoetryCorner from './components/PoetryCorner';
import { Clock, Trees, Trophy, BookOpen, Shield, Sparkles, Feather } from 'lucide-react';
import { soundFx } from './utils/audio';

const STORAGE_KEY_SLICES = 'eeser_yunus_24h_slices_v1';
const STORAGE_KEY_TREES  = 'eeser_yunus_habit_trees_v1';
const STORAGE_KEY_FOREST = 'eeser_yunus_forest_v1';

const INITIAL_SLICES = [
  { id: '1', startHour: 0,  endHour: 7,  label: 'Uyku & Hücresel Yenilenme',          category: 'Uyku',     color: '#6366f1', notes: 'Günü zinde karşılamak için kaliteli uyku.' },
  { id: '2', startHour: 7,  endHour: 8,  label: 'Sabah Hazırlığı & Kahvaltı',          category: 'Beslenme', color: '#f59e0b', notes: 'Protein ve zihin açıcı beslenme.' },
  { id: '3', startHour: 8,  endHour: 12, label: 'Gündüz Görevi / Nöbet',               category: 'Görev',    color: '#0066ff', notes: 'Yunusal Asayiş devriyesi.' },
  { id: '4', startHour: 12, endHour: 13, label: 'Öğle Arası & Dinlenme',               category: 'Beslenme', color: '#10b981', notes: 'Öğle yemeği ve zihin boşaltma.' },
  { id: '5', startHour: 13, endHour: 17, label: 'Komiserlik Ders Çalışma (Mevzuat)',   category: 'Ders',     color: '#8b5cf6', notes: 'PVSK, Anayasa ve Ceza Hukuku konu anlatımı.' },
  { id: '6', startHour: 17, endHour: 19, label: 'Spor & Kondisyon Parkuru',            category: 'Spor',     color: '#ff2a5f', notes: 'Komiserlik fiziki yeterlilik parkur antrenmanı.' },
  { id: '7', startHour: 19, endHour: 22, label: 'Soru Çözümü & Deneme Takibi',         category: 'Ders',     color: '#00f0ff', notes: 'Çıkmış sorular ve branş denemesi.' },
  { id: '8', startHour: 22, endHour: 24, label: 'Serbest Zaman & Günü Değerlendirme', category: 'Serbest',  color: '#14b8a6', notes: 'Zihni dinlendirme, çay ve günün özeti.' },
];

const INITIAL_HABIT_TREES = [
  { id: 't1', title: 'Ders Çalışma Ağacı',    category: 'Ders',  targetDescription: 'Günde en az 4 saat Mevzuat & Ceza Hukuku', stage: 1, totalTreesPlanted: 0, icon: '📘', color: '#8b5cf6' },
  { id: 't2', title: 'Spor & Kondisyon Ağacı', category: 'Spor',  targetDescription: 'Günlük parkur antrenmanı & kardiyo',        stage: 1, totalTreesPlanted: 0, icon: '🏋️‍♀️', color: '#ff2a5f' },
  { id: 't3', title: 'Soru Çözümü Ağacı',     category: 'Soru',  targetDescription: 'Günde 150+ soru çözümü ve analiz',           stage: 1, totalTreesPlanted: 0, icon: '✍️', color: '#00f0ff' },
];

/* ─── Floating Emoji Background ─── */
const FLOAT_EMOJIS = [
  '🐬','🚓','🚔','🛵','👮‍♀️','🔵','🚨','🏍️','⚖️','🎖️',
  '🐟','🌊','🏆','📚','✍️','🏋️‍♀️','🌳','🌱','🌟','🔰'
];
function FloatingBg() {
  return (
    <div className="floating-bg" aria-hidden="true">
      {FLOAT_EMOJIS.map((emoji, i) => (
        <span key={i} className={`floating-emoji fe-${i + 1}`}>{emoji}</span>
      ))}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('scheduler');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [slices, setSlices] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_SLICES)) || INITIAL_SLICES; } catch { return INITIAL_SLICES; }
  });
  const [habitTrees, setHabitTrees] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_TREES)) || INITIAL_HABIT_TREES; } catch { return INITIAL_HABIT_TREES; }
  });
  const [forestTrees, setForestTrees] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_FOREST)) || []; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(STORAGE_KEY_SLICES, JSON.stringify(slices)); }, [slices]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY_TREES,  JSON.stringify(habitTrees)); }, [habitTrees]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY_FOREST, JSON.stringify(forestTrees)); }, [forestTrees]);

  const handlePlantTreeToForest = (newTreeItem) => {
    setForestTrees(prev => [newTreeItem, ...prev]);
  };

  const totalStudyHours = slices
    .filter(s => s.category === 'Ders')
    .reduce((acc, s) => acc + (s.endHour > s.startHour ? s.endHour - s.startHour : (24 - s.startHour + s.endHour)), 0);

  const streakDays = forestTrees.length * 7 + (habitTrees[0]?.stage || 1);

  const goTab = (tab) => { soundFx.playClick(); setActiveTab(tab); };

  return (
    <>
      <FloatingBg />

      <div className="app-wrapper">
        {/* Header */}
        <Header
          totalTrees={forestTrees.length}
          totalStudyHours={totalStudyHours}
          streakDays={streakDays}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
        />

        {/* Tab Bar */}
        <div className="glass-panel" style={{ marginBottom: '20px' }}>
          <div className="tab-bar">
            <button onClick={() => goTab('scheduler')} className={`tab-button ${activeTab === 'scheduler' ? 'active' : ''}`}>
              <Clock size={16} /> 24 Saat Planlayıcı
            </button>
            <button onClick={() => goTab('trees')} className={`tab-button ${activeTab === 'trees' ? 'active' : ''}`}>
              <Trees size={16} /> Çiçek & Ağaç Büyütme
            </button>
            <button onClick={() => goTab('forest')} className={`tab-button ${activeTab === 'forest' ? 'active' : ''}`}>
              <Trophy size={16} color="#ffd700" /> Komiserlik Ormanı ({forestTrees.length})
            </button>
            <button onClick={() => goTab('exam')} className={`tab-button ${activeTab === 'exam' ? 'active' : ''}`}>
              <BookOpen size={16} /> Sınav & Takip
            </button>
            <button onClick={() => goTab('poetry')} className={`tab-button ${activeTab === 'poetry' ? 'active' : ''}`}>
              <Feather size={16} color="#ffd700" /> 📜 Şiir Köşesi
            </button>
          </div>
        </div>

        {/* Main Content */}
        <main>
          {activeTab === 'scheduler' && (
            <Scheduler24Hour slices={slices} setSlices={setSlices} />
          )}
          {activeTab === 'trees' && (
            <TreeGamification
              habitTrees={habitTrees}
              setHabitTrees={setHabitTrees}
              onPlantTreeToForest={handlePlantTreeToForest}
            />
          )}
          {activeTab === 'forest' && (
            <ForestGallery forestTrees={forestTrees} setForestTrees={setForestTrees} />
          )}
          {activeTab === 'exam' && (
            <ExamTracker />
          )}
          {activeTab === 'poetry' && (
            <PoetryCorner />
          )}
        </main>

        {/* Footer */}
        <footer style={{ marginTop: '48px', padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '4px' }}>
            <Shield size={15} color="#00f0ff" />
            <span style={{ color: '#ffffff', fontWeight: '700' }}>EESER YUNUS'UN KOMİSERLİK YOLCULUĞU</span>
            <Sparkles size={15} color="#ffd700" />
          </div>
          <p>🐬 Vatan Sevgisi ve Disiplinle Zirveye! • 24 Saat Dairesel Planlayıcı & Gelişim Ormanı 🌳</p>
        </footer>
      </div>
    </>
  );
}
