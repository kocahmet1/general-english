import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { grammarLessons } from '../../data/grammar';
import { newActivityId, saveActivity } from '../../services/activityLogService';
import { ActivityTimer } from '../../services/activityTimer';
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
  buildGrammarMistakeDrillSessionKey,
  buildGrammarTierSessionKey,
  createAttemptId,
  getLocalGrammarQuizSession,
  grammarSessionsEqual,
  hydrateGrammarQuizSession,
  listAllGrammarQuizSessions,
  listLocalGrammarSessions,
  PersistedGrammarQuizSession,
  reconcileGrammarSessions,
  saveGrammarQuizSession
} from '../../services/quizProgressService';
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
import {
  GrammarQuizEngine,
  GrammarQuizProgressSnapshot,
  QuizQueueItem
} from './GrammarQuizEngine';
import { GrammarResultsView, QuizRunRecord } from './GrammarResultsView';

interface GrammarStudioProps {
  isLoggedIn: boolean;
  userId?: string | null;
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
      sessionKey: string;
      topic?: GrammarTopic;
      tier?: 1 | 2 | 3;
      items: QuizQueueItem[];
      fullItems: QuizQueueItem[];
      isPartialRetry: boolean;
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

function resolveExercisesByIds(exerciseIds: string[]): QuizQueueItem[] {
  const byId = new Map<string, QuizQueueItem>();
  for (const lesson of grammarLessons) {
    for (const quiz of lesson.quizzes) {
      for (const exercise of quiz.exercises) {
        byId.set(exercise.id, { topic: lesson.topic, lesson, exercise });
      }
    }
  }
  return exerciseIds
    .map(id => byId.get(id))
    .filter((entry): entry is QuizQueueItem => Boolean(entry));
}

function filterUnfinishedSessions(
  sessions: PersistedGrammarQuizSession[]
): PersistedGrammarQuizSession[] {
  return sessions.filter(s => !s.completed && Object.keys(s.answers).length > 0);
}

export function GrammarStudio({
  isLoggedIn,
  userId = null,
  vocabWordsInVault,
  onAddToVault,
  onPerformanceUpdated,
  onBackHome
}: GrammarStudioProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [view, setView] = useState<StudioView>({ kind: 'hub' });
  const [progressMap, setProgressMap] = useState<Record<string, TopicProgress>>(() =>
    loadLocalGrammarProgress()
  );
  const [practiceDates, setPracticeDates] = useState<string[]>(() =>
    loadLocalPracticeDates()
  );
  const [stats, setStats] = useState<GrammarStudioStats>(() =>
    computeGrammarStudioStats(
      grammarLessons,
      loadLocalGrammarProgress(),
      loadLocalPracticeDates()
    )
  );
  const [unfinishedSessions, setUnfinishedSessions] = useState<PersistedGrammarQuizSession[]>(() =>
    filterUnfinishedSessions(listLocalGrammarSessions(userId))
  );

  // Active in-progress quiz session state
  const [activeQuizSession, setActiveQuizSession] =
    useState<PersistedGrammarQuizSession | null>(null);
  const [activeResumedCount, setActiveResumedCount] = useState<number>(0);
  const activeQuizSessionRef = useRef<PersistedGrammarQuizSession | null>(null);
  activeQuizSessionRef.current = activeQuizSession;

  const visitTimerRef = useRef<ActivityTimer | null>(null);
  const baseAccumulatedRef = useRef<number>(0);
  const loggedAnswerCountRef = useRef<number>(0);
  const initialUrlHydratedRef = useRef<boolean>(false);

  const resetVisitTimer = useCallback((baseSeconds: number) => {
    visitTimerRef.current?.dispose();
    visitTimerRef.current = new ActivityTimer();
    baseAccumulatedRef.current = baseSeconds;
  }, []);

  useEffect(() => {
    return () => {
      visitTimerRef.current?.dispose();
      visitTimerRef.current = null;
    };
  }, []);

  const refreshUnfinishedSessions = useCallback(async () => {
    const all = await listAllGrammarQuizSessions(userId);
    setUnfinishedSessions(filterUnfinishedSessions(all));
  }, [userId]);

  // Hydrate grammar stats & unfinished sessions from Firebase whenever login state changes
  useEffect(() => {
    let active = true;
    hydrateGrammarFromCloud(grammarLessons, isLoggedIn).then(result => {
      if (!active) return;
      setProgressMap(result.progressMap);
      setPracticeDates(result.practiceDates);
      setStats(result.stats);
    });
    listAllGrammarQuizSessions(userId).then(all => {
      if (!active) return;
      setUnfinishedSessions(filterUnfinishedSessions(all));
    });
    return () => {
      active = false;
    };
  }, [isLoggedIn, userId]);

  // Reconcile currently open quiz session with cloud when entering quiz or signing in
  const activeQuizKey = view.kind === 'quiz' ? view.sessionKey : null;
  useEffect(() => {
    if (!activeQuizKey || !userId) return;
    let alive = true;
    hydrateGrammarQuizSession(activeQuizKey, userId).then(cloudOrMerged => {
      if (!alive || !cloudOrMerged) return;
      if (cloudOrMerged.completed) return; // Completed tier runs are already saved in TopicProgress
      const reconciled = reconcileGrammarSessions(activeQuizSessionRef.current, cloudOrMerged);
      if (
        reconciled &&
        !reconciled.completed &&
        !grammarSessionsEqual(reconciled, activeQuizSessionRef.current)
      ) {
        activeQuizSessionRef.current = reconciled;
        setActiveQuizSession(reconciled);
        setActiveResumedCount(Object.keys(reconciled.answers).length);
        baseAccumulatedRef.current = reconciled.accumulatedDurationSeconds || 0;
        loggedAnswerCountRef.current = Object.keys(reconciled.answers).length;
        setView(prev => (prev.kind === 'quiz' ? { ...prev, runId: Date.now() } : prev));
      }
    });
    return () => {
      alive = false;
    };
  }, [activeQuizKey, userId]);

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

  const openHub = useCallback(() => {
    setSearchParams({}, { replace: true });
    setActiveQuizSession(null);
    setActiveResumedCount(0);
    setView({ kind: 'hub' });
    void refreshUnfinishedSessions();
  }, [setSearchParams, refreshUnfinishedSessions]);

  const openLesson = useCallback(
    (topic: GrammarTopic) => {
      setSearchParams({ topic }, { replace: true });
      setActiveQuizSession(null);
      setActiveResumedCount(0);
      setView({ kind: 'lesson', topic });
      void refreshUnfinishedSessions();
    },
    [setSearchParams, refreshUnfinishedSessions]
  );

  const startTierQuiz = useCallback(
    (
      topic: GrammarTopic,
      tier: 1 | 2 | 3,
      customExercises?: GrammarExercise[],
      forceFresh: boolean = false
    ) => {
      const lesson = grammarLessons.find(l => l.topic === topic);
      if (!lesson) return;
      const quizTier = lesson.quizzes.find(q => q.tier === tier);
      if (!quizTier) return;

      const sessionKey = buildGrammarTierSessionKey(topic, tier);
      const fullItems: QuizQueueItem[] = quizTier.exercises.map(exercise => ({
        topic,
        lesson,
        exercise
      }));

      let items: QuizQueueItem[] = (customExercises || quizTier.exercises).map(exercise => ({
        topic,
        lesson,
        exercise
      }));
      let isPartialRetry = Boolean(customExercises);
      let restored: PersistedGrammarQuizSession | null = null;

      if (!forceFresh && !customExercises) {
        const { session: saved } = getLocalGrammarQuizSession(sessionKey, userId);
        if (saved && !saved.completed && Object.keys(saved.answers).length > 0) {
          restored = saved;
          if (saved.mode === 'mistakes' && saved.exerciseIds.length > 0) {
            const resolved = resolveExercisesByIds(saved.exerciseIds);
            if (resolved.length > 0) {
              items = resolved;
              isPartialRetry = true;
            }
          }
        }
      }

      if (forceFresh || customExercises) {
        const nowIso = new Date().toISOString();
        const fresh: PersistedGrammarQuizSession = {
          version: 1,
          kind: 'tier',
          sessionKey,
          attemptId: createAttemptId(),
          activityId: newActivityId(),
          title: `${lesson.title} — Kademe ${tier}`,
          topic,
          tier,
          mode: customExercises ? 'mistakes' : 'full',
          exerciseIds: items.map(i => i.exercise.id),
          currentIndex: 0,
          answers: {},
          completed: false,
          startedAt: nowIso,
          updatedAt: nowIso,
          accumulatedDurationSeconds: 0
        };
        restored = fresh;
        // Write reset tombstone if forcing fresh restart (so cloud reflects the restart)
        if (forceFresh) {
          void saveGrammarQuizSession(fresh, userId);
        }
      }

      activeQuizSessionRef.current = restored;
      setActiveQuizSession(restored);
      const restoredCount = restored ? Object.keys(restored.answers).length : 0;
      setActiveResumedCount(restoredCount);
      loggedAnswerCountRef.current = restoredCount;
      resetVisitTimer(restored?.accumulatedDurationSeconds ?? 0);

      setSearchParams({ topic, tier: String(tier) }, { replace: true });
      setView({
        kind: 'quiz',
        mode: 'tier',
        sessionKey,
        topic,
        tier,
        items,
        fullItems,
        isPartialRetry,
        title: `${lesson.title} — Kademe ${tier}`,
        subtitle: isPartialRetry
          ? `Yanlışların Tekrarı (${items.length} soru)`
          : `${quizTier.title.replace(/^Kademe \d:\s*/, '')} · ${quizTier.cefr}`,
        accentColor: lesson.accentColor,
        runId: Date.now()
      });
    },
    [userId, resetVisitTimer, setSearchParams]
  );

  const startMistakeDrill = useCallback(
    (
      specificExercises?: Array<{ topic: GrammarTopic; exercise: GrammarExercise }>,
      forceFresh: boolean = false
    ) => {
      const sessionKey = buildGrammarMistakeDrillSessionKey();
      let items: QuizQueueItem[] = [];
      let restored: PersistedGrammarQuizSession | null = null;

      if (!forceFresh && (!specificExercises || specificExercises.length === 0)) {
        const { session: saved } = getLocalGrammarQuizSession(sessionKey, userId);
        if (saved && !saved.completed && Object.keys(saved.answers).length > 0 && saved.exerciseIds.length > 0) {
          const resolved = resolveExercisesByIds(saved.exerciseIds);
          if (resolved.length > 0) {
            items = resolved;
            restored = saved;
          }
        }
      }

      if (items.length === 0) {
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
      }

      if (items.length === 0) return;

      if (forceFresh) {
        const nowIso = new Date().toISOString();
        const fresh: PersistedGrammarQuizSession = {
          version: 1,
          kind: 'mistake-drill',
          sessionKey,
          attemptId: createAttemptId(),
          activityId: newActivityId(),
          title: 'Hata Tekrarı',
          mode: 'full',
          exerciseIds: items.map(i => i.exercise.id),
          currentIndex: 0,
          answers: {},
          completed: false,
          startedAt: nowIso,
          updatedAt: nowIso,
          accumulatedDurationSeconds: 0
        };
        restored = fresh;
        void saveGrammarQuizSession(fresh, userId);
      }

      activeQuizSessionRef.current = restored;
      setActiveQuizSession(restored);
      const restoredCount = restored ? Object.keys(restored.answers).length : 0;
      setActiveResumedCount(restoredCount);
      loggedAnswerCountRef.current = restoredCount;
      resetVisitTimer(restored?.accumulatedDurationSeconds ?? 0);

      setSearchParams({ drill: '1' }, { replace: true });
      setView({
        kind: 'quiz',
        mode: 'mistake-drill',
        sessionKey,
        items,
        fullItems: items,
        isPartialRetry: false,
        title: 'Hata Tekrarı',
        subtitle: `Yanlış yapılan ${items.length} soruyu temizle`,
        accentColor: '#f85149',
        runId: Date.now()
      });
    },
    [progressMap, userId, resetVisitTimer, setSearchParams]
  );

  // Restore view from URL query params on initial mount (so refreshing mid-quiz resumes directly!)
  useEffect(() => {
    if (initialUrlHydratedRef.current) return;
    initialUrlHydratedRef.current = true;

    const topicParam = searchParams.get('topic') as GrammarTopic | null;
    const tierParam = Number(searchParams.get('tier'));
    const drillParam = searchParams.get('drill');

    if (drillParam === '1') {
      startMistakeDrill();
      return;
    }

    if (topicParam && grammarLessons.some(l => l.topic === topicParam)) {
      if (tierParam === 1 || tierParam === 2 || tierParam === 3) {
        startTierQuiz(topicParam, tierParam);
      } else {
        setView({ kind: 'lesson', topic: topicParam });
      }
    }
  }, [searchParams, startTierQuiz, startMistakeDrill]);

  const handleQuestionAnswered = useCallback(
    async (submission: GrammarQuestionSubmission) => {
      await recordQuestionToPerformanceTracker(submission, isLoggedIn);
      onPerformanceUpdated?.();
    },
    [isLoggedIn, onPerformanceUpdated]
  );

  const handleQuizProgressChange = useCallback(
    (snapshot: GrammarQuizProgressSnapshot) => {
      if (view.kind !== 'quiz') return;
      const nowIso = new Date().toISOString();
      const prev = activeQuizSessionRef.current;
      const totalDuration =
        baseAccumulatedRef.current + (visitTimerRef.current?.seconds() ?? 0);

      const nextSession: PersistedGrammarQuizSession = {
        version: 1,
        kind: view.mode === 'tier' ? 'tier' : 'mistake-drill',
        sessionKey: view.sessionKey,
        attemptId: prev?.attemptId || createAttemptId(),
        activityId: prev?.activityId || newActivityId(),
        title: view.title,
        ...(view.topic ? { topic: view.topic } : {}),
        ...(view.tier ? { tier: view.tier } : {}),
        mode: view.isPartialRetry ? 'mistakes' : 'full',
        exerciseIds: view.items.map(i => i.exercise.id),
        currentIndex: snapshot.currentIndex,
        answers: snapshot.answers,
        completed: false,
        startedAt: prev?.startedAt || nowIso,
        updatedAt: nowIso,
        accumulatedDurationSeconds: totalDuration
      };

      activeQuizSessionRef.current = nextSession;
      setActiveQuizSession(nextSession);
      void saveGrammarQuizSession(nextSession, userId);

      // Update live in-progress activity log for signed-in tier quizzes
      const answeredCount = Object.keys(snapshot.answers).length;
      if (
        isLoggedIn &&
        view.mode === 'tier' &&
        view.topic &&
        view.tier &&
        answeredCount > loggedAnswerCountRef.current
      ) {
        loggedAnswerCountRef.current = answeredCount;
        const answeredItems = view.items.filter(i => Boolean(snapshot.answers[i.exercise.id]));
        const correctCount = answeredItems.filter(
          i => snapshot.answers[i.exercise.id]?.isCorrect
        ).length;
        const scorePercent =
          answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

        void saveActivity({
          id: nextSession.activityId || newActivityId(),
          type: 'grammar',
          title: view.title,
          subtitle: view.subtitle,
          itemId: `${view.topic}-t${view.tier}`,
          status: 'in_progress',
          startedAt: new Date(nextSession.startedAt),
          endedAt: new Date(),
          durationSeconds: Math.max(1, totalDuration),
          totalQuestions: view.items.length,
          answeredCount,
          correctCount,
          scorePercent,
          questions: answeredItems.map(item => {
            const ans = snapshot.answers[item.exercise.id];
            return {
              prompt: getExercisePromptSummary(item.exercise),
              given: ans.userAnswerSummary,
              expected: ans.correctAnswerSummary,
              isCorrect: ans.isCorrect,
              tag: item.lesson.title
            };
          })
        });
      }
    },
    [view, userId, isLoggedIn]
  );

  const handleRestartCurrentQuiz = useCallback(() => {
    if (view.kind !== 'quiz') return;
    if (view.mode === 'tier' && view.topic && view.tier) {
      startTierQuiz(view.topic, view.tier, undefined, true);
    } else {
      startMistakeDrill(undefined, true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, startTierQuiz, startMistakeDrill]);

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

      const nowIso = new Date().toISOString();
      const prev = activeQuizSessionRef.current;
      const totalDuration = Math.max(
        1,
        baseAccumulatedRef.current + (visitTimerRef.current?.seconds() ?? 0)
      );

      // Mark persisted draft as completed so it no longer shows up as unfinished
      const completedAnswers = { ...(prev?.answers || {}) };
      for (const rec of records) {
        if (!completedAnswers[rec.exercise.id]) {
          completedAnswers[rec.exercise.id] = {
            exerciseId: rec.exercise.id,
            isCorrect: rec.isCorrect,
            userAnswerSummary: rec.userAnswerSummary,
            correctAnswerSummary: rec.correctAnswerSummary,
            answeredAt: nowIso
          };
        }
      }
      const completedSession: PersistedGrammarQuizSession = {
        version: 1,
        kind: view.mode === 'tier' ? 'tier' : 'mistake-drill',
        sessionKey: view.sessionKey,
        attemptId: prev?.attemptId || createAttemptId(),
        activityId: prev?.activityId || newActivityId(),
        title: view.title,
        ...(view.topic ? { topic: view.topic } : {}),
        ...(view.tier ? { tier: view.tier } : {}),
        mode: view.isPartialRetry ? 'mistakes' : 'full',
        exerciseIds: view.items.map(i => i.exercise.id),
        currentIndex: Math.max(0, records.length - 1),
        answers: completedAnswers,
        completed: true,
        startedAt: prev?.startedAt || nowIso,
        updatedAt: nowIso,
        completedAt: nowIso,
        accumulatedDurationSeconds: totalDuration
      };
      activeQuizSessionRef.current = completedSession;
      setActiveQuizSession(completedSession);
      await saveGrammarQuizSession(completedSession, userId);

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
          const scorePercent =
            totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
          void saveActivity({
            id: completedSession.activityId || newActivityId(),
            type: 'grammar',
            title: view.title,
            subtitle: view.subtitle,
            itemId: `${view.topic}-t${view.tier}`,
            status: 'completed',
            startedAt: new Date(completedSession.startedAt),
            endedAt: new Date(),
            durationSeconds: totalDuration,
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

        void refreshUnfinishedSessions();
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
        void refreshUnfinishedSessions();
        setView({
          kind: 'results',
          mode: 'mistake-drill',
          records
        });
      }
    },
    [view, isLoggedIn, userId, refreshUnfinishedSessions]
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

  const handleResumeUnfinishedSession = useCallback(
    (saved: PersistedGrammarQuizSession) => {
      if (saved.kind === 'mixed' && saved.shareToken) {
        navigate(`/grammar/mixed?q=${encodeURIComponent(saved.shareToken)}`);
        return;
      }
      if (saved.kind === 'tier' && saved.topic && saved.tier) {
        startTierQuiz(saved.topic as GrammarTopic, saved.tier);
        return;
      }
      if (saved.kind === 'mistake-drill') {
        startMistakeDrill();
      }
    },
    [navigate, startTierQuiz, startMistakeDrill]
  );

  // Map tier session key -> unfinished draft for badges in Hub and LessonReader
  const unfinishedByTierKey = useMemo(() => {
    const map: Record<string, PersistedGrammarQuizSession> = {};
    for (const s of unfinishedSessions) {
      if (s.kind === 'tier' && s.topic && s.tier) {
        map[`${s.topic}:${s.tier}`] = s;
      }
    }
    return map;
  }, [unfinishedSessions]);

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
          unfinishedSessions={unfinishedSessions}
          unfinishedByTierKey={unfinishedByTierKey}
          onResumeSession={handleResumeUnfinishedSession}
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
            unfinishedByTier={{
              1: unfinishedByTierKey[`${lesson.topic}:1`],
              2: unfinishedByTierKey[`${lesson.topic}:2`],
              3: unfinishedByTierKey[`${lesson.topic}:3`]
            }}
            vocabWordsInVault={vocabVaultSet}
            onAddToVault={onAddToVault}
            onQuickCheckDone={checkId => handleQuickCheckDone(lesson.topic, checkId)}
            onStartQuiz={tier => startTierQuiz(lesson.topic, tier)}
            onBackToHub={openHub}
          />
        );
      })()}

      {view.kind === 'quiz' && (
        <GrammarQuizEngine
          key={`${view.sessionKey}-${view.runId}`}
          mode={view.mode}
          title={view.title}
          subtitle={view.subtitle}
          accentColor={view.accentColor}
          items={view.items}
          vocabWordsInVault={vocabVaultSet}
          initialAnswers={activeQuizSession?.answers}
          initialIndex={activeQuizSession?.currentIndex}
          resumedCount={activeResumedCount}
          isPartialRetry={view.isPartialRetry}
          onProgressChange={handleQuizProgressChange}
          onRestartFromScratch={handleRestartCurrentQuiz}
          onAddToVault={onAddToVault}
          onQuestionAnswered={handleQuestionAnswered}
          onComplete={handleQuizComplete}
          onExit={() =>
            view.mode === 'tier' && view.topic ? openLesson(view.topic) : openHub()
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
                startTierQuiz(view.topic, view.tier, undefined, true);
              } else {
                startMistakeDrill(undefined, true);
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
            onBackToLesson={view.topic ? () => openLesson(view.topic!) : undefined}
            onBackToHub={openHub}
          />
        );
      })()}
    </div>
  );
}
