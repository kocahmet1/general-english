// Pure, framework-agnostic quiz & test session persistence core.
// Handles deterministic keys, localStorage storage (per-user & guest),
// smart resume index calculation, and multi-device reconciliation.

export const QUIZ_PROGRESS_PREFIX = 'em_quiz_progress_v1';
export const LOCAL_READING_PREFIX = 'em_reading_progress_v1';
export const LOCAL_LISTENING_PREFIX = 'em_listening_progress_v1';
export const LOCAL_IELTS_LISTENING_PREFIX = 'em_ielts_listening_progress_v1';

export interface PersistedGrammarAnswer {
  exerciseId: string;
  isCorrect: boolean;
  userAnswerSummary: string;
  correctAnswerSummary: string;
  mcqChoice?: string;
  contrastChoice?: string;
  spotPickedIndex?: number;
  spotPickedFix?: string;
  transformText?: string;
  clozeSelections?: Record<number, string>;
  answeredAt: string;
}

export interface PersistedGrammarQuizSession {
  version: 1;
  kind: 'mixed' | 'tier' | 'mistake-drill';
  sessionKey: string;
  attemptId: string;
  activityId?: string;
  title: string;
  topic?: string;
  tier?: 1 | 2 | 3;
  shareToken?: string;
  mode: 'full' | 'mistakes';
  exerciseIds: string[];
  currentIndex: number;
  answers: Record<string, PersistedGrammarAnswer>;
  completed: boolean;
  startedAt: string;
  updatedAt: string;
  completedAt?: string;
  accumulatedDurationSeconds: number;
}

export interface PersistedExamAnswer {
  questionId: number;
  selectedAnswer: string;
  isCorrect: boolean;
  explanation?: string;
  grammarCategory?: string;
  answeredAt: string;
}

export interface PersistedExamSession {
  version: 1;
  kind: 'exam';
  sessionKey: string;
  examId: string;
  attemptId: string;
  answers: Record<string, PersistedExamAnswer>;
  startedAt: string;
  updatedAt: string;
}

export interface PersistedSentenceLabResult {
  exerciseId: string;
  exerciseType: string;
  exerciseTitle: string;
  level: string;
  focusAreas: string[];
  submittedAnswer: string;
  referenceAnswer: string;
  isCorrect: boolean;
  overallScore: number;
  breakdown: {
    meaning: number;
    grammar: number;
    wordOrder: number;
    punctuation: number;
  };
  feedbackMessages: string[];
  explanation: string;
}

export interface PersistedSentenceLabSession {
  version: 1;
  kind: 'sentence-lab';
  sessionKey: string;
  exerciseType: string;
  attemptId: string;
  currentIndex: number;
  results: PersistedSentenceLabResult[];
  startedAt: string;
  updatedAt: string;
}

export type AnyPersistedQuizSession =
  | PersistedGrammarQuizSession
  | PersistedExamSession
  | PersistedSentenceLabSession;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  readonly length: number;
  key(index: number): string | null;
}

function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Storage blocked (private mode / sandbox)
  }
  return null;
}

// ── Deterministic Keys & IDs ──

export function fnv1aHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

export function sanitizeDocId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
  return (cleaned || 'quiz').slice(0, 120);
}

export function buildMixedQuizSessionKey(quizId: string, exerciseIds: string[]): string {
  const hash = fnv1aHash(exerciseIds.join(','));
  return sanitizeDocId(`mixed_${quizId || 'quiz'}_${hash}`);
}

export function buildGrammarTierSessionKey(topic: string, tier: 1 | 2 | 3): string {
  return sanitizeDocId(`grammar_tier_${topic}_t${tier}`);
}

export function buildGrammarMistakeDrillSessionKey(): string {
  return 'grammar_mistake_drill';
}

export function buildExamSessionKey(examId: string): string {
  return sanitizeDocId(`exam_${examId}`);
}

export function buildSentenceLabSessionKey(exerciseType: string): string {
  return sanitizeDocId(`sentence_lab_${exerciseType}`);
}

