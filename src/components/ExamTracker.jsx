import React, { useState } from 'react';
import { BookOpen, CheckCircle, Circle, Target, Dumbbell, Plus, Trash2, Edit3, Check, X } from 'lucide-react';
import { soundFx } from '../utils/audio';

const INITIAL_TOPICS = [
  { id: '1', category: 'Polis Meslek Mevzuatı', title: 'PVSK (Polis Vazife ve Selahiyet Kanunu)', completed: true },
  { id: '2', category: 'Polis Meslek Mevzuatı', title: 'Emniyet Teşkilatı Kanunu (ETK)', completed: false },
  { id: '3', category: 'Polis Meslek Mevzuatı', title: 'Polis Disiplin Tüzüğü & Kanunu', completed: true },
  { id: '4', category: 'Ceza Hukuku', title: 'TCK Genel Hükümler & Suç Teorisi', completed: false },
  { id: '5', category: 'Ceza Hukuku', title: 'Ceza Muhakemesi Kanunu (CMK) Arama & Gözaltı', completed: false },
  { id: '6', category: 'Anayasa & İdare', title: 'Anayasa Hukuku Temel Hak ve Hürriyetler', completed: true },
  { id: '7', category: 'Anayasa & İdare', title: 'İdare Hukuku & İdari Yargılama Usulü', completed: false },
  { id: '8', category: 'Genel Kültür', title: 'Atatürk İlkeleri ve İnkılap Tarihi', completed: true },
];

const CATEGORY_COLORS = {
  'Polis Meslek Mevzuatı': '#0066ff',
  'Ceza Hukuku': '#ff2a5f',
  'Anayasa & İdare': '#8b5cf6',
  'Genel Kültür': '#f59e0b',
  'Genel Yetenek': '#10b981',
  'Özel': '#00f0ff',
};

const CATEGORY_OPTIONS = [
  'Polis Meslek Mevzuatı',
  'Ceza Hukuku',
  'Anayasa & İdare',
  'Genel Kültür',
  'Genel Yetenek',
  'Özel',
];

