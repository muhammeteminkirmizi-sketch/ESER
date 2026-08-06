import React, { useState, useEffect } from 'react';
import { Feather, Plus, Trash2, BookOpen, Heart, Sparkles, Copy, Check, Quote } from 'lucide-react';
import { soundFx } from '../utils/audio';

const STORAGE_KEY_POEMS = 'eeser_yunus_poems_v1';

const DEFAULT_POEMS = [
  {
    id: 'sukru-erbas-omur-hanim',
    title: 'ÖMÜR HANIMLA GÜZ KONUŞMALARI',
    author: 'Şükrü Erbaş',
    category: 'Motivasyon & Derin Ruh',
    isDefault: true,
    content: `...Ve güz geldi Ömür hanım. Dünya aydınlık sabahlarını yitiriyor usul usul. İnsanın içini karartan bulutların seferi var göğün maviliğinde. Yağmur ha yağdı ha yağacak. İncecik bir çisenti yokluyor boşluğunu insan yüreğinin. Hüznün bütün koşulları hazır. Nedenini bilmediğim bir keder akıyor damarlarımdan. Kalbimin üstünde binlerce bıçak ağzı... ve yüzüm ömrümün atlası; düzlükleri bunaltı, yükseklikleri korku, uçurumları yıkıntılarımla dolu bir engebeler atlası. Yaşamak bir can sıkıntısı mıdır Ömür hanım? 

Her şeyi iyi yanından görmeyi kim öğretti bize? Acıyı görmeyen insan, umutsuzluğu yaşamayan, iliklerine dek kederin işleyip yaralamadığı bir insan, mutluluktan, umuttan, sevinçten ne anlar? Göğü görmeden, denizi görmeden maviyi anlamaya benzemez mi bu? Bir güz düşünün ki Ömür hanım, ilkyazı olmamış, yazı yaşanmamış, böyle bir güzün hüznü hüzün müdür? Başlamanın bir anlamı varsa bitişi göze almak, bitişin bir anlamı varsa başlangıcı olmak değil midir? Yaşamı düz bir çizgide tutmak tükenmektir. Yaşamak zorunda olduğumuz şunca yılı aykırı uçlar arasında gezdirip geçirmedikçe, alışkanlıkların sınırlarını aşmadıkça zaman zaman, yaşamak nasıl yenilik olur tükenmek değil de? 

Yağmur yağıyor Ömür hanım...gökten değil, yüreğimin boşluğundan ömrümün ıssız toprağına...Ve ben sonsuz bir düzlükte bir küçücük, bir silik nokta gibi eriyip gidiyorum. Seslensem kim duyar sesimi yalnızlıklar katından? 

Dönelim...Dönmek yenilmektir biraz da, yarım kalmasıdır çıkışlarımızın, korkaklıktır, alışkanlıkların güvenli küflü kabuklarına sığınmaktır...Olsun dönelim biz yine de. Bilincinde olmadan üstlendiğimiz sorumluluklarımız var. Evlere dönelim, sırtımızın kamburu evlere, cılızlığımızın görkemli korunaklarına, yalnızlığımızın kalelerine dönelim. Ölçüsüz yaşamak bize göre değil Ömür hanım. Büyürken geniş ufuklarımız olmadı bizim. Küçücük avuçlarımızla sınırlarımızı genişletmek istedikçe yaşamın binlerce engeli yığıldı önümüze. Hangi birini yenebilirdik bunca olanaksızlık içinde. Umutsuzluğu tanıdık, yenilgiyi öğrendik böylece. 

Yaşama sevinci adına bir tutamağım kalmadı Ömür hanım. Bir garip boşlukta çiviliyim günlerdir gözbebeklerimden. Sahi nedir yaşamın anlamı? Geriye dönüyorum sık sık yanıt aramak adına, yüreğimin silik izler bırakıp, ağır yükler aldığı zamanın derin denizlerine. Bakıyorum umut karamsarlığın, sevinç acının azıcık soluk almasından başka ne ki? Yaşamsa gerçekle düşün umutsuz bir savaşı, her şeyi içine alan kocaman bir yanılsama... Değil mi yoksa? 

Öyle büyük umutlarım olmadı benim, büyük düşlerim, özlemlerim, büyük beklentilerim olmadı. Koşullarım beni oluşturdu ben acılarımı buldum. Herkes gibi yaşasaydım eğer, yaşamı onlar gibi görebilseydim çarşılar yeterdi avutmaya beni. Bir gömlek, bir ayakkabı, bir elbise; bir yemek lokantalarda; televizyon, halı, masa ve daha nice eşya yeterdi yalnızlığı örtmeye, kendimi göstermeye, varolmaya, 'dar çevre yitikleri'nde önem kazanmaya... 

Oysa ben bir akşamüstü oturup turuncu bir yangının eteklerine, yüreği avuçlarımda atan bir can yoldaşıyla dünyayı ve kendimi tüketmek isterdim. Öyle bir tüketmek ki, sonucu yepyeni bir "ben"e ulaştırırdı beni, kederli dalgınlığımdan her döndüğümde...Bir ben ki tüm ilişkilerin perde arkasını görür de gülerdim sessizce yapay yakınlıklarına insanların. Kim kimi ne kadar anlayabilir Ömür hanım? 

Susmak yalnızlığın ana dilidir, Ömür hanım, şiiridir, beni konuşmaya zorlama ne olur. Sözün sularını tükettim ben, kaynağını kuruttum. Geriye bir büyük sessizlik kaldı yüreğimde, kalabalıklar, kalabalıklar kadar büyük...Yalnızım Ömür hanım, geceler boyu akıp giden ırmaklar gibi karanlıklar içre, öyle yitik, öyle üzgün, yalnızım...Sularım toprağa sızıyor bak. Yüzümü geceler örtüyor. Binlerce taş saklanıyor içimde. Kim kimin derinliğini görebilir, hem hangi gözle? 

Kendilerinin olan tek sözcük yok dillerinde, öyle çok konuşuyorlar ki...Bir söz insanın neresinden doğar dersiniz? Dilinden mi, yüreğinden mi, aklından mı? Düşlerinden mi yoksa gerçeğinden mi? Ve kaç kapıdan geçip yerini bulur bir başka insanda? Yerini bulur mu gerçekten? Sözü yasaklamalı Ömür hanım yasaklamalı...Kimsenin kimseyi anlamadığı bir dünyada söz boşluğu dövmekten başka ne işe yarıyor ki? Olanağı olsa da insanların yürekleri konuşabilseydi dilleri yerine, her şey daha yalansız, daha içten olurdu. Aklı silmeli diyorum insan ilişkilerinden. Yanılıyor muyum? Olsun. Yanıldığımı biliyorum ya... 

Yeni bir şeyler söyle bana ne olur, yeni bir şeyler. Kurşun aktı kulaklarıma hep aynı sözleri, aynı sesleri duymaktan. Belirsizlik güzeldir, de örneğin, kesinlik çirkin. Sessizlik sesten -hele de güncel ve kof-  her zaman iyidir; düş gücü, iç zenginliği verir insana. Dünyanın usul usul ağaran o puslu sabahları ve günün turuncu tülleriyle örtünen dingin akşamları bu yüzden etkiler bizi, duygulandırır, de. Anlık izlenimler sürekli görünümlerden her zaman daha güçlü, kalıcı ömürlüdür...Alışkanlıklar öldürür güzelliğimizi, bizi değişmek çirkinleştirir de. 

Kimse düşlerine yetişemez ve kimse geçemez gerçeğini bir adım bile; bu yüzden sıkıntı verir zaman, kısa kalır, sonsuz olur, insanın küçücük ömrünün karşısında. İstemenin kuralı yoktur, de, açıklaması sınırı suçu yoktur; istemek yaşamın kendiliğinden sonucudur, ne haklı ne haksız, ne yerinde ne yersiz...

Biz hepimiz dikenli tellerle sarılıyız, her ilişkide bir parçamız kalır ve bölüne bölüne biteriz de. En büyük hünerimiz kendimize karşı olmak, aykırı yaşamaktır, acı kaynaklarımızı ellerimizle yaratarak...Kıyılarımız duygularımızın boyunda, derinliğimiz aklımızın ölçüsündedir; ufuklarımızsa sisler içinde...O kıyısız gökyüzü nasıl sığar küçücük gözlerimize, bir bardak suya, demirli bir pencereye...Nasıl gizleriz ağız dil vermez bir geceye? Ve nedir ki gizi, daraldığımız her yerde bir genişlik duygusu verir içimize. Çözemeyiz, de, bu güdük bilinç, bu sığ yürek, bu ezbere yaşamla. 

Dünya bir testidir, de, Ömür hanım, ömür bir su...Sızar iğneucu gözeneklerinden zamanın, bir içim serinlik bir yudum mutluluk için. Ve bir gün ölümün balkonundan...dökülür toprağa el içi kadar bir su. Yerde birkaç damla nem, bir avuç ıslaklık...Ölümü bilerek nasıl yaşar insan, geride dünyanın kalacağını bilerek nasıl ölür; bilmek bütün acıların anasıdır, de... 

Sars aklımın cılız ayaklarını, kuşat beni. Değişik şeyler söyle ne olur, yeni bir şeyler söyle. Yıldım ömrümün kalıplarından. Beni duy ve anla.

Yağmur dindi Ömür hanım. Gökyüzü masmavi gülümsedi yine. Doğa aynı oyununu oynuyor bizimle. Umudun ucunu gösteriyor usulca, iyimserliğin ışığını süzüyor mavi atlasından. Ne aldanış! Bulutların rengi mavi-beyaz mıdır, kurşuni-külrengi mi yoksa? 

Gökyüzünü öpmek isterdim Ömür hanım, gözlerimle değil dudaklarımla. Yoruldum bulutları kirpiklerimde taşımaktan. Delilik mi dedin? Kim bilir...Belki de yerde sürünmenin bir tepkisidir bu, ya da ne bileyim bilinçsiz bir aykırı olmak duygusu. Gökyüzü de olmak isteyebilirdim değil mi? Kim ne diyebilir ki?

Kimseler görmedi Ömür hanım, bu dünyadan ben geçtim. İçimde umudun kırk kilitli sandıkları, elimde bir avuç düş ölüsü yüreğim -içinde senin ve benim ağırlığım- benim olmayan bir garip gülümsemeyle yüzümde, incelik adına, ben geçtim...Yerini bulmamış bir içtenlik, yanılmış bir saygı ve bir hüzün eğrisi olarak ilişkilerin gergefinde, ördüm ömrümün dokusunu ilmek ilmek. Beni cam kırıklarıyla anımsasın insanlar, savrulan bir yaprak hüznü ve dağınıklığı ile... Yükümü yanlış bedestanlara çözdüm.

Ezilmiş bir gül hüznü var yüreğimde. Saatlerce dayak yemiş bir sanığın çözülmesi içindeyim. Ürperiyorum. Bir at kestanesi durmadan yaprak döküyor yalnızlığın sokaklarında, örtüyor ömrümün ilk yazını. İçimde bir çocuk, yalın ayak koşuyor yaşlılığa doğru, binlerce kez yenilmiş umut ölülerini çiğneyerek. Sahi yaşlılık, derin bir iç çekiş, yanılmış bir çocukluk olmasın Ömür hanım?`
  }
];

