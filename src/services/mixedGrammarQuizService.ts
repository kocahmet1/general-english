import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
  Timestamp
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { grammarLessons } from '../data/grammar';
import { GrammarExercise, GrammarLesson, GrammarTopic } from '../types/grammarLesson';
import {
  DecodedMixedQuizPayload,
  MixedGrammarQuizRecord,
  MixedTierFilter
} from '../types/mixedGrammarQuiz';
import { isFirebaseConfigured } from './localStorageService';

export const ADMIN_EMAIL = 'ahmetkoc1@gmail.com';

const LOCAL_STORAGE_KEY = 'grammar_studio_mixed_quizzes_v1';

export function isAdminEmail(email?: string | null): boolean {
  return Boolean(email && email.trim().toLowerCase() === ADMIN_EMAIL);
}

// Fast lookup table for all 486 exercises by stable ID
export interface ExerciseLookupEntry {
  topic: GrammarTopic;
  lesson: GrammarLesson;
  exercise: GrammarExercise;
}

let cachedLookup: Map<string, ExerciseLookupEntry> | null = null;

export function getExerciseLookup(): Map<string, ExerciseLookupEntry> {
  if (cachedLookup) return cachedLookup;
  const map = new Map<string, ExerciseLookupEntry>();
  for (const lesson of grammarLessons) {
    for (const quiz of lesson.quizzes) {
      for (const exercise of quiz.exercises) {
        map.set(exercise.id, { topic: lesson.topic, lesson, exercise });
      }
    }
  }
  cachedLookup = map;
  return map;
}

export function getEligibleExercisesForTopic(
  lesson: GrammarLesson,
  tierFilter: MixedTierFilter
): GrammarExercise[] {
  const all = lesson.quizzes.flatMap(q => q.exercises);
  switch (tierFilter) {
    case '1':
      return all.filter(ex => ex.tier === 1);
    case '2':
      return all.filter(ex => ex.tier === 2);
    case '3':
      return all.filter(ex => ex.tier === 3);
    case '2-3':
      return all.filter(ex => ex.tier === 2 || ex.tier === 3);
    case 'all':
    default:
      return all;
  }
}

export function shuffleList<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Selects `count` exercises from `pool`, balancing across available tiers
 * so a topic slice gets a natural variety instead of clumping in one tier.
 */
export function sampleBalancedExercises(
  pool: GrammarExercise[],
  count: number
): GrammarExercise[] {
  if (count <= 0 || pool.length === 0) return [];
  if (count >= pool.length) return shuffleList(pool);

  const byTier: GrammarExercise[][] = [
    shuffleList(pool.filter(e => e.tier === 1)),
    shuffleList(pool.filter(e => e.tier === 2)),
    shuffleList(pool.filter(e => e.tier === 3))
  ].filter(bucket => bucket.length > 0);

  const picked: GrammarExercise[] = [];
  let bucketIdx = 0;

  while (picked.length < count && byTier.some(b => b.length > 0)) {
    const bucket = byTier[bucketIdx % byTier.length];
    if (bucket.length > 0) {
      picked.push(bucket.pop()!);
    }
    bucketIdx++;
  }

  return picked;
}

// ── UTF-8 safe URL-safe Base64 encoding/decoding ──

