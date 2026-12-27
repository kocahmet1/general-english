import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CloudCheck,
  Headphones,
  History,
  LayoutGrid,
  Lightbulb,
  RotateCcw,
  Sparkles,
  X,
  XCircle
} from 'lucide-react';
import { EXERCISE_TYPE_LABELS } from '../../data/grammar/meta';
import {
  evaluateTransformAnswer,
  getExerciseCorrectAnswerSummary,
  getExercisePromptSummary
} from '../../services/grammarLessonService';
import {
  computeResumeIndex,
  PersistedGrammarAnswer
} from '../../services/quizProgressCore';
import {
  ContextClozeExercise,
  ContrastExercise,
  GrammarExercise,
  GrammarLesson,
  GrammarQuestionSubmission,
  GrammarTopic,
  McqExercise,
  SpotErrorExercise,
  TransformExercise
} from '../../types/grammarLesson';
import { VoiceTutor } from '../VoiceTutor';
import { GrammarIcon } from './GrammarIcon';
import { LessonModuleView } from './GrammarLessonReader';
import { QuizRunRecord } from './GrammarResultsView';

export interface QuizQueueItem {
  topic: GrammarTopic;
  lesson: GrammarLesson;
  exercise: GrammarExercise;
}

export interface GrammarQuizProgressSnapshot {
  currentIndex: number;
  answers: Record<string, PersistedGrammarAnswer>;
}

interface GrammarQuizEngineProps {
  mode: 'tier' | 'mistake-drill' | 'mixed';
  title: string;
  subtitle: string;
  note?: string;
  accentColor: string;
  items: QuizQueueItem[];
  vocabWordsInVault: Set<string>;
  initialAnswers?: Record<string, PersistedGrammarAnswer>;
  initialIndex?: number;
  resumedCount?: number;
  isPartialRetry?: boolean;
  onProgressChange?: (snapshot: GrammarQuizProgressSnapshot) => void;
  onRestartFromScratch?: () => void;
  onAddToVault: (word: string, context: string, sourceId: string, questionId: number) => void;
  onQuestionAnswered: (submission: GrammarQuestionSubmission) => void;
  onComplete: (records: QuizRunRecord[]) => void;
  onExit: () => void;
}

interface StoredAnswerState {
  record: QuizRunRecord;
  answeredAt: string;
  mcqChoice?: string;
  contrastChoice?: string;
  spotPickedIndex?: number;
  spotPickedFix?: string;
  transformText?: string;
  clozeSelections?: Record<number, string>;
}

function hydrateAnsweredMap(
  items: QuizQueueItem[],
  initialAnswers?: Record<string, PersistedGrammarAnswer>
): Record<string, StoredAnswerState> {
  if (!initialAnswers) return {};
  const map: Record<string, StoredAnswerState> = {};
  for (const item of items) {
    const saved = initialAnswers[item.exercise.id];
    if (!saved) continue;
    map[item.exercise.id] = {
      record: {
        exercise: item.exercise,
        lessonTitle: item.lesson.title,
        lessonTurkishTitle: item.lesson.turkishTitle,
        lessonAccentColor: item.lesson.accentColor,
        isCorrect: saved.isCorrect,
        userAnswerSummary: saved.userAnswerSummary,
        correctAnswerSummary:
          saved.correctAnswerSummary || getExerciseCorrectAnswerSummary(item.exercise)
      },
      answeredAt: saved.answeredAt,
      mcqChoice: saved.mcqChoice,
      contrastChoice: saved.contrastChoice,
      spotPickedIndex: saved.spotPickedIndex,
      spotPickedFix: saved.spotPickedFix,
      transformText: saved.transformText,
      clozeSelections: saved.clozeSelections
    };
  }
  return map;
}

function serializeAnsweredMap(
  map: Record<string, StoredAnswerState>
): Record<string, PersistedGrammarAnswer> {
  const out: Record<string, PersistedGrammarAnswer> = {};
  for (const [exerciseId, entry] of Object.entries(map)) {
    out[exerciseId] = {
      exerciseId,
      isCorrect: entry.record.isCorrect,
      userAnswerSummary: entry.record.userAnswerSummary,
      correctAnswerSummary: entry.record.correctAnswerSummary,
      ...(entry.mcqChoice !== undefined ? { mcqChoice: entry.mcqChoice } : {}),
      ...(entry.contrastChoice !== undefined ? { contrastChoice: entry.contrastChoice } : {}),
      ...(entry.spotPickedIndex !== undefined ? { spotPickedIndex: entry.spotPickedIndex } : {}),
      ...(entry.spotPickedFix !== undefined ? { spotPickedFix: entry.spotPickedFix } : {}),
      ...(entry.transformText !== undefined ? { transformText: entry.transformText } : {}),
      ...(entry.clozeSelections !== undefined ? { clozeSelections: entry.clozeSelections } : {}),
      answeredAt: entry.answeredAt
    };
  }
  return out;
}

const QUIZ_TRACK_TONE: Record<GrammarLesson['track'], 'sky' | 'sage' | 'lavender' | 'apricot'> = {
  tenses: 'sky',
  patterns: 'sage',
  expression: 'lavender',
  architecture: 'apricot'
};