export default function ExamTracker() {
  const [topics, setTopics] = useState(INITIAL_TOPICS);
  const [questionsCount, setQuestionsCount] = useState(120);
  const [parkourTime, setParkourTime] = useState(43);

  // Add/Edit Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTopic, setEditingTopic] = useState(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Polis Meslek Mevzuatı');
  const [customCategory, setCustomCategory] = useState('');

  // Inline edit for question count & parkour
  const [editingQuestions, setEditingQuestions] = useState(false);
  const [editingParkour, setEditingParkour] = useState(false);

  /* ── Handlers ── */
  const toggleTopic = (id) => {
    soundFx.playClick();
    setTopics(topics.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const openAdd = () => {
    soundFx.playClick();
    setEditingTopic(null);
    setFormTitle('');
    setFormCategory('Polis Meslek Mevzuatı');
    setCustomCategory('');
    setIsModalOpen(true);
  };

  const openEdit = (topic, e) => {
    e.stopPropagation();
    soundFx.playClick();
    setEditingTopic(topic);
    setFormTitle(topic.title);
    setFormCategory(CATEGORY_OPTIONS.includes(topic.category) ? topic.category : 'Özel');
    setCustomCategory(CATEGORY_OPTIONS.includes(topic.category) ? '' : topic.category);
    setIsModalOpen(true);
  };

  const saveTopic = (e) => {
    e.preventDefault();
    soundFx.playWaterDrop();
    const finalCategory = formCategory === 'Özel' ? (customCategory || 'Özel') : formCategory;

    if (editingTopic) {
      setTopics(topics.map(t => t.id === editingTopic.id ? { ...t, title: formTitle, category: finalCategory } : t));
    } else {
      setTopics([...topics, {
        id: Date.now().toString(),
        title: formTitle,
        category: finalCategory,
        completed: false,
      }]);
    }
    setIsModalOpen(false);
  };

  const deleteTopic = (id) => {
    soundFx.playClick();
    setTopics(topics.filter(t => t.id !== id));
    setIsModalOpen(false);
  };

  /* ── Computed ── */
  const completedCount = topics.filter(t => t.completed).length;
  const progressPercent = topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;

  // Group topics by category
  const grouped = topics.reduce((acc, t) => {
    if (!acc[t.category]) acc[t.category] = [];
    acc[t.category].push(t);
    return acc;
  }, {});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* ── Header ── */}
      <div className="glass-panel" style={{ padding: '22px 26px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <span className="badge-police" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <BookOpen size={12} /> SINAV MÜFREDATı
            </span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginTop: '6px' }}>
              KOMİSER YARDIMCILIĞI KONU TAKİBİ
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '2px' }}>
              Konuları ekle, çıkar, tamamlandı olarak işaretle.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: '800', color: '#00f0ff' }}>%{progressPercent}</span>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{completedCount}/{topics.length} Konu</div>
            </div>
            <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Konu Ekle</button>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div style={{ height: '10px', background: 'rgba(255,255,255,0.08)', borderRadius: '5px', marginTop: '16px', overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progressPercent}%`,
            background: 'linear-gradient(90deg, #0066ff, #00f0ff)',
            borderRadius: '5px', transition: 'width 0.5s ease',
            boxShadow: '0 0 10px rgba(0,240,255,0.5)'
          }} />
        </div>
      </div>

      {/* ── Topic Groups ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '18px' }}>
        {Object.entries(grouped).map(([category, catTopics]) => {
          const catColor = CATEGORY_COLORS[category] || '#94a3b8';
          const catDone  = catTopics.filter(t => t.completed).length;
          return (
            <div key={category} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>

              {/* Category Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: catColor, boxShadow: `0 0 8px ${catColor}` }} />
                  <h3 style={{ fontSize: '0.92rem', fontWeight: '800', color: '#ffffff' }}>{category}</h3>
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: '10px' }}>
                  {catDone}/{catTopics.length}
                </span>
              </div>

              {/* Category mini-bar */}
              <div style={{ height: '4px', background: 'rgba(255,255,255,0.07)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${catTopics.length > 0 ? (catDone / catTopics.length) * 100 : 0}%`, background: catColor, transition: 'width 0.4s' }} />
              </div>

              {/* Topic items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {catTopics.map(topic => (
                  <div
                    key={topic.id}
                    onClick={() => toggleTopic(topic.id)}
                    style={{
                      background: topic.completed ? `rgba(${catColor === '#0066ff' ? '0,102,255' : catColor === '#ff2a5f' ? '255,42,95' : '0,240,255'},0.08)` : 'rgba(255,255,255,0.02)',
                      border: topic.completed ? `1px solid ${catColor}40` : '1px solid rgba(255,255,255,0.06)',
                      borderLeft: `3px solid ${topic.completed ? catColor : 'rgba(255,255,255,0.12)'}`,
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                    onMouseLeave={e => e.currentTarget.style.background = topic.completed ? `rgba(0,0,0,0.1)` : 'rgba(255,255,255,0.02)'}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
                      {topic.completed
                        ? <CheckCircle size={18} color={catColor} style={{ flexShrink: 0 }} />
                        : <Circle size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                      }
                      <span style={{
                        fontSize: '0.84rem', fontWeight: '600',
                        color: topic.completed ? '#c8d8e8' : 'var(--text-muted)',
                        textDecoration: topic.completed ? 'line-through' : 'none',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                      }}>
                        {topic.title}
                      </span>
                    </div>

                    {/* Edit button */}
                    <button
                      onClick={e => openEdit(topic, e)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px', flexShrink: 0 }}
                      title="Düzenle"
                    >
                      <Edit3 size={13} />
                    </button>
                  </div>
                ))}
              </div>

            </div>
          );
        })}
      </div>

      {/* ── Bottom Stats Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>

        {/* Daily Questions Counter */}
        <div className="glass-panel glass-gold" style={{ padding: '22px', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
            <Target size={18} color="#ffd700" />
            <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>BUGÜN ÇÖZÜLEN SORU</span>
          </div>

          {editingQuestions ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', marginBottom: '10px' }}>
              <input
                type="number"
                value={questionsCount}
                onChange={e => setQuestionsCount(+e.target.value)}
                className="form-input"
                style={{ width: '90px', textAlign: 'center', fontSize: '1.4rem', fontWeight: '800', padding: '6px' }}
                autoFocus
              />
              <button onClick={() => setEditingQuestions(false)} className="btn-primary" style={{ padding: '6px 10px' }}>
                <Check size={16} />
              </button>
            </div>
          ) : (
            <div
              style={{ fontSize: '3rem', fontWeight: '800', color: '#ffd700', cursor: 'pointer', marginBottom: '6px' }}
              onClick={() => setEditingQuestions(true)}
              title="Tıkla ve düzenle"
            >
              {questionsCount}
            </div>
          )}

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
            Hedef: 150 Soru / Gün
          </div>
          <div style={{ height: '5px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden', marginBottom: '12px' }}>
            <div style={{ height: '100%', width: `${Math.min((questionsCount / 150) * 100, 100)}%`, background: 'linear-gradient(90deg, #ffd700, #ff9900)', borderRadius: '3px', transition: 'width 0.3s' }} />
          </div>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
            <button onClick={() => { soundFx.playClick(); setQuestionsCount(q => Math.max(0, q - 10)); }} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>−10</button>
            <button onClick={() => { soundFx.playWaterDrop(); setQuestionsCount(q => q + 20); }} className="btn-gold" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>+20 Soru</button>
            <button onClick={() => { soundFx.playClick(); setQuestionsCount(q => Math.max(0, q - 1)); }} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>−1</button>
          </div>
        </div>

        {/* Parkour Timer */}
        <div className="glass-panel" style={{ padding: '22px', textAlign: 'center', border: '1px solid rgba(255,42,95,0.25)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
            <Dumbbell size={18} color="#ff2a5f" />
            <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>PARKUR DERECESİ</span>
          </div>

          {editingParkour ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', marginBottom: '10px' }}>
              <input
                type="number"
                value={parkourTime}
                onChange={e => setParkourTime(+e.target.value)}
                className="form-input"
                style={{ width: '90px', textAlign: 'center', fontSize: '1.4rem', fontWeight: '800', padding: '6px' }}
                autoFocus
              />
              <button onClick={() => setEditingParkour(false)} className="btn-primary" style={{ padding: '6px 10px' }}>
                <Check size={16} />
              </button>
            </div>
          ) : (
            <div
              style={{
                fontSize: '3rem', fontWeight: '800',
                color: parkourTime <= 42 ? '#10b981' : '#ff2a5f',
                cursor: 'pointer', marginBottom: '6px',
                textShadow: parkourTime <= 42 ? '0 0 15px rgba(16,185,129,0.5)' : '0 0 15px rgba(255,42,95,0.5)'
              }}
              onClick={() => setEditingParkour(true)}
              title="Tıkla ve düzenle"
            >
              {parkourTime}<span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>sn</span>
            </div>
          )}

          <span className="badge-police" style={{ fontSize: '0.72rem' }}>
            Tam Puan Sınırı: ≤42 saniye
          </span>
          <div style={{ marginTop: '10px', fontSize: '0.8rem', color: parkourTime <= 42 ? '#10b981' : 'var(--text-muted)' }}>
            {parkourTime <= 42 ? '✅ Tam Puan Bölgesi!' : `⚡ ${parkourTime - 42}sn daha hızlanman gerek`}
          </div>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '12px' }}>
            <button onClick={() => { soundFx.playClick(); setParkourTime(p => Math.max(30, p - 1)); }} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>−1sn</button>
            <button onClick={() => { soundFx.playClick(); setParkourTime(p => p + 1); }} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>+1sn</button>
          </div>
        </div>

      </div>

      {/* ── Add / Edit Modal ── */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>
                {editingTopic ? 'Konuyu Düzenle' : 'Yeni Konu Ekle'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            <form onSubmit={saveTopic} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Konu Başlığı</label>
                <input
                  required
                  className="form-input"
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="Örn: Kabahatler Kanunu"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Kategori</label>
                <select
                  className="form-input"
                  value={formCategory}
                  onChange={e => setFormCategory(e.target.value)}
                >
                  {CATEGORY_OPTIONS.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {formCategory === 'Özel' && (
                <div>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '5px' }}>Özel Kategori Adı</label>
                  <input
                    className="form-input"
                    value={customCategory}
                    onChange={e => setCustomCategory(e.target.value)}
                    placeholder="Örn: Sağlık Bilgisi"
                  />
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '6px' }}>
                {editingTopic && (
                  <button type="button" onClick={() => deleteTopic(editingTopic.id)} className="btn-danger" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Trash2 size={14} /> Sil
                  </button>
                )}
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
