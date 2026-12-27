import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(file) {
  const text = await readFile(new URL(file, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(text, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}

const core = await loadModule('../src/services/quizProgressCore.ts');

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    },
    get length() {
      return map.size;
    },
    key(index) {
      return Array.from(map.keys())[index] ?? null;
    },
  };
}

function makeGrammarSession(overrides = {}) {
  return {
    version: 1,
    kind: 'mixed',
    sessionKey: 'mixed_mq_test_1',
    attemptId: 'att_1',
    title: 'Karma Quiz 1',
    mode: 'full',
    exerciseIds: ['ex1', 'ex2', 'ex3', 'ex4'],
    currentIndex: 0,
    answers: {},
    completed: false,
    startedAt: '2026-12-27T10:00:00.000Z',
    updatedAt: '2026-12-27T10:05:00.000Z',
    accumulatedDurationSeconds: 60,
    ...overrides,
  };
}

test('buildMixedQuizSessionKey is deterministic and distinguishes different exercise sets', () => {
  const k1 = core.buildMixedQuizSessionKey('mq_abc', ['ex1', 'ex2', 'ex3']);
  const k2 = core.buildMixedQuizSessionKey('mq_abc', ['ex1', 'ex2', 'ex3']);
  const k3 = core.buildMixedQuizSessionKey('mq_abc', ['ex1', 'ex2', 'ex4']);
  const k4 = core.buildMixedQuizSessionKey('mixed', ['ex1', 'ex2']);
  const k5 = core.buildMixedQuizSessionKey('mixed', ['ex3', 'ex4']);

  assert.equal(k1, k2);
  assert.notEqual(k1, k3);
  assert.notEqual(k4, k5);
  assert.match(k1, /^[a-zA-Z0-9_-]+$/);
});

test('computeResumeIndex lands on saved unanswered question or advances to first unanswered', () => {
  const ids = ['q1', 'q2', 'q3', 'q4', 'q5'];

  // Saved index points to already-answered Q2 -> advances to Q3 (index 2)
  assert.equal(core.computeResumeIndex(ids, new Set(['q1', 'q2']), 1), 2);

  // Saved index points to unanswered Q4 -> stays on Q4 (index 3)
  assert.equal(core.computeResumeIndex(ids, new Set(['q1', 'q2']), 3), 3);

  // Answered Q1, Q3, Q4, Q5, left off on Q5 -> wraps around to unanswered Q2 (index 1)
  assert.equal(core.computeResumeIndex(ids, new Set(['q1', 'q3', 'q4', 'q5']), 4), 1);

  // All answered -> keeps saved index (clamped)
  assert.equal(core.computeResumeIndex(ids, new Set(ids), 2), 2);
  assert.equal(core.computeResumeIndex(ids, new Set(ids), 99), 4);

  // Nothing answered, no savedIndex -> 0
  assert.equal(core.computeResumeIndex(ids, new Set()), 0);
});

test('reconcileGrammarSessions unions answers for the same attemptId across devices', () => {
  const local = makeGrammarSession({
    attemptId: 'att_shared',
    currentIndex: 1,
    updatedAt: '2026-12-27T10:10:00.000Z',
    accumulatedDurationSeconds: 120,
    answers: {
      ex1: {
        exerciseId: 'ex1',
        isCorrect: true,
        userAnswerSummary: 'go',
        correctAnswerSummary: 'go',
        mcqChoice: 'go',
        answeredAt: '2026-12-27T10:02:00.000Z',
      },
      ex2: {
        exerciseId: 'ex2',
        isCorrect: false,
        userAnswerSummary: 'went',
        correctAnswerSummary: 'has gone',
        mcqChoice: 'went',
        answeredAt: '2026-12-27T10:10:00.000Z',
      },
    },
  });

  const cloud = makeGrammarSession({
    attemptId: 'att_shared',
    currentIndex: 2,
    updatedAt: '2026-12-27T10:15:00.000Z',
    accumulatedDurationSeconds: 180,
    answers: {
      ex1: {
        exerciseId: 'ex1',
        isCorrect: true,
        userAnswerSummary: 'go',
        correctAnswerSummary: 'go',
        mcqChoice: 'go',
        answeredAt: '2026-12-27T10:02:00.000Z',
      },
      ex3: {
        exerciseId: 'ex3',
        isCorrect: true,
        userAnswerSummary: 'had left',
        correctAnswerSummary: 'had left',
        mcqChoice: 'had left',
        answeredAt: '2026-12-27T10:15:00.000Z',
      },
    },
  });

  const merged = core.reconcileGrammarSessions(local, cloud);
  assert.ok(merged);
  assert.deepEqual(Object.keys(merged.answers).sort(), ['ex1', 'ex2', 'ex3']);
  assert.equal(merged.currentIndex, 2);
  assert.equal(merged.accumulatedDurationSeconds, 180);
});

