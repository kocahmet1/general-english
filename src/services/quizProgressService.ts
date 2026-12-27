import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { isFirebaseConfigured } from './localStorageService';
import type { ListeningProgress, ReadingProgress } from '../types';
import type { IeltsListeningProgress } from '../types/ieltsListening';
import {
  buildExamSessionKey,
  buildSentenceLabSessionKey,
  createAttemptId,
  listLocalGrammarSessions,
  LOCAL_IELTS_LISTENING_PREFIX,
  LOCAL_LISTENING_PREFIX,
  LOCAL_READING_PREFIX,
  normalizeExamSession,
  normalizeGrammarSession,
  normalizeSentenceLabSession,
  PersistedExamSession,
  PersistedGrammarQuizSession,
  PersistedSentenceLabSession,
  readLocalExamSession,
  readLocalGrammarSession,
  readLocalSentenceLabSession,
  reconcileExamSessions,
  reconcileGrammarSessions,
  reconcileSentenceLabSessions,
  removeLocalSessionRaw,
  sanitizeDocId,
  scopeOf,
  stripUndefinedDeep,
  writeLocalSessionRaw
} from './quizProgressCore';

export * from './quizProgressCore';

const CLOUD_TIMEOUT_MS = 3500;

function activeUid(explicitUid?: string | null): string | null {
  if (explicitUid !== undefined) return explicitUid;
  return auth?.currentUser?.uid ?? null;
}