export function GrammarQuizEngine({
  mode,
  title,
  subtitle,
  note,
  accentColor,
  items,
  vocabWordsInVault,
  initialAnswers,
  initialIndex,
  resumedCount = 0,
  isPartialRetry = false,
  onProgressChange,
  onRestartFromScratch,
  onAddToVault,
  onQuestionAnswered,
  onComplete,
  onExit
}: GrammarQuizEngineProps) {
  const [answeredMap, setAnsweredMap] = useState<Record<string, StoredAnswerState>>(() =>
    hydrateAnsweredMap(items, initialAnswers)
  );
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const initialHydrated = hydrateAnsweredMap(items, initialAnswers);
    return computeResumeIndex(
      items.map(i => i.exercise.id),
      new Set(Object.keys(initialHydrated)),
      initialIndex
    );
  });
  const [showHint, setShowHint] = useState(false);
  const [showRuleDrawer, setShowRuleDrawer] = useState(false);
  const [showVoiceTutor, setShowVoiceTutor] = useState(false);
  const [showQuestionMap, setShowQuestionMap] = useState(false);
  const [showResumeBanner, setShowResumeBanner] = useState<boolean>(resumedCount > 0);
  const [confirmRestart, setConfirmRestart] = useState(false);

  // Per-question draft inputs (reset when switching questions)
  const [spotSelectedSeg, setSpotSelectedSeg] = useState<number | null>(null);
  const [spotStage, setSpotStage] = useState<'pick-segment' | 'pick-fix'>('pick-segment');
  const [transformInput, setTransformInput] = useState('');
  const [clozeDraft, setClozeDraft] = useState<Record<number, string>>({});
  const [activeClozeBlankId, setActiveClozeBlankId] = useState<number>(1);

  const transformInputRef = useRef<HTMLInputElement | null>(null);

  const currentItem = items[currentIndex];
  const exercise = currentItem?.exercise;
  const lesson = currentItem?.lesson;
  const stored = exercise ? answeredMap[exercise.id] : undefined;
  const isAnswered = Boolean(stored);

  const ruleModule = useMemo(() => {
    if (!lesson || !exercise) return undefined;
    return (
      lesson.modules.find(m => m.id === exercise.ruleRef) || lesson.modules[0]
    );
  }, [lesson, exercise]);

  // Reset transient inputs when moving between questions
  useEffect(() => {
    setShowHint(false);
    setShowRuleDrawer(false);
    setSpotSelectedSeg(null);
    setSpotStage('pick-segment');
    setTransformInput('');
    setClozeDraft({});
    if (exercise?.type === 'context-cloze') {
      setActiveClozeBlankId(exercise.blanks[0]?.id ?? 1);
    }
  }, [currentIndex, exercise?.id, exercise?.type]);

  // Focus transform input automatically when viewing an unanswered transform question
  useEffect(() => {
    if (exercise?.type === 'transform' && !isAnswered) {
      transformInputRef.current?.focus();
    }
  }, [exercise?.id, exercise?.type, isAnswered]);

  const goToIndex = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, nextIndex));
    setCurrentIndex(clamped);
    if (Object.keys(answeredMap).length > 0) {
      onProgressChange?.({
        currentIndex: clamped,
        answers: serializeAnsweredMap(answeredMap)
      });
    }
  };

  const commitAnswer = (
    isCorrect: boolean,
    userAnswerSummary: string,
    extra: Partial<StoredAnswerState>
  ) => {
    if (!currentItem || !exercise || isAnswered) return;

    const correctAnswerSummary = getExerciseCorrectAnswerSummary(exercise);
    const record: QuizRunRecord = {
      exercise,
      lessonTitle: currentItem.lesson.title,
      lessonTurkishTitle: currentItem.lesson.turkishTitle,
      lessonAccentColor: currentItem.lesson.accentColor,
      isCorrect,
      userAnswerSummary,
      correctAnswerSummary
    };

    const nextMap: Record<string, StoredAnswerState> = {
      ...answeredMap,
      [exercise.id]: {
        record,
        answeredAt: new Date().toISOString(),
        ...extra
      }
    };

    setAnsweredMap(nextMap);
    onProgressChange?.({
      currentIndex,
      answers: serializeAnsweredMap(nextMap)
    });

    onQuestionAnswered({
      exercise,
      topic: currentItem.topic,
      isCorrect,
      userAnswerSummary,
      correctAnswerSummary
    });
  };

  // Handlers for all 5 exercise types
  const handleMcqPick = (opt: string, ex: McqExercise) => {
    if (isAnswered) return;
    commitAnswer(opt === ex.correctAnswer, opt, { mcqChoice: opt });
  };

  const handleContrastPick = (opt: string, ex: ContrastExercise) => {
    if (isAnswered) return;
    commitAnswer(opt === ex.correctAnswer, opt, { contrastChoice: opt });
  };

  const handleSpotConfirmSegment = (ex: SpotErrorExercise) => {
    if (isAnswered || spotSelectedSeg === null) return;
    if (spotSelectedSeg === ex.errorIndex) {
      setSpotStage('pick-fix');
    } else {
      commitAnswer(false, `Seçilen parça: "${ex.segments[spotSelectedSeg]}"`, {
        spotPickedIndex: spotSelectedSeg
      });
    }
  };

  const handleSpotPickFix = (fix: string, ex: SpotErrorExercise) => {
    if (isAnswered) return;
    const isCorrect = fix === ex.correctFix;
    commitAnswer(isCorrect, `${ex.segments[ex.errorIndex]} → ${fix}`, {
      spotPickedIndex: ex.errorIndex,
      spotPickedFix: fix
    });
  };

  const handleTransformSubmit = (ex: TransformExercise) => {
    if (isAnswered || !transformInput.trim()) return;
    const isCorrect = evaluateTransformAnswer(transformInput, ex.acceptedAnswers);
    commitAnswer(isCorrect, transformInput.trim(), { transformText: transformInput.trim() });
  };

  const handleClozePick = (blankId: number, option: string, ex: ContextClozeExercise) => {
    if (isAnswered) return;
    const nextDraft = { ...clozeDraft, [blankId]: option };
    setClozeDraft(nextDraft);

    // Auto-advance to next unfilled blank
    const nextUnfilled = ex.blanks.find(b => b.id !== blankId && !nextDraft[b.id]);
    if (nextUnfilled) {
      setActiveClozeBlankId(nextUnfilled.id);
    }
  };

  const handleClozeSubmit = (ex: ContextClozeExercise) => {
    if (isAnswered) return;
    const allFilled = ex.blanks.every(b => Boolean(clozeDraft[b.id]));
    if (!allFilled) return;

    const correctCount = ex.blanks.filter(b => clozeDraft[b.id] === b.correctAnswer).length;
    const isCorrect = correctCount === ex.blanks.length;
    const summary = ex.blanks.map(b => `(${b.id}) ${clozeDraft[b.id]}`).join(' · ');
    commitAnswer(isCorrect, summary, { clozeSelections: clozeDraft });
  };

  const allAnswered = items.every(item => Boolean(answeredMap[item.exercise.id]));

  const handleNextOrFinish = () => {
    if (currentIndex < items.length - 1) {
      goToIndex(currentIndex + 1);
    } else if (allAnswered) {
      const orderedRecords = items.map(item => answeredMap[item.exercise.id].record);
      onComplete(orderedRecords);
    }
  };

  // Keyboard shortcuts (1-4 for options, Enter to submit/continue)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (confirmRestart) {
        if (event.key === 'Escape') {
          event.preventDefault();
          setConfirmRestart(false);
        }
        return;
      }
      if (!exercise) return;
      const target = event.target as HTMLElement | null;
      const isInputFocused =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';

      if (event.key === 'Enter') {
        if (isAnswered) {
          event.preventDefault();
          handleNextOrFinish();
          return;
        }
        if (exercise.type === 'spot-error' && spotStage === 'pick-segment' && spotSelectedSeg !== null) {
          event.preventDefault();
          handleSpotConfirmSegment(exercise);
          return;
        }
        if (exercise.type === 'context-cloze') {
          const allFilled = exercise.blanks.every(b => Boolean(clozeDraft[b.id]));
          if (allFilled) {
            event.preventDefault();
            handleClozeSubmit(exercise);
          }
          return;
        }
        return;
      }

      if (isInputFocused || isAnswered) return;

      const num = Number(event.key);
      if (num >= 1 && num <= 4) {
        const idx = num - 1;
        if (exercise.type === 'mcq' && exercise.options[idx]) {
          event.preventDefault();
          handleMcqPick(exercise.options[idx], exercise);
        } else if (exercise.type === 'contrast' && exercise.options[idx]) {
          event.preventDefault();
          handleContrastPick(exercise.options[idx], exercise);
        } else if (
          exercise.type === 'spot-error' &&
          spotStage === 'pick-fix' &&
          exercise.correctionOptions[idx]
        ) {
          event.preventDefault();
          handleSpotPickFix(exercise.correctionOptions[idx], exercise);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!currentItem || !exercise) {
    return null;
  }

  const answeredEntries = Object.values(answeredMap);
  const answeredCount = answeredEntries.length;
  const correctSoFar = answeredEntries.filter(a => a.record.isCorrect).length;
  const wrongSoFar = answeredCount - correctSoFar;
  const trackTone = QUIZ_TRACK_TONE[lesson.track] || 'sky';

  return (
    <div
      className={`gs-quiz-shell ${showVoiceTutor ? 'with-tutor' : ''}`}
      style={{ '--quiz-accent': accentColor } as React.CSSProperties}
    >
      {/* Unified Centered Editorial Container */}
      <div className="gs-quiz-stage">
        {/* Sleek Borderless Utility Header */}
        <header className="gs-quiz-header">
          <div className="gs-quiz-header-left">
            <button className="gs-back-pill" onClick={onExit}>
              <ArrowLeft size={15} />
              <span>{mode === 'tier' ? 'Derse Dön' : 'Gramer Merkezi'}</span>
            </button>
            <div className="gs-quiz-crumb">
              <strong>{title}</strong>
              <span>{subtitle}</span>
            </div>
          </div>

          <div className="gs-quiz-header-right">
            {ruleModule && (
              <button
                className={`gs-soft-pill gs-tone-sky ${showRuleDrawer ? 'active' : ''}`}
                onClick={() => setShowRuleDrawer(prev => !prev)}
              >
                <BookOpen size={15} />
                <span>Kurala Göz At</span>
              </button>
            )}
            <button
              className={`gs-soft-pill gs-tone-lavender ${showVoiceTutor ? 'active' : ''}`}
              onClick={() => setShowVoiceTutor(prev => !prev)}
            >
              <Headphones size={15} />
              <span>Sesli Öğretmen</span>
            </button>
          </div>
        </header>

        {/* Sleek Single-Line Segmented Progress Strip + Optional Question Map */}
        <div className="gs-quiz-progress-card">
          <div className="gs-progress-meta-row">
            <div className="gs-progress-left">
              <span className="gs-progress-current">
                Soru <strong>{currentIndex + 1}</strong> / {items.length}
              </span>
              {answeredCount > 0 ? (
                <div className="gs-live-tally">
                  <span className="gs-tally-pill good">
                    <Check size={12} /> {correctSoFar}
                  </span>
                  {wrongSoFar > 0 && (
                    <span className="gs-tally-pill bad">
                      <X size={12} /> {wrongSoFar}
                    </span>
                  )}
                  <span className="gs-autosave-pill" title="Cevapların otomatik kaydediliyor">
                    <CloudCheck size={13} /> Kaydedildi
                  </span>
                </div>
              ) : (
                <span className="gs-progress-sub">0/{items.length} cevaplandı</span>
              )}
            </div>

            <div className="gs-progress-right-actions">
              {allAnswered && currentIndex < items.length - 1 && (
                <button
                  type="button"
                  className="gs-quick-finish-pill"
                  onClick={() => {
                    const orderedRecords = items.map(item => answeredMap[item.exercise.id].record);
                    onComplete(orderedRecords);
                  }}
                >
                  <Award size={14} />
                  <span>Sonuçları Gör</span>
                </button>
              )}
              <button
                type="button"
                className={`gs-map-toggle ${showQuestionMap ? 'open' : ''}`}
                onClick={() => setShowQuestionMap(prev => !prev)}
              >
                <LayoutGrid size={14} />
                <span>Soru Haritası</span>
                <ChevronDown size={14} />
              </button>
            </div>
          </div>

          {/* Continuous Clickable Segmented Ribbon (clean for both 9 and 31+ questions!) */}
          <div
            className="gs-seg-ribbon"
            role="navigation"
            aria-label="Soru ilerleme çubuğu"
          >
            {items.map((item, idx) => {
              const ans = answeredMap[item.exercise.id];
              const stateCls = ans
                ? ans.record.isCorrect
                  ? 'correct'
                  : 'wrong'
                : idx === currentIndex
                ? 'current'
                : 'pending';
              return (
                <button
                  key={item.exercise.id}
                  type="button"
                  className={`gs-seg-bar ${stateCls} ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => goToIndex(idx)}
                  title={`Soru ${idx + 1} — ${item.lesson.title}`}
                  aria-label={`Soru ${idx + 1}`}
                />
              );
            })}
          </div>

          {/* Expandable Numbered Question Map */}
          {showQuestionMap && (
            <div className="gs-question-map-drawer">
              {items.map((item, idx) => {
                const ans = answeredMap[item.exercise.id];
                const cls = ans
                  ? ans.record.isCorrect
                    ? 'correct'
                    : 'wrong'
                  : idx === currentIndex
                  ? 'current'
                  : 'pending';
                return (
                  <button
                    key={item.exercise.id}
                    type="button"
                    className={`gs-step-dot ${cls} ${idx === currentIndex ? 'active' : ''}`}
                    onClick={() => {
                      goToIndex(idx);
                      setShowQuestionMap(false);
                    }}
                    title={`Soru ${idx + 1} · ${item.lesson.title}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {showResumeBanner && resumedCount > 0 && (
          <div className="gs-resume-banner" role="status">
            <div className="gs-resume-banner-copy">
              <History size={16} />
              <span>
                <strong>Kaldığın yerden devam ediyorsun.</strong> Önceki çalışmandan{' '}
                <strong>{resumedCount}/{items.length}</strong> soru korundu.
              </span>
            </div>
            <button
              type="button"
              className="gs-icon-close"
              onClick={() => setShowResumeBanner(false)}
              aria-label="Bilgi mesajını kapat"
            >
              <X size={15} />
            </button>
          </div>
        )}

        {note && (
          <div className="gs-mixed-note-banner">
            <Sparkles size={15} />
            <span>
              <strong>Öğretmen Notu:</strong> {note}
            </span>
          </div>
        )}

        {/* Collapsible Rule Reference Drawer */}
        {showRuleDrawer && ruleModule && (
          <div className="gs-rule-drawer">
            <div className="gs-rule-drawer-head">
              <span>
                <BookOpen size={15} /> İlgili Ders Kuralı — {lesson.title}
              </span>
              <button
                className="gs-icon-close"
                onClick={() => setShowRuleDrawer(false)}
                aria-label="Kural çekmecesini kapat"
              >
                <X size={16} />
              </button>
            </div>
            <div className="gs-rule-drawer-body">
              <LessonModuleView module={ruleModule} compact={true} />
            </div>
          </div>
        )}

        {/* Main Split Workspace */}
        <div className="gs-quiz-workspace">
          <div className="gs-quiz-main">
            <article className={`gs-question-card gs-tone-${trackTone}`}>
              {/* Full-Bleed Subdued Pastel Topic Band */}
              {mode !== 'tier' ? (
                <div className={`gs-q-card-band gs-tone-${trackTone}`}>
                  <span className="gs-band-icon">
                    <GrammarIcon name={lesson.iconName} size={18} />
                  </span>
                  <div className="gs-band-copy">
                    <div className="gs-band-title-row">
                      <span className="gs-band-kicker">KONU</span>
                      <strong>{lesson.title}</strong>
                    </div>
                    <span className="gs-band-tr">{lesson.turkishTitle}</span>
                  </div>
                  <div className="gs-band-pills">
                    <span className="gs-band-pill">Kademe {exercise.tier}</span>
                    <span className="gs-band-pill cefr">{exercise.cefr}</span>
                  </div>
                </div>
              ) : (
                <div className={`gs-q-card-band compact gs-tone-${trackTone}`}>
                  <div className="gs-q-meta-left">
                    <span className="gs-band-pill">{EXERCISE_TYPE_LABELS[exercise.type]}</span>
                    <span className="gs-band-pill cefr">{exercise.cefr}</span>
                  </div>
                  {!isAnswered && (
                    <button
                      type="button"
                      className={`gs-hint-btn ${showHint ? 'active' : ''}`}
                      onClick={() => setShowHint(prev => !prev)}
                    >
                      <Lightbulb size={14} />
                      <span>{showHint ? 'İpucunu Gizle' : 'İpucu'}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Airy Card Body */}
              <div className="gs-q-card-inner">
                {mode !== 'tier' && (
                  <div className="gs-q-meta">
                    <div className="gs-q-meta-left">
                      <span className="gs-q-index">
                        Soru {currentIndex + 1} / {items.length}
                      </span>
                      <span className="gs-type-chip">{EXERCISE_TYPE_LABELS[exercise.type]}</span>
                    </div>

                    {!isAnswered && (
                      <button
                        type="button"
                        className={`gs-hint-btn ${showHint ? 'active' : ''}`}
                        onClick={() => setShowHint(prev => !prev)}
                      >
                        <Lightbulb size={14} />
                        <span>{showHint ? 'İpucunu Gizle' : 'İpucu'}</span>
                      </button>
                    )}
                  </div>
                )}

                {showHint && !isAnswered && (
              <div className="gs-hint-box">
                <Lightbulb size={16} />
                <span>{exercise.hint}</span>
              </div>
            )}

            {/* === TYPE 1: MCQ === */}
            {exercise.type === 'mcq' && (
              <McqView
                exercise={exercise}
                stored={stored}
                onPick={opt => handleMcqPick(opt, exercise)}
              />
            )}

            {/* === TYPE 2: CONTRAST === */}
            {exercise.type === 'contrast' && (
              <ContrastView
                exercise={exercise}
                stored={stored}
                onPick={opt => handleContrastPick(opt, exercise)}
              />
            )}

            {/* === TYPE 3: SPOT ERROR === */}
            {exercise.type === 'spot-error' && (
              <SpotErrorView
                exercise={exercise}
                stored={stored}
                selectedSeg={spotSelectedSeg}
                stage={spotStage}
                onSelectSegment={idx => setSpotSelectedSeg(idx)}
                onConfirmSegment={() => handleSpotConfirmSegment(exercise)}
                onPickFix={fix => handleSpotPickFix(fix, exercise)}
              />
            )}

            {/* === TYPE 4: TRANSFORM === */}
            {exercise.type === 'transform' && (
              <TransformView
                exercise={exercise}
                stored={stored}
                inputValue={transformInput}
                inputRef={transformInputRef}
                onChange={setTransformInput}
                onSubmit={() => handleTransformSubmit(exercise)}
              />
            )}

            {/* === TYPE 5: CONTEXT CLOZE === */}
            {exercise.type === 'context-cloze' && (
              <ContextClozeView
                exercise={exercise}
                stored={stored}
                draft={clozeDraft}
                activeBlankId={activeClozeBlankId}
                onFocusBlank={setActiveClozeBlankId}
                onPick={(blankId, opt) => handleClozePick(blankId, opt, exercise)}
                onSubmit={() => handleClozeSubmit(exercise)}
              />
            )}

            {/* === FEEDBACK CARD === */}
            {isAnswered && stored && (
              <div className={`gs-feedback-card ${stored.record.isCorrect ? 'correct' : 'wrong'}`}>
                <div className="gs-feedback-head">
                  <div className="gs-feedback-title">
                    {stored.record.isCorrect ? (
                      <>
                        <CheckCircle2 size={20} />
                        <strong>Doğru!</strong>
                      </>
                    ) : (
                      <>
                        <XCircle size={20} />
                        <strong>Tam Olmadı — Kurala Bakalım</strong>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    className="gs-ask-tutor-btn"
                    onClick={() => setShowVoiceTutor(true)}
                  >
                    <Headphones size={15} />
                    <span>Sesli Öğretmen&apos;e Sor</span>
                  </button>
                </div>

                {!stored.record.isCorrect && (
                  <div className="gs-feedback-correction">
                    <span>Doğru cevap:</span>
                    <strong>{stored.record.correctAnswerSummary}</strong>
                  </div>
                )}

                <p className="gs-feedback-explanation">{exercise.explanation}</p>

                {exercise.vocabSpotlight && (
                  <VocabSpotlightRow
                    spotlight={exercise.vocabSpotlight}
                    lessonTitle={lesson.title}
                    sourceId={`grammar_${currentItem.topic}`}
                    questionIndex={currentIndex + 1}
                    vocabWordsInVault={vocabWordsInVault}
                    onAddToVault={onAddToVault}
                  />
                )}
              </div>
            )}
              </div>
            </article>

            {/* Bottom Navigation Bar */}
            <div className="gs-quiz-nav">
              <button
                type="button"
                className="gs-secondary-btn"
                onClick={() => goToIndex(currentIndex - 1)}
                disabled={currentIndex === 0}
              >
                <ChevronLeft size={16} />
                <span>Önceki</span>
              </button>

              <div className="gs-shortcut-hint">
                {isAnswered
                  ? 'Devam: Enter'
                  : exercise.type === 'mcq' || exercise.type === 'contrast'
                  ? 'Kısayol: 1–4 tuşları'
                  : ''}
              </div>

              {currentIndex < items.length - 1 ? (
                <button
                  type="button"
                  className="gs-accent-btn"
                  onClick={handleNextOrFinish}
                >
                  <span>Sonraki Soru</span>
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  className="gs-finish-btn"
                  onClick={handleNextOrFinish}
                  disabled={!allAnswered}
                  title={allAnswered ? 'Sonuçları gör' : 'Bitirmek için tüm soruları cevapla'}
                >
                  <Award size={16} />
                  <span>{allAnswered ? 'Sonuçları Gör' : `Kalan: ${items.length - answeredCount}`}</span>
                </button>
              )}
            </div>

            {/* Prominent Restart From Scratch Section */}
            {onRestartFromScratch && (answeredCount > 0 || currentIndex > 0 || isPartialRetry) && (
              <div className="gs-restart-card">
                {confirmRestart ? (
                  <div
                    className="gs-restart-confirm"
                    role="alertdialog"
                    aria-label="Testi sıfırdan yeniden başlat"
                  >
                    <div className="gs-restart-confirm-copy">
                      <AlertCircle size={20} />
                      <div>
                        <strong>Testi sıfırdan başlatmak istediğine emin misin?</strong>
                        <p>
                          {isPartialRetry
                            ? 'Yanlış tekrarından çıkıp tüm test 1. sorudan baştan başlayacak.'
                            : `Şimdiye kadar cevapladığın ${answeredCount} soru temizlenecek ve test 1. sorudan sıfırdan başlayacak.`}
                        </p>
                      </div>
                    </div>
                    <div className="gs-restart-confirm-actions">
                      <button
                        type="button"
                        className="gs-restart-confirm-danger"
                        onClick={() => {
                          setConfirmRestart(false);
                          onRestartFromScratch();
                        }}
                      >
                        <RotateCcw size={16} />
                        <span>Evet, Sıfırdan Başlat</span>
                      </button>
                      <button
                        type="button"
                        className="gs-secondary-btn"
                        onClick={() => setConfirmRestart(false)}
                      >
                        Vazgeç
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="gs-restart-big-btn"
                    onClick={() => setConfirmRestart(true)}
                  >
                    <RotateCcw size={19} />
                    <span className="gs-restart-big-text">
                      <strong>Testi Sıfırdan Yeniden Başlat</strong>
                      <small>
                        {isPartialRetry
                          ? 'Tüm soruları baştan, sıfır ilerleme ile başlat'
                          : `Kayıtlı ${answeredCount} cevabı temizle ve 1. sorudan baştan başla`}
                      </small>
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Inline Split-Screen VoiceTutor */}
          {showVoiceTutor && (
            <aside className="gs-tutor-rail">
              <VoiceTutor
                key={exercise.id}
                isOpen={true}
                onClose={() => setShowVoiceTutor(false)}
                mode="question"
                questionText={getExercisePromptSummary(exercise)}
                explanation={exercise.explanation}
                studentAnswer={stored?.record.userAnswerSummary || ''}
                correctAnswer={getExerciseCorrectAnswerSummary(exercise)}
                autoStart={false}
                inline={true}
              />
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   Sub-renderers for each of the 5 Interactive Types
   ===================================================== */

function McqView({
  exercise,
  stored,
  onPick
}: {
  exercise: McqExercise;
  stored?: StoredAnswerState;
  onPick: (opt: string) => void;
}) {
  const parts = exercise.prompt.split('___');
  const answered = Boolean(stored);
  const picked = stored?.mcqChoice;
  const blankClass = !answered
    ? 'empty'
    : picked === exercise.correctAnswer
    ? 'correct'
    : 'wrong';

  return (
    <div className="gs-q-body">
      {exercise.context && <div className="gs-context-tag">{exercise.context}</div>}
      <div className="gs-prompt-sentence">
        {parts[0]}
        <span className={`gs-inline-blank ${blankClass}`}>
          {answered ? picked : '_____'}
        </span>
        {parts.slice(1).join('___')}
      </div>

      <div className="gs-options-grid">
        {exercise.options.map((opt, idx) => {
          const isSelected = picked === opt;
          const isCorrectOpt = opt === exercise.correctAnswer;
          const stateClass = !answered
            ? ''
            : isCorrectOpt
            ? 'correct'
            : isSelected
            ? 'wrong'
            : 'dimmed';

          return (
            <button
              key={idx}
              type="button"
              className={`gs-option-card ${stateClass}`}
              onClick={() => onPick(opt)}
              disabled={answered}
            >
              <span className="gs-opt-key">{String.fromCharCode(65 + idx)}</span>
              <span className="gs-opt-text">{opt}</span>
              {answered && isCorrectOpt && <Check size={18} className="gs-opt-icon" />}
              {answered && isSelected && !isCorrectOpt && <X size={18} className="gs-opt-icon" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ContrastView({
  exercise,
  stored,
  onPick
}: {
  exercise: ContrastExercise;
  stored?: StoredAnswerState;
  onPick: (opt: string) => void;
}) {
  const answered = Boolean(stored);
  const picked = stored?.contrastChoice;

  return (
    <div className="gs-q-body">
      <div className="gs-contrast-question">{exercise.questionTr}</div>

      {exercise.pair && (
        <div className="gs-contrast-pair-grid">
          <div className="gs-pair-card">
            <span className="gs-pair-label">Cümle A</span>
            <p>{exercise.pair.a}</p>
          </div>
          <div className="gs-pair-card">
            <span className="gs-pair-label">Cümle B</span>
            <p>{exercise.pair.b}</p>
          </div>
        </div>
      )}

      <div className="gs-options-stack">
        {exercise.options.map((opt, idx) => {
          const isSelected = picked === opt;
          const isCorrectOpt = opt === exercise.correctAnswer;
          const stateClass = !answered
            ? ''
            : isCorrectOpt
            ? 'correct'
            : isSelected
            ? 'wrong'
            : 'dimmed';

          return (
            <button
              key={idx}
              type="button"
              className={`gs-option-card ${stateClass}`}
              onClick={() => onPick(opt)}
              disabled={answered}
            >
              <span className="gs-opt-key">{idx + 1}</span>
              <span className="gs-opt-text">{opt}</span>
              {answered && isCorrectOpt && <Check size={18} className="gs-opt-icon" />}
              {answered && isSelected && !isCorrectOpt && <X size={18} className="gs-opt-icon" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SpotErrorView({
  exercise,
  stored,
  selectedSeg,
  stage,
  onSelectSegment,
  onConfirmSegment,
  onPickFix
}: {
  exercise: SpotErrorExercise;
  stored?: StoredAnswerState;
  selectedSeg: number | null;
  stage: 'pick-segment' | 'pick-fix';
  onSelectSegment: (idx: number) => void;
  onConfirmSegment: () => void;
  onPickFix: (fix: string) => void;
}) {
  const answered = Boolean(stored);
  const pickedIndex = stored?.spotPickedIndex;
  const pickedFix = stored?.spotPickedFix;

  return (
    <div className="gs-q-body">
      <p className="gs-instruction-line">
        <AlertCircle size={15} />
        <span>
          {exercise.instructionTr ||
            'Cümledeki dilbilgisi hatasını içeren parçaya tıkla, onayla ve doğru halini seç.'}
        </span>
      </p>

      <div className="gs-segments-box">
        {exercise.segments.map((seg, idx) => {
          let segClass = '';
          if (answered) {
            if (idx === exercise.errorIndex) {
              segClass = stored?.record.isCorrect ? 'fixed' : 'actual-error';
            } else if (idx === pickedIndex) {
              segClass = 'wrong-pick';
            }
          } else if (stage === 'pick-fix' && idx === exercise.errorIndex) {
            segClass = 'spotted';
          } else if (selectedSeg === idx) {
            segClass = 'selected';
          }

          return (
            <button
              key={idx}
              type="button"
              className={`gs-segment-chip ${segClass}`}
              disabled={answered || stage === 'pick-fix'}
              onClick={() => onSelectSegment(idx)}
            >
              {answered && idx === exercise.errorIndex ? (
                <>
                  <span className="gs-seg-strike">{seg}</span>
                  <span className="gs-seg-fixed">{exercise.correctFix}</span>
                </>
              ) : (
                seg
              )}
            </button>
          );
        })}
      </div>

      {!answered && stage === 'pick-segment' && (
        <div className="gs-spot-action-row">
          <button
            type="button"
            className="gs-accent-btn"
            disabled={selectedSeg === null}
            onClick={onConfirmSegment}
          >
            <span>Seçili Parçayı Onayla</span>
            <ArrowRight size={15} />
          </button>
        </div>
      )}

      {!answered && stage === 'pick-fix' && (
        <div className="gs-spot-fix-panel">
          <div className="gs-spot-found-banner">
            <Sparkles size={15} />
            <span>
              Hatalı parçayı yakaladın (<strong>&ldquo;{exercise.segments[exercise.errorIndex]}&rdquo;</strong>)! Şimdi doğru halini seç:
            </span>
          </div>
          <div className="gs-options-stack">
            {exercise.correctionOptions.map((fix, idx) => (
              <button
                key={idx}
                type="button"
                className="gs-option-card"
                onClick={() => onPickFix(fix)}
              >
                <span className="gs-opt-key">{idx + 1}</span>
                <span className="gs-opt-text">{fix}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {answered && pickedFix && (
        <div className="gs-options-stack gs-locked-fixes">
          {exercise.correctionOptions.map((fix, idx) => {
            const isCorrectOpt = fix === exercise.correctFix;
            const isSelected = fix === pickedFix;
            const cls = isCorrectOpt ? 'correct' : isSelected ? 'wrong' : 'dimmed';
            return (
              <div key={idx} className={`gs-option-card static ${cls}`}>
                <span className="gs-opt-key">{idx + 1}</span>
                <span className="gs-opt-text">{fix}</span>
                {isCorrectOpt && <Check size={17} className="gs-opt-icon" />}
                {isSelected && !isCorrectOpt && <X size={17} className="gs-opt-icon" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TransformView({
  exercise,
  stored,
  inputValue,
  inputRef,
  onChange,
  onSubmit
}: {
  exercise: TransformExercise;
  stored?: StoredAnswerState;
  inputValue: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onChange: (val: string) => void;
  onSubmit: () => void;
}) {
  const answered = Boolean(stored);
  const displayValue = answered ? stored?.transformText || '' : inputValue;

  return (
    <div className="gs-q-body">
      <div className="gs-transform-source">
        <div className="gs-transform-top">
          <span className="gs-source-label">Verilen Cümle</span>
          <span className="gs-keyword-pill">{exercise.keyword}</span>
        </div>
        <p className="gs-source-sentence">{exercise.sourceSentence}</p>
        <small className="gs-transform-inst">{exercise.instructionTr}</small>
      </div>

      <form
        className="gs-transform-target-box"
        onSubmit={e => {
          e.preventDefault();
          onSubmit();
        }}
      >
        <div className="gs-transform-sentence-row">
          {exercise.targetPrefix && <span>{exercise.targetPrefix}</span>}
          <input
            ref={inputRef}
            type="text"
            className={`gs-transform-input ${
              answered ? (stored?.record.isCorrect ? 'correct' : 'wrong') : ''
            }`}
            value={displayValue}
            onChange={e => onChange(e.target.value)}
            disabled={answered}
            placeholder="cevabını yaz..."
            autoComplete="off"
            spellCheck={false}
          />
          {exercise.targetSuffix && <span>{exercise.targetSuffix}</span>}
        </div>

        {!answered && (
          <div className="gs-transform-actions">
            <button
              type="submit"
              className="gs-accent-btn"
              disabled={!inputValue.trim()}
            >
              <Check size={16} />
              <span>Kontrol Et</span>
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

function ContextClozeView({
  exercise,
  stored,
  draft,
  activeBlankId,
  onFocusBlank,
  onPick,
  onSubmit
}: {
  exercise: ContextClozeExercise;
  stored?: StoredAnswerState;
  draft: Record<number, string>;
  activeBlankId: number;
  onFocusBlank: (id: number) => void;
  onPick: (blankId: number, option: string) => void;
  onSubmit: () => void;
}) {
  const answered = Boolean(stored);
  const selections = answered ? stored?.clozeSelections || {} : draft;
  const activeBlank =
    exercise.blanks.find(b => b.id === activeBlankId) || exercise.blanks[0];
  const allFilled = exercise.blanks.every(b => Boolean(selections[b.id]));
  const correctBlanksCount = answered
    ? exercise.blanks.filter(b => selections[b.id] === b.correctAnswer).length
    : 0;

  return (
    <div className="gs-q-body">
      <div className="gs-cloze-head">
        <h4>{exercise.titleTr}</h4>
        {answered ? (
          <span className={`gs-cloze-score-pill ${correctBlanksCount === exercise.blanks.length ? 'perfect' : 'partial'}`}>
            {correctBlanksCount}/{exercise.blanks.length} boşluk doğru
          </span>
        ) : (
          <span className="gs-cloze-guide">
            Boşluklara tıkla ve bağlama en uygun seçeneği yerleştir.
          </span>
        )}
      </div>

      <div className="gs-cloze-passage">
        {exercise.passageParts.map((part, idx) => {
          const blank = exercise.blanks[idx];
          if (!blank) {
            return <span key={idx}>{part}</span>;
          }
          const chosen = selections[blank.id];
          const isCorrectBlank = chosen === blank.correctAnswer;
          const blankState = answered
            ? isCorrectBlank
              ? 'correct'
              : 'wrong'
            : activeBlank?.id === blank.id
            ? 'active'
            : chosen
            ? 'filled'
            : 'empty';

          return (
            <span key={idx}>
              {part}
              <button
                type="button"
                className={`gs-cloze-blank ${blankState}`}
                onClick={() => onFocusBlank(blank.id)}
              >
                <span className="gs-cloze-num">({blank.id})</span>
                <span>{chosen || '___'}</span>
                {answered && !isCorrectBlank && (
                  <span className="gs-cloze-fix">→ {blank.correctAnswer}</span>
                )}
              </button>
            </span>
          );
        })}
      </div>

      {!answered && activeBlank && (
        <div className="gs-cloze-picker">
          <div className="gs-cloze-picker-label">
            Boşluk ({activeBlank.id}) için seçim yap:
          </div>
          <div className="gs-cloze-options">
            {activeBlank.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                className={`gs-cloze-opt ${selections[activeBlank.id] === opt ? 'selected' : ''}`}
                onClick={() => onPick(activeBlank.id, opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="gs-cloze-submit-row">
            <button
              type="button"
              className="gs-accent-btn"
              disabled={!allFilled}
              onClick={onSubmit}
            >
              <Check size={16} />
              <span>Paragrafı Kontrol Et</span>
            </button>
          </div>
        </div>
      )}

      {answered && (
        <div className="gs-cloze-notes">
          {exercise.blanks.map(blank => {
            const ok = selections[blank.id] === blank.correctAnswer;
            return (
              <div key={blank.id} className={`gs-cloze-note-row ${ok ? 'correct' : 'wrong'}`}>
                <span className="gs-cloze-note-badge">
                  ({blank.id}) {blank.correctAnswer}
                </span>
                <span>{blank.noteTr}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function VocabSpotlightRow({
  spotlight,
  lessonTitle,
  sourceId,
  questionIndex,
  vocabWordsInVault,
  onAddToVault
}: {
  spotlight: NonNullable<GrammarExercise['vocabSpotlight']>;
  lessonTitle: string;
  sourceId: string;
  questionIndex: number;
  vocabWordsInVault: Set<string>;
  onAddToVault: (word: string, context: string, sourceId: string, questionId: number) => void;
}) {
  const isSaved = vocabWordsInVault.has(spotlight.word.toLowerCase());
  return (
    <div className="gs-vocab-spotlight">
      <div className="gs-spotlight-info">
        <span className="gs-spotlight-kicker">Kelime Spotu</span>
        <strong>{spotlight.word}</strong>
        <span className="gs-spotlight-sep">—</span>
        <span>{spotlight.meaningTr}</span>
      </div>
      <button
        type="button"
        className={`gs-vault-btn ${isSaved ? 'saved' : ''}`}
        disabled={isSaved}
        onClick={() =>
          !isSaved &&
          onAddToVault(
            spotlight.word,
            spotlight.example || `${lessonTitle} — ${spotlight.meaningTr}`,
            sourceId,
            questionIndex
          )
        }
      >
        {isSaved ? (
          <>
            <BookmarkCheck size={14} /> Kasada
          </>
        ) : (
          <>
            <BookmarkPlus size={14} /> Kelime Kasasına Ekle
          </>
        )}
      </button>
    </div>
  );
}
