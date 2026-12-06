import { useCallback, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { grammarLessons } from '../../data/grammar';
import { newActivityId, saveActivity } from '../../services/activityLogService';
import {
  calculateStreaks,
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
import { GrammarExercise, GrammarQuestionSubmission } from '../../types/grammarLesson';
import '../../grammar-studio.css';
import { GrammarQuizEngine, QuizQueueItem } from './GrammarQuizEngine';
import { GrammarResultsView, QuizRunRecord } from './GrammarResultsView';

interface MixedGrammarQuizPageProps {
  isLoggedIn: boolean;
  vocabWordsInVault: string[];
  onAddToVault: (word: string, context: string, sourceId: string, questionId: number) => void;
  onPerformanceUpdated?: () => void;
}

export function MixedGrammarQuizPage({
  isLoggedIn,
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

  const [activeItems, setActiveItems] = useState<QuizQueueItem[] | null>(null);
  const [runId, setRunId] = useState<number>(() => Date.now());
  const [completedRecords, setCompletedRecords] = useState<QuizRunRecord[] | null>(null);
  const [currentStreak, setCurrentStreak] = useState<number>(
    () => calculateStreaks(loadLocalPracticeDates()).currentStreak
  );
  const startedAtRef = useRef<Date>(new Date());

  const vocabVaultSet = useMemo(
    () => new Set(vocabWordsInVault.map(w => w.toLowerCase())),
    [vocabWordsInVault]
  );

  const queueItems = activeItems ?? initialItems;

  const uniqueTopicCount = useMemo(
    () => new Set(queueItems.map(item => item.topic)).size,
    [queueItems]
  );

  const handleQuestionAnswered = useCallback(
    async (submission: GrammarQuestionSubmission) => {
      await recordQuestionToPerformanceTracker(submission, isLoggedIn);
      onPerformanceUpdated?.();
    },
    [isLoggedIn, onPerformanceUpdated]
  );

  const handleComplete = useCallback(
    async (records: QuizRunRecord[]) => {
      const updatedDates = Array.from(
        new Set([...loadLocalPracticeDates(), getTodayDateKey()])
      ).sort();
      saveLocalPracticeDates(updatedDates);
      setCurrentStreak(calculateStreaks(updatedDates).currentStreak);

      if (isLoggedIn && decoded) {
        const correctCount = records.filter(r => r.isCorrect).length;
        const totalQuestions = records.length;
        const scorePercent =
          totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
        const endedAt = new Date();
        const durationSeconds = Math.max(
          1,
          Math.round((endedAt.getTime() - startedAtRef.current.getTime()) / 1000)
        );

        const topicSummaryMap = new Map<string, { ok: number; total: number }>();
        for (const r of records) {
          const prev = topicSummaryMap.get(r.lessonTitle) || { ok: 0, total: 0 };
          prev.total++;
          if (r.isCorrect) prev.ok++;
          topicSummaryMap.set(r.lessonTitle, prev);
        }

        void saveActivity({
          id: newActivityId(),
          type: 'grammar',
          title: `Karma Quiz: ${decoded.title}`,
          subtitle: `${totalQuestions} soru · ${topicSummaryMap.size} konu`,
          itemId: decoded.id,
          status: 'completed',
          startedAt: startedAtRef.current,
          endedAt,
          durationSeconds,
          totalQuestions,
          answeredCount: totalQuestions,
          correctCount,
          scorePercent,
          details: Array.from(topicSummaryMap.entries()).map(([topicTitle, counts]) => ({
            label: topicTitle,
            value: `${counts.ok}/${counts.total} doğru`
          })),
          questions: records.map(r => ({
            prompt: getExercisePromptSummary(r.exercise),
            given: r.userAnswerSummary,
            expected: r.correctAnswerSummary,
            isCorrect: r.isCorrect,
            tag: r.lessonTitle
          }))
        });
      }

      setCompletedRecords(records);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [decoded, isLoggedIn]
  );

  const handleRetryAll = () => {
    setActiveItems(null);
    setCompletedRecords(null);
    startedAtRef.current = new Date();
    setRunId(Date.now());
  };

  const handleRetryMistakes = (wrongExercises: GrammarExercise[]) => {
    const wrongIdSet = new Set(wrongExercises.map(e => e.id));
    const filtered = initialItems.filter(item => wrongIdSet.has(item.exercise.id));
    if (filtered.length === 0) return;
    setActiveItems(filtered);
    setCompletedRecords(null);
    startedAtRef.current = new Date();
    setRunId(Date.now());
  };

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
          onRetryAll={handleRetryAll}
          onRetryMistakes={handleRetryMistakes}
          onBackToHub={() => navigate('/grammar')}
        />
      ) : (
        <GrammarQuizEngine
          key={`${token}-${runId}`}
          mode="mixed"
          title={decoded.title}
          subtitle={
            activeItems
              ? `Yanlışların Tekrarı · ${queueItems.length} soru`
              : `Karma Gramer Quiz · ${queueItems.length} soru · ${uniqueTopicCount} konu`
          }
          note={decoded.note}
          accentColor="#a371f7"
          items={queueItems}
          vocabWordsInVault={vocabVaultSet}
          onAddToVault={onAddToVault}
          onQuestionAnswered={handleQuestionAnswered}
          onComplete={handleComplete}
          onExit={() => navigate('/grammar')}
        />
      )}
    </div>
  );
}