function canUseCloud(uid: string | null): uid is string {
  return Boolean(uid && isFirebaseConfigured() && auth?.currentUser?.uid === uid);
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Cloud progress timeout')), ms);
    promise.then(
      value => {
        clearTimeout(timer);
        resolve(value);
      },
      err => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

// ===================================
// GRAMMAR QUIZ SESSIONS (Mixed, Tier, Mistake Drill)
// ===================================

export function getLocalGrammarQuizSession(
  sessionKey: string,
  uid?: string | null
): { session: PersistedGrammarQuizSession | null; fromGuest: boolean } {
  return readLocalGrammarSession(sessionKey, activeUid(uid));
}

export async function saveGrammarQuizSession(
  session: PersistedGrammarQuizSession,
  uid?: string | null
): Promise<void> {
  const userId = activeUid(uid);
  const clean = stripUndefinedDeep(session);

  writeLocalSessionRaw(clean.sessionKey, clean, userId);
  if (userId) {
    // Once saved under a signed-in user, clear any guest copy for this quiz so it won't leak.
    removeLocalSessionRaw(clean.sessionKey, null);
  }

  if (canUseCloud(userId)) {
    try {
      await setDoc(doc(db, 'users', userId, 'quizProgress', clean.sessionKey), clean);
    } catch (error) {
      console.warn('Could not sync grammar quiz progress to Firestore:', error);
    }
  }
}

export async function hydrateGrammarQuizSession(
  sessionKey: string,
  uid?: string | null
): Promise<PersistedGrammarQuizSession | null> {
  const userId = activeUid(uid);
  const { session: local, fromGuest } = readLocalGrammarSession(sessionKey, userId);

  if (!canUseCloud(userId)) {
    return local;
  }

  try {
    const snap = await withTimeout(
      getDoc(doc(db, 'users', userId, 'quizProgress', sessionKey)),
      CLOUD_TIMEOUT_MS
    );
    const cloud = snap.exists() ? normalizeGrammarSession(snap.data()) : null;
    const reconciled = reconcileGrammarSessions(local, cloud);

    if (reconciled) {
      writeLocalSessionRaw(sessionKey, reconciled, userId);
      if (fromGuest) {
        removeLocalSessionRaw(sessionKey, null);
      }
      // Push merged/local-newer state back to cloud when needed
      const cloudNeedsUpdate =
        !cloud ||
        reconciled.attemptId !== cloud.attemptId ||
        reconciled.updatedAt > cloud.updatedAt ||
        Object.keys(reconciled.answers).length > Object.keys(cloud.answers).length ||
        (reconciled.completed && !cloud.completed);
      if (cloudNeedsUpdate) {
        void setDoc(
          doc(db, 'users', userId, 'quizProgress', sessionKey),
          stripUndefinedDeep(reconciled)
        ).catch(err => console.warn('Could not push merged grammar quiz progress:', err));
      }
    }

    return reconciled;
  } catch (error) {
    console.warn('Could not load cloud grammar quiz progress, using local:', error);
    return local;
  }
}

export async function listAllGrammarQuizSessions(
  uid?: string | null
): Promise<PersistedGrammarQuizSession[]> {
  const userId = activeUid(uid);
  const localList = listLocalGrammarSessions(userId);
  const byKey = new Map<string, PersistedGrammarQuizSession>();
  for (const item of localList) {
    byKey.set(item.sessionKey, item);
  }

  if (canUseCloud(userId)) {
    try {
      const snap = await withTimeout(
        getDocs(collection(db, 'users', userId, 'quizProgress')),
        CLOUD_TIMEOUT_MS
      );
      snap.forEach(docSnap => {
        const parsed = normalizeGrammarSession(docSnap.data());
        if (!parsed) return;
        const merged = reconcileGrammarSessions(byKey.get(parsed.sessionKey) ?? null, parsed);
        if (merged) {
          byKey.set(parsed.sessionKey, merged);
          writeLocalSessionRaw(parsed.sessionKey, merged, userId);
        }
      });
    } catch (error) {
      console.warn('Could not list cloud grammar quiz sessions:', error);
    }
  }

  return Array.from(byKey.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

// ===================================
// EXAM SESSIONS
// ===================================

export function getLocalExamProgressSession(
  examId: string,
  uid?: string | null
): { session: PersistedExamSession | null; fromGuest: boolean } {
  return readLocalExamSession(examId, activeUid(uid));
}

export async function saveExamProgressSession(
  session: PersistedExamSession,
  uid?: string | null
): Promise<void> {
  const userId = activeUid(uid);
  const clean = stripUndefinedDeep(session);

  writeLocalSessionRaw(clean.sessionKey, clean, userId);
  if (userId) {
    removeLocalSessionRaw(clean.sessionKey, null);
  }

  if (canUseCloud(userId)) {
    try {
      await setDoc(doc(db, 'users', userId, 'quizProgress', clean.sessionKey), clean);
    } catch (error) {
      console.warn('Could not sync exam progress to Firestore:', error);
    }
  }
}

export async function hydrateExamProgressSession(
  examId: string,
  uid?: string | null
): Promise<PersistedExamSession | null> {
  const userId = activeUid(uid);
  const key = buildExamSessionKey(examId);
  const { session: local, fromGuest } = readLocalExamSession(examId, userId);

  if (!canUseCloud(userId)) {
    return local;
  }

  try {
    const snap = await withTimeout(
      getDoc(doc(db, 'users', userId, 'quizProgress', key)),
      CLOUD_TIMEOUT_MS
    );
    const cloud = snap.exists() ? normalizeExamSession(snap.data()) : null;
    const reconciled = reconcileExamSessions(local, cloud);

    if (reconciled) {
      writeLocalSessionRaw(key, reconciled, userId);
      if (fromGuest) removeLocalSessionRaw(key, null);
      const cloudNeedsUpdate =
        !cloud ||
        reconciled.attemptId !== cloud.attemptId ||
        reconciled.updatedAt > cloud.updatedAt ||
        Object.keys(reconciled.answers).length > Object.keys(cloud.answers).length;
      if (cloudNeedsUpdate) {
        void setDoc(
          doc(db, 'users', userId, 'quizProgress', key),
          stripUndefinedDeep(reconciled)
        ).catch(err => console.warn('Could not push merged exam progress:', err));
      }
    }

    return reconciled;
  } catch (error) {
    console.warn('Could not load cloud exam progress, using local:', error);
    return local;
  }
}

export async function resetExamProgressSession(
  examId: string,
  uid?: string | null
): Promise<PersistedExamSession> {
  const now = new Date().toISOString();
  const fresh: PersistedExamSession = {
    version: 1,
    kind: 'exam',
    sessionKey: buildExamSessionKey(examId),
    examId,
    attemptId: createAttemptId(),
    answers: {},
    startedAt: now,
    updatedAt: now,
  };
  await saveExamProgressSession(fresh, uid);
  return fresh;
}

// ===================================
// SENTENCE LAB SESSIONS
// ===================================

export function getLocalSentenceLabProgressSession(
  exerciseType: string,
  uid?: string | null
): { session: PersistedSentenceLabSession | null; fromGuest: boolean } {
  return readLocalSentenceLabSession(exerciseType, activeUid(uid));
}

export async function saveSentenceLabProgressSession(
  session: PersistedSentenceLabSession,
  uid?: string | null
): Promise<void> {
  const userId = activeUid(uid);
  const clean = stripUndefinedDeep(session);

  writeLocalSessionRaw(clean.sessionKey, clean, userId);
  if (userId) {
    removeLocalSessionRaw(clean.sessionKey, null);
  }

  if (canUseCloud(userId)) {
    try {
      await setDoc(doc(db, 'users', userId, 'quizProgress', clean.sessionKey), clean);
    } catch (error) {
      console.warn('Could not sync Sentence Lab progress to Firestore:', error);
    }
  }
}

export async function hydrateSentenceLabProgressSession(
  exerciseType: string,
  uid?: string | null
): Promise<PersistedSentenceLabSession | null> {
  const userId = activeUid(uid);
  const key = buildSentenceLabSessionKey(exerciseType);
  const { session: local, fromGuest } = readLocalSentenceLabSession(exerciseType, userId);

  if (!canUseCloud(userId)) {
    return local;
  }

  try {
    const snap = await withTimeout(
      getDoc(doc(db, 'users', userId, 'quizProgress', key)),
      CLOUD_TIMEOUT_MS
    );
    const cloud = snap.exists() ? normalizeSentenceLabSession(snap.data()) : null;
    const reconciled = reconcileSentenceLabSessions(local, cloud);

    if (reconciled) {
      writeLocalSessionRaw(key, reconciled, userId);
      if (fromGuest) removeLocalSessionRaw(key, null);
      const cloudNeedsUpdate =
        !cloud ||
        reconciled.attemptId !== cloud.attemptId ||
        reconciled.updatedAt > cloud.updatedAt ||
        reconciled.results.length > cloud.results.length;
      if (cloudNeedsUpdate) {
        void setDoc(
          doc(db, 'users', userId, 'quizProgress', key),
          stripUndefinedDeep(reconciled)
        ).catch(err => console.warn('Could not push merged Sentence Lab progress:', err));
      }
    }

    return reconciled;
  } catch (error) {
    console.warn('Could not load cloud Sentence Lab progress, using local:', error);
    return local;
  }
}

export async function resetSentenceLabProgressSession(
  exerciseType: string,
  uid?: string | null
): Promise<PersistedSentenceLabSession> {
  const now = new Date().toISOString();
  const fresh: PersistedSentenceLabSession = {
    version: 1,
    kind: 'sentence-lab',
    sessionKey: buildSentenceLabSessionKey(exerciseType),
    exerciseType,
    attemptId: createAttemptId(),
    currentIndex: 0,
    results: [],
    startedAt: now,
    updatedAt: now,
  };
  await saveSentenceLabProgressSession(fresh, uid);
  return fresh;
}

// ===================================
// LOCAL READING / LISTENING / IELTS PROGRESS (Guest + Local Cache)
// ===================================

function readingKey(passageId: string, uid?: string | null): string {
  return `${LOCAL_READING_PREFIX}:${scopeOf(uid)}:${sanitizeDocId(passageId)}`;
}

function listeningKey(testId: string, uid?: string | null): string {
  return `${LOCAL_LISTENING_PREFIX}:${scopeOf(uid)}:${sanitizeDocId(testId)}`;
}

function listeningNotesKey(testId: string, uid?: string | null): string {
  return `${LOCAL_LISTENING_PREFIX}_notes:${scopeOf(uid)}:${sanitizeDocId(testId)}`;
}

function ieltsListeningKey(testId: string, uid?: string | null): string {
  return `${LOCAL_IELTS_LISTENING_PREFIX}:${scopeOf(uid)}:${sanitizeDocId(testId)}`;
}

function deserializeReading(raw: string | null): ReadingProgress | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data.passageId !== 'string') return null;
    const answers = new Map<number, any>();
    if (data.answers && typeof data.answers === 'object') {
      for (const [k, v] of Object.entries(data.answers)) {
        const num = Number(k);
        if (!Number.isNaN(num)) answers.set(num, v);
      }
    }
    return {
      passageId: data.passageId,
      answers,
      startedAt: data.startedAt ? new Date(data.startedAt) : new Date(),
      ...(data.completedAt ? { completedAt: new Date(data.completedAt) } : {}),
      ...(typeof data.score === 'number' ? { score: data.score } : {}),
    };
  } catch {
    return null;
  }
}

export function getLocalReadingProgress(
  passageId: string,
  uid?: string | null
): ReadingProgress | null {
  try {
    const direct = deserializeReading(localStorage.getItem(readingKey(passageId, uid)));
    if (direct || !uid) return direct;
    return deserializeReading(localStorage.getItem(readingKey(passageId, null)));
  } catch {
    return null;
  }
}

export function getAllLocalReadingProgress(uid?: string | null): ReadingProgress[] {
  const results = new Map<string, ReadingProgress>();
  const prefixes = uid
    ? [`${LOCAL_READING_PREFIX}:guest:`, `${LOCAL_READING_PREFIX}:${scopeOf(uid)}:`]
    : [`${LOCAL_READING_PREFIX}:guest:`];
  try {
    for (const prefix of prefixes) {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith(prefix)) continue;
        const parsed = deserializeReading(localStorage.getItem(key));
        if (parsed) results.set(parsed.passageId, parsed);
      }
    }
  } catch {
    return [];
  }
  return Array.from(results.values());
}