export default function PoetryCorner() {
  const [poems, setPoems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_POEMS);
      return saved ? JSON.parse(saved) : DEFAULT_POEMS;
    } catch {
      return DEFAULT_POEMS;
    }
  });

  const [selectedPoem, setSelectedPoem] = useState(DEFAULT_POEMS[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newCategory, setNewCategory] = useState('Motivasyon');
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_POEMS, JSON.stringify(poems));
  }, [poems]);

  // Keep selected poem reference synced if edited/deleted
  useEffect(() => {
    if (selectedPoem && !poems.some(p => p.id === selectedPoem.id)) {
      setSelectedPoem(poems[0] || null);
    }
  }, [poems, selectedPoem]);

  const handleAddPoem = (e) => {
    e.preventDefault();
    soundFx.playWaterDrop();

    const created = {
      id: Date.now().toString(),
      title: newTitle || 'İsimsiz Şiir',
      author: newAuthor || 'Anonim',
      category: newCategory,
      content: newContent,
      isDefault: false
    };

    setPoems([created, ...poems]);
    setSelectedPoem(created);
    setIsModalOpen(false);

    // Reset Form
    setNewTitle('');
    setNewAuthor('');
    setNewContent('');
  };

  const handleDeletePoem = (id) => {
    soundFx.playClick();
    if (window.confirm('Bu şiiri silmek istediğinize emin misiniz?')) {
      const filtered = poems.filter(p => p.id !== id);
      setPoems(filtered);
      if (selectedPoem?.id === id) {
        setSelectedPoem(filtered[0] || null);
      }
    }
  };

  const handleCopyText = () => {
    if (!selectedPoem) return;
    soundFx.playClick();
    navigator.clipboard.writeText(`${selectedPoem.title}\n\n${selectedPoem.author}\n\n${selectedPoem.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '20px' }}>
      
      {/* LEFT: Poem List Sidebar */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '720px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span className="badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Feather size={12} /> RUHUN DİNLENME KÖŞESİ
            </span>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '800', marginTop: '4px', color: '#ffffff' }}>
              MOTİVASYON ŞİİRLERİ
            </h2>
          </div>
          <button onClick={() => { soundFx.playClick(); setIsModalOpen(true); }} className="btn-gold" style={{ padding: '8px 12px', fontSize: '0.8rem' }}>
            <Plus size={16} /> Ekle
          </button>
        </div>

        {/* Poem List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', flex: 1, paddingRight: '4px' }}>
          {poems.map((poem) => {
            const isSelected = selectedPoem?.id === poem.id;
            return (
              <div
                key={poem.id}
                onClick={() => { soundFx.playClick(); setSelectedPoem(poem); }}
                style={{
                  background: isSelected ? 'rgba(0, 240, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  border: isSelected ? '1px solid var(--police-cyan)' : '1px solid rgba(255, 255, 255, 0.06)',
                  borderLeft: `4px solid ${isSelected ? '#00f0ff' : 'rgba(255,215,0,0.4)'}`,
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  position: 'relative'
                }}
                onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.07)'; }}
                onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontSize: '0.88rem', fontWeight: '800', color: isSelected ? '#ffffff' : 'var(--text-main)', marginBottom: '3px' }}>
                    {poem.title}
                  </h3>
                  {!poem.isDefault && (
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDeletePoem(poem.id); }}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px' }}
                      title="Şiiri Sil"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--police-gold)', fontWeight: '600' }}>
                  ✍️ {poem.author}
                </div>
                <span className="badge-police" style={{ fontSize: '0.62rem', marginTop: '6px' }}>
                  {poem.category}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Poem Reader View */}
      <div className="glass-panel glass-gold" style={{ padding: '32px', position: 'relative', display: 'flex', flexDirection: 'column', minHeight: '600px' }}>
        {selectedPoem ? (
          <>
            {/* Header / Meta */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255,215,0,0.2)', paddingBottom: '16px', marginBottom: '24px' }}>
              <div>
                <span className="badge-gold" style={{ fontSize: '0.7rem', marginBottom: '6px' }}>
                  {selectedPoem.category}
                </span>
                <h1 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.3px', margin: '4px 0' }}>
                  {selectedPoem.title}
                </h1>
                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--police-gold)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Feather size={16} /> {selectedPoem.author}
                </div>
              </div>

              <button
                onClick={handleCopyText}
                className="btn-secondary"
                style={{ fontSize: '0.8rem', padding: '8px 14px' }}
              >
                {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
                {copied ? 'Kopyalandı' : 'Metni Kopyala'}
              </button>
            </div>

            {/* Poem Body Text */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              maxHeight: '520px',
              paddingRight: '12px',
              lineHeight: '1.85',
              fontSize: '1rem',
              color: '#e2e8f0',
              whiteSpace: 'pre-line',
              fontFamily: "'Outfit', Georgia, serif",
              background: 'rgba(0, 0, 0, 0.25)',
              padding: '24px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)'
            }}>
              <Quote size={28} color="#ffd700" style={{ opacity: 0.3, marginBottom: '10px', display: 'block' }} />
              {selectedPoem.content}
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, color: 'var(--text-muted)' }}>
            <Feather size={48} opacity={0.3} style={{ marginBottom: '12px' }} />
            <p>Okumak istediğiniz şiiri sol listeden seçebilirsiniz.</p>
          </div>
        )}
      </div>

      {/* Add Poem Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#ffffff' }}>Yeni Şiir Ekle</h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>✕</button>
            </div>

            <form onSubmit={handleAddPoem} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Şiir Başlığı</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Örn: Sol Yanım"
                    className="form-input"
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Şair Adı</label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="Örn: Şükrü Erbaş / Yunus Polisi"
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Kategori / Tema</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="form-input"
                >
                  <option value="Motivasyon">Motivasyon & Güç 💪</option>
                  <option value="İçsel Yolculuk">İçsel Yolculuk & Huzur 🕊️</option>
                  <option value="Polis Ruhsal Güç">Polis Ruhsal Güç & Vatan 🚨</option>
                  <option value="Özel">Özel Alıntı 📖</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Şiir Metni</label>
                <textarea
                  required
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Şiir mısralarını buraya yazın..."
                  className="form-input"
                  style={{ minHeight: '180px', lineHeight: '1.6' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">İptal</button>
                <button type="submit" className="btn-gold">
                  <Feather size={16} /> Şiiri Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
