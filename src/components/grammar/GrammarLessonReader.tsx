import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Headphones,
  HelpCircle,
  LayoutList,
  Layers,
  Sparkles,
  Star,
  Target,
  X
} from 'lucide-react';
import { EXERCISE_TYPE_LABELS } from '../../data/grammar/meta';
import type { PersistedGrammarQuizSession } from '../../services/quizProgressCore';
import {
  ContrastTableModule,
  FormulasModule,
  GrammarLesson,
  LessonModule,
  PatternGridModule,
  TimelineModule,
  TopicProgress,
  TurkishTrapsModule,
  UsageCardsModule
} from '../../types/grammarLesson';
import { VoiceTutor } from '../VoiceTutor';
import { GrammarIcon } from './GrammarIcon';

interface GrammarLessonReaderProps {
  lesson: GrammarLesson;
  progress?: TopicProgress;
  unfinishedByTier?: Partial<Record<1 | 2 | 3, PersistedGrammarQuizSession>>;
  vocabWordsInVault: Set<string>;
  onAddToVault: (word: string, context: string, sourceId: string, questionId: number) => void;
  onQuickCheckDone: (quickCheckId: string) => void;
  onStartQuiz: (tier: 1 | 2 | 3) => void;
  onBackToHub: () => void;
}

const PASTEL_TONES = ['sky', 'sage', 'lavender', 'apricot', 'blush'] as const;
type PastelTone = (typeof PASTEL_TONES)[number];

const TRACK_TONE: Record<GrammarLesson['track'], PastelTone> = {
  tenses: 'sky',
  patterns: 'sage',
  expression: 'lavender',
  architecture: 'apricot'
};

const TIMELINE_POSITION_ORDER: Record<TimelineModule['items'][number]['position'], number> = {
  'past-far': 10,
  past: 28,
  'past-to-now': 44,
  now: 54,
  always: 54,
  future: 76,
  'future-before': 90
};

const TIMELINE_ITEM_TONE: Record<TimelineModule['items'][number]['position'], PastelTone> = {
  'past-far': 'lavender',
  past: 'lavender',
  'past-to-now': 'apricot',
  always: 'sage',
  now: 'sky',
  future: 'sage',
  'future-before': 'blush'
};

function renderHighlightedSentence(sentence: string, highlight: string) {
  if (!highlight) return sentence;
  const idx = sentence.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return sentence;
  const before = sentence.slice(0, idx);
  const match = sentence.slice(idx, idx + highlight.length);
  const after = sentence.slice(idx + highlight.length);
  return (
    <>
      {before}
      <mark className="gs-inline-mark">{match}</mark>
      {after}
    </>
  );
}