export function saveLocalReadingProgress(
  progress: ReadingProgress,
  uid?: string | null
): void {
  try {
    const answersObj =
      progress.answers instanceof Map
        ? Object.fromEntries(progress.answers)
        : progress.answers;
    localStorage.setItem(
      readingKey(progress.passageId, uid),
      JSON.stringify({
        passageId: progress.passageId,
        answers: answersObj,
        startedAt: progress.startedAt instanceof Date
          ? progress.startedAt.toISOString()
          : progress.startedAt,
        ...(progress.completedAt
          ? {
              completedAt:
                progress.completedAt instanceof Date
                  ? progress.completedAt.toISOString()
                  : progress.completedAt,
            }
          : {}),
        ...(progress.score !== undefined ? { score: progress.score } : {}),
      })
    );
    if (uid) {
      localStorage.removeItem(readingKey(progress.passageId, null));
    }
  } catch (error) {
    console.warn('Could not save local reading progress:', error);
  }
}

export function deleteLocalReadingProgress(
  passageId: string,
  uid?: string | null
): void {
  try {
    localStorage.removeItem(readingKey(passageId, uid));
    localStorage.removeItem(readingKey(passageId, null));
  } catch {
    // ignore
  }
}

function deserializeListening(raw: string | null): ListeningProgress | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data.testId !== 'string') return null;
    const answers = new Map<number, any>();
    if (data.answers && typeof data.answers === 'object') {
      for (const [k, v] of Object.entries(data.answers)) {
        const num = Number(k);
        if (!Number.isNaN(num)) answers.set(num, v);
      }
    }
    return {
      testId: data.testId,
      answers,
      startedAt: data.startedAt ? new Date(data.startedAt) : new Date(),
      ...(data.completedAt ? { completedAt: new Date(data.completedAt) } : {}),
      ...(typeof data.score === 'number' ? { score: data.score } : {}),
      audioPlayCount: typeof data.audioPlayCount === 'number' ? data.audioPlayCount : 0,
    };
  } catch {
    return null;
  }
}