function utf8ToBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToUtf8(token: string): string {
  const normalized = token.replace(/-/g, '+').replace(/_/g, '/');
  const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  const binary = atob(normalized + padding);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

interface CompactWirePayload {
  v: 1;
  id: string;
  t: string;
  n?: string;
  e: string; // comma-separated exercise IDs
}

export function encodeMixedQuizToken(payload: DecodedMixedQuizPayload): string {
  const wire: CompactWirePayload = {
    v: 1,
    id: payload.id,
    t: payload.title.trim().slice(0, 120),
    ...(payload.note?.trim() ? { n: payload.note.trim().slice(0, 220) } : {}),
    e: payload.exerciseIds.join(',')
  };
  return utf8ToBase64Url(JSON.stringify(wire));
}

export function decodeMixedQuizToken(token: string): DecodedMixedQuizPayload | null {
  try {
    if (!token || token.length < 8) return null;
    const raw = base64UrlToUtf8(token.trim());
    const parsed = JSON.parse(raw) as Partial<CompactWirePayload>;
    if (parsed.v !== 1 || typeof parsed.e !== 'string' || typeof parsed.t !== 'string') {
      return null;
    }

    const lookup = getExerciseLookup();
    const exerciseIds = parsed.e
      .split(',')
      .map(s => s.trim())
      .filter(id => lookup.has(id));

    if (exerciseIds.length === 0) return null;

    return {
      id: typeof parsed.id === 'string' && parsed.id ? parsed.id : 'mixed',
      title: parsed.t || 'Karma Gramer Quiz',
      note: typeof parsed.n === 'string' && parsed.n ? parsed.n : undefined,
      exerciseIds
    };
  } catch {
    return null;
  }
}

export function buildMixedQuizShareUrl(token: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/grammar/mixed?q=${encodeURIComponent(token)}`;
}

export function resolveMixedQuizItems(exerciseIds: string[]): ExerciseLookupEntry[] {
  const lookup = getExerciseLookup();
  return exerciseIds
    .map(id => lookup.get(id))
    .filter((entry): entry is ExerciseLookupEntry => Boolean(entry));
}

export function createShortQuizId(): string {
  return `mq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

// ── Admin Quiz Library Persistence (Firestore users/{uid}/mixedQuizzes + localStorage) ──

function loadLocalSavedMixedQuizzes(): MixedGrammarQuizRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalSavedMixedQuizzes(list: MixedGrammarQuizRecord[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
  } catch (error) {
    console.warn('Could not save mixed quizzes locally:', error);
  }
}

export async function listSavedMixedQuizzes(): Promise<MixedGrammarQuizRecord[]> {
  const local = loadLocalSavedMixedQuizzes();
  const uid = auth?.currentUser?.uid;

  if (uid && isFirebaseConfigured()) {
    try {
      const ref = collection(db, 'users', uid, 'mixedQuizzes');
      const snap = await getDocs(query(ref, orderBy('createdAt', 'desc')));
      const cloud: MixedGrammarQuizRecord[] = snap.docs.map(docSnap => {
        const data = docSnap.data();
        return {
          id: data.id || docSnap.id,
          title: data.title || 'Karma Gramer Quiz',
          note: data.note || undefined,
          exerciseIds: Array.isArray(data.exerciseIds) ? data.exerciseIds : [],
          topicCounts: data.topicCounts || {},
          tierFilter: (data.tierFilter || 'all') as MixedTierFilter,
          shuffled: Boolean(data.shuffled),
          createdAt: data.createdAt?.toDate
            ? data.createdAt.toDate().toISOString()
            : (typeof data.createdAt === 'string' ? data.createdAt : new Date().toISOString()),
          createdBy: data.createdBy || ADMIN_EMAIL,
          shareToken: data.shareToken || ''
        };
      });

      // Merge cloud + local by ID (prefer cloud)
      const byId = new Map<string, MixedGrammarQuizRecord>();
      for (const item of local) byId.set(item.id, item);
      for (const item of cloud) byId.set(item.id, item);
      const merged = Array.from(byId.values()).sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      );
      saveLocalSavedMixedQuizzes(merged);
      return merged;
    } catch (error) {
      console.warn('Could not load mixed quizzes from Firestore, using local:', error);
    }
  }

  return local.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveMixedQuizRecord(record: MixedGrammarQuizRecord): Promise<void> {
  const existing = loadLocalSavedMixedQuizzes().filter(item => item.id !== record.id);
  saveLocalSavedMixedQuizzes([record, ...existing]);

  const uid = auth?.currentUser?.uid;
  if (uid && isFirebaseConfigured()) {
    try {
      await setDoc(doc(db, 'users', uid, 'mixedQuizzes', record.id), {
        ...record,
        note: record.note || null,
        createdAt: Timestamp.fromDate(new Date(record.createdAt))
      });
    } catch (error) {
      console.warn('Could not sync mixed quiz to Firestore:', error);
    }
  }
}

export async function deleteMixedQuizRecord(quizId: string): Promise<void> {
  const next = loadLocalSavedMixedQuizzes().filter(item => item.id !== quizId);
  saveLocalSavedMixedQuizzes(next);

  const uid = auth?.currentUser?.uid;
  if (uid && isFirebaseConfigured()) {
    try {
      await deleteDoc(doc(db, 'users', uid, 'mixedQuizzes', quizId));
    } catch (error) {
      console.warn('Could not delete mixed quiz from Firestore:', error);
    }
  }
}