export function LessonModuleView({
  module,
  compact = false,
  vocabWordsInVault,
  onSaveWord
}: {
  module: LessonModule;
  compact?: boolean;
  vocabWordsInVault?: Set<string>;
  onSaveWord?: (word: string, example: string) => void;
}) {
  const [revealedTr, setRevealedTr] = useState<Record<string, boolean>>({});

  const toggleTr = (key: string) => {
    setRevealedTr(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id={`module-${module.id}`}
      className={`gs-module-card gs-mod-${module.kind} ${compact ? 'compact' : ''}`}
    >
      <div className="gs-module-header">
        <h3>{module.title}</h3>
        {module.subtitle && <p>{module.subtitle}</p>}
      </div>

      {module.kind === 'timeline' && <TimelineRenderer module={module} />}
      {module.kind === 'formulas' && <FormulasRenderer module={module} />}
      {module.kind === 'usage-cards' && (
        <UsageCardsRenderer
          module={module}
          revealedTr={revealedTr}
          onToggleTr={toggleTr}
        />
      )}
      {module.kind === 'contrast-table' && <ContrastTableRenderer module={module} />}
      {module.kind === 'pattern-grid' && (
        <PatternGridRenderer
          module={module}
          vocabWordsInVault={vocabWordsInVault}
          onSaveWord={onSaveWord}
        />
      )}
      {module.kind === 'turkish-traps' && <TurkishTrapsRenderer module={module} />}
    </section>
  );
}

function TimelineRenderer({ module }: { module: TimelineModule }) {
  const ordered = [...module.items].sort(
    (a, b) => TIMELINE_POSITION_ORDER[a.position] - TIMELINE_POSITION_ORDER[b.position]
  );

  return (
    <div className="gs-timeline-wrap">
      <div className="gs-timeline-axis">
        <div className="gs-axis-scale" aria-hidden="true">
          <span>Daha Eski Geçmiş</span>
          <span>Geçmiş</span>
          <span className="gs-axis-now">ŞU AN</span>
          <span>Gelecek</span>
        </div>
        <div className="gs-axis-track">
          <div className="gs-axis-line" aria-hidden="true" />
          <div
            className="gs-axis-nodes"
            style={{ gridTemplateColumns: `repeat(${ordered.length}, minmax(0, 1fr))` }}
          >
            {ordered.map((item, idx) => {
              const tone = TIMELINE_ITEM_TONE[item.position] || PASTEL_TONES[idx % PASTEL_TONES.length];
              return (
                <div key={idx} className={`gs-axis-node gs-tone-${tone}`}>
                  <span className="gs-pin-dot" />
                  <span className="gs-pin-label">{item.badge}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="gs-timeline-cards">
        {module.items.map((item, idx) => {
          const tone =
            idx === 4 && item.position === 'past-to-now'
              ? 'blush'
              : TIMELINE_ITEM_TONE[item.position] || PASTEL_TONES[idx % PASTEL_TONES.length];
          const isOrphanLast =
            module.items.length % 2 === 1 && idx === module.items.length - 1;

          return (
            <div
              key={idx}
              className={`gs-timeline-item gs-tone-${tone} ${isOrphanLast ? 'span-full' : ''}`}
            >
              <div className="gs-timeline-item-head">
                <span className="gs-timeline-badge">{item.badge}</span>
                <strong>{item.label}</strong>
              </div>
              <p className="gs-timeline-desc">{item.description}</p>
              <div className="gs-timeline-example">
                <div className="gs-ex-en">{item.example}</div>
                <div className="gs-ex-tr">{item.translationTr}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FormulasRenderer({ module }: { module: FormulasModule }) {
  return (
    <div className="gs-formulas-grid">
      {module.groups.map((group, idx) => {
        const tone = PASTEL_TONES[idx % 4];
        return (
          <div key={idx} className={`gs-formula-card gs-tone-${tone}`}>
            <div className="gs-formula-head">
              <h4>{group.name}</h4>
              {group.badge && <span className="gs-formula-badge">{group.badge}</span>}
            </div>
            <div className="gs-formula-rows">
              <div className="gs-formula-row positive">
                <span className="gs-sign">+</span>
                <code>{group.positive}</code>
              </div>
              <div className="gs-formula-row negative">
                <span className="gs-sign">−</span>
                <code>{group.negative}</code>
              </div>
              <div className="gs-formula-row question">
                <span className="gs-sign">?</span>
                <code>{group.question}</code>
              </div>
            </div>
            {group.note && <p className="gs-formula-note">{group.note}</p>}
          </div>
        );
      })}
    </div>
  );
}

function UsageCardsRenderer({
  module,
  revealedTr,
  onToggleTr
}: {
  module: UsageCardsModule;
  revealedTr: Record<string, boolean>;
  onToggleTr: (key: string) => void;
}) {
  return (
    <div className="gs-usage-grid">
      {module.cards.map((card, cIdx) => {
        const tone = PASTEL_TONES[cIdx % 4];
        return (
          <div key={cIdx} className={`gs-usage-card gs-tone-${tone}`}>
            <div className="gs-usage-head">
              <h4>{card.heading}</h4>
              {card.formula && <code className="gs-usage-formula">{card.formula}</code>}
            </div>
            <p className="gs-usage-logic">{card.logic}</p>

            {card.signalWords && card.signalWords.length > 0 && (
              <div className="gs-signal-row">
                <span className="gs-signal-label">İpucu kelimeler:</span>
                <div className="gs-signal-chips">
                  {card.signalWords.map((sw, sIdx) => (
                    <span key={sIdx} className="gs-signal-chip">
                      {sw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="gs-usage-examples">
              {card.examples.map((ex, eIdx) => {
                const key = `${cIdx}-${eIdx}`;
                const isOpen = Boolean(revealedTr[key]);
                return (
                  <div key={eIdx} className="gs-example-item">
                    <div className="gs-example-top">
                      <span className="gs-example-en">
                        {renderHighlightedSentence(ex.en, ex.highlight)}
                      </span>
                      <button
                        type="button"
                        className={`gs-tr-toggle ${isOpen ? 'open' : ''}`}
                        onClick={() => onToggleTr(key)}
                        title="Türkçe anlamını göster/gizle"
                      >
                        <Eye size={13} />
                        <span>TR</span>
                      </button>
                    </div>
                    {isOpen && (
                      <div className="gs-example-tr-box">
                        <span>{ex.tr}</span>
                        {ex.note && <small>{ex.note}</small>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ContrastTableRenderer({ module }: { module: ContrastTableModule }) {
  return (
    <div className="gs-contrast-wrap">
      <div className="gs-contrast-table-scroll">
        <table className="gs-contrast-table">
          <thead>
            <tr>
              <th>Ölçüt</th>
              <th className="gs-col-left">{module.leftHeader}</th>
              <th className="gs-col-right">{module.rightHeader}</th>
            </tr>
          </thead>
          <tbody>
            {module.rows.map((row, idx) => (
              <tr key={idx}>
                <td className="gs-contrast-aspect">{row.aspect}</td>
                <td className="gs-col-left-cell">
                  <div className="gs-contrast-rule">{row.leftText}</div>
                  <div className="gs-contrast-ex">{row.leftExample}</div>
                </td>
                <td className="gs-col-right-cell">
                  <div className="gs-contrast-rule">{row.rightText}</div>
                  <div className="gs-contrast-ex">{row.rightExample}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="gs-contrast-takeaway">
        <Sparkles size={16} />
        <span>
          <strong>Altın Kural:</strong> {module.takeaway}
        </span>
      </div>
    </div>
  );
}

function PatternGridRenderer({
  module,
  vocabWordsInVault,
  onSaveWord
}: {
  module: PatternGridModule;
  vocabWordsInVault?: Set<string>;
  onSaveWord?: (word: string, example: string) => void;
}) {
  return (
    <div className="gs-pattern-grid">
      {module.groups.map((group, idx) => {
        const tone = PASTEL_TONES[idx % 4];
        return (
          <div key={idx} className={`gs-pattern-card gs-tone-${tone}`}>
            <div className="gs-pattern-head">
              <span className="gs-pattern-badge">{group.badge}</span>
              <h4>{group.title}</h4>
            </div>
            <p className="gs-pattern-logic">{group.logic}</p>
            <div className="gs-pattern-items">
              {group.items.map((item, iIdx) => {
                const saved = vocabWordsInVault?.has(item.pattern.toLowerCase());
                return (
                  <div key={iIdx} className="gs-pattern-row">
                    <div className="gs-pattern-row-head">
                      <strong className="gs-pattern-phrase">{item.pattern}</strong>
                      <span className="gs-pattern-meaning">{item.meaningTr}</span>
                      {onSaveWord && (
                        <button
                          type="button"
                          className={`gs-vault-mini-btn ${saved ? 'saved' : ''}`}
                          onClick={() => !saved && onSaveWord(item.pattern, item.example)}
                          disabled={saved}
                          title={saved ? 'Kelime Kasasında' : 'Kelime Kasasına Ekle'}
                        >
                          {saved ? <BookmarkCheck size={14} /> : <BookmarkPlus size={14} />}
                        </button>
                      )}
                    </div>
                    <div className="gs-pattern-example">{item.example}</div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TurkishTrapsRenderer({ module }: { module: TurkishTrapsModule }) {
  return (
    <div className="gs-traps-list">
      {module.traps.map((trap, idx) => (
        <div key={idx} className="gs-trap-card">
          <div className="gs-trap-compare">
            <div className="gs-trap-wrong">
              <span className="gs-trap-tag wrong">
                <X size={13} /> Tuzak
              </span>
              <span className="gs-trap-sentence">{trap.wrong}</span>
            </div>
            <div className="gs-trap-right">
              <span className="gs-trap-tag right">
                <Check size={13} /> Doğal İngilizce
              </span>
              <span className="gs-trap-sentence">{trap.right}</span>
            </div>
          </div>
          <p className="gs-trap-why">{trap.whyTr}</p>
        </div>
      ))}
    </div>
  );
}

interface ChapterStep {
  id: string;
  label: string;
  shortLabel: string;
  kind: 'module' | 'quick-checks' | 'tiers';
  module?: LessonModule;
  stepNumber?: number;
}

export function GrammarLessonReader({
  lesson,
  progress,
  unfinishedByTier = {},
  vocabWordsInVault,
  onAddToVault,
  onQuickCheckDone,
  onStartQuiz,
  onBackToHub
}: GrammarLessonReaderProps) {
  const chapters = useMemo<ChapterStep[]>(() => {
    const modSteps: ChapterStep[] = lesson.modules.map((mod, idx) => ({
      id: mod.id,
      label: mod.title,
      shortLabel: mod.title.length > 26 ? `${mod.title.slice(0, 24)}…` : mod.title,
      kind: 'module',
      module: mod,
      stepNumber: idx + 1
    }));

    return [
      ...modSteps,
      {
        id: 'quick-checks',
        label: `Hızlı Kontrol (${lesson.quickChecks.length})`,
        shortLabel: `Hızlı Kontrol`,
        kind: 'quick-checks'
      },
      {
        id: 'tiers',
        label: 'Pratik Kademeleri',
        shortLabel: 'Pratik (3)',
        kind: 'tiers'
      }
    ];
  }, [lesson]);

  const [activeChapterId, setActiveChapterId] = useState<string>(chapters[0]?.id || 'tiers');
  const [viewAllMode, setViewAllMode] = useState<boolean>(false);
  const [showObjectives, setShowObjectives] = useState<boolean>(false);
  const [showVocabDrawer, setShowVocabDrawer] = useState<boolean>(false);
  const [showVoiceTutor, setShowVoiceTutor] = useState<boolean>(false);
  const [quickCheckSelections, setQuickCheckSelections] = useState<Record<string, number>>({});

  useEffect(() => {
    setActiveChapterId(chapters[0]?.id || 'tiers');
    setShowObjectives(false);
    setShowVocabDrawer(false);
  }, [lesson.topic, chapters]);

  const activeIndex = Math.max(
    0,
    chapters.findIndex(ch => ch.id === activeChapterId)
  );
  const activeChapter = chapters[activeIndex] || chapters[0];
  const prevChapter = activeIndex > 0 ? chapters[activeIndex - 1] : null;
  const nextChapter = activeIndex < chapters.length - 1 ? chapters[activeIndex + 1] : null;

  const trackTone = TRACK_TONE[lesson.track];

  const handleSaveWord = (word: string, example: string) => {
    onAddToVault(word, `${lesson.title}: ${example}`, `grammar_${lesson.topic}`, lesson.order * 100);
  };

  const handleQuickCheckAnswer = (checkId: string, optionIdx: number, correctIdx: number) => {
    setQuickCheckSelections(prev => ({ ...prev, [checkId]: optionIdx }));
    if (optionIdx === correctIdx) {
      onQuickCheckDone(checkId);
    }
  };

  const jumpToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    if (viewAllMode) {
      const targetId =
        chapterId === 'quick-checks'
          ? 'gs-quick-checks'
          : chapterId === 'tiers'
          ? 'gs-tier-picker'
          : `module-${chapterId}`;
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const lessonSummaryContext = `${lesson.title} (${lesson.turkishTitle}): ${lesson.summaryPoints.join(' ')}`;

  const renderQuickChecksBlock = () => (
    <section id="gs-quick-checks" className="gs-module-card gs-quick-checks-card">
      <div className="gs-module-header">
        <h3>Hızlı Kontrol: Anladım mı?</h3>
        <p>Quiz&apos;e geçmeden önce 3 kısa soruyla kuralın oturduğunu test et.</p>
      </div>
      <div className="gs-qc-list">
        {lesson.quickChecks.map((qc, idx) => {
          const chosen = quickCheckSelections[qc.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === qc.correctIndex;
          const previouslyDone = progress?.completedQuickChecks?.includes(qc.id);

          return (
            <div key={qc.id} className="gs-qc-item">
              <div className="gs-qc-prompt">
                <span className="gs-qc-num">{idx + 1}</span>
                <span>{qc.prompt}</span>
                {previouslyDone && !isAnswered && (
                  <span className="gs-qc-done-tag">Tamamlandı</span>
                )}
              </div>
              <div className="gs-qc-options">
                {qc.options.map((opt, oIdx) => {
                  const stateClass = !isAnswered
                    ? ''
                    : oIdx === qc.correctIndex
                    ? 'correct'
                    : oIdx === chosen
                    ? 'wrong'
                    : 'dimmed';

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      className={`gs-qc-opt ${stateClass}`}
                      onClick={() => handleQuickCheckAnswer(qc.id, oIdx, qc.correctIndex)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <div className={`gs-qc-feedback ${isCorrect ? 'correct' : 'wrong'}`}>
                  {isCorrect ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
                  <span>{qc.explanationTr}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );

  const renderTierPickerBlock = () => {
    const tierTones: PastelTone[] = ['sky', 'lavender', 'apricot'];
    return (
      <section id="gs-tier-picker" className="gs-tier-picker">
        <div className="gs-tier-picker-head">
          <h3>Pratik Kademeleri</h3>
          <p>
            Her kademe 9 özgün sorudan oluşur. %70 ve üzeri kademeyi tamamlar, %90+ ustalık
            kazandırır.
          </p>
        </div>

        <div className="gs-tier-cards">
          {lesson.quizzes.map((quiz, idx) => {
            const tp = progress?.tiers[quiz.tier];
            const draft = unfinishedByTier[quiz.tier];
            const draftAnswered = draft ? Object.keys(draft.answers).length : 0;
            const draftTotal = draft?.exerciseIds.length || quiz.exercises.length;
            const uniqueTypes = Array.from(new Set(quiz.exercises.map(e => e.type)));
            const tone = tierTones[idx] || 'sky';

            return (
              <div
                key={quiz.tier}
                className={`gs-tier-card gs-tone-${tone} ${tp?.mastered ? 'mastered' : tp?.completed ? 'completed' : ''} ${draftAnswered > 0 ? 'has-draft' : ''}`}
              >
                <div className="gs-tier-card-top">
                  <span className="gs-tier-num">Kademe {quiz.tier}</span>
                  <span className="gs-cefr-chip">{quiz.cefr}</span>
                </div>

                <h4>{quiz.title.replace(/^Kademe \d:\s*/, '')}</h4>
                <p>{quiz.subtitle}</p>

                <div className="gs-tier-types">
                  {uniqueTypes.map(t => (
                    <span key={t} className="gs-type-chip">
                      {EXERCISE_TYPE_LABELS[t]}
                    </span>
                  ))}
                </div>

                <div className="gs-tier-status">
                  {draftAnswered > 0 ? (
                    <>
                      <div className="gs-tier-score-row">
                        <span className="gs-tier-draft-badge">
                          Devam ediyor: {draftAnswered}/{draftTotal} soru
                        </span>
                        {tp && <span>En iyi: %{tp.bestScore}</span>}
                      </div>
                      <div className="gs-mini-bar">
                        <div
                          className="gs-mini-bar-fill"
                          style={{ width: `${Math.round((draftAnswered / draftTotal) * 100)}%` }}
                        />
                      </div>
                    </>
                  ) : tp ? (
                    <>
                      <div className="gs-tier-score-row">
                        <span>En iyi skor: %{tp.bestScore}</span>
                        <span>{tp.attempts} deneme</span>
                      </div>
                      <div className="gs-mini-bar">
                        <div
                          className="gs-mini-bar-fill"
                          style={{ width: `${tp.bestScore}%` }}
                        />
                      </div>
                      {tp.mastered && (
                        <span className="gs-mastery-tag">
                          <Star size={12} /> Ustalık Kazanıldı
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="gs-tier-unstarted">
                      {quiz.exercises.length} soru · Henüz çözülmedi
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="gs-tier-start-btn"
                  onClick={() => onStartQuiz(quiz.tier)}
                >
                  <span>
                    {draftAnswered > 0
                      ? `Kaldığın Yerden Devam Et (${draftAnswered}/${draftTotal})`
                      : tp
                      ? 'Tekrar Çöz'
                      : 'Quiz Başlat'}
                  </span>
                  <ArrowRight size={15} />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className={`gs-lesson-shell ${showVoiceTutor ? 'with-tutor' : ''}`}>
      {/* Slim Single-Row Utility Strip */}
      <div className="gs-lesson-utility">
        <button className="gs-back-pill" onClick={onBackToHub}>
          <ArrowLeft size={15} />
          <span>Gramer Merkezi</span>
        </button>

        <div className="gs-lesson-utility-actions">
          <button
            className={`gs-soft-pill gs-tone-sage ${showVocabDrawer ? 'active' : ''}`}
            onClick={() => setShowVocabDrawer(prev => !prev)}
          >
            <BookMarked size={15} />
            <span>Anahtar Kelimeler ({lesson.keyVocabulary.length})</span>
          </button>

          <button
            className={`gs-soft-pill gs-tone-lavender ${showVoiceTutor ? 'active' : ''}`}
            onClick={() => setShowVoiceTutor(prev => !prev)}
          >
            <Headphones size={15} />
            <span>Sesli Öğretmen</span>
          </button>

          <button
            className="gs-accent-btn"
            onClick={() => jumpToChapter('tiers')}
          >
            <span>Pratiğe Geç</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Expandable Key Vocabulary Drawer */}
      {showVocabDrawer && (
        <div className="gs-vocab-strip">
          <div className="gs-vocab-strip-head">
            <div>
              <h4>
                <BookMarked size={16} /> Bu Dersin Anahtar Kelimeleri &amp; Kalıpları
              </h4>
              <p>Bilmediğin kelime veya phrasal verb&apos;leri tek tıkla Kelime Kasana kaydet.</p>
            </div>
            <button
              className="gs-icon-close"
              onClick={() => setShowVocabDrawer(false)}
              aria-label="Kelime kutusunu kapat"
            >
              <X size={16} />
            </button>
          </div>
          <div className="gs-vocab-grid">
            {lesson.keyVocabulary.map((item, idx) => {
              const isSaved = vocabWordsInVault.has(item.word.toLowerCase());
              return (
                <div key={idx} className="gs-vocab-item">
                  <div className="gs-vocab-item-top">
                    <div>
                      <strong>{item.word}</strong>
                      <span className="gs-pos-tag">{item.partOfSpeech}</span>
                    </div>
                    <button
                      type="button"
                      className={`gs-vault-btn ${isSaved ? 'saved' : ''}`}
                      onClick={() => !isSaved && handleSaveWord(item.word, item.example)}
                      disabled={isSaved}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck size={14} /> Kasada
                        </>
                      ) : (
                        <>
                          <BookmarkPlus size={14} /> Kasaya Ekle
                        </>
                      )}
                    </button>
                  </div>
                  <div className="gs-vocab-meaning">{item.meaningTr}</div>
                  <div className="gs-vocab-example">{item.example}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content + Optional Split Voice Tutor */}
      <div className="gs-lesson-body">
        <div className="gs-lesson-canvas">
          {/* Unified Pastel Lesson Hero */}
          <header className={`gs-lesson-hero gs-tone-${trackTone}`}>
            <div className="gs-lesson-hero-top">
              <div className="gs-lesson-hero-icon">
                <GrammarIcon name={lesson.iconName} size={22} />
              </div>
              <div className="gs-lesson-hero-meta">
                <span className="gs-cefr-chip">{lesson.cefrRange}</span>
                <span className="gs-meta-pill">Konu {String(lesson.order).padStart(2, '0')}</span>
                <span className="gs-meta-pill">{lesson.estimatedMinutes} dk okuma</span>
                <span className="gs-meta-pill">27 soru</span>
              </div>
              <button
                type="button"
                className={`gs-objectives-toggle ${showObjectives ? 'open' : ''}`}
                onClick={() => setShowObjectives(prev => !prev)}
              >
                <Target size={14} />
                <span>Ders Hedefleri ({lesson.summaryPoints.length})</span>
                <ChevronDown size={14} />
              </button>
            </div>

            <div className="gs-lesson-hero-copy">
              <h1>{lesson.title}</h1>
              <div className="gs-lesson-hero-tr">{lesson.turkishTitle}</div>
              <p>{lesson.subtitle}</p>
            </div>

            {showObjectives && (
              <div className="gs-objectives-box">
                <ul>
                  {lesson.summaryPoints.map((pt, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={15} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </header>

          {/* Horizontal Chapter Stepper Bar */}
          <div className="gs-chapter-bar">
            <nav className="gs-chapter-pills" aria-label="Ders bölümleri">
              {chapters.map(ch => {
                const isActive = !viewAllMode && activeChapter.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`gs-chapter-pill ${isActive ? 'active' : ''} ${ch.kind === 'tiers' ? 'is-practice' : ''}`}
                    onClick={() => jumpToChapter(ch.id)}
                    title={ch.label}
                  >
                    {ch.stepNumber !== undefined ? (
                      <span className="gs-ch-num">{ch.stepNumber}</span>
                    ) : ch.kind === 'quick-checks' ? (
                      <HelpCircle size={14} />
                    ) : (
                      <Sparkles size={14} />
                    )}
                    <span>{ch.shortLabel}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              className={`gs-view-mode-btn ${viewAllMode ? 'active' : ''}`}
              onClick={() => setViewAllMode(prev => !prev)}
              title={viewAllMode ? 'Odaklı bölüm görünümüne geç' : 'Tüm bölümleri tek sayfada gör'}
            >
              {viewAllMode ? <Layers size={14} /> : <LayoutList size={14} />}
              <span>{viewAllMode ? 'Adım Adım' : 'Tüm Ders'}</span>
            </button>
          </div>

          {/* Chapter Canvas: Focused Single Chapter OR Full Scroll */}
          {viewAllMode ? (
            <div className="gs-all-chapters">
              {lesson.modules.map(mod => (
                <LessonModuleView
                  key={mod.id}
                  module={mod}
                  vocabWordsInVault={vocabWordsInVault}
                  onSaveWord={handleSaveWord}
                />
              ))}
              {renderQuickChecksBlock()}
              {renderTierPickerBlock()}
            </div>
          ) : (
            <div className="gs-focused-chapter">
              {activeChapter.kind === 'module' && activeChapter.module && (
                <LessonModuleView
                  module={activeChapter.module}
                  vocabWordsInVault={vocabWordsInVault}
                  onSaveWord={handleSaveWord}
                />
              )}
              {activeChapter.kind === 'quick-checks' && renderQuickChecksBlock()}
              {activeChapter.kind === 'tiers' && renderTierPickerBlock()}

              {/* Calm Chapter Step Footer */}
              <div className="gs-chapter-footer">
                {prevChapter ? (
                  <button
                    type="button"
                    className="gs-chapter-nav-btn"
                    onClick={() => jumpToChapter(prevChapter.id)}
                  >
                    <ChevronLeft size={16} />
                    <div>
                      <small>Önceki Bölüm</small>
                      <strong>{prevChapter.shortLabel}</strong>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                <span className="gs-chapter-counter">
                  Bölüm {activeIndex + 1} / {chapters.length}
                </span>

                {nextChapter ? (
                  <button
                    type="button"
                    className="gs-chapter-nav-btn next"
                    onClick={() => jumpToChapter(nextChapter.id)}
                  >
                    <div>
                      <small>Sonraki Bölüm</small>
                      <strong>{nextChapter.shortLabel}</strong>
                    </div>
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="gs-accent-btn"
                    onClick={() => onStartQuiz(1)}
                  >
                    <span>Kademe 1&apos;e Başla</span>
                    <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Optional Split-Screen Voice Tutor */}
        {showVoiceTutor && (
          <aside className="gs-tutor-rail">
            <VoiceTutor
              isOpen={true}
              onClose={() => setShowVoiceTutor(false)}
              mode="question"
              questionText={`Ders Konusu: ${lesson.title} (${lesson.turkishTitle})`}
              explanation={lessonSummaryContext}
              studentAnswer=""
              correctAnswer=""
              autoStart={false}
              inline={true}
            />
          </aside>
        )}
      </div>
    </div>
  );
}
