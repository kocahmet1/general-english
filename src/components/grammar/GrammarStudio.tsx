import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { grammarLessons } from '../../data/grammar';
import { newActivityId, saveActivity } from '../../services/activityLogService';
import {
  collectUnresolvedMistakes,
  computeGrammarStudioStats,
  getExercisePromptSummary,
  getRecommendedNextStep,
  hydrateGrammarFromCloud,
  loadLocalGrammarProgress,
  loadLocalPracticeDates,
  markQuickCheckCompleted,
  recordMistakeDrillResults,
  recordQuestionToPerformanceTracker,
  resetAllGrammarProgress,
  saveTierAttempt
} from '../../services/grammarLessonService';
import {
  GrammarExercise,
  GrammarQuestionSubmission,
  GrammarStudioStats,
  GrammarTopic,
  TopicProgress
} from '../../types/grammarLesson';
import '../../grammar-studio.css';
import { GrammarHub } from './GrammarHub';
import { GrammarLessonReader } from './GrammarLessonReader';
import { GrammarQuizEngine, QuizQueueItem } from './GrammarQuizEngine';
import { GrammarResultsView, QuizRunRecord } from './GrammarResultsView';

interface GrammarStudioProps {
  isLoggedIn: boolean;
  vocabWordsInVault: string[];
  onAddToVault: (word: string, context: string, sourceId: string, questionId: number) => void;
  onPerformanceUpdated?: () => void;
  onBackHome: () => void;
}

type StudioView =
  | { kind: 'hub' }
  | { kind: 'lesson'; topic: GrammarTopic }
  | {
      kind: 'quiz';
      mode: 'tier' | 'mistake-drill';
      topic?: GrammarTopic;
      tier?: 1 | 2 | 3;
      items: QuizQueueItem[];
      title: string;
      subtitle: string;
      accentColor: string;
      runId: number;
    }
  | {
      kind: 'results';
      mode: 'tier' | 'mistake-drill';
      topic?: GrammarTopic;
      tier?: 1 | 2 | 3;
      records: QuizRunRecord[];
    };