export function createAttemptId(): string {
  return `att_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function scopeOf(uid?: string | null): string {
  return uid ? sanitizeDocId(uid) : 'guest';
}

export function storageKeyFor(sessionKey: string, uid?: string | null): string {
  return `${QUIZ_PROGRESS_PREFIX}:${scopeOf(uid)}:${sessionKey}`;
}

// ── Utility: Strip Undefined for Firestore ──

export function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter(item => item !== undefined)
      .map(item => stripUndefinedDeep(item)) as T;
  }
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      if (item !== undefined) {
        out[key] = stripUndefinedDeep(item);
      }
    }
    return out as T;
  }
  return value;
}

// ── Smart Resume Index ──

/**
 * Returns the best question index to show when resuming a test/quiz:
 * - If savedIndex points to an unanswered question, keep savedIndex.
 * - Otherwise, find the first unanswered question after savedIndex (wrapping around).
 * - If all questions are answered, keep clamped savedIndex (or last question).
 */
export function computeResumeIndex(
  itemIds: string[],
  answeredIds: Set<string>,
  savedIndex?: number
): number {
  if (itemIds.length === 0) return 0;

  const clampedSaved =
    typeof savedIndex === 'number' && Number.isFinite(savedIndex)
      ? Math.max(0, Math.min(itemIds.length - 1, Math.floor(savedIndex)))
      : undefined;

  if (clampedSaved !== undefined && !answeredIds.has(itemIds[clampedSaved])) {
    return clampedSaved;
  }

  const startSearch = clampedSaved !== undefined ? clampedSaved + 1 : 0;
  for (let i = startSearch; i < itemIds.length; i++) {
    if (!answeredIds.has(itemIds[i])) return i;
  }
  for (let i = 0; i < startSearch; i++) {
    if (!answeredIds.has(itemIds[i])) return i;
  }

  return clampedSaved ?? itemIds.length - 1;
}

// ── Timestamp & Normalization Helpers ──

function parseTimeMs(iso?: string): number {
  if (!iso) return 0;
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? 0 : ms;
}

export function normalizeGrammarAnswer(raw: unknown): PersistedGrammarAnswer | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  if (typeof data.exerciseId !== 'string' || !data.exerciseId) return null;

  let clozeSelections: Record<number, string> | undefined;
  if (data.clozeSelections && typeof data.clozeSelections === 'object') {
    clozeSelections = {};
    for (const [k, v] of Object.entries(data.clozeSelections as Record<string, unknown>)) {
      const num = Number(k);
      if (!Number.isNaN(num) && typeof v === 'string') {
        clozeSelections[num] = v;
      }
    }
  }

  return {
    exerciseId: data.exerciseId,
    isCorrect: Boolean(data.isCorrect),
    userAnswerSummary: typeof data.userAnswerSummary === 'string' ? data.userAnswerSummary : '',
    correctAnswerSummary: typeof data.correctAnswerSummary === 'string' ? data.correctAnswerSummary : '',
    ...(typeof data.mcqChoice === 'string' ? { mcqChoice: data.mcqChoice } : {}),
    ...(typeof data.contrastChoice === 'string' ? { contrastChoice: data.contrastChoice } : {}),
    ...(typeof data.spotPickedIndex === 'number' ? { spotPickedIndex: data.spotPickedIndex } : {}),
    ...(typeof data.spotPickedFix === 'string' ? { spotPickedFix: data.spotPickedFix } : {}),
    ...(typeof data.transformText === 'string' ? { transformText: data.transformText } : {}),
    ...(clozeSelections ? { clozeSelections } : {}),
    answeredAt: typeof data.answeredAt === 'string' ? data.answeredAt : new Date().toISOString(),
  };
}

export function normalizeGrammarSession(raw: unknown): PersistedGrammarQuizSession | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  if (
    data.kind !== 'mixed' &&
    data.kind !== 'tier' &&
    data.kind !== 'mistake-drill'
  ) {
    return null;
  }
  if (typeof data.sessionKey !== 'string' || !data.sessionKey) return null;
  if (typeof data.attemptId !== 'string' || !data.attemptId) return null;

  const answers: Record<string, PersistedGrammarAnswer> = {};
  if (data.answers && typeof data.answers === 'object') {
    for (const [key, val] of Object.entries(data.answers as Record<string, unknown>)) {
      const normalized = normalizeGrammarAnswer(val);
      if (normalized) {
        answers[normalized.exerciseId || key] = normalized;
      }
    }
  }

  const exerciseIds = Array.isArray(data.exerciseIds)
    ? data.exerciseIds.filter((id): id is string => typeof id === 'string' && id.length > 0)
    : [];

  const tier = data.tier === 1 || data.tier === 2 || data.tier === 3 ? data.tier : undefined;

  return {
    version: 1,
    kind: data.kind,
    sessionKey: data.sessionKey,
    attemptId: data.attemptId,
    ...(typeof data.activityId === 'string' && data.activityId ? { activityId: data.activityId } : {}),
    title: typeof data.title === 'string' ? data.title : 'Gramer Quiz',
    ...(typeof data.topic === 'string' && data.topic ? { topic: data.topic } : {}),
    ...(tier ? { tier } : {}),
    ...(typeof data.shareToken === 'string' && data.shareToken ? { shareToken: data.shareToken } : {}),
    mode: data.mode === 'mistakes' ? 'mistakes' : 'full',
    exerciseIds,
    currentIndex: typeof data.currentIndex === 'number' && Number.isFinite(data.currentIndex)
      ? Math.max(0, Math.floor(data.currentIndex))
      : 0,
    answers,
    completed: Boolean(data.completed),
    startedAt: typeof data.startedAt === 'string' ? data.startedAt : new Date().toISOString(),
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
    ...(typeof data.completedAt === 'string' && data.completedAt ? { completedAt: data.completedAt } : {}),
    accumulatedDurationSeconds:
      typeof data.accumulatedDurationSeconds === 'number' && Number.isFinite(data.accumulatedDurationSeconds)
        ? Math.max(0, Math.round(data.accumulatedDurationSeconds))
        : 0,
  };
}

export function normalizeExamSession(raw: unknown): PersistedExamSession | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  if (data.kind !== 'exam') return null;
  if (typeof data.sessionKey !== 'string' || typeof data.examId !== 'string' || typeof data.attemptId !== 'string') {
    return null;
  }

  const answers: Record<string, PersistedExamAnswer> = {};
  if (data.answers && typeof data.answers === 'object') {
    for (const [key, val] of Object.entries(data.answers as Record<string, unknown>)) {
      if (!val || typeof val !== 'object') continue;
      const entry = val as Record<string, unknown>;
      const qId = typeof entry.questionId === 'number' ? entry.questionId : Number(key);
      if (Number.isNaN(qId) || typeof entry.selectedAnswer !== 'string') continue;
      answers[String(qId)] = {
        questionId: qId,
        selectedAnswer: entry.selectedAnswer,
        isCorrect: Boolean(entry.isCorrect),
        ...(typeof entry.explanation === 'string' ? { explanation: entry.explanation } : {}),
        ...(typeof entry.grammarCategory === 'string' ? { grammarCategory: entry.grammarCategory } : {}),
        answeredAt: typeof entry.answeredAt === 'string' ? entry.answeredAt : new Date().toISOString(),
      };
    }
  }

  return {
    version: 1,
    kind: 'exam',
    sessionKey: data.sessionKey,
    examId: data.examId,
    attemptId: data.attemptId,
    answers,
    startedAt: typeof data.startedAt === 'string' ? data.startedAt : new Date().toISOString(),
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
  };
}

export function normalizeSentenceLabSession(raw: unknown): PersistedSentenceLabSession | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  if (data.kind !== 'sentence-lab') return null;
  if (
    typeof data.sessionKey !== 'string' ||
    typeof data.exerciseType !== 'string' ||
    typeof data.attemptId !== 'string'
  ) {
    return null;
  }

  const results = Array.isArray(data.results)
    ? data.results.filter(
        (item): item is PersistedSentenceLabResult =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as Record<string, unknown>).exerciseId === 'string'
      )
    : [];

  return {
    version: 1,
    kind: 'sentence-lab',
    sessionKey: data.sessionKey,
    exerciseType: data.exerciseType,
    attemptId: data.attemptId,
    currentIndex: typeof data.currentIndex === 'number' && Number.isFinite(data.currentIndex)
      ? Math.max(0, Math.floor(data.currentIndex))
      : 0,
    results,
    startedAt: typeof data.startedAt === 'string' ? data.startedAt : new Date().toISOString(),
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
  };
}

// ── Multi-Device Reconciliation ──

export function reconcileGrammarSessions(
  local: PersistedGrammarQuizSession | null,
  cloud: PersistedGrammarQuizSession | null
): PersistedGrammarQuizSession | null {
  if (!local && !cloud) return null;
  if (local && !cloud) return local;
  if (!local && cloud) return cloud;

  const loc = local!;
  const cld = cloud!;

  // Same attempt across devices: union answers and keep newest metadata.
  if (loc.attemptId === cld.attemptId) {
    const locTime = parseTimeMs(loc.updatedAt);
    const cldTime = parseTimeMs(cld.updatedAt);
    const newer = locTime >= cldTime ? loc : cld;
    const older = newer === loc ? cld : loc;

    const mergedAnswers: Record<string, PersistedGrammarAnswer> = { ...older.answers };
    for (const [id, ans] of Object.entries(newer.answers)) {
      const existing = mergedAnswers[id];
      if (!existing || parseTimeMs(ans.answeredAt) >= parseTimeMs(existing.answeredAt)) {
        mergedAnswers[id] = ans;
      }
    }

    const completed = Boolean(loc.completed || cld.completed);
    const completedAt = loc.completedAt || cld.completedAt;
    const startedAt = parseTimeMs(loc.startedAt) <= parseTimeMs(cld.startedAt)
      ? loc.startedAt
      : cld.startedAt;

    return {
      ...newer,
      activityId: newer.activityId || older.activityId,
      shareToken: newer.shareToken || older.shareToken,
      exerciseIds: newer.exerciseIds.length > 0 ? newer.exerciseIds : older.exerciseIds,
      answers: mergedAnswers,
      completed,
      ...(completedAt ? { completedAt } : {}),
      startedAt,
      updatedAt: newer.updatedAt,
      accumulatedDurationSeconds: Math.max(
        loc.accumulatedDurationSeconds || 0,
        cld.accumulatedDurationSeconds || 0
      ),
    };
  }

  // Different attempts (e.g., user restarted on one device): newer updatedAt wins.
  return parseTimeMs(loc.updatedAt) >= parseTimeMs(cld.updatedAt) ? loc : cld;
}

export function reconcileExamSessions(
  local: PersistedExamSession | null,
  cloud: PersistedExamSession | null
): PersistedExamSession | null {
  if (!local && !cloud) return null;
  if (local && !cloud) return local;
  if (!local && cloud) return cloud;

  const loc = local!;
  const cld = cloud!;

  if (loc.attemptId === cld.attemptId) {
    const locTime = parseTimeMs(loc.updatedAt);
    const cldTime = parseTimeMs(cld.updatedAt);
    const newer = locTime >= cldTime ? loc : cld;
    const older = newer === loc ? cld : loc;

    const mergedAnswers: Record<string, PersistedExamAnswer> = { ...older.answers };
    for (const [key, ans] of Object.entries(newer.answers)) {
      const existing = mergedAnswers[key];
      if (!existing || parseTimeMs(ans.answeredAt) >= parseTimeMs(existing.answeredAt)) {
        mergedAnswers[key] = ans;
      } else if (!existing.explanation && ans.explanation) {
        mergedAnswers[key] = {
          ...existing,
          explanation: ans.explanation,
          grammarCategory: existing.grammarCategory || ans.grammarCategory,
        };
      }
    }

    return {
      ...newer,
      answers: mergedAnswers,
      startedAt: parseTimeMs(loc.startedAt) <= parseTimeMs(cld.startedAt) ? loc.startedAt : cld.startedAt,
      updatedAt: newer.updatedAt,
    };
  }

  return parseTimeMs(loc.updatedAt) >= parseTimeMs(cld.updatedAt) ? loc : cld;
}

export function reconcileSentenceLabSessions(
  local: PersistedSentenceLabSession | null,
  cloud: PersistedSentenceLabSession | null
): PersistedSentenceLabSession | null {
  if (!local && !cloud) return null;
  if (local && !cloud) return local;
  if (!local && cloud) return cloud;

  const loc = local!;
  const cld = cloud!;

  if (loc.attemptId === cld.attemptId) {
    const locTime = parseTimeMs(loc.updatedAt);
    const cldTime = parseTimeMs(cld.updatedAt);
    const newer = locTime >= cldTime ? loc : cld;
    const older = newer === loc ? cld : loc;

    const byId = new Map<string, PersistedSentenceLabResult>();
    for (const r of older.results) byId.set(r.exerciseId, r);
    for (const r of newer.results) byId.set(r.exerciseId, r);

    return {
      ...newer,
      currentIndex: Math.max(loc.currentIndex, cld.currentIndex),
      results: Array.from(byId.values()),
      startedAt: parseTimeMs(loc.startedAt) <= parseTimeMs(cld.startedAt) ? loc.startedAt : cld.startedAt,
      updatedAt: newer.updatedAt,
    };
  }

  return parseTimeMs(loc.updatedAt) >= parseTimeMs(cld.updatedAt) ? loc : cld;
}

export function grammarSessionsEqual(
  a: PersistedGrammarQuizSession | null,
  b: PersistedGrammarQuizSession | null
): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  if (
    a.attemptId !== b.attemptId ||
    a.mode !== b.mode ||
    a.completed !== b.completed ||
    a.currentIndex !== b.currentIndex ||
    a.exerciseIds.length !== b.exerciseIds.length
  ) {
    return false;
  }
  const aKeys = Object.keys(a.answers);
  const bKeys = Object.keys(b.answers);
  if (aKeys.length !== bKeys.length) return false;
  for (const key of aKeys) {
    const aa = a.answers[key];
    const ba = b.answers[key];
    if (!ba || aa.userAnswerSummary !== ba.userAnswerSummary || aa.isCorrect !== ba.isCorrect) {
      return false;
    }
  }
  return true;
}

// ── Local Storage CRUD (Injectable Storage for Testing) ──

export function readLocalSessionRaw(
  sessionKey: string,
  uid?: string | null,
  storage: StorageLike | null = getDefaultStorage()
): unknown | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(storageKeyFor(sessionKey, uid));
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function writeLocalSessionRaw(
  sessionKey: string,
  value: AnyPersistedQuizSession,
  uid?: string | null,
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(storageKeyFor(sessionKey, uid), JSON.stringify(stripUndefinedDeep(value)));
  } catch (error) {
    console.warn('Could not save quiz progress locally:', error);
  }
}

export function removeLocalSessionRaw(
  sessionKey: string,
  uid?: string | null,
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) return;
  try {
    storage.removeItem(storageKeyFor(sessionKey, uid));
  } catch {
    // ignore
  }
}

export function readLocalGrammarSession(
  sessionKey: string,
  uid?: string | null,
  storage: StorageLike | null = getDefaultStorage()
): { session: PersistedGrammarQuizSession | null; fromGuest: boolean } {
  const scoped = normalizeGrammarSession(readLocalSessionRaw(sessionKey, uid, storage));
  if (!uid) {
    return { session: scoped, fromGuest: Boolean(scoped) };
  }
  const guest = normalizeGrammarSession(readLocalSessionRaw(sessionKey, null, storage));
  const guestHasWork = Boolean(guest && Object.keys(guest.answers).length > 0);
  if (guestHasWork && !scoped) {
    return { session: guest, fromGuest: true };
  }
  if (guestHasWork && scoped) {
    const reconciled = reconcileGrammarSessions(guest, scoped);
    const fromGuest = Boolean(reconciled && reconciled.attemptId === guest!.attemptId);
    return { session: reconciled, fromGuest };
  }
  return { session: scoped, fromGuest: false };
}

export function readLocalExamSession(
  examId: string,
  uid?: string | null,
  storage: StorageLike | null = getDefaultStorage()
): { session: PersistedExamSession | null; fromGuest: boolean } {
  const key = buildExamSessionKey(examId);
  const scoped = normalizeExamSession(readLocalSessionRaw(key, uid, storage));
  if (!uid) {
    return { session: scoped, fromGuest: Boolean(scoped) };
  }
  const guest = normalizeExamSession(readLocalSessionRaw(key, null, storage));
  const guestHasWork = Boolean(guest && Object.keys(guest.answers).length > 0);
  if (guestHasWork && !scoped) {
    return { session: guest, fromGuest: true };
  }
  if (guestHasWork && scoped) {
    const reconciled = reconcileExamSessions(guest, scoped);
    const fromGuest = Boolean(reconciled && reconciled.attemptId === guest!.attemptId);
    return { session: reconciled, fromGuest };
  }
  return { session: scoped, fromGuest: false };
}

export function readLocalSentenceLabSession(
  exerciseType: string,
  uid?: string | null,
  storage: StorageLike | null = getDefaultStorage()
): { session: PersistedSentenceLabSession | null; fromGuest: boolean } {
  const key = buildSentenceLabSessionKey(exerciseType);
  const scoped = normalizeSentenceLabSession(readLocalSessionRaw(key, uid, storage));
  if (!uid) {
    return { session: scoped, fromGuest: Boolean(scoped) };
  }
  const guest = normalizeSentenceLabSession(readLocalSessionRaw(key, null, storage));
  const guestHasWork = Boolean(guest && (guest.results.length > 0 || guest.currentIndex > 0));
  if (guestHasWork && !scoped) {
    return { session: guest, fromGuest: true };
  }
  if (guestHasWork && scoped) {
    const reconciled = reconcileSentenceLabSessions(guest, scoped);
    const fromGuest = Boolean(reconciled && reconciled.attemptId === guest!.attemptId);
    return { session: reconciled, fromGuest };
  }
  return { session: scoped, fromGuest: false };
}

export function listLocalGrammarSessions(
  uid?: string | null,
  storage: StorageLike | null = getDefaultStorage()
): PersistedGrammarQuizSession[] {
  if (!storage) return [];
  const byKey = new Map<string, PersistedGrammarQuizSession>();
  const prefixes = uid
    ? [`${QUIZ_PROGRESS_PREFIX}:guest:`, `${QUIZ_PROGRESS_PREFIX}:${scopeOf(uid)}:`]
    : [`${QUIZ_PROGRESS_PREFIX}:guest:`];

  try {
    for (const prefix of prefixes) {
      for (let i = 0; i < storage.length; i++) {
        const k = storage.key(i);
        if (!k || !k.startsWith(prefix)) continue;
        const raw = storage.getItem(k);
        if (!raw) continue;
        try {
          const session = normalizeGrammarSession(JSON.parse(raw));
          if (!session) continue;
          const existing = byKey.get(session.sessionKey);
          byKey.set(
            session.sessionKey,
            existing ? reconcileGrammarSessions(existing, session) || session : session
          );
        } catch {
          // ignore malformed entry
        }
      }
    }
  } catch {
    return [];
  }

  return Array.from(byKey.values()).sort(
    (a, b) => parseTimeMs(b.updatedAt) - parseTimeMs(a.updatedAt)
  );
}
