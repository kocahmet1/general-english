import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  CheckCircle2,
  Eye,
  Headphones,
  HelpCircle,
  Sparkles,
  Star,
  X
} from 'lucide-react';
import { EXERCISE_TYPE_LABELS } from '../../data/grammar/meta';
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
  vocabWordsInVault: Set<string>;
  onAddToVault: (word: string, context: string, sourceId: string, questionId: number) => void;
  onQuickCheckDone: (quickCheckId: string) => void;
  onStartQuiz: (tier: 1 | 2 | 3) => void;
  onBackToHub: () => void;
}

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

const TIMELINE_POSITION_ORDER: Record<TimelineModule['items'][number]['position'], number> = {
  'past-far': 10,
  past: 28,
  'past-to-now': 44,
  now: 54,
  always: 54,
  future: 76,
  'future-before': 90
};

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
      className={`gs-module-card ${compact ? 'compact' : ''}`}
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
            {ordered.map((item, idx) => (
              <div key={idx} className={`gs-axis-node pos-${item.position}`}>
                <span className="gs-pin-dot" />
                <span className="gs-pin-label">{item.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="gs-timeline-cards">
        {module.items.map((item, idx) => (
          <div key={idx} className={`gs-timeline-item pos-${item.position}`}>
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
        ))}
      </div>
    </div>
  );
}

function FormulasRenderer({ module }: { module: FormulasModule }) {
  return (
    <div className="gs-formulas-grid">
      {module.groups.map((group, idx) => (
        <div key={idx} className="gs-formula-card">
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
      ))}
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
      {module.cards.map((card, cIdx) => (
        <div key={cIdx} className="gs-usage-card">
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
      ))}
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
                <td>
                  <div className="gs-contrast-rule">{row.leftText}</div>
                  <div className="gs-contrast-ex">{row.leftExample}</div>
                </td>
                <td>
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
      {module.groups.map((group, idx) => (
        <div key={idx} className="gs-pattern-card">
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
      ))}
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

export function GrammarLessonReader({
  lesson,
  progress,
  vocabWordsInVault,
  onAddToVault,
  onQuickCheckDone,
  onStartQuiz,
  onBackToHub
}: GrammarLessonReaderProps) {
  const [activeNavId, setActiveNavId] = useState<string>(lesson.modules[0]?.id || 'quick-checks');
  const [showVocabDrawer, setShowVocabDrawer] = useState(false);
  const [showVoiceTutor, setShowVoiceTutor] = useState(false);
  const [quickCheckSelections, setQuickCheckSelections] = useState<Record<string, number>>({});

  const scrollToSection = (elementId: string, navId: string) => {
    setActiveNavId(navId);
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSaveWord = (word: string, example: string) => {
    onAddToVault(word, `${lesson.title}: ${example}`, `grammar_${lesson.topic}`, lesson.order * 100);
  };

  const handleQuickCheckAnswer = (checkId: string, optionIdx: number, correctIdx: number) => {
    setQuickCheckSelections(prev => ({ ...prev, [checkId]: optionIdx }));
    if (optionIdx === correctIdx) {
      onQuickCheckDone(checkId);
    }
  };

  const nextRecommendedTier = ([1, 2, 3] as const).find(
    t => !progress?.tiers[t]?.completed
  ) || 1;

  const lessonSummaryContext = `${lesson.title} (${lesson.turkishTitle}): ${lesson.summaryPoints.join(' ')}`;

  return (
    <div className={`gs-lesson-shell ${showVoiceTutor ? 'with-tutor' : ''}`}>
      {/* Sticky Lesson Header */}
      <div className="gs-lesson-topbar">
        <div className="gs-lesson-topbar-left">
          <button className="gs-ghost-btn" onClick={onBackToHub}>
            <ArrowLeft size={16} />
            <span>Gramer Merkezi</span>
          </button>
          <span className="gs-breadcrumb-sep">/</span>
          <div
            className="gs-lesson-badge-icon"
            style={{ color: lesson.accentColor, backgroundColor: `${lesson.accentColor}1f` }}
          >
            <GrammarIcon name={lesson.iconName} size={18} />
          </div>
          <div className="gs-lesson-crumb-titles">
            <strong>{lesson.title}</strong>
            <span>
              {lesson.turkishTitle} · {lesson.cefrRange}
            </span>
          </div>
        </div>

        <div className="gs-lesson-topbar-actions">
          <button
            className={`gs-toolbar-btn ${showVocabDrawer ? 'active' : ''}`}
            onClick={() => setShowVocabDrawer(prev => !prev)}
          >
            <BookMarked size={16} />
            <span>Anahtar Kelimeler ({lesson.keyVocabulary.length})</span>
          </button>

          <button
            className={`gs-toolbar-btn gs-tutor-toggle ${showVoiceTutor ? 'active' : ''}`}
            onClick={() => setShowVoiceTutor(prev => !prev)}
          >
            <Headphones size={16} />
            <span>Sesli Öğretmen</span>
          </button>

          <button
            className="gs-accent-btn"
            style={{ '--btn-accent': lesson.accentColor } as React.CSSProperties}
            onClick={() => scrollToSection('gs-tier-picker', 'tiers')}
          >
            <span>Pratiğe Geç</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Expandable Key Vocabulary & Collocations Strip */}
      {showVocabDrawer && (
        <div className="gs-vocab-strip">
          <div className="gs-vocab-strip-head">
            <div>
              <h4>
                <BookMarked size={16} /> Bu Dersin Anahtar Kelimeleri & Kalıpları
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

      {/* Main Split Body */}
      <div className="gs-lesson-body">
        {/* Left Sticky Outline */}
        <aside className="gs-outline-rail">
          <div className="gs-outline-label">Ders Akışı</div>
          <nav className="gs-outline-nav">
            {lesson.modules.map((mod, idx) => (
              <button
                key={mod.id}
                type="button"
                className={`gs-outline-item ${activeNavId === mod.id ? 'active' : ''}`}
                onClick={() => scrollToSection(`module-${mod.id}`, mod.id)}
              >
                <span className="gs-outline-num">{idx + 1}</span>
                <span>{mod.title}</span>
              </button>
            ))}
            <button
              type="button"
              className={`gs-outline-item ${activeNavId === 'quick-checks' ? 'active' : ''}`}
              onClick={() => scrollToSection('gs-quick-checks', 'quick-checks')}
            >
              <span className="gs-outline-num">
                <HelpCircle size={13} />
              </span>
              <span>Hızlı Kontrol ({lesson.quickChecks.length})</span>
            </button>
            <button
              type="button"
              className={`gs-outline-item gs-outline-practice ${activeNavId === 'tiers' ? 'active' : ''}`}
              onClick={() => scrollToSection('gs-tier-picker', 'tiers')}
            >
              <span className="gs-outline-num">
                <Sparkles size={13} />
              </span>
              <span>Pratik Kademeleri (3)</span>
            </button>
          </nav>

          <div className="gs-outline-quick-cta">
            <button
              className="gs-accent-btn full-width"
              style={{ '--btn-accent': lesson.accentColor } as React.CSSProperties}
              onClick={() => onStartQuiz(nextRecommendedTier)}
            >
              <span>Kademe {nextRecommendedTier}&apos;i Başlat</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </aside>

        {/* Reading & Interactive Content Column */}
        <div className="gs-lesson-canvas">
          {/* Intro Card */}
          <div
            className="gs-lesson-intro"
            style={{ '--card-accent': lesson.accentColor } as React.CSSProperties}
          >
            <div className="gs-intro-head">
              <span className="gs-cefr-chip">{lesson.cefrRange}</span>
              <span className="gs-intro-meta">
                Konu {String(lesson.order).padStart(2, '0')} · {lesson.estimatedMinutes} dk okuma · 27 soru
              </span>
            </div>
            <h2>{lesson.title}</h2>
            <p className="gs-intro-subtitle">{lesson.subtitle}</p>
            <div className="gs-objectives-box">
              <div className="gs-objectives-title">Bu derste kazanacakların</div>
              <ul>
                {lesson.summaryPoints.map((pt, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={15} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* All Structured Modules */}
          {lesson.modules.map(mod => (
            <LessonModuleView
              key={mod.id}
              module={mod}
              vocabWordsInVault={vocabWordsInVault}
              onSaveWord={handleSaveWord}
            />
          ))}

          {/* Inline Quick Checks */}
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

          {/* 3-Tier Practice Picker */}
          <section id="gs-tier-picker" className="gs-tier-picker">
            <div className="gs-tier-picker-head">
              <h3>Pratik Kademeleri</h3>
              <p>Her kademe 9 özgün sorudan oluşur. %70 ve üzeri kademeyi tamamlar, %90+ ustalık kazandırır.</p>
            </div>

            <div className="gs-tier-cards">
              {lesson.quizzes.map(quiz => {
                const tp = progress?.tiers[quiz.tier];
                const uniqueTypes = Array.from(new Set(quiz.exercises.map(e => e.type)));

                return (
                  <div
                    key={quiz.tier}
                    className={`gs-tier-card ${tp?.mastered ? 'mastered' : tp?.completed ? 'completed' : ''}`}
                    style={{ '--card-accent': lesson.accentColor } as React.CSSProperties}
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
                      {tp ? (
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
                        <span className="gs-tier-unstarted">{quiz.exercises.length} soru · Henüz çözülmedi</span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="gs-tier-start-btn"
                      onClick={() => onStartQuiz(quiz.tier)}
                    >
                      <span>{tp ? 'Tekrar Çöz' : 'Quiz Başlat'}</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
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
