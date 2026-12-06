import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Link2,
  Lock,
  LogIn,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Trash2
} from 'lucide-react';
import { grammarLessons, GRAMMAR_TRACKS } from '../data/grammar';
import { EXERCISE_TYPE_LABELS } from '../data/grammar/meta';
import { useAuth } from '../contexts/AuthContext';
import { getExercisePromptSummary } from '../services/grammarLessonService';
import {
  ADMIN_EMAIL,
  buildMixedQuizShareUrl,
  createShortQuizId,
  deleteMixedQuizRecord,
  encodeMixedQuizToken,
  getEligibleExercisesForTopic,
  isAdminEmail,
  listSavedMixedQuizzes,
  sampleBalancedExercises,
  saveMixedQuizRecord,
  shuffleList
} from '../services/mixedGrammarQuizService';
import { GrammarTopic } from '../types/grammarLesson';
import { MixedGrammarQuizRecord, MixedTierFilter } from '../types/mixedGrammarQuiz';
import { GrammarIcon } from './grammar/GrammarIcon';

interface MixedGrammarQuizBuilderProps {
  onRequestLogin: () => void;
}

const TIER_FILTER_OPTIONS: Array<{ value: MixedTierFilter; label: string }> = [
  { value: 'all', label: 'Tüm Kademeler (K1–K3)' },
  { value: '1', label: 'Sadece K1 (Temel)' },
  { value: '2', label: 'Sadece K2 (Tuzaklar)' },
  { value: '3', label: 'Sadece K3 (Bağlam)' },
  { value: '2-3', label: 'K2 + K3 (B2–C1)' }
];

const TOPIC_TITLE_MAP: Record<string, string> = grammarLessons.reduce((acc, l) => {
  acc[l.topic] = l.title;
  return acc;
}, {} as Record<string, string>);

function formatDefaultTitle(): string {
  const dateStr = new Date().toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long'
  });
  return `Karma Gramer Quiz — ${dateStr}`;
}

