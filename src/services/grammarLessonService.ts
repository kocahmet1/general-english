import {
  GrammarExercise,
  GrammarLesson,
  GrammarQuestionSubmission,
  GrammarStudioStats,
  GrammarTopic,
  TierProgress,
  TopicProgress
} from '../types/grammarLesson';
import {
  addMistakeRecord,
  deleteAllFirebaseGrammarProgress,
  getFirebaseGrammarProgress,
  getFirebaseGrammarStats,
  saveFirebaseGrammarStats,
  saveFirebaseGrammarTopicProgress,
  updateAnswerStats
} from './firebaseUserService';
import { isFirebaseConfigured } from './localStorageService';

const STORAGE_PROGRESS_KEY = 'grammar_studio_v2_progress';
const STORAGE_DATES_KEY = 'grammar_studio_v2_practice_dates';

const CONTRACTION_EXPANSIONS: Array<[RegExp, string]> = [
  [/\bcan't\b/g, 'cannot'],
  [/\bcan not\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bmustn't\b/g, 'must not'],
  [/\bneedn't\b/g, 'need not'],
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bi've\b/g, 'i have'],
  [/\byou've\b/g, 'you have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\bi'll\b/g, 'i will'],
  [/\byou'll\b/g, 'you will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bit'll\b/g, 'it will'],
  [/\bwe'll\b/g, 'we will'],
  [/\bthey'll\b/g, 'they will']
];

export function normalizeTransformAnswer(raw: string): string {
  let normalized = raw
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/g, '')
    .trim();

  for (const [pattern, replacement] of CONTRACTION_EXPANSIONS) {
    normalized = normalized.replace(pattern, replacement);
  }

  return normalized.replace(/\s+/g, ' ').trim();
}

export function evaluateTransformAnswer(userInput: string, acceptedAnswers: string[]): boolean {
  const userNorm = normalizeTransformAnswer(userInput);
  if (!userNorm) return false;
  return acceptedAnswers.some(candidate => normalizeTransformAnswer(candidate) === userNorm);
}

export function getTodayDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKeyToUtcDays(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  return Math.floor(Date.UTC(y, (m || 1) - 1, d || 1) / 86400000);
}

export function calculateStreaks(practiceDates: string[]): {
  currentStreak: number;
  longestStreak: number;
} {
  const uniqueSorted = Array.from(new Set(practiceDates.filter(Boolean))).sort();
  if (uniqueSorted.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  const dayNumbers = uniqueSorted.map(parseDateKeyToUtcDays);

  let longest = 1;
  let running = 1;
  for (let i = 1; i < dayNumbers.length; i++) {
    if (dayNumbers[i] === dayNumbers[i - 1] + 1) {
      running++;
      if (running > longest) longest = running;
    } else if (dayNumbers[i] !== dayNumbers[i - 1]) {
      running = 1;
    }
  }

  const todayDays = parseDateKeyToUtcDays(getTodayDateKey());
  const lastPracticeDays = dayNumbers[dayNumbers.length - 1];
  if (todayDays - lastPracticeDays > 1) {
    return { currentStreak: 0, longestStreak: longest };
  }

  let current = 1;
  for (let i = dayNumbers.length - 2; i >= 0; i--) {
    if (dayNumbers[i + 1] - dayNumbers[i] === 1) {
      current++;
    } else {
      break;
    }
  }

  return { currentStreak: current, longestStreak: Math.max(longest, current) };
}

function hashStringToNumber(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 1000000;
}

export function loadLocalGrammarProgress(): Record<string, TopicProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalGrammarProgress(map: Record<string, TopicProgress>): void {
  try {
    localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(map));
  } catch (error) {
    console.error('Failed to save local grammar progress:', error);
  }
}

export function loadLocalPracticeDates(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_DATES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalPracticeDates(dates: string[]): void {
  try {
    const unique = Array.from(new Set(dates)).sort();
    localStorage.setItem(STORAGE_DATES_KEY, JSON.stringify(unique));
  } catch (error) {
    console.error('Failed to save local grammar practice dates:', error);
  }
}

function recalculateTopicAggregates(progress: TopicProgress): TopicProgress {
  const tierValues = ([1, 2, 3] as const)
    .map(t => progress.tiers[t])
    .filter((t): t is TierProgress => Boolean(t));

  // Mastery score represents weighted progress across all 3 tiers (bestScore averaged over 3 tiers)
  const totalBestAcrossThree = ([1, 2, 3] as const).reduce(
    (sum, t) => sum + (progress.tiers[t]?.bestScore ?? 0),
    0
  );
  const masteryScore = Math.round(totalBestAcrossThree / 3);

  // Unique question results across tiers
  const mergedResults: Record<string, boolean> = {};
  for (const tier of tierValues) {
    Object.assign(mergedResults, tier.questionResults || {});
  }
  const resultEntries = Object.values(mergedResults);
  const totalAnswered = Math.max(progress.totalAnswered, resultEntries.length);
  const totalCorrect = resultEntries.filter(Boolean).length;

  return {
    ...progress,
    masteryScore,
    totalAnswered,
    totalCorrect
  };
}

function createEmptyTopicProgress(topic: GrammarTopic): TopicProgress {
  return {
    topic,
    tiers: {},
    completedQuickChecks: [],
    mistakeIds: [],
    totalAnswered: 0,
    totalCorrect: 0,
    masteryScore: 0,
    lastStudiedAt: new Date().toISOString()
  };
}

export function computeGrammarStudioStats(
  lessons: GrammarLesson[],
  progressMap: Record<string, TopicProgress>,
  practiceDates: string[]
): GrammarStudioStats {
  const totalTopics = lessons.length;
  const totalTiers = totalTopics * 3;

  let startedTopics = 0;
  let completedTopics = 0;
  let masteredTopics = 0;
  let completedTiers = 0;
  let masteredTiers = 0;
  let totalQuestionsAnswered = 0;
  let totalCorrect = 0;
  let unresolvedMistakesCount = 0;
  let lastPracticeDate: string | null = null;

  const topicAccuracies: Array<{ topic: GrammarTopic; accuracy: number }> = [];

  for (const lesson of lessons) {
    const progress = progressMap[lesson.topic];
    if (!progress) continue;

    const tiers = ([1, 2, 3] as const)
      .map(t => progress.tiers[t])
      .filter((t): t is TierProgress => Boolean(t));

    if (tiers.length > 0 || progress.completedQuickChecks.length > 0) {
      startedTopics++;
    }

    const doneCount = tiers.filter(t => t.completed).length;
    const masteredCount = tiers.filter(t => t.mastered).length;
    completedTiers += doneCount;
    masteredTiers += masteredCount;

    if (doneCount === 3) {
      completedTopics++;
      if (progress.masteryScore >= 85) {
        masteredTopics++;
      }
    }

    unresolvedMistakesCount += progress.mistakeIds?.length || 0;

    if (progress.lastStudiedAt) {
      if (!lastPracticeDate || progress.lastStudiedAt > lastPracticeDate) {
        lastPracticeDate = progress.lastStudiedAt;
      }
    }

    // Aggregate latest unique question accuracy per topic
    const allResults: boolean[] = [];
    for (const tier of tiers) {
      allResults.push(...Object.values(tier.questionResults || {}));
    }

    if (allResults.length > 0) {
      const correctCount = allResults.filter(Boolean).length;
      totalQuestionsAnswered += allResults.length;
      totalCorrect += correctCount;
      topicAccuracies.push({
        topic: lesson.topic,
        accuracy: Math.round((correctCount / allResults.length) * 100)
      });
    }
  }

  const overallAccuracy =
    totalQuestionsAnswered > 0
      ? Math.round((totalCorrect / totalQuestionsAnswered) * 100)
      : 0;

  const sorted = [...topicAccuracies].sort((a, b) => a.accuracy - b.accuracy);
  const weakTopics = sorted
    .filter(item => item.accuracy < 75)
    .slice(0, 4)
    .map(item => item.topic);
  const strongTopics = [...sorted]
    .reverse()
    .filter(item => item.accuracy >= 85)
    .slice(0, 4)
    .map(item => item.topic);

  const { currentStreak, longestStreak } = calculateStreaks(practiceDates);

  return {
    totalTopics,
    startedTopics,
    completedTopics,
    masteredTopics,
    totalTiers,
    completedTiers,
    masteredTiers,
    totalQuestionsAnswered,
    totalCorrect,
    overallAccuracy,
    currentStreak,
    longestStreak,
    practiceDates: Array.from(new Set(practiceDates)).sort(),
    unresolvedMistakesCount,
    weakTopics,
    strongTopics,
    lastPracticeDate
  };
}

export async function saveTierAttempt(
  lessons: GrammarLesson[],
  topic: GrammarTopic,
  tier: 1 | 2 | 3,
  exerciseResults: Record<string, boolean>,
  isLoggedIn: boolean
): Promise<{
  progressMap: Record<string, TopicProgress>;
  practiceDates: string[];
  stats: GrammarStudioStats;
}> {
  const progressMap = loadLocalGrammarProgress();
  const existing = progressMap[topic] || createEmptyTopicProgress(topic);

  const entries = Object.entries(exerciseResults);
  const correctCount = entries.filter(([, ok]) => ok).length;
  const totalCount = entries.length;
  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const prevTier = existing.tiers[tier];
  const bestScore = Math.max(prevTier?.bestScore ?? 0, score);
  const nowIso = new Date().toISOString();

  const updatedTier: TierProgress = {
    tier,
    attempts: (prevTier?.attempts ?? 0) + 1,
    bestScore,
    lastScore: score,
    completed: Boolean(prevTier?.completed) || score >= 70,
    mastered: Boolean(prevTier?.mastered) || score >= 90,
    questionResults: {
      ...(prevTier?.questionResults || {}),
      ...exerciseResults
    },
    lastAttemptAt: nowIso
  };

  // Update unresolved mistake queue
  const mistakeSet = new Set<string>(existing.mistakeIds || []);
  for (const [exerciseId, isCorrect] of entries) {
    if (isCorrect) {
      mistakeSet.delete(exerciseId);
    } else {
      mistakeSet.add(exerciseId);
    }
  }

  const updatedTopic = recalculateTopicAggregates({
    ...existing,
    tiers: {
      ...existing.tiers,
      [tier]: updatedTier
    },
    mistakeIds: Array.from(mistakeSet),
    totalAnswered: existing.totalAnswered + totalCount,
    lastStudiedAt: nowIso
  });

  progressMap[topic] = updatedTopic;
  saveLocalGrammarProgress(progressMap);

  const practiceDates = Array.from(new Set([...loadLocalPracticeDates(), getTodayDateKey()])).sort();
  saveLocalPracticeDates(practiceDates);

  const stats = computeGrammarStudioStats(lessons, progressMap, practiceDates);

  if (isLoggedIn && isFirebaseConfigured()) {
    try {
      await Promise.all([
        saveFirebaseGrammarTopicProgress(updatedTopic),
        saveFirebaseGrammarStats(stats)
      ]);
    } catch (error) {
      console.warn('Could not sync grammar tier attempt to Firebase:', error);
    }
  }

  return { progressMap, practiceDates, stats };
}

export async function recordMistakeDrillResults(
  lessons: GrammarLesson[],
  results: Array<{ topic: GrammarTopic; exerciseId: string; isCorrect: boolean }>,
  isLoggedIn: boolean
): Promise<{
  progressMap: Record<string, TopicProgress>;
  practiceDates: string[];
  stats: GrammarStudioStats;
}> {
  const progressMap = loadLocalGrammarProgress();
  const touchedTopics = new Set<GrammarTopic>();
  const nowIso = new Date().toISOString();

  for (const item of results) {
    const existing = progressMap[item.topic] || createEmptyTopicProgress(item.topic);
    const mistakeSet = new Set<string>(existing.mistakeIds || []);

    if (item.isCorrect) {
      mistakeSet.delete(item.exerciseId);
    } else {
      mistakeSet.add(item.exerciseId);
    }

    // Also update stored question result in whichever tier owns it
    const lesson = lessons.find(l => l.topic === item.topic);
    const updatedTiers = { ...existing.tiers };
    if (lesson) {
      for (const quiz of lesson.quizzes) {
        if (quiz.exercises.some(ex => ex.id === item.exerciseId) && updatedTiers[quiz.tier]) {
          updatedTiers[quiz.tier] = {
            ...updatedTiers[quiz.tier]!,
            questionResults: {
              ...updatedTiers[quiz.tier]!.questionResults,
              [item.exerciseId]: item.isCorrect
            }
          };
        }
      }
    }

    progressMap[item.topic] = recalculateTopicAggregates({
      ...existing,
      tiers: updatedTiers,
      mistakeIds: Array.from(mistakeSet),
      lastStudiedAt: nowIso
    });
    touchedTopics.add(item.topic);
  }

  saveLocalGrammarProgress(progressMap);
  const practiceDates = Array.from(new Set([...loadLocalPracticeDates(), getTodayDateKey()])).sort();
  saveLocalPracticeDates(practiceDates);
  const stats = computeGrammarStudioStats(lessons, progressMap, practiceDates);

  if (isLoggedIn && isFirebaseConfigured()) {
    try {
      await Promise.all([
        ...Array.from(touchedTopics).map(topic =>
          saveFirebaseGrammarTopicProgress(progressMap[topic])
        ),
        saveFirebaseGrammarStats(stats)
      ]);
    } catch (error) {
      console.warn('Could not sync mistake drill to Firebase:', error);
    }
  }

  return { progressMap, practiceDates, stats };
}

export async function markQuickCheckCompleted(
  lessons: GrammarLesson[],
  topic: GrammarTopic,
  quickCheckId: string,
  isLoggedIn: boolean
): Promise<{
  progressMap: Record<string, TopicProgress>;
  practiceDates: string[];
  stats: GrammarStudioStats;
}> {
  const progressMap = loadLocalGrammarProgress();
  const existing = progressMap[topic] || createEmptyTopicProgress(topic);
  const checks = Array.from(new Set([...(existing.completedQuickChecks || []), quickCheckId]));

  const updatedTopic: TopicProgress = {
    ...existing,
    completedQuickChecks: checks,
    lastStudiedAt: new Date().toISOString()
  };

  progressMap[topic] = updatedTopic;
  saveLocalGrammarProgress(progressMap);

  const practiceDates = Array.from(new Set([...loadLocalPracticeDates(), getTodayDateKey()])).sort();
  saveLocalPracticeDates(practiceDates);

  const stats = computeGrammarStudioStats(lessons, progressMap, practiceDates);

  if (isLoggedIn && isFirebaseConfigured()) {
    try {
      await Promise.all([
        saveFirebaseGrammarTopicProgress(updatedTopic),
        saveFirebaseGrammarStats(stats)
      ]);
    } catch (error) {
      console.warn('Could not sync quick check to Firebase:', error);
    }
  }

  return { progressMap, practiceDates, stats };
}

export async function recordQuestionToPerformanceTracker(
  submission: GrammarQuestionSubmission,
  isLoggedIn: boolean
): Promise<void> {
  if (!isLoggedIn || !isFirebaseConfigured()) return;

  try {
    await updateAnswerStats(submission.isCorrect);
    if (!submission.isCorrect) {
      const promptSummary = getExercisePromptSummary(submission.exercise);
      await addMistakeRecord(
        `grammar_${submission.topic}`,
        hashStringToNumber(submission.exercise.id),
        promptSummary,
        submission.userAnswerSummary,
        submission.correctAnswerSummary,
        submission.exercise.grammarCategory,
        submission.exercise.cefr
      );
    }
  } catch (error) {
    console.warn('Failed to push grammar answer to PerformanceTracker:', error);
  }
}

export function getExercisePromptSummary(exercise: GrammarExercise): string {
  switch (exercise.type) {
    case 'mcq':
      return exercise.prompt;
    case 'contrast':
      return exercise.pair
        ? `${exercise.questionTr} (A: ${exercise.pair.a} | B: ${exercise.pair.b})`
        : exercise.questionTr;
    case 'spot-error':
      return exercise.segments.join(' ');
    case 'transform':
      return `[${exercise.keyword}] ${exercise.sourceSentence}`;
    case 'context-cloze':
      return `${exercise.titleTr}: ${exercise.passageParts.join(' ___ ')}`;
  }
}

export function getExerciseCorrectAnswerSummary(exercise: GrammarExercise): string {
  switch (exercise.type) {
    case 'mcq':
      return exercise.correctAnswer;
    case 'contrast':
      return exercise.correctAnswer;
    case 'spot-error':
      return `${exercise.segments[exercise.errorIndex]} → ${exercise.correctFix}`;
    case 'transform':
      return exercise.acceptedAnswers[0];
    case 'context-cloze':
      return exercise.blanks.map(b => `(${b.id}) ${b.correctAnswer}`).join(' · ');
  }
}

function mergeTopicProgress(local: TopicProgress | undefined, cloud: TopicProgress): TopicProgress {
  if (!local) return cloud;

  const mergedTiers: Partial<Record<1 | 2 | 3, TierProgress>> = {};
  for (const t of [1, 2, 3] as const) {
    const l = local.tiers[t];
    const c = cloud.tiers[t];
    if (l && c) {
      const latest = l.lastAttemptAt >= c.lastAttemptAt ? l : c;
      mergedTiers[t] = {
        tier: t,
        attempts: Math.max(l.attempts, c.attempts),
        bestScore: Math.max(l.bestScore, c.bestScore),
        lastScore: latest.lastScore,
        completed: l.completed || c.completed,
        mastered: l.mastered || c.mastered,
        questionResults: {
          ...(l.lastAttemptAt >= c.lastAttemptAt ? c.questionResults : l.questionResults),
          ...latest.questionResults
        },
        lastAttemptAt: latest.lastAttemptAt
      };
    } else if (l || c) {
      mergedTiers[t] = (l || c)!;
    }
  }

  const newer = local.lastStudiedAt >= cloud.lastStudiedAt ? local : cloud;

  return recalculateTopicAggregates({
    topic: cloud.topic,
    tiers: mergedTiers,
    completedQuickChecks: Array.from(
      new Set([...(local.completedQuickChecks || []), ...(cloud.completedQuickChecks || [])])
    ),
    mistakeIds: newer.mistakeIds || [],
    totalAnswered: Math.max(local.totalAnswered, cloud.totalAnswered),
    totalCorrect: Math.max(local.totalCorrect, cloud.totalCorrect),
    masteryScore: Math.max(local.masteryScore, cloud.masteryScore),
    lastStudiedAt: newer.lastStudiedAt
  });
}

export async function hydrateGrammarFromCloud(
  lessons: GrammarLesson[],
  isLoggedIn: boolean
): Promise<{
  progressMap: Record<string, TopicProgress>;
  practiceDates: string[];
  stats: GrammarStudioStats;
}> {
  const localProgress = loadLocalGrammarProgress();
  let practiceDates = loadLocalPracticeDates();

  if (isLoggedIn && isFirebaseConfigured()) {
    try {
      const [cloudList, cloudStats] = await Promise.all([
        getFirebaseGrammarProgress(),
        getFirebaseGrammarStats()
      ]);

      const mergedMap: Record<string, TopicProgress> = { ...localProgress };
      for (const cloudItem of cloudList) {
        mergedMap[cloudItem.topic] = mergeTopicProgress(localProgress[cloudItem.topic], cloudItem);
      }

      if (cloudStats?.practiceDates?.length) {
        practiceDates = Array.from(new Set([...practiceDates, ...cloudStats.practiceDates])).sort();
      }

      saveLocalGrammarProgress(mergedMap);
      saveLocalPracticeDates(practiceDates);

      const stats = computeGrammarStudioStats(lessons, mergedMap, practiceDates);
      return { progressMap: mergedMap, practiceDates, stats };
    } catch (error) {
      console.warn('Could not hydrate grammar progress from Firebase, using local:', error);
    }
  }

  const stats = computeGrammarStudioStats(lessons, localProgress, practiceDates);
  return { progressMap: localProgress, practiceDates, stats };
}

export async function resetAllGrammarProgress(
  lessons: GrammarLesson[],
  isLoggedIn: boolean
): Promise<{
  progressMap: Record<string, TopicProgress>;
  practiceDates: string[];
  stats: GrammarStudioStats;
}> {
  localStorage.removeItem(STORAGE_PROGRESS_KEY);
  localStorage.removeItem(STORAGE_DATES_KEY);

  if (isLoggedIn && isFirebaseConfigured()) {
    try {
      await deleteAllFirebaseGrammarProgress();
    } catch (error) {
      console.warn('Failed to delete cloud grammar progress:', error);
    }
  }

  const stats = computeGrammarStudioStats(lessons, {}, []);
  return { progressMap: {}, practiceDates: [], stats };
}

export function getRecommendedNextStep(
  lessons: GrammarLesson[],
  progressMap: Record<string, TopicProgress>
): { topic: GrammarTopic; tier: 1 | 2 | 3; reasonTr: string } {
  // 1. Resume any started topic that still has incomplete tiers
  for (const lesson of lessons) {
    const progress = progressMap[lesson.topic];
    if (!progress) continue;
    for (const tier of [1, 2, 3] as const) {
      if (!progress.tiers[tier]?.completed) {
        return {
          topic: lesson.topic,
          tier,
          reasonTr: `Yarım kalan dersin: Kademe ${tier} seni bekliyor`
        };
      }
    }
  }

  // 2. First unstarted lesson in curriculum order
  for (const lesson of lessons) {
    if (!progressMap[lesson.topic]) {
      return {
        topic: lesson.topic,
        tier: 1,
        reasonTr: 'Müfredatta sıradaki adım'
      };
    }
  }

  // 3. Weakest mastery topic for reinforcement
  const sortedByMastery = [...lessons].sort(
    (a, b) => (progressMap[a.topic]?.masteryScore ?? 0) - (progressMap[b.topic]?.masteryScore ?? 0)
  );
  const weakest = sortedByMastery[0];
  return {
    topic: weakest.topic,
    tier: 3,
    reasonTr: 'Ustalık puanını yükseltmek için tekrar önerisi'
  };
}

export function collectUnresolvedMistakes(
  lessons: GrammarLesson[],
  progressMap: Record<string, TopicProgress>
): Array<{ topic: GrammarTopic; lessonTitle: string; exercise: GrammarExercise }> {
  const items: Array<{ topic: GrammarTopic; lessonTitle: string; exercise: GrammarExercise }> = [];

  for (const lesson of lessons) {
    const progress = progressMap[lesson.topic];
    if (!progress?.mistakeIds?.length) continue;
    const idSet = new Set(progress.mistakeIds);

    for (const quiz of lesson.quizzes) {
      for (const exercise of quiz.exercises) {
        if (idSet.has(exercise.id)) {
          items.push({
            topic: lesson.topic,
            lessonTitle: lesson.title,
            exercise
          });
        }
      }
    }
  }

  return items;
}