export function getLocalListeningProgress(
  testId: string,
  uid?: string | null
): ListeningProgress | null {
  try {
    const direct = deserializeListening(localStorage.getItem(listeningKey(testId, uid)));
    if (direct || !uid) return direct;
    return deserializeListening(localStorage.getItem(listeningKey(testId, null)));
  } catch {
    return null;
  }
}

export function getAllLocalListeningProgress(uid?: string | null): ListeningProgress[] {
  const results = new Map<string, ListeningProgress>();
  const prefixes = uid
    ? [`${LOCAL_LISTENING_PREFIX}:guest:`, `${LOCAL_LISTENING_PREFIX}:${scopeOf(uid)}:`]
    : [`${LOCAL_LISTENING_PREFIX}:guest:`];
  try {
    for (const prefix of prefixes) {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith(prefix)) continue;
        const parsed = deserializeListening(localStorage.getItem(key));
        if (parsed) results.set(parsed.testId, parsed);
      }
    }
  } catch {
    return [];
  }
  return Array.from(results.values());
}

export function saveLocalListeningProgress(
  progress: ListeningProgress,
  uid?: string | null
): void {
  try {
    const answersObj =
      progress.answers instanceof Map
        ? Object.fromEntries(progress.answers)
        : progress.answers;
    localStorage.setItem(
      listeningKey(progress.testId, uid),
      JSON.stringify({
        testId: progress.testId,
        answers: answersObj,
        startedAt: progress.startedAt instanceof Date
          ? progress.startedAt.toISOString()
          : progress.startedAt,
        ...(progress.completedAt
          ? {
              completedAt:
                progress.completedAt instanceof Date
                  ? progress.completedAt.toISOString()
                  : progress.completedAt,
            }
          : {}),
        ...(progress.score !== undefined ? { score: progress.score } : {}),
        audioPlayCount: progress.audioPlayCount || 0,
      })
    );
    if (uid) {
      localStorage.removeItem(listeningKey(progress.testId, null));
    }
  } catch (error) {
    console.warn('Could not save local listening progress:', error);
  }
}