export function GrammarStudio({
  isLoggedIn,
  vocabWordsInVault,
  onAddToVault,
  onPerformanceUpdated,
  onBackHome
}: GrammarStudioProps) {
  const [view, setView] = useState<StudioView>({ kind: 'hub' });
  const [progressMap, setProgressMap] = useState<Record<string, TopicProgress>>(() =>
    loadLocalGrammarProgress()
  );
  const [practiceDates, setPracticeDates] = useState<string[]>(() =>
    loadLocalPracticeDates()
  );
  const quizStartedAtRef = useRef<Date>(new Date());

  const [stats, setStats] = useState<GrammarStudioStats>(() =>
    computeGrammarStudioStats(
      grammarLessons,
      loadLocalGrammarProgress(),
      loadLocalPracticeDates()
    )
  );

  // Hydrate from Firebase whenever login state changes
  useEffect(() => {
    let active = true;
    hydrateGrammarFromCloud(grammarLessons, isLoggedIn).then(result => {
      if (!active) return;
      setProgressMap(result.progressMap);
      setPracticeDates(result.practiceDates);
      setStats(result.stats);
    });
    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  // Scroll to top smoothly on major view transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view.kind, view.kind === 'lesson' ? view.topic : null]);

  const vocabVaultSet = useMemo(
    () => new Set(vocabWordsInVault.map(w => w.toLowerCase())),
    [vocabWordsInVault]
  );

  const recommendation = useMemo(
    () => getRecommendedNextStep(grammarLessons, progressMap),
    [progressMap]
  );

  const openLesson = useCallback((topic: GrammarTopic) => {
    setView({ kind: 'lesson', topic });
  }, []);

  const startTierQuiz = useCallback(
    (topic: GrammarTopic, tier: 1 | 2 | 3, customExercises?: GrammarExercise[]) => {
      const lesson = grammarLessons.find(l => l.topic === topic);
      if (!lesson) return;
      const quizTier = lesson.quizzes.find(q => q.tier === tier);
      if (!quizTier) return;

      const list = customExercises || quizTier.exercises;
      const items: QuizQueueItem[] = list.map(exercise => ({
        topic,
        lesson,
        exercise
      }));

      quizStartedAtRef.current = new Date();
      setView({
        kind: 'quiz',
        mode: 'tier',
        topic,
        tier,
        items,
        title: `${lesson.title} — Kademe ${tier}`,
        subtitle: customExercises
          ? `Yanlışların Tekrarı (${list.length} soru)`
          : `${quizTier.title.replace(/^Kademe \d:\s*/, '')} · ${quizTier.cefr}`,
        accentColor: lesson.accentColor,
        runId: Date.now()
      });
    },
    []
  );

  const startMistakeDrill = useCallback(
    (specificExercises?: Array<{ topic: GrammarTopic; exercise: GrammarExercise }>) => {
      let items: QuizQueueItem[] = [];

      if (specificExercises && specificExercises.length > 0) {
        items = specificExercises
          .map(entry => {
            const lesson = grammarLessons.find(l => l.topic === entry.topic);
            return lesson
              ? { topic: entry.topic, lesson, exercise: entry.exercise }
              : null;
          })
          .filter((x): x is QuizQueueItem => Boolean(x));
      } else {
        const unresolved = collectUnresolvedMistakes(grammarLessons, progressMap).slice(0, 15);
        items = unresolved
          .map(entry => {
            const lesson = grammarLessons.find(l => l.topic === entry.topic);
            return lesson
              ? { topic: entry.topic, lesson, exercise: entry.exercise }
              : null;
          })
          .filter((x): x is QuizQueueItem => Boolean(x));
      }

      if (items.length === 0) return;

      quizStartedAtRef.current = new Date();
      setView({
        kind: 'quiz',
        mode: 'mistake-drill',
        items,
        title: 'Hata Tekrarı',
        subtitle: `Yanlış yapılan ${items.length} soruyu temizle`,
        accentColor: '#f85149',
        runId: Date.now()
      });
    },
    [progressMap]
  );

  const handleQuestionAnswered = useCallback(
    async (submission: GrammarQuestionSubmission) => {
      await recordQuestionToPerformanceTracker(submission, isLoggedIn);
      onPerformanceUpdated?.();
    },
    [isLoggedIn, onPerformanceUpdated]
  );

  const handleQuickCheckDone = useCallback(
    async (topic: GrammarTopic, quickCheckId: string) => {
      const updated = await markQuickCheckCompleted(
        grammarLessons,
        topic,
        quickCheckId,
        isLoggedIn
      );
      setProgressMap(updated.progressMap);
      setPracticeDates(updated.practiceDates);
      setStats(updated.stats);
    },
    [isLoggedIn]
  );

  const handleQuizComplete = useCallback(
    async (records: QuizRunRecord[]) => {
      if (view.kind !== 'quiz') return;

      if (view.mode === 'tier' && view.topic && view.tier) {
        const resultsMap: Record<string, boolean> = {};
        for (const rec of records) {
          resultsMap[rec.exercise.id] = rec.isCorrect;
        }
        const updated = await saveTierAttempt(
          grammarLessons,
          view.topic,
          view.tier,
          resultsMap,
          isLoggedIn
        );
        setProgressMap(updated.progressMap);
        setPracticeDates(updated.practiceDates);
        setStats(updated.stats);

        if (isLoggedIn) {
          const correctCount = records.filter(r => r.isCorrect).length;
          const totalQuestions = records.length;
          const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
          const endedAt = new Date();
          const durationSeconds = Math.max(
            1,
            Math.round((endedAt.getTime() - quizStartedAtRef.current.getTime()) / 1000)
          );
          void saveActivity({
            id: newActivityId(),
            type: 'grammar',
            title: view.title,
            subtitle: view.subtitle,
            itemId: `${view.topic}-t${view.tier}`,
            status: 'completed',
            startedAt: quizStartedAtRef.current,
            endedAt,
            durationSeconds,
            totalQuestions,
            answeredCount: totalQuestions,
            correctCount,
            scorePercent,
            questions: records.map(r => ({
              prompt: getExercisePromptSummary(r.exercise),
              given: r.userAnswerSummary,
              expected: r.correctAnswerSummary,
              isCorrect: r.isCorrect,
              tag: r.lessonTitle
            }))
          });
        }

        setView({
          kind: 'results',
          mode: 'tier',
          topic: view.topic,
          tier: view.tier,
          records
        });
      } else {
        const drillUpdates = records.map(rec => {
          const item = view.items.find(i => i.exercise.id === rec.exercise.id);
          return {
            topic: item?.topic || GrammarTopic.PresentTenses,
            exerciseId: rec.exercise.id,
            isCorrect: rec.isCorrect
          };
        });
        const updated = await recordMistakeDrillResults(
          grammarLessons,
          drillUpdates,
          isLoggedIn
        );
        setProgressMap(updated.progressMap);
        setPracticeDates(updated.practiceDates);
        setStats(updated.stats);
        setView({
          kind: 'results',
          mode: 'mistake-drill',
          records
        });
      }
    },
    [view, isLoggedIn]
  );

  const handleResetProgress = useCallback(async () => {
    if (
      !confirm(
        'Tüm gramer ilerlemeni, kademe skorlarını ve hata tekrar kuyruğunu sıfırlamak istediğine emin misin?'
      )
    ) {
      return;
    }
    const cleared = await resetAllGrammarProgress(grammarLessons, isLoggedIn);
    setProgressMap(cleared.progressMap);
    setPracticeDates(cleared.practiceDates);
    setStats(cleared.stats);
  }, [isLoggedIn]);

  // Keep practiceDates referenced cleanly for strict TS checks
  void practiceDates;

  return (
    <div className="grammar-studio-page">
      {view.kind === 'hub' && (
        <GrammarHub
          lessons={grammarLessons}
          progressMap={progressMap}
          stats={stats}
          recommendation={recommendation}
          onSelectLesson={openLesson}
          onQuickStartQuiz={(topic, tier) => startTierQuiz(topic, tier)}
          onStartMistakeDrill={() => startMistakeDrill()}
          onResetProgress={handleResetProgress}
          onBackHome={onBackHome}
        />
      )}

      {view.kind === 'lesson' && (() => {
        const lesson = grammarLessons.find(l => l.topic === view.topic);
        if (!lesson) return null;
        return (
          <GrammarLessonReader
            lesson={lesson}
            progress={progressMap[lesson.topic]}
            vocabWordsInVault={vocabVaultSet}
            onAddToVault={onAddToVault}
            onQuickCheckDone={checkId => handleQuickCheckDone(lesson.topic, checkId)}
            onStartQuiz={tier => startTierQuiz(lesson.topic, tier)}
            onBackToHub={() => setView({ kind: 'hub' })}
          />
        );
      })()}

      {view.kind === 'quiz' && (
        <GrammarQuizEngine
          key={view.runId}
          mode={view.mode}
          title={view.title}
          subtitle={view.subtitle}
          accentColor={view.accentColor}
          items={view.items}
          vocabWordsInVault={vocabVaultSet}
          onAddToVault={onAddToVault}
          onQuestionAnswered={handleQuestionAnswered}
          onComplete={handleQuizComplete}
          onExit={() =>
            view.mode === 'tier' && view.topic
              ? setView({ kind: 'lesson', topic: view.topic })
              : setView({ kind: 'hub' })
          }
        />
      )}

      {view.kind === 'results' && (() => {
        const lesson = view.topic
          ? grammarLessons.find(l => l.topic === view.topic)
          : undefined;
        const nextTier =
          view.mode === 'tier' && view.tier && view.tier < 3
            ? ((view.tier + 1) as 1 | 2 | 3)
            : undefined;

        return (
          <GrammarResultsView
            mode={view.mode}
            lesson={lesson}
            tier={view.tier}
            records={view.records}
            currentStreak={stats.currentStreak}
            onRetryAll={() => {
              if (view.mode === 'tier' && view.topic && view.tier) {
                startTierQuiz(view.topic, view.tier);
              } else {
                startMistakeDrill();
              }
            }}
            onRetryMistakes={wrongExercises => {
              if (view.mode === 'tier' && view.topic && view.tier) {
                startTierQuiz(view.topic, view.tier, wrongExercises);
              } else {
                const mapped = wrongExercises.map(ex => {
                  const foundLesson = grammarLessons.find(l =>
                    l.quizzes.some(q => q.exercises.some(e => e.id === ex.id))
                  );
                  return {
                    topic: foundLesson?.topic || GrammarTopic.PresentTenses,
                    exercise: ex
                  };
                });
                startMistakeDrill(mapped);
              }
            }}
            onNextTier={
              nextTier && view.topic
                ? () => startTierQuiz(view.topic!, nextTier)
                : undefined
            }
            onBackToLesson={
              view.topic ? () => setView({ kind: 'lesson', topic: view.topic! }) : undefined
            }
            onBackToHub={() => setView({ kind: 'hub' })}
          />
        );
      })()}
    </div>
  );
}
