import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Loader2 } from 'lucide-react';
import { grammarLessons } from '../../data/grammar';
import { newActivityId, saveActivity } from '../../services/activityLogService';
import { ActivityTimer } from '../../services/activityTimer';
import {
  calculateStreaks,
  getExerciseCorrectAnswerSummary,
  getExercisePromptSummary,
  getTodayDateKey,
  loadLocalPracticeDates,
  recordQuestionToPerformanceTracker,
  saveLocalPracticeDates
} from '../../services/grammarLessonService';
import {
  decodeMixedQuizToken,
  resolveMixedQuizItems
} from '../../services/mixedGrammarQuizService';
import {
  buildMixedQuizSessionKey,
  createAttemptId,
  getLocalGrammarQuizSession,
  grammarSessionsEqual,
  hydrateGrammarQuizSession,
  PersistedGrammarQuizSession,
  reconcileGrammarSessions,
  saveGrammarQuizSession
} from '../../services/quizProgressService';
import { GrammarExercise, GrammarQuestionSubmission } from '../../types/grammarLesson';
import '../../grammar-studio.css';
import {
  GrammarQuizEngine,
  GrammarQuizProgressSnapshot,
  QuizQueueItem
} from './GrammarQuizEngine';
import { GrammarResultsView, QuizRunRecord } from './GrammarResultsView';

interface MixedGrammarQuizPageProps {
  isLoggedIn: boolean;
  userId?: string | null;
  vocabWordsInVault: string[];
  onAddToVault: (word: string, context: string, sourceId: string, questionId: number) => void;
  onPerformanceUpdated?: () => void;
}

function buildRecordsFromSession(
  session: PersistedGrammarQuizSession,
  items: QuizQueueItem[]
): QuizRunRecord[] | null {
  if (items.length === 0) return null;
  const records: QuizRunRecord[] = [];
  for (const item of items) {
    const saved = session.answers[item.exercise.id];
    if (!saved) return null;
    records.push({
      exercise: item.exercise,
      lessonTitle: item.lesson.title,
      lessonTurkishTitle: item.lesson.turkishTitle,
      lessonAccentColor: item.lesson.accentColor,
      isCorrect: saved.isCorrect,
      userAnswerSummary: saved.userAnswerSummary,
      correctAnswerSummary:
        saved.correctAnswerSummary || getExerciseCorrectAnswerSummary(item.exercise)
    });
  }
  return records;
}

function resolveSessionItems(
  session: PersistedGrammarQuizSession | null,
  initialItems: QuizQueueItem[]
): QuizQueueItem[] {
  if (session?.mode === 'mistakes' && session.exerciseIds.length > 0) {
    const resolved = resolveMixedQuizItems(session.exerciseIds);
    if (resolved.length > 0) return resolved;
  }
  return initialItems;
}