function formatSavedDate(iso: string): string {
  return new Date(iso).toLocaleString('tr-TR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export const MixedGrammarQuizBuilder: React.FC<MixedGrammarQuizBuilderProps> = ({
  onRequestLogin
}) => {
  const { user } = useAuth();
  const isAuthorizedAdmin = isAdminEmail(user?.email);

  const [title, setTitle] = useState<string>(() => formatDefaultTitle());
  const [note, setNote] = useState<string>('');
  const [tierFilter, setTierFilter] = useState<MixedTierFilter>('all');
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true);
  const [topicCounts, setTopicCounts] = useState<Partial<Record<GrammarTopic, number>>>({
    [GrammarTopic.PresentTenses]: 3,
    [GrammarTopic.PastTenses]: 3,
    [GrammarTopic.Articles]: 4,
    [GrammarTopic.Prepositions]: 4,
    [GrammarTopic.Comparatives]: 3,
    [GrammarTopic.PhrasalVerbsCore]: 4,
    [GrammarTopic.PhrasalVerbsAdvanced]: 4,
    [GrammarTopic.Conditionals]: 5
  });
  const [manualPicks, setManualPicks] = useState<Partial<Record<GrammarTopic, string[]>>>({});
  const [expandedTopic, setExpandedTopic] = useState<GrammarTopic | null>(null);

  const [savedQuizzes, setSavedQuizzes] = useState<MixedGrammarQuizRecord[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [generatedQuiz, setGeneratedQuiz] = useState<MixedGrammarQuizRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthorizedAdmin) return;
    let active = true;
    listSavedMixedQuizzes().then(list => {
      if (active) setSavedQuizzes(list);
    });
    return () => {
      active = false;
    };
  }, [isAuthorizedAdmin, user?.uid]);

  // Compute available pools per topic based on tierFilter
  const eligibleByTopic = useMemo(() => {
    const map = new Map<GrammarTopic, ReturnType<typeof getEligibleExercisesForTopic>>();
    for (const lesson of grammarLessons) {
      map.set(lesson.topic, getEligibleExercisesForTopic(lesson, tierFilter));
    }
    return map;
  }, [tierFilter]);

  // Effective count for a topic (manual picks override numeric count if non-empty)
  const getEffectiveCount = (topic: GrammarTopic): number => {
    const manual = manualPicks[topic];
    const pool = eligibleByTopic.get(topic) || [];
    if (manual && manual.length > 0) {
      const validIds = new Set(pool.map(e => e.id));
      return manual.filter(id => validIds.has(id)).length;
    }
    return Math.min(topicCounts[topic] || 0, pool.length);
  };

  const selectedTopicBreakdown = useMemo(() => {
    return grammarLessons
      .map(lesson => ({
        lesson,
        count: getEffectiveCount(lesson.topic),
        isManual: Boolean(manualPicks[lesson.topic]?.length)
      }))
      .filter(entry => entry.count > 0);
  }, [topicCounts, manualPicks, eligibleByTopic]);

  const totalSelected = useMemo(
    () => selectedTopicBreakdown.reduce((sum, item) => sum + item.count, 0),
    [selectedTopicBreakdown]
  );

  const updateTopicCount = (topic: GrammarTopic, nextRaw: number) => {
    const max = (eligibleByTopic.get(topic) || []).length;
    const clamped = Math.max(0, Math.min(max, Math.floor(nextRaw || 0)));
    setManualPicks(prev => {
      if (!prev[topic]) return prev;
      const copy = { ...prev };
      delete copy[topic];
      return copy;
    });
    setTopicCounts(prev => ({ ...prev, [topic]: clamped }));
  };

  const toggleManualExercise = (topic: GrammarTopic, exerciseId: string) => {
    const pool = eligibleByTopic.get(topic) || [];
    const validIds = new Set(pool.map(e => e.id));
    setManualPicks(prev => {
      const current = (prev[topic] || []).filter(id => validIds.has(id));
      const exists = current.includes(exerciseId);
      const next = exists
        ? current.filter(id => id !== exerciseId)
        : [...current, exerciseId];
      return { ...prev, [topic]: next };
    });
  };

  const applyPreset = (preset: 'balanced30' | 'phrasal20' | 'tenses20' | 'clear') => {
    setManualPicks({});
    setGeneratedQuiz(null);
    if (preset === 'clear') {
      setTopicCounts({});
      return;
    }
    if (preset === 'balanced30') {
      setTierFilter('all');
      setTitle('Dengeli Karma Gramer Quiz (30 Soru)');
      setTopicCounts({
        [GrammarTopic.PresentTenses]: 2,
        [GrammarTopic.PastTenses]: 2,
        [GrammarTopic.FutureForms]: 2,
        [GrammarTopic.TenseContrast]: 2,
        [GrammarTopic.Articles]: 3,
        [GrammarTopic.Prepositions]: 3,
        [GrammarTopic.GerundsInfinitives]: 2,
        [GrammarTopic.Comparatives]: 2,
        [GrammarTopic.ModalVerbs]: 2,
        [GrammarTopic.PhrasalVerbsCore]: 3,
        [GrammarTopic.PhrasalVerbsAdvanced]: 3,
        [GrammarTopic.Conditionals]: 2,
        [GrammarTopic.RelativeClauses]: 2
      });
    } else if (preset === 'phrasal20') {
      setTierFilter('all');
      setTitle('Phrasal Verbs & Edat Yoğun Quiz (20 Soru)');
      setTopicCounts({
        [GrammarTopic.PhrasalVerbsCore]: 5,
        [GrammarTopic.PhrasalVerbsAdvanced]: 5,
        [GrammarTopic.Prepositions]: 5,
        [GrammarTopic.GerundsInfinitives]: 5
      });
    } else if (preset === 'tenses20') {
      setTierFilter('all');
      setTitle('Zamanlar & Şartlar Karma Quiz (20 Soru)');
      setTopicCounts({
        [GrammarTopic.PresentTenses]: 4,
        [GrammarTopic.PastTenses]: 4,
        [GrammarTopic.FutureForms]: 3,
        [GrammarTopic.TenseContrast]: 5,
        [GrammarTopic.Conditionals]: 4
      });
    }
  };

  const handleGenerateQuiz = async () => {
    if (totalSelected === 0 || isSaving) return;
    setIsSaving(true);

    try {
      const pickedIds: string[] = [];
      const finalTopicCounts: Partial<Record<GrammarTopic, number>> = {};

      for (const lesson of grammarLessons) {
        const pool = eligibleByTopic.get(lesson.topic) || [];
        const validSet = new Set(pool.map(e => e.id));
        const manual = (manualPicks[lesson.topic] || []).filter(id => validSet.has(id));

        if (manual.length > 0) {
          pickedIds.push(...manual);
          finalTopicCounts[lesson.topic] = manual.length;
        } else {
          const count = Math.min(topicCounts[lesson.topic] || 0, pool.length);
          if (count > 0) {
            const sampled = sampleBalancedExercises(pool, count);
            pickedIds.push(...sampled.map(e => e.id));
            finalTopicCounts[lesson.topic] = sampled.length;
          }
        }
      }

      const orderedIds = shuffleQuestions ? shuffleList(pickedIds) : pickedIds;
      const quizId = createShortQuizId();
      const cleanTitle = title.trim() || formatDefaultTitle();
      const cleanNote = note.trim() || undefined;

      const shareToken = encodeMixedQuizToken({
        id: quizId,
        title: cleanTitle,
        note: cleanNote,
        exerciseIds: orderedIds
      });

      const record: MixedGrammarQuizRecord = {
        id: quizId,
        title: cleanTitle,
        note: cleanNote,
        exerciseIds: orderedIds,
        topicCounts: finalTopicCounts,
        tierFilter,
        shuffled: shuffleQuestions,
        createdAt: new Date().toISOString(),
        createdBy: user?.email || ADMIN_EMAIL,
        shareToken
      };

      await saveMixedQuizRecord(record);
      setGeneratedQuiz(record);
      setSavedQuizzes(prev => [record, ...prev.filter(item => item.id !== record.id)]);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyLink = async (record: MixedGrammarQuizRecord) => {
    const url = buildMixedQuizShareUrl(record.shareToken);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(record.id);
      setTimeout(() => setCopiedId(prev => (prev === record.id ? null : prev)), 2200);
    } catch {
      window.prompt('Linki kopyala:', url);
    }
  };

  const handleDeleteSaved = async (record: MixedGrammarQuizRecord) => {
    if (!window.confirm(`"${record.title}" karma quiz'ini listeden silmek istiyor musun?`)) {
      return;
    }
    await deleteMixedQuizRecord(record.id);
    setSavedQuizzes(prev => prev.filter(item => item.id !== record.id));
    if (generatedQuiz?.id === record.id) {
      setGeneratedQuiz(null);
    }
  };

  // Access Guard for ahmetkoc1@gmail.com
  if (!isAuthorizedAdmin) {
    return (
      <div className="mqb-gate">
        <div className="mqb-gate-icon">
          <Lock size={30} />
        </div>
        <h2>Karma Quiz Oluşturucu — Admin Erişimi</h2>
        <p>
          Farklı gramer konularından özel quiz hazırlayıp öğrenciye paylaşılabilir link üretmek
          için yetkili admin hesabı (<strong>{ADMIN_EMAIL}</strong>) ile giriş yapmanız gerekiyor.
        </p>
        {user?.email && (
          <div className="mqb-gate-warn">
            Şu an <strong>{user.email}</strong> ile giriş yapıldı. Lütfen {ADMIN_EMAIL} hesabına geçin.
          </div>
        )}
        <button className="adm-btn adm-btn--primary" onClick={onRequestLogin}>
          <LogIn size={16} />
          <span>Admin Girişi Yap</span>
        </button>
      </div>
    );
  }

  const generatedUrl = generatedQuiz ? buildMixedQuizShareUrl(generatedQuiz.shareToken) : '';

  return (
    <div className="mqb-shell">
      {/* Top Config & Presets */}
      <div className="mqb-top-card">
        <div className="mqb-top-head">
          <div>
            <h2>
              <SlidersHorizontal size={20} /> Karma Gramer Quiz Oluşturucu
            </h2>
            <p>
              18 gramer konusundan istediğin sayıda soru seç; öğrenciye her soruda konu başlığı
              gösteren, anında açıklamalı ve sonuç dökümlü tek bir link üret.
            </p>
          </div>
          <div className="mqb-presets">
            <button
              type="button"
              className="mqb-preset-btn"
              onClick={() => applyPreset('balanced30')}
            >
              <Sparkles size={14} /> Dengeli 30 Soru
            </button>
            <button
              type="button"
              className="mqb-preset-btn"
              onClick={() => applyPreset('phrasal20')}
            >
              Phrasal & Edat (20)
            </button>
            <button
              type="button"
              className="mqb-preset-btn"
              onClick={() => applyPreset('tenses20')}
            >
              Zaman & Şart (20)
            </button>
            <button
              type="button"
              className="mqb-preset-btn ghost"
              onClick={() => applyPreset('clear')}
            >
              <RotateCcw size={13} /> Sıfırla
            </button>
          </div>
        </div>

        <div className="mqb-form-grid">
          <label className="mqb-field">
            <span>Quiz Başlığı</span>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Örn: Haftalık Karma Tekrar #1"
            />
          </label>
          <label className="mqb-field">
            <span>Öğrenciye Kısa Not (Opsiyonel)</span>
            <input
              type="text"
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Örn: Phrasal verb'lere ve zaman uyumuna dikkat!"
            />
          </label>
        </div>

        <div className="mqb-controls-row">
          <div className="mqb-tier-pills">
            <span className="mqb-ctrl-label">Soru Havuzu:</span>
            {TIER_FILTER_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                className={`mqb-pill ${tierFilter === opt.value ? 'active' : ''}`}
                onClick={() => setTierFilter(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <label className="mqb-shuffle-toggle">
            <input
              type="checkbox"
              checked={shuffleQuestions}
              onChange={e => setShuffleQuestions(e.target.checked)}
            />
            <Shuffle size={15} />
            <span>Konuları Karışık Sırala</span>
          </label>
        </div>
      </div>

      {/* Main 2-Column Builder */}
      <div className="mqb-grid">
        {/* Left: All 18 Topics */}
        <div className="mqb-topics-col">
          {GRAMMAR_TRACKS.map(track => {
            const trackLessons = grammarLessons.filter(l => l.track === track.id);
            const trackSelected = trackLessons.reduce(
              (sum, l) => sum + getEffectiveCount(l.topic),
              0
            );

            return (
              <section key={track.id} className="mqb-track-group">
                <div className="mqb-track-head">
                  <span
                    className="mqb-track-dot"
                    style={{ backgroundColor: track.accentColor }}
                  />
                  <h3>
                    Aşama {track.order}: {track.title}
                  </h3>
                  <span className="mqb-track-count">
                    {trackSelected > 0 ? `${trackSelected} seçili` : `${trackLessons.length} konu`}
                  </span>
                </div>

                <div className="mqb-topic-list">
                  {trackLessons.map(lesson => {
                    const pool = eligibleByTopic.get(lesson.topic) || [];
                    const count = getEffectiveCount(lesson.topic);
                    const isManual = Boolean(manualPicks[lesson.topic]?.length);
                    const isExpanded = expandedTopic === lesson.topic;
                    const manualSet = new Set(manualPicks[lesson.topic] || []);

                    return (
                      <div
                        key={lesson.topic}
                        className={`mqb-topic-row ${count > 0 ? 'selected' : ''}`}
                        style={{ '--topic-accent': lesson.accentColor } as React.CSSProperties}
                      >
                        <div className="mqb-topic-main">
                          <div className="mqb-topic-info">
                            <span className="mqb-topic-icon">
                              <GrammarIcon name={lesson.iconName} size={16} />
                            </span>
                            <div className="mqb-topic-titles">
                              <strong>{lesson.title}</strong>
                              <span>
                                {lesson.turkishTitle} · {pool.length} uygun soru
                                {isManual ? ' · Manuel seçim aktif' : ''}
                              </span>
                            </div>
                          </div>

                          <div className="mqb-topic-actions">
                            <div className="mqb-quick-adds">
                              <button
                                type="button"
                                className="mqb-mini-chip"
                                onClick={() => updateTopicCount(lesson.topic, 3)}
                                title="3 soru seç"
                              >
                                3
                              </button>
                              <button
                                type="button"
                                className="mqb-mini-chip"
                                onClick={() => updateTopicCount(lesson.topic, 5)}
                                title="5 soru seç"
                              >
                                5
                              </button>
                            </div>

                            <div className="mqb-stepper">
                              <button
                                type="button"
                                onClick={() => updateTopicCount(lesson.topic, count - 1)}
                                disabled={count <= 0}
                                aria-label={`${lesson.title} azalt`}
                              >
                                <Minus size={14} />
                              </button>
                              <input
                                type="number"
                                min={0}
                                max={pool.length}
                                value={count}
                                onChange={e =>
                                  updateTopicCount(lesson.topic, Number(e.target.value))
                                }
                                aria-label={`${lesson.title} soru sayısı`}
                              />
                              <button
                                type="button"
                                onClick={() => updateTopicCount(lesson.topic, count + 1)}
                                disabled={count >= pool.length}
                                aria-label={`${lesson.title} artır`}
                              >
                                <Plus size={14} />
                              </button>
                            </div>

                            <button
                              type="button"
                              className={`mqb-expand-btn ${isExpanded ? 'open' : ''}`}
                              onClick={() =>
                                setExpandedTopic(isExpanded ? null : lesson.topic)
                              }
                              title="Soruları tek tek gör / manuel seç"
                            >
                              <span>Seç</span>
                              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                          </div>
                        </div>

                        {/* Optional Manual Cherry-Pick Drawer */}
                        {isExpanded && (
                          <div className="mqb-manual-drawer">
                            <div className="mqb-manual-head">
                              <span>
                                Belirli soruları işaretle (işaretlersen otomatik çekim yerine bu
                                sorular kullanılır):
                              </span>
                              {isManual && (
                                <button
                                  type="button"
                                  className="mqb-clear-manual"
                                  onClick={() =>
                                    setManualPicks(prev => {
                                      const copy = { ...prev };
                                      delete copy[lesson.topic];
                                      return copy;
                                    })
                                  }
                                >
                                  Otomatiğe Dön
                                </button>
                              )}
                            </div>
                            <div className="mqb-manual-list">
                              {pool.map(ex => {
                                const checked = manualSet.has(ex.id);
                                return (
                                  <label
                                    key={ex.id}
                                    className={`mqb-manual-item ${checked ? 'checked' : ''}`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleManualExercise(lesson.topic, ex.id)}
                                    />
                                    <span className="mqb-ex-badge">K{ex.tier}</span>
                                    <span className="mqb-ex-type">
                                      {EXERCISE_TYPE_LABELS[ex.type]}
                                    </span>
                                    <span className="mqb-ex-preview">
                                      {getExercisePromptSummary(ex)}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Right Sticky Summary & Link Card */}
        <aside className="mqb-summary-col">
          <div className="mqb-summary-card">
            <div className="mqb-summary-top">
              <span className="mqb-summary-kicker">QUIZ ÖZETİ</span>
              <div className="mqb-total-display">
                <strong>{totalSelected}</strong>
                <span>soru seçildi</span>
              </div>
              <small>
                {selectedTopicBreakdown.length} farklı konu ·{' '}
                {shuffleQuestions ? 'Karışık sıra' : 'Konu sırasıyla'}
              </small>
            </div>

            {selectedTopicBreakdown.length === 0 ? (
              <p className="mqb-empty-summary">
                Soldan en az bir konudan soru sayısı seç (ör. 3 Present Tenses, 5 Articles, 4
                Comparatives).
              </p>
            ) : (
              <div className="mqb-selected-chips">
                {selectedTopicBreakdown.map(({ lesson, count, isManual }) => (
                  <div
                    key={lesson.topic}
                    className="mqb-sel-chip"
                    style={{ borderColor: `${lesson.accentColor}55` }}
                  >
                    <span
                      className="mqb-sel-dot"
                      style={{ backgroundColor: lesson.accentColor }}
                    />
                    <span className="mqb-sel-name">{lesson.title}</span>
                    <strong>×{count}</strong>
                    {isManual && <span className="mqb-sel-tag">manuel</span>}
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              className="adm-btn adm-btn--primary mqb-generate-btn"
              disabled={totalSelected === 0 || isSaving}
              onClick={handleGenerateQuiz}
            >
              <Link2 size={17} />
              <span>
                {isSaving
                  ? 'Oluşturuluyor...'
                  : generatedQuiz
                  ? 'Yeni Karma Quiz Linki Üret'
                  : 'Karma Quiz Oluştur & Link Üret'}
              </span>
            </button>

            {generatedQuiz && (
              <div className="mqb-link-result">
                <div className="mqb-link-result-head">
                  <Check size={16} />
                  <strong>Paylaşılabilir Öğrenci Linki Hazır!</strong>
                </div>
                <div className="mqb-link-meta">
                  {generatedQuiz.title} · {generatedQuiz.exerciseIds.length} soru
                </div>
                <input
                  type="text"
                  readOnly
                  className="mqb-url-input"
                  value={generatedUrl}
                  onFocus={e => e.currentTarget.select()}
                />
                <div className="mqb-link-actions">
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--sm"
                    onClick={() => handleCopyLink(generatedQuiz)}
                  >
                    {copiedId === generatedQuiz.id ? (
                      <>
                        <Check size={14} /> Kopyalandı!
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Linki Kopyala
                      </>
                    )}
                  </button>

                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="adm-btn adm-btn--secondary adm-btn--sm"
                  >
                    <ExternalLink size={14} /> Önizle
                  </a>

                  <button
                    type="button"
                    className="adm-btn adm-btn--secondary adm-btn--sm"
                    onClick={handleGenerateQuiz}
                    title="Aynı konu dağılımıyla yeni sorular çek"
                  >
                    <RefreshCw size={14} /> Yenile
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Saved Mixed Quizzes Library */}
      <section className="mqb-library">
        <div className="mqb-library-head">
          <h3>Oluşturduğum Karma Quizler ({savedQuizzes.length})</h3>
          <span>Öğrenciye tekrar göndermek için linki tek tıkla kopyalayabilirsin.</span>
        </div>

        {savedQuizzes.length === 0 ? (
          <div className="mqb-library-empty">
            Henüz kayıtlı karma quiz yok. Yukarıdan ilk karma quiz&apos;ini oluşturduğunda burada
            listelenecek.
          </div>
        ) : (
          <div className="mqb-library-list">
            {savedQuizzes.map(item => {
              const url = buildMixedQuizShareUrl(item.shareToken);
              const topicEntries = Object.entries(item.topicCounts || {});

              return (
                <div key={item.id} className="mqb-saved-card">
                  <div className="mqb-saved-info">
                    <div className="mqb-saved-top">
                      <strong>{item.title}</strong>
                      <span className="mqb-saved-count">{item.exerciseIds.length} soru</span>
                      <span className="mqb-saved-date">{formatSavedDate(item.createdAt)}</span>
                    </div>
                    {item.note && <div className="mqb-saved-note">Not: {item.note}</div>}
                    <div className="mqb-saved-topics">
                      {topicEntries.map(([tKey, cnt]) => (
                        <span key={tKey} className="mqb-saved-pill">
                          {TOPIC_TITLE_MAP[tKey] || tKey} ×{cnt}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mqb-saved-actions">
                    <button
                      type="button"
                      className="adm-btn adm-btn--primary adm-btn--sm"
                      onClick={() => handleCopyLink(item)}
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check size={14} /> Kopyalandı
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Linki Kopyala
                        </>
                      )}
                    </button>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="adm-btn adm-btn--secondary adm-btn--sm"
                    >
                      <ExternalLink size={14} /> Aç
                    </a>
                    <button
                      type="button"
                      className="adm-btn adm-btn--danger adm-btn--sm"
                      onClick={() => handleDeleteSaved(item)}
                      title="Listeden sil"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