export function deleteLocalListeningProgress(
  testId: string,
  uid?: string | null
): void {
  try {
    localStorage.removeItem(listeningKey(testId, uid));
    localStorage.removeItem(listeningKey(testId, null));
    localStorage.removeItem(listeningNotesKey(testId, uid));
    localStorage.removeItem(listeningNotesKey(testId, null));
  } catch {
    // ignore
  }
}

export function getLocalListeningNotes(testId: string, uid?: string | null): string {
  try {
    return (
      localStorage.getItem(listeningNotesKey(testId, uid)) ??
      (uid ? localStorage.getItem(listeningNotesKey(testId, null)) : null) ??
      ''
    );
  } catch {
    return '';
  }
}

export function saveLocalListeningNotes(
  testId: string,
  notes: string,
  uid?: string | null
): void {
  try {
    if (!notes) {
      localStorage.removeItem(listeningNotesKey(testId, uid));
    } else {
      localStorage.setItem(listeningNotesKey(testId, uid), notes);
    }
  } catch {
    // ignore
  }
}

function deserializeIeltsListening(raw: string | null): IeltsListeningProgress | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data.testId !== 'string' || data.format !== 'ielts') return null;
    const responses: Record<number, string> = {};
    if (data.responses && typeof data.responses === 'object') {
      for (const [k, v] of Object.entries(data.responses)) {
        if (typeof v === 'string') responses[Number(k)] = v;
      }
    }
    return {
      testId: data.testId,
      format: 'ielts',
      mode: data.mode === 'exam' ? 'exam' : 'practice',
      responses,
      submittedParts: Array.isArray(data.submittedParts) ? data.submittedParts.map(Number) : [],
      startedAt: data.startedAt ? new Date(data.startedAt) : new Date(),
      ...(data.completedAt ? { completedAt: new Date(data.completedAt) } : {}),
      ...(typeof data.rawScore === 'number' ? { rawScore: data.rawScore } : {}),
      ...(typeof data.band === 'number' ? { band: data.band } : {}),
    };
  } catch {
    return null;
  }
}

export function getLocalIeltsListeningProgress(
  testId: string,
  uid?: string | null
): IeltsListeningProgress | null {
  try {
    const direct = deserializeIeltsListening(localStorage.getItem(ieltsListeningKey(testId, uid)));
    if (direct || !uid) return direct;
    return deserializeIeltsListening(localStorage.getItem(ieltsListeningKey(testId, null)));
  } catch {
    return null;
  }
}

export function saveLocalIeltsListeningProgress(
  progress: IeltsListeningProgress,
  uid?: string | null
): void {
  try {
    localStorage.setItem(
      ieltsListeningKey(progress.testId, uid),
      JSON.stringify({
        ...progress,
        startedAt: progress.startedAt instanceof Date
          ? progress.startedAt.toISOString()
          : progress.startedAt,
        ...(progress.completedAt
          ? {
              completedAt:
                progress.completedAt instanceof Date
                  ? progress.completedAt.toISOString()
                  : progress.completedAt,
            }
          : {}),
      })
    );
    if (uid) {
      localStorage.removeItem(ieltsListeningKey(progress.testId, null));
    }
  } catch (error) {
    console.warn('Could not save local IELTS listening progress:', error);
  }
}

export function deleteLocalIeltsListeningProgress(
  testId: string,
  uid?: string | null
): void {
  try {
    localStorage.removeItem(ieltsListeningKey(testId, uid));
    localStorage.removeItem(ieltsListeningKey(testId, null));
  } catch {
    // ignore
  }
}