export function MixedGrammarQuizPage({
  isLoggedIn,
  userId = null,
  vocabWordsInVault,
  onAddToVault,
  onPerformanceUpdated
}: MixedGrammarQuizPageProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('q') || '';

  const decoded = useMemo(() => decodeMixedQuizToken(token), [token]);
  const initialItems = useMemo<QuizQueueItem[]>(
    () => (decoded ? resolveMixedQuizItems(decoded.exerciseIds) : []),
    [decoded]
  );

  const sessionKey = useMemo(
    () => (decoded ? buildMixedQuizSessionKey(decoded.id, decoded.exerciseIds) : ''),
    [decoded]
  );

  const [session, setSession] = useState<PersistedGrammarQuizSession | null>(() => {
    if (!sessionKey) return null;
    return getLocalGrammarQuizSession(sessionKey, userId).session;
  });
  const [engineVersion, setEngineVersion] = useState<number>(1);
  const [resumedCount, setResumedCount] = useState<number>(() => {
    if (!sessionKey) return 0;
    const local = getLocalGrammarQuizSession(sessionKey, userId).session;
    return local && !local.completed ? Object.keys(local.answers).length : 0;
  });
  const [isHydratingCloud, setIsHydratingCloud] = useState<boolean>(() => {
    if (!sessionKey || !userId) return false;
    return !getLocalGrammarQuizSession(sessionKey, userId).session;
  });
  const [completedRecords, setCompletedRecords] = useState<QuizRunRecord[] | null>(() => {
    if (!sessionKey) return null;
    const local = getLocalGrammarQuizSession(sessionKey, userId).session;
    if (!local?.completed) return null;
    return buildRecordsFromSession(local, resolveSessionItems(local, initialItems));
  });
  const [currentStreak, setCurrentStreak] = useState<number>(
    () => calculateStreaks(loadLocalPracticeDates()).currentStreak
  );

  const sessionRef = useRef<PersistedGrammarQuizSession | null>(session);
  sessionRef.current = session;

  const visitTimerRef = useRef<ActivityTimer | null>(null);
  const baseAccumulatedRef = useRef<number>(session?.accumulatedDurationSeconds ?? 0);
  const loggedAnswerCountRef = useRef<number>(
    session ? Object.keys(session.answers).length : 0
  );

  // Reset and manage active study timer per quiz visit / attempt
  const resetVisitTimer = useCallback((baseSeconds: number) => {
    visitTimerRef.current?.dispose();
    visitTimerRef.current = new ActivityTimer();
    baseAccumulatedRef.current = baseSeconds;
  }, []);

  useEffect(() => {
    resetVisitTimer(sessionRef.current?.accumulatedDurationSeconds ?? 0);
    return () => {
      visitTimerRef.current?.dispose();
      visitTimerRef.current = null;
    };
  }, [sessionKey, userId, resetVisitTimer]);

  // Load local immediately and reconcile with cloud whenever quiz or login state changes
  useEffect(() => {
    if (!sessionKey || initialItems.length === 0) {
      setSession(null);
      setCompletedRecords(null);
      setResumedCount(0);
      setIsHydratingCloud(false);
      return;
    }

    let alive = true;
    const { session: local } = getLocalGrammarQuizSession(sessionKey, userId);

    const applySession = (next: PersistedGrammarQuizSession | null, bumpEngine: boolean) => {
      sessionRef.current = next;
      setSession(next);
      baseAccumulatedRef.current = next?.accumulatedDurationSeconds ?? 0;
      loggedAnswerCountRef.current = next ? Object.keys(next.answers).length : 0;

      if (next?.completed) {
        const rebuilt = buildRecordsFromSession(next, resolveSessionItems(next, initialItems));
        setCompletedRecords(rebuilt);
        setResumedCount(0);
      } else {
        setCompletedRecords(null);
        setResumedCount(next ? Object.keys(next.answers).length : 0);
      }

      if (bumpEngine) {
        setEngineVersion(v => v + 1);
      }
    };

    const shouldBump = !grammarSessionsEqual(local, sessionRef.current);
    applySession(local, shouldBump);

    if (userId) {
      if (!local) setIsHydratingCloud(true);
      hydrateGrammarQuizSession(sessionKey, userId)
        .then(cloudOrMerged => {
          if (!alive) return;
          const reconciled = reconcileGrammarSessions(sessionRef.current, cloudOrMerged);
          if (!grammarSessionsEqual(reconciled, sessionRef.current)) {
            applySession(reconciled, true);
          }
        })
        .finally(() => {
          if (alive) setIsHydratingCloud(false);
        });
    } else {
      setIsHydratingCloud(false);
    }

    return () => {
      alive = false;
    };
  }, [sessionKey, userId, initialItems]);

  const vocabVaultSet = useMemo(
    () => new Set(vocabWordsInVault.map(w => w.toLowerCase())),
    [vocabWordsInVault]
  );

  const queueItems = useMemo(
    () => resolveSessionItems(session, initialItems),
    [session, initialItems]
  );

  const isPartialRetry = session?.mode === 'mistakes';

  const uniqueTopicCount = useMemo(
    () => new Set(queueItems.map(item => item.topic)).size,
    [queueItems]
  );

  const logMixedActivity = useCallback(
    (
      activeSession: PersistedGrammarQuizSession,
      items: QuizQueueItem[],
      status: 'in_progress' | 'completed',
      durationSeconds: number
    ) => {
      if (!isLoggedIn || !decoded) return;
      const answeredItems = items.filter(item => Boolean(activeSession.answers[item.exercise.id]));
      if (answeredItems.length === 0) return;

      const totalQuestions = items.length;
      const answeredCount = answeredItems.length;
      const correctCount = answeredItems.filter(
        item => activeSession.answers[item.exercise.id]?.isCorrect
      ).length;
      const scorePercent =
        answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

      const topicSummaryMap = new Map<string, { ok: number; total: number }>();
      for (const item of answeredItems) {
        const ans = activeSession.answers[item.exercise.id];
        const prev = topicSummaryMap.get(item.lesson.title) || { ok: 0, total: 0 };
        prev.total++;
        if (ans?.isCorrect) prev.ok++;
        topicSummaryMap.set(item.lesson.title, prev);
      }

      void saveActivity({
        id: activeSession.activityId || newActivityId(),
        type: 'grammar',
        title: `Karma Quiz: ${decoded.title}`,
        subtitle:
          activeSession.mode === 'mistakes'
            ? `Yanlışların Tekrarı · ${totalQuestions} soru`
            : `${totalQuestions} soru · ${topicSummaryMap.size} konu`,
        itemId: decoded.id,
        status,
        startedAt: new Date(activeSession.startedAt),
        endedAt: new Date(),
        durationSeconds: Math.max(1, durationSeconds),
        totalQuestions,
        answeredCount,
        correctCount,
        scorePercent,
        details: Array.from(topicSummaryMap.entries()).map(([topicTitle, counts]) => ({
          label: topicTitle,
          value: `${counts.ok}/${counts.total} doğru`
        })),
        questions: answeredItems.map(item => {
          const ans = activeSession.answers[item.exercise.id];
          return {
            prompt: getExercisePromptSummary(item.exercise),
            given: ans.userAnswerSummary,
            expected: ans.correctAnswerSummary,
            isCorrect: ans.isCorrect,
            tag: item.lesson.title
          };
        })
      });
    },
    [decoded, isLoggedIn]
  );

  const handleQuestionAnswered = useCallback(
    async (submission: GrammarQuestionSubmission) => {
      await recordQuestionToPerformanceTracker(submission, isLoggedIn);
      onPerformanceUpdated?.();
    },
    [isLoggedIn, onPerformanceUpdated]
  );

  const handleProgressChange = useCallback(
    (snapshot: GrammarQuizProgressSnapshot) => {
      if (!decoded || !sessionKey) return;
      const nowIso = new Date().toISOString();
      const prev = sessionRef.current;
      const totalDuration =
        baseAccumulatedRef.current + (visitTimerRef.current?.seconds() ?? 0);

      const nextSession: PersistedGrammarQuizSession = {
        version: 1,
        kind: 'mixed',
        sessionKey,
        attemptId: prev?.attemptId || createAttemptId(),
        activityId: prev?.activityId || newActivityId(),
        title: decoded.title,
        shareToken: token,
        mode: prev?.mode || 'full',
        exerciseIds:
          prev?.mode === 'mistakes' && prev.exerciseIds.length > 0
            ? prev.exerciseIds
            : initialItems.map(i => i.exercise.id),
        currentIndex: snapshot.currentIndex,
        answers: snapshot.answers,
        completed: false,
        startedAt: prev?.startedAt || nowIso,
        updatedAt: nowIso,
        accumulatedDurationSeconds: totalDuration
      };

      sessionRef.current = nextSession;
      setSession(nextSession);
      void saveGrammarQuizSession(nextSession, userId);

      const answeredCount = Object.keys(snapshot.answers).length;
      if (answeredCount > loggedAnswerCountRef.current) {
        loggedAnswerCountRef.current = answeredCount;
        const activeItems = resolveSessionItems(nextSession, initialItems);
        logMixedActivity(nextSession, activeItems, 'in_progress', totalDuration);
      }
    },
    [decoded, sessionKey, token, initialItems, userId, logMixedActivity]
  );

  const handleComplete = useCallback(
    async (records: QuizRunRecord[]) => {
      const updatedDates = Array.from(
        new Set([...loadLocalPracticeDates(), getTodayDateKey()])
      ).sort();
      saveLocalPracticeDates(updatedDates);
      setCurrentStreak(calculateStreaks(updatedDates).currentStreak);

      if (decoded && sessionKey) {
        const nowIso = new Date().toISOString();
        const prev = sessionRef.current;
        const totalDuration =
          baseAccumulatedRef.current + (visitTimerRef.current?.seconds() ?? 0);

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
          kind: 'mixed',
          sessionKey,
          attemptId: prev?.attemptId || createAttemptId(),
          activityId: prev?.activityId || newActivityId(),
          title: decoded.title,
          shareToken: token,
          mode: prev?.mode || 'full',
          exerciseIds:
            prev?.mode === 'mistakes' && prev.exerciseIds.length > 0
              ? prev.exerciseIds
              : initialItems.map(i => i.exercise.id),
          currentIndex: Math.max(0, records.length - 1),
          answers: completedAnswers,
          completed: true,
          startedAt: prev?.startedAt || nowIso,
          updatedAt: nowIso,
          completedAt: nowIso,
          accumulatedDurationSeconds: totalDuration
        };

        sessionRef.current = completedSession;
        setSession(completedSession);
        await saveGrammarQuizSession(completedSession, userId);

        const activeItems = resolveSessionItems(completedSession, initialItems);
        logMixedActivity(completedSession, activeItems, 'completed', totalDuration);
      }

      setCompletedRecords(records);
      setResumedCount(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [decoded, sessionKey, token, initialItems, userId, logMixedActivity]
  );

  const handleRestartFromScratch = useCallback(() => {
    if (!decoded || !sessionKey) return;
    const nowIso = new Date().toISOString();
    const fresh: PersistedGrammarQuizSession = {
      version: 1,
      kind: 'mixed',
      sessionKey,
      attemptId: createAttemptId(),
      activityId: newActivityId(),
      title: decoded.title,
      shareToken: token,
      mode: 'full',
      exerciseIds: initialItems.map(i => i.exercise.id),
      currentIndex: 0,
      answers: {},
      completed: false,
      startedAt: nowIso,
      updatedAt: nowIso,
      accumulatedDurationSeconds: 0
    };

    sessionRef.current = fresh;
    setSession(fresh);
    setCompletedRecords(null);
    setResumedCount(0);
    loggedAnswerCountRef.current = 0;
    resetVisitTimer(0);
    setEngineVersion(v => v + 1);
    void saveGrammarQuizSession(fresh, userId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [decoded, sessionKey, token, initialItems, userId, resetVisitTimer]);

  const handleRetryMistakes = useCallback(
    (wrongExercises: GrammarExercise[]) => {
      if (!decoded || !sessionKey) return;
      const wrongIdSet = new Set(wrongExercises.map(e => e.id));
      const filtered = initialItems.filter(item => wrongIdSet.has(item.exercise.id));
      if (filtered.length === 0) return;

      const nowIso = new Date().toISOString();
      const mistakeSession: PersistedGrammarQuizSession = {
        version: 1,
        kind: 'mixed',
        sessionKey,
        attemptId: createAttemptId(),
        activityId: newActivityId(),
        title: decoded.title,
        shareToken: token,
        mode: 'mistakes',
        exerciseIds: filtered.map(i => i.exercise.id),
        currentIndex: 0,
        answers: {},
        completed: false,
        startedAt: nowIso,
        updatedAt: nowIso,
        accumulatedDurationSeconds: 0
      };

      sessionRef.current = mistakeSession;
      setSession(mistakeSession);
      setCompletedRecords(null);
      setResumedCount(0);
      loggedAnswerCountRef.current = 0;
      resetVisitTimer(0);
      setEngineVersion(v => v + 1);
      void saveGrammarQuizSession(mistakeSession, userId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [decoded, sessionKey, token, initialItems, userId, resetVisitTimer]
  );

  if (!decoded || initialItems.length === 0) {
    return (
      <div className="grammar-studio-page">
        <div className="gs-mixed-error-card">
          <AlertTriangle size={40} />
          <h2>Karma Quiz Bağlantısı Geçersiz</h2>
          <p>
            Bu quiz bağlantısı eksik veya bozuk görünüyor. Öğretmeninden bağlantıyı tekrar
            göndermesini isteyebilir ya da Gramer Merkezinden normal çalışmaya devam edebilirsin.
          </p>
          <button className="gs-accent-btn" onClick={() => navigate('/grammar')}>
            <ArrowLeft size={16} />
            <span>Gramer Merkezine Git</span>
          </button>
        </div>
      </div>
    );
  }

  if (isHydratingCloud) {
    return (
      <div className="grammar-studio-page">
        <div className="gs-mixed-error-card" role="status">
          <Loader2 size={32} className="gs-spin" />
          <h2>Kayıtlı İlerleme Kontrol Ediliyor…</h2>
          <p>Önceki cevapların yükleniyor, lütfen bekle.</p>
        </div>
      </div>
    );
  }

  // Keep grammarLessons referenced cleanly so bundle/lookup always initializes
  void grammarLessons;

  return (
    <div className="grammar-studio-page">
      {completedRecords ? (
        <GrammarResultsView
          mode="mixed"
          customTitle={decoded.title}
          records={completedRecords}
          currentStreak={currentStreak}
          onRetryAll={handleRestartFromScratch}
          onRetryMistakes={handleRetryMistakes}
          onBackToHub={() => navigate('/grammar')}
        />
      ) : (
        <GrammarQuizEngine
          key={`${sessionKey}-${engineVersion}`}
          mode="mixed"
          title={decoded.title}
          subtitle={
            isPartialRetry
              ? `Yanlışların Tekrarı · ${queueItems.length} soru`
              : `Karma Gramer Quiz · ${queueItems.length} soru · ${uniqueTopicCount} konu`
          }
          note={decoded.note}
          accentColor="#a371f7"
          items={queueItems}
          vocabWordsInVault={vocabVaultSet}
          initialAnswers={session?.answers}
          initialIndex={session?.currentIndex}
          resumedCount={resumedCount}
          isPartialRetry={isPartialRetry}
          onProgressChange={handleProgressChange}
          onRestartFromScratch={handleRestartFromScratch}
          onAddToVault={onAddToVault}
          onQuestionAnswered={handleQuestionAnswered}
          onComplete={handleComplete}
          onExit={() => navigate('/grammar')}
        />
      )}
    </div>
  );
}