test('reconcileGrammarSessions respects a newer restart tombstone on another device', () => {
  const oldDevice = makeGrammarSession({
    attemptId: 'att_old',
    updatedAt: '2026-12-27T10:10:00.000Z',
    answers: {
      ex1: {
        exerciseId: 'ex1',
        isCorrect: true,
        userAnswerSummary: 'go',
        correctAnswerSummary: 'go',
        answeredAt: '2026-12-27T10:05:00.000Z',
      },
    },
  });

  const restartedOnOtherDevice = makeGrammarSession({
    attemptId: 'att_fresh_reset',
    updatedAt: '2026-12-27T11:00:00.000Z',
    currentIndex: 0,
    answers: {},
    completed: false,
    accumulatedDurationSeconds: 0,
  });

  const reconciled = core.reconcileGrammarSessions(oldDevice, restartedOnOtherDevice);
  assert.equal(reconciled.attemptId, 'att_fresh_reset');
  assert.deepEqual(reconciled.answers, {});
  assert.equal(reconciled.currentIndex, 0);
});

test('localStorage persists guest sessions, isolates users, and migrates guest work on sign-in', () => {
  const storage = createMemoryStorage();
  const key = core.buildMixedQuizSessionKey('mq_guest', ['ex1', 'ex2']);

  // 1. Guest answers 1 question
  const guestSession = makeGrammarSession({
    sessionKey: key,
    attemptId: 'att_guest',
    answers: {
      ex1: {
        exerciseId: 'ex1',
        isCorrect: true,
        userAnswerSummary: 'a',
        correctAnswerSummary: 'a',
        answeredAt: '2026-12-27T12:00:00.000Z',
      },
    },
  });
  core.writeLocalSessionRaw(key, guestSession, null, storage);

  // Guest reload sees their saved work
  const guestRead = core.readLocalGrammarSession(key, null, storage);
  assert.equal(guestRead.fromGuest, true);
  assert.equal(Object.keys(guestRead.session.answers).length, 1);

  // 2. Student signs in as userA -> picks up guest work seamlessly
  const userARead = core.readLocalGrammarSession(key, 'userA', storage);
  assert.equal(userARead.fromGuest, true);
  assert.equal(userARead.session.attemptId, 'att_guest');

  // Persist under userA and remove guest copy (as saveGrammarQuizSession does)
  core.writeLocalSessionRaw(key, userARead.session, 'userA', storage);
  core.removeLocalSessionRaw(key, null, storage);

  // 3. Another student (userB) on same browser does NOT see userA's answers
  const userBRead = core.readLocalGrammarSession(key, 'userB', storage);
  assert.equal(userBRead.session, null);

  // 4. userA still sees their answers
  const userAReload = core.readLocalGrammarSession(key, 'userA', storage);
  assert.equal(userAReload.fromGuest, false);
  assert.equal(Object.keys(userAReload.session.answers).length, 1);
});

test('stripUndefinedDeep removes undefined keys recursively for Firestore safety', () => {
  const dirty = {
    a: 1,
    b: undefined,
    nested: {
      c: 'ok',
      d: undefined,
      arr: [1, undefined, { e: 2, f: undefined }],
    },
  };
  const clean = core.stripUndefinedDeep(dirty);
  assert.deepEqual(clean, {
    a: 1,
    nested: {
      c: 'ok',
      arr: [1, { e: 2 }],
    },
  });
  assert.equal('b' in clean, false);
  assert.equal('d' in clean.nested, false);
});

test('exam and sentence-lab reconciliation merges same attempt and obeys newer resets', () => {
  const examA = {
    version: 1,
    kind: 'exam',
    sessionKey: 'exam_sample_1',
    examId: 'sample_1',
    attemptId: 'att_e1',
    answers: {
      '1': { questionId: 1, selectedAnswer: 'A', isCorrect: true, answeredAt: '2026-12-27T10:00:00.000Z' },
    },
    startedAt: '2026-12-27T10:00:00.000Z',
    updatedAt: '2026-12-27T10:01:00.000Z',
  };
  const examB = {
    version: 1,
    kind: 'exam',
    sessionKey: 'exam_sample_1',
    examId: 'sample_1',
    attemptId: 'att_e1',
    answers: {
      '2': { questionId: 2, selectedAnswer: 'C', isCorrect: false, explanation: 'Because...', answeredAt: '2026-12-27T10:02:00.000Z' },
    },
    startedAt: '2026-12-27T10:00:00.000Z',
    updatedAt: '2026-12-27T10:02:00.000Z',
  };
  const examMerged = core.reconcileExamSessions(examA, examB);
  assert.deepEqual(Object.keys(examMerged.answers).sort(), ['1', '2']);
  assert.equal(examMerged.answers['2'].explanation, 'Because...');

  const examReset = {
    version: 1,
    kind: 'exam',
    sessionKey: 'exam_sample_1',
    examId: 'sample_1',
    attemptId: 'att_e2',
    answers: {},
    startedAt: '2026-12-27T11:00:00.000Z',
    updatedAt: '2026-12-27T11:00:00.000Z',
  };
  const afterReset = core.reconcileExamSessions(examMerged, examReset);
  assert.equal(afterReset.attemptId, 'att_e2');
  assert.deepEqual(afterReset.answers, {});
});
