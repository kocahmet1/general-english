import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { LearningHome, LearningLayout } from './components/LearningLayout';
import { ExamSelector } from './components/ExamSelector';
import { ExamView } from './components/ExamView';
import { ImportExamModal } from './components/ImportExamModal';
import { AuthModal } from './components/AuthModal';
import { useAuth } from './contexts/AuthContext';
import { VocabVault } from './components/VocabVault';
import { AdminPage } from './components/AdminPage';
import { PerformanceTracker } from './components/PerformanceTracker';
import { WritingPractice } from './components/WritingPractice';
import type { WritingEvaluationContext } from './types';
import { ReadingComprehension } from './components/ReadingComprehension';
import { SpeakingPractice } from './components/SpeakingPractice';
import { ListeningPractice } from './components/ListeningPractice';
import { IeltsListening } from './components/IeltsListening';
import { GrammarStudio } from './components/grammar/GrammarStudio';
import { MixedGrammarQuizPage } from './components/grammar/MixedGrammarQuizPage';
import { SentenceLab } from './components/SentenceLab';
import { Exam, UserAnswer, VocabWord, PerformanceStats, MistakeRecord, GrammarCategory, WritingSubmission, WritingPrompt, WritingFeedback, ReadingProgress, ReadingStats, ReadingQuestionType, ListeningProgress, ListeningStats, ListeningQuestionType, ListeningPassageType } from './types';
import { getAllExams, getExamById, createExam, parseExamText, deleteExam } from './services/examService';
import { getAllVocabWords, addVocabWord, removeVocabWord } from './services/vocabService';
import { getExplanation, getFullWritingFeedback } from './services/openaiService';
import { sampleReadingPassages } from './data/readingPassages';
import { listeningTests } from './data/listeningQuestions';
import { ieltsListeningTests } from './data/ieltsListeningTests';
import { ieltsListeningAudio } from './data/ieltsListeningAudioManifest';
import {
  isFirebaseConfigured,
  getLocalExams,
  getLocalExamById,
  createLocalExam,
  deleteLocalExam,
  getLocalVocabWords,
  addLocalVocabWord,
  removeLocalVocabWord,
  getWritingPrompts
} from './services/localStorageService';
import {
  addMistakeRecord,
  updateAnswerStats,
  getPerformanceStats,
  getRecentMistakes,
  clearTrackingData,
  getWritingSubmissions,
  saveWritingSubmission,
  updateWritingSubmission,
  deleteWritingSubmission,
  getReadingProgress,
  getAllReadingProgress,
  saveReadingProgress,
  deleteReadingProgress,
  getReadingStats,
  updateReadingStats,
  getListeningProgress,
  getAllListeningProgress,
  saveListeningProgress,
  deleteListeningProgress,
  getListeningStats,
  updateListeningStats,
  getIeltsListeningProgress,
  saveIeltsListeningProgress
} from './services/firebaseUserService';
import { sampleExamQuestions, sampleExamName, sampleExamDescription } from './data/sampleExam';
import { useActivitySession, percent, optionLabel, type ActivitySnapshot } from './hooks/useActivitySession';
import { saveActivity } from './services/activityLogService';
import {
  buildExamSessionKey,
  createAttemptId,
  deleteLocalIeltsListeningProgress,
  deleteLocalListeningProgress,
  deleteLocalReadingProgress,
  getAllLocalListeningProgress,
  getAllLocalReadingProgress,
  getLocalExamProgressSession,
  getLocalIeltsListeningProgress,
  getLocalListeningProgress,
  getLocalReadingProgress,
  hydrateExamProgressSession,
  PersistedExamAnswer,
  PersistedExamSession,
  reconcileExamSessions,
  resetExamProgressSession,
  saveExamProgressSession,
  saveLocalIeltsListeningProgress,
  saveLocalListeningProgress,
  saveLocalReadingProgress
} from './services/quizProgressService';
import type { IeltsListeningProgress } from './types/ieltsListening';
import './App.css';
import './learning.css';

function mapExamSessionToAnswers(session: PersistedExamSession | null): Map<number, UserAnswer> {
  const map = new Map<number, UserAnswer>();
  if (!session) return map;
  for (const entry of Object.values(session.answers)) {
    map.set(entry.questionId, {
      questionId: entry.questionId,
      selectedAnswer: entry.selectedAnswer,
      isCorrect: entry.isCorrect,
      isLoading: false,
      explanation: entry.explanation,
      grammarCategory: entry.grammarCategory as GrammarCategory | undefined,
    });
  }
  return map;
}

function serializeExamAnswers(
  answers: Map<number, UserAnswer>,
  existing?: Record<string, PersistedExamAnswer>
): Record<string, PersistedExamAnswer> {
  const out: Record<string, PersistedExamAnswer> = {};
  const nowIso = new Date().toISOString();
  answers.forEach((ans, qId) => {
    const prev = existing?.[String(qId)];
    out[String(qId)] = {
      questionId: qId,
      selectedAnswer: ans.selectedAnswer,
      isCorrect: ans.isCorrect,
      ...(ans.explanation ? { explanation: ans.explanation } : {}),
      ...(ans.grammarCategory ? { grammarCategory: ans.grammarCategory } : {}),
      answeredAt: prev?.answeredAt || nowIso,
    };
  });
  return out;
}

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const page = location.pathname.replace(/\/$/, '') || '/';
  const selectedExamId = page === '/exams' ? searchParams.get('exam') : null;
  const setSelectedExamId = (id: string | null) => navigate(id ? '/exams?exam=' + encodeURIComponent(id) : '/exams');
  const goHome = () => navigate('/');
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });

  // Firebase check
  const [useFirebase] = useState(isFirebaseConfigured());
  const [openAIConfigured, setOpenAIConfigured] = useState(false);

  // Exam states
  const [exams, setExams] = useState<{ id: string; name: string; description?: string; questionCount: number }[]>([]);
  const [currentExam, setCurrentExam] = useState<Exam | null>(null);
  const [userAnswers, setUserAnswers] = useState<Map<number, UserAnswer>>(new Map());
  const [examResumedCount, setExamResumedCount] = useState(0);
  const [isLoadingExams, setIsLoadingExams] = useState(true);
  const [isLoadingCurrentExam, setIsLoadingCurrentExam] = useState(false);
  const examRequestRef = useRef(0);
  const examSessionRef = useRef<PersistedExamSession | null>(null);

  // Modal states
  const [showImportModal, setShowImportModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Vocab vault state
  const [vocabWords, setVocabWords] = useState<VocabWord[]>([]);

  // Writing practice state
  const [writingSubmissions, setWritingSubmissions] = useState<WritingSubmission[]>([]);
  const [writingPrompts] = useState<WritingPrompt[]>(getWritingPrompts());

  // Reading comprehension state
  const [completedPassageIds, setCompletedPassageIds] = useState<string[]>([]);
  const [readingStats, setReadingStats] = useState<ReadingStats>({ totalPassagesCompleted: 0, totalQuestionsAnswered: 0, totalCorrect: 0, averageScore: 0, passagesByDifficulty: {} as Record<string, number>, questionTypePerformance: {} as any });

  // Listening practice state
  const [completedListeningTestIds, setCompletedListeningTestIds] = useState<string[]>([]);
  const [listeningStats, setListeningStats] = useState<ListeningStats>({ totalTestsCompleted: 0, totalQuestionsAnswered: 0, totalCorrect: 0, averageScore: 0, testsBySection: {} as any, testsByDifficulty: {} as Record<string, number>, questionTypePerformance: {} as any });

  // Performance tracking state
  const { user, logout } = useAuth();
  const [performanceStats, setPerformanceStats] = useState<PerformanceStats>({
    totalAnswered: 0,
    totalCorrect: 0,
    totalIncorrect: 0,
    categoryBreakdown: [],
    weakestAreas: [],
    strongestAreas: []
  });
  const [recentMistakes, setRecentMistakes] = useState<MistakeRecord[]>([]);

  // Activity log: one record per exam attempt, rewritten after every new answer.
  const examSession = useActivitySession(currentExam?.id ?? null);
  const loggedExamAnswers = useRef(0);

  useEffect(() => {
    loggedExamAnswers.current = 0;
  }, [currentExam?.id]);

  useEffect(() => {
    if (!currentExam) return;
    const answered = userAnswers.size;
    if (answered === 0 || answered === loggedExamAnswers.current) return;
    loggedExamAnswers.current = answered;

    const total = currentExam.questions.length;
    const correct = Array.from(userAnswers.values()).filter(a => a.isCorrect).length;
    examSession.record({
      type: 'exam',
      title: currentExam.name,
      itemId: currentExam.id,
      status: answered >= total ? 'completed' : 'in_progress',
      totalQuestions: total,
      answeredCount: answered,
      correctCount: correct,
      scorePercent: percent(correct, answered),
      questions: currentExam.questions
        .filter(q => userAnswers.has(q.id))
        .map(q => {
          const answer = userAnswers.get(q.id)!;
          return {
            prompt: q.questionText,
            given: optionLabel(q.options, answer.selectedAnswer),
            expected: optionLabel(q.options, q.correctAnswer),
            isCorrect: answer.isCorrect,
          };
        }),
    });
  }, [userAnswers, currentExam, examSession]);

  useEffect(() => {
    let isMounted = true;

    fetch('/api/config')
      .then(async response => {
        if (!response.ok) {
          throw new Error('Config request failed');
        }
        return response.json() as Promise<{ openaiConfigured?: boolean }>;
      })
      .then(data => {
        if (isMounted) {
          setOpenAIConfigured(Boolean(data.openaiConfigured));
        }
      })
      .catch(error => {
        console.error('Failed to load runtime config:', error);
        if (isMounted) {
          setOpenAIConfigured(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Load exams and static data on mount
  useEffect(() => {
    loadExams();
    loadVocabWords();
  }, []);

  // Load user data when user changes
  useEffect(() => {
    loadVocabWords();
    if (user) {
      const loadUserData = async () => {
        await loadPerformanceData();
        await loadWritingSubmissions();
        await loadReadingData();
        await loadListeningData();
      };

      loadUserData().catch(error => {
        console.error('Failed to load user data:', error);
      });
    } else {
      setPerformanceStats({
        totalAnswered: 0, totalCorrect: 0, totalIncorrect: 0,
        categoryBreakdown: [], weakestAreas: [], strongestAreas: []
      });
      setRecentMistakes([]);
      setWritingSubmissions([]);
      const localReading = getAllLocalReadingProgress(null);
      setCompletedPassageIds(localReading.filter(p => p.completedAt).map(p => p.passageId));
      setReadingStats({ totalPassagesCompleted: 0, totalQuestionsAnswered: 0, totalCorrect: 0, averageScore: 0, passagesByDifficulty: {} as Record<string, number>, questionTypePerformance: {} as any });
      const localListening = getAllLocalListeningProgress(null);
      setCompletedListeningTestIds(localListening.filter(p => p.completedAt).map(p => p.testId));
      setListeningStats({ totalTestsCompleted: 0, totalQuestionsAnswered: 0, totalCorrect: 0, averageScore: 0, testsBySection: {} as any, testsByDifficulty: {} as Record<string, number>, questionTypePerformance: {} as any });
    }
  }, [user]);

  const loadPerformanceData = async () => {
    if (!user) return;
    try {
      const stats = await getPerformanceStats();
      const recent = await getRecentMistakes(7);
      setPerformanceStats(stats);
      setRecentMistakes(recent);
    } catch (e) {
      console.error(e);
    }
  };

  // Ignore any stale response after switching exams or leaving the page.
  useEffect(() => {
    const request = ++examRequestRef.current;
    if (selectedExamId) {
      loadExam(selectedExamId, request);
    } else {
      setCurrentExam(null);
      setUserAnswers(new Map());
      setExamResumedCount(0);
      examSessionRef.current = null;
      setIsLoadingCurrentExam(false);
    }
    return () => { examRequestRef.current += 1; };
  }, [selectedExamId]);

  // Restore saved exam answers (local + cloud) whenever the active exam or user changes
  useEffect(() => {
    if (!currentExam) return;
    let alive = true;
    const uid = user?.uid ?? null;
    const { session: local } = getLocalExamProgressSession(currentExam.id, uid);
    const localMap = mapExamSessionToAnswers(local);
    examSessionRef.current = local;
    setUserAnswers(localMap);
    setExamResumedCount(localMap.size);
    loggedExamAnswers.current = localMap.size;

    if (uid) {
      hydrateExamProgressSession(currentExam.id, uid).then(cloudOrMerged => {
        if (!alive) return;
        const reconciled = reconcileExamSessions(examSessionRef.current, cloudOrMerged);
        const reconciledMap = mapExamSessionToAnswers(reconciled);
        const prevCount = examSessionRef.current
          ? Object.keys(examSessionRef.current.answers).length
          : 0;
        if (
          reconciled &&
          (reconciled.attemptId !== examSessionRef.current?.attemptId ||
            reconciledMap.size !== prevCount)
        ) {
          examSessionRef.current = reconciled;
          setUserAnswers(reconciledMap);
          setExamResumedCount(reconciledMap.size);
          loggedExamAnswers.current = reconciledMap.size;
        }
      });
    }

    return () => {
      alive = false;
    };
  }, [currentExam?.id, user?.uid]);

  const loadExams = async () => {
    setIsLoadingExams(true);
    try {
      if (useFirebase) {
        // Add timeout for Firebase - fallback to local if it takes too long
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Firebase timeout')), 5000)
        );

        try {
          const examList = await Promise.race([getAllExams(), timeoutPromise]);
          setExams(examList);
        } catch (firebaseError) {
          console.warn('Firebase failed or timed out, using local storage:', firebaseError);
          const examList = getLocalExams();
          setExams(examList);
        }
      } else {
        const examList = getLocalExams();
        setExams(examList);
      }
    } catch (error) {
      console.error('Failed to load exams:', error);
      // Fallback to local storage
      const examList = getLocalExams();
      setExams(examList);
    } finally {
      setIsLoadingExams(false);
    }
  };

  const loadExam = async (examId: string, request: number) => {
    setIsLoadingCurrentExam(true);
    setUserAnswers(new Map());
    try {
      let exam: Exam | null = null;
      if (useFirebase) {
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Firebase timeout')), 5000)
        );
        try {
          exam = await Promise.race([getExamById(examId), timeoutPromise]);
        } catch {
          exam = getLocalExamById(examId);
        }
      } else {
        exam = getLocalExamById(examId);
      }
      if (request === examRequestRef.current) setCurrentExam(exam);
    } catch (error) {
      console.error('Failed to load exam:', error);
      const exam = getLocalExamById(examId);
      if (request === examRequestRef.current) setCurrentExam(exam);
    } finally {
      if (request === examRequestRef.current) setIsLoadingCurrentExam(false);
    }
  };

  const loadVocabWords = async () => {
    try {
      if (useFirebase && user) {
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Firebase timeout')), 5000)
        );
        try {
          const words = await Promise.race([getAllVocabWords(), timeoutPromise]);
          setVocabWords(words);
        } catch {
          const words = getLocalVocabWords();
          setVocabWords(words);
        }
      } else {
        const words = getLocalVocabWords();
        setVocabWords(words);
      }
    } catch (error) {
      console.error('Failed to load vocab words:', error);
      const words = getLocalVocabWords();
      setVocabWords(words);
    }
  };

  const persistExamAnswers = useCallback(
    (examId: string, answers: Map<number, UserAnswer>) => {
      const nowIso = new Date().toISOString();
      const prev = examSessionRef.current;
      const nextSession: PersistedExamSession = {
        version: 1,
        kind: 'exam',
        sessionKey: buildExamSessionKey(examId),
        examId,
        attemptId: prev?.examId === examId ? prev.attemptId : createAttemptId(),
        answers: serializeExamAnswers(answers, prev?.examId === examId ? prev.answers : undefined),
        startedAt: prev?.examId === examId ? prev.startedAt : nowIso,
        updatedAt: nowIso,
      };
      examSessionRef.current = nextSession;
      void saveExamProgressSession(nextSession, user?.uid ?? null);
    },
    [user?.uid]
  );

  const handleAnswer = useCallback(async (questionId: number, selectedAnswer: string) => {
    if (!currentExam) return;

    const question = currentExam.questions.find(q => q.id === questionId);
    if (!question) return;

    const isCorrect = selectedAnswer === question.correctAnswer;

    // Update answer statistics when signed in (never block guests from answering)
    if (user) {
      try {
        await updateAnswerStats(isCorrect);
      } catch (error) {
        console.warn('Could not update answer stats:', error);
      }
    }

    // Set initial answer state and persist immediately
    setUserAnswers(prev => {
      const newAnswers = new Map(prev);
      newAnswers.set(questionId, {
        questionId,
        selectedAnswer,
        isCorrect,
        isLoading: !isCorrect && openAIConfigured,
        explanation: !isCorrect && !openAIConfigured ?
          'OpenAI sunucuda yapılandırılmamış. Açıklama almak için Render ortam değişkenlerine OPENAI_API_KEY ekleyin.' :
          undefined
      });
      persistExamAnswers(currentExam.id, newAnswers);
      return newAnswers;
    });

    // If incorrect and OpenAI is configured, get explanation and track mistake
    if (!isCorrect && openAIConfigured) {
      try {
        const response = await getExplanation(question, selectedAnswer, question.correctAnswer);

        if (user) {
          try {
            await addMistakeRecord(
              currentExam.id,
              questionId,
              question.questionText,
              selectedAnswer,
              question.correctAnswer,
              response.grammarCategory,
              question.difficulty
            );
            await loadPerformanceData();
          } catch (error) {
            console.warn('Could not record mistake:', error);
          }
        }

        setUserAnswers(prev => {
          const newAnswers = new Map(prev);
          const currentAnswer = newAnswers.get(questionId);
          if (currentAnswer) {
            newAnswers.set(questionId, {
              ...currentAnswer,
              isLoading: false,
              explanation: response.explanation,
              grammarCategory: response.grammarCategory
            });
            persistExamAnswers(currentExam.id, newAnswers);
          }
          return newAnswers;
        });
      } catch (error) {
        console.error('Failed to get explanation:', error);
        setUserAnswers(prev => {
          const newAnswers = new Map(prev);
          const currentAnswer = newAnswers.get(questionId);
          if (currentAnswer) {
            newAnswers.set(questionId, {
              ...currentAnswer,
              isLoading: false,
              explanation: 'Açıklama yüklenirken bir hata oluştu. Lütfen tekrar deneyin.'
            });
            persistExamAnswers(currentExam.id, newAnswers);
          }
          return newAnswers;
        });
      }
    } else if (!isCorrect && !openAIConfigured) {
      if (user) {
        try {
          await addMistakeRecord(
            currentExam.id,
            questionId,
            question.questionText,
            selectedAnswer,
            question.correctAnswer,
            'other',
            question.difficulty
          );
          await loadPerformanceData();
        } catch (error) {
          console.warn('Could not record mistake:', error);
        }
      }
    } else if (user) {
      // Correct answer - just reload stats
      void loadPerformanceData();
    }
  }, [currentExam, openAIConfigured, user, persistExamAnswers]);

  const handleImportExam = async (
    name: string,
    description: string,
    examText: string,
    answerKey: string
  ): Promise<boolean> => {
    try {
      const questions = parseExamText(examText, answerKey);

      if (questions.length === 0) {
        console.error('No questions parsed');
        return false;
      }

      let examId: string | null;

      if (useFirebase) {
        examId = await createExam(name, description, questions);
      } else {
        examId = createLocalExam(name, description, questions);
      }

      if (examId) {
        await loadExams();
        setSelectedExamId(examId);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Failed to import exam:', error);
      return false;
    }
  };

  const handleAddToVault = async (word: string, questionContext: string, questionId: number) => {
    if (!selectedExamId) return;

    try {
      let wordId: string | null;

      if (useFirebase && user) {
        wordId = await addVocabWord(word, questionContext, selectedExamId, questionId);
      } else {
        wordId = addLocalVocabWord(word, questionContext, selectedExamId, questionId);
      }

      if (wordId) {
        await loadVocabWords();
      }
    } catch (error) {
      console.error('Failed to add word to vault:', error);
    }
  };

  // Generic handler for adding words to vault from any source (reading, listening, etc.)
  const handleAddToVaultGeneric = async (word: string, questionContext: string, sourceId: string, questionId: number) => {
    try {
      let wordId: string | null;

      if (useFirebase && user) {
        wordId = await addVocabWord(word, questionContext, sourceId, questionId);
      } else {
        wordId = addLocalVocabWord(word, questionContext, sourceId, questionId);
      }

      if (wordId) {
        await loadVocabWords();
      }
    } catch (error) {
      console.error('Failed to add word to vault:', error);
    }
  };

  const handleRemoveFromVault = async (wordId: string) => {
    try {
      let success: boolean;

      if (useFirebase && user) {
        success = await removeVocabWord(wordId);
      } else {
        success = removeLocalVocabWord(wordId);
      }

      if (success) {
        setVocabWords(prev => prev.filter(w => w.id !== wordId));
      }
    } catch (error) {
      console.error('Failed to remove word from vault:', error);
    }
  };

  const handleResetExam = async () => {
    setUserAnswers(new Map());
    setExamResumedCount(0);
    if (currentExam) {
      const fresh = await resetExamProgressSession(currentExam.id, user?.uid ?? null);
      examSessionRef.current = fresh;
    } else {
      examSessionRef.current = null;
    }
    // Answering again after a reset is a new attempt.
    examSession.restart();
    loggedExamAnswers.current = 0;
  };

  const handleClearTrackingData = async () => {
    if (confirm('Tüm performans verilerini silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.')) {
      await clearTrackingData();
      await loadPerformanceData();
    }
  };

  const handleGetMistakesByCategory = (category: GrammarCategory): MistakeRecord[] => {
    return recentMistakes.filter(m => m.grammarCategory === category);
  };

  // Writing Practice Functions
  const loadWritingSubmissions = async () => {
    if (!user) return;
    try {
      const submissions = await getWritingSubmissions();
      setWritingSubmissions(submissions);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSubmitWriting = async (
    text: string,
    context: WritingEvaluationContext,
    promptId?: string,
    timing?: ActivitySnapshot | null
  ): Promise<WritingFeedback | null> => {
    // Calculate word count
    const wordCount = text.trim().split(/\s+/).filter(w => w.length > 0).length;

    // Save submission first (without feedback)
    const submissionId = await saveWritingSubmission({
      promptId,
      promptTitle: context.promptTitle,
      evaluationContext: context,
      originalText: text,
      submittedAt: new Date(),
      wordCount
    });

    if (!submissionId) {
      return null;
    }

    // Activity log: timing was frozen at submit, so waiting for the AI is not counted.
    const logWriting = (feedback: WritingFeedback | null, note?: string) => {
      if (!timing) return;
      const target = context.minWords && context.maxWords
        ? `${context.minWords}–${context.maxWords}`
        : context.minWords ? `en az ${context.minWords}`
        : context.maxWords ? `en fazla ${context.maxWords}`
        : undefined;
      void saveActivity({
        ...timing,
        type: 'writing',
        title: context.promptTitle,
        subtitle: context.examType.toUpperCase(),
        itemId: promptId,
        sourceId: submissionId,
        status: 'completed',
        scorePercent: feedback?.overallScore,
        scoreLabel: feedback ? `${feedback.overallScore}/100` : undefined,
        feedbackSummary: feedback?.summary,
        details: [
          { label: 'Kelime sayısı', value: String(wordCount) },
          ...(target ? [{ label: 'Kelime hedefi', value: target }] : []),
          ...(feedback ? [
            { label: 'Gramer', value: `${feedback.grammarScore}/100` },
            { label: 'Kelime bilgisi', value: `${feedback.vocabularyScore}/100` },
            { label: 'Yapı', value: `${feedback.structureScore}/100` },
            ...(feedback.contentScore != null ? [{ label: 'İçerik', value: `${feedback.contentScore}/100` }] : []),
            { label: 'Bulunan hata', value: String(feedback.errors?.length ?? 0) },
          ] : []),
          ...(note ? [{ label: 'Not', value: note }] : []),
        ],
      });
    };

    // Get AI feedback if OpenAI is configured
    if (openAIConfigured) {
      try {
        const feedback = await getFullWritingFeedback(text, context);

        // Update submission with feedback
        await updateWritingSubmission(submissionId, { feedback });
        logWriting(feedback);

        // Reload submissions
        await loadWritingSubmissions();

        return feedback;
      } catch (error) {
        console.error('Failed to get writing feedback:', error);
        logWriting(null, 'AI değerlendirmesi alınamadı');
        await loadWritingSubmissions();
        throw error;
      }
    } else {
      logWriting(null, 'AI değerlendirmesi kapalı');
      await loadWritingSubmissions();
      return null;
    }
  };

  const handleDeleteWritingSubmission = async (submissionId: string) => {
    await deleteWritingSubmission(submissionId);
    await loadWritingSubmissions();
  };

  // Reading Comprehension Functions
  const loadReadingData = async () => {
    const uid = user?.uid ?? null;
    const localCompleted = getAllLocalReadingProgress(uid)
      .filter(p => p.completedAt)
      .map(p => p.passageId);

    if (!user) {
      setCompletedPassageIds(localCompleted);
      return;
    }
    try {
      const stats = await getReadingStats();
      setReadingStats(stats);
      const allProg = await getAllReadingProgress();
      const cloudCompleted = allProg.filter(p => p.completedAt).map(p => p.passageId);
      setCompletedPassageIds(Array.from(new Set([...cloudCompleted, ...localCompleted])));
    } catch (e) {
      console.error(e);
      setCompletedPassageIds(localCompleted);
    }
  };

  const handleGetReadingProgress = useCallback(async (passageId: string): Promise<ReadingProgress | null> => {
    const uid = user?.uid ?? null;
    if (!uid) return getLocalReadingProgress(passageId, null);

    try {
      const cloud = await getReadingProgress(passageId);
      if (cloud) {
        saveLocalReadingProgress(cloud, uid);
        return cloud;
      }
      // Only migrate work started while signed out (guest); never resurrect a deleted uid cache.
      const guest = getLocalReadingProgress(passageId, null);
      if (guest) {
        void saveReadingProgress(guest).catch(err => console.warn('Could not sync reading progress:', err));
        saveLocalReadingProgress(guest, uid);
        return guest;
      }
      deleteLocalReadingProgress(passageId, uid);
      return null;
    } catch (error) {
      console.warn('Could not load cloud reading progress, using local:', error);
      return getLocalReadingProgress(passageId, uid);
    }
  }, [user?.uid]);

  const handleAnswerReadingQuestion = async (
    passageId: string,
    questionId: number,
    answer: string,
    isCorrect: boolean,
    _questionType: string
  ) => {
    const uid = user?.uid ?? null;
    // Get or create progress for this passage
    let progress = await handleGetReadingProgress(passageId);

    if (!progress) {
      progress = {
        passageId,
        answers: new Map(),
        startedAt: new Date()
      };
    }

    // Add the answer
    const answersMap = progress.answers instanceof Map
      ? progress.answers
      : new Map(Object.entries(progress.answers).map(([k, v]) => [parseInt(k), v]));

    answersMap.set(questionId, {
      questionId,
      selectedAnswer: answer,
      isCorrect
    });

    progress.answers = answersMap;
    saveLocalReadingProgress(progress, uid);
    if (user) {
      try {
        await saveReadingProgress(progress);
      } catch (error) {
        console.warn('Could not sync reading answer to cloud:', error);
      }
    }
  };

  const handleCompleteReadingPassage = async (passageId: string, score: number, difficulty: string) => {
    const uid = user?.uid ?? null;
    // Update progress with completion
    const progress = await handleGetReadingProgress(passageId);
    if (progress) {
      const answersMap = progress.answers instanceof Map
        ? progress.answers
        : new Map(Object.entries(progress.answers).map(([k, v]) => [parseInt(k), v]));

      // Calculate question type results
      const passage = sampleReadingPassages.find(p => p.id === passageId);
      const questionTypeResults: Record<ReadingQuestionType, { correct: number; total: number }> = {} as Record<ReadingQuestionType, { correct: number; total: number }>;

      if (passage) {
        passage.questions.forEach(q => {
          const answer = answersMap.get(q.id);
          if (!questionTypeResults[q.questionType]) {
            questionTypeResults[q.questionType] = { correct: 0, total: 0 };
          }
          questionTypeResults[q.questionType].total += 1;
          if (answer?.isCorrect) {
            questionTypeResults[q.questionType].correct += 1;
          }
        });
      }

      const completedProgress: ReadingProgress = {
        ...progress,
        answers: answersMap,
        completedAt: new Date(),
        score
      };

      saveLocalReadingProgress(completedProgress, uid);

      if (user) {
        try {
          await saveReadingProgress(completedProgress);
          await updateReadingStats(
            true,
            difficulty,
            answersMap.size,
            Array.from(answersMap.values()).filter(a => a.isCorrect).length,
            questionTypeResults
          );
        } catch (error) {
          console.warn('Could not sync completed reading passage:', error);
        }
      }

      await loadReadingData();
    }
  };

  const handleResetReadingProgress = async (passageId: string) => {
    const uid = user?.uid ?? null;
    deleteLocalReadingProgress(passageId, uid);
    if (user) {
      await deleteReadingProgress(passageId);
    }
    await loadReadingData();
  };

  // Listening Practice Functions
  const loadListeningData = async () => {
    const uid = user?.uid ?? null;
    const localCompleted = getAllLocalListeningProgress(uid)
      .filter(p => p.completedAt)
      .map(p => p.testId);

    if (!user) {
      setCompletedListeningTestIds(localCompleted);
      return;
    }
    try {
      const stats = await getListeningStats();
      setListeningStats(stats);
      const allProg = await getAllListeningProgress();
      const cloudCompleted = allProg.filter(p => p.completedAt).map(p => p.testId);
      setCompletedListeningTestIds(Array.from(new Set([...cloudCompleted, ...localCompleted])));
    } catch (e) {
      console.error(e);
      setCompletedListeningTestIds(localCompleted);
    }
  };

  const handleGetListeningProgress = useCallback(async (testId: string): Promise<ListeningProgress | null> => {
    const uid = user?.uid ?? null;
    if (!uid) return getLocalListeningProgress(testId, null);

    try {
      const cloud = await getListeningProgress(testId);
      if (cloud) {
        saveLocalListeningProgress(cloud, uid);
        return cloud;
      }
      const guest = getLocalListeningProgress(testId, null);
      if (guest) {
        void saveListeningProgress(guest).catch(err => console.warn('Could not sync listening progress:', err));
        saveLocalListeningProgress(guest, uid);
        return guest;
      }
      deleteLocalListeningProgress(testId, uid);
      return null;
    } catch (error) {
      console.warn('Could not load cloud listening progress, using local:', error);
      return getLocalListeningProgress(testId, uid);
    }
  }, [user?.uid]);

  const handleAnswerListeningQuestion = async (
    testId: string,
    questionId: number,
    answer: string,
    isCorrect: boolean,
    _questionType: string
  ) => {
    const uid = user?.uid ?? null;
    // Get or create progress for this test
    let progress = await handleGetListeningProgress(testId);

    if (!progress) {
      progress = {
        testId,
        answers: new Map(),
        startedAt: new Date(),
        audioPlayCount: 0
      };
    }

    // Add the answer
    const answersMap = progress.answers instanceof Map
      ? progress.answers
      : new Map(Object.entries(progress.answers).map(([k, v]) => [parseInt(k), v]));

    answersMap.set(questionId, {
      questionId,
      selectedAnswer: answer,
      isCorrect
    });

    progress.answers = answersMap;
    saveLocalListeningProgress(progress, uid);
    if (user) {
      await saveListeningProgress(progress);
    }
  };

  const handleCompleteListeningTest = async (
    testId: string,
    score: number,
    section: ListeningPassageType,
    difficulty: string,
    questionTypeResults: Record<ListeningQuestionType, { correct: number; total: number }>,
    audioPlayCount: number
  ) => {
    const uid = user?.uid ?? null;
    const progress = await handleGetListeningProgress(testId);
    if (!progress) throw new Error('Listening progress not found.');
    const answers = progress.answers instanceof Map ? Array.from(progress.answers.values()) : Object.values(progress.answers);
    saveLocalListeningProgress(
      { ...progress, completedAt: new Date(), score, audioPlayCount },
      uid
    );
    if (user) {
      await updateListeningStats(testId, section, difficulty, answers.length, answers.filter(a => a.isCorrect).length, questionTypeResults, audioPlayCount);
    }
    await loadListeningData();
  };

  const handleResetListeningProgress = async (testId: string) => {
    const uid = user?.uid ?? null;
    deleteLocalListeningProgress(testId, uid);
    if (user) {
      await deleteListeningProgress(testId);
    }
    await loadListeningData();
  };

  // IELTS Listening Persistence (Signed-in Firestore + Guest/Offline Local)
  const handleGetIeltsListeningProgress = useCallback(async (testId: string): Promise<IeltsListeningProgress | null> => {
    const uid = user?.uid ?? null;
    if (!uid) return getLocalIeltsListeningProgress(testId, null);

    try {
      const cloud = await getIeltsListeningProgress(testId);
      if (cloud) {
        saveLocalIeltsListeningProgress(cloud, uid);
        return cloud;
      }
      const guest = getLocalIeltsListeningProgress(testId, null);
      if (guest) {
        void saveIeltsListeningProgress(guest).catch(err => console.warn('Could not sync IELTS progress:', err));
        saveLocalIeltsListeningProgress(guest, uid);
        return guest;
      }
      deleteLocalIeltsListeningProgress(testId, uid);
      return null;
    } catch (error) {
      console.warn('Could not load cloud IELTS listening progress, using local:', error);
      return getLocalIeltsListeningProgress(testId, uid);
    }
  }, [user?.uid]);

  const handleSaveIeltsListeningProgress = useCallback(async (progress: IeltsListeningProgress): Promise<void> => {
    const uid = user?.uid ?? null;
    saveLocalIeltsListeningProgress(progress, uid);
    if (uid) {
      await saveIeltsListeningProgress(progress);
    }
  }, [user?.uid]);

  const handleResetIeltsListeningProgress = useCallback(async (testId: string): Promise<void> => {
    const uid = user?.uid ?? null;
    deleteLocalIeltsListeningProgress(testId, uid);
    if (uid) {
      await deleteListeningProgress(testId);
    }
  }, [user?.uid]);

  const handleLoadSampleExam = async () => {
    try {
      let examId: string | null;

      if (useFirebase) {
        examId = await createExam(sampleExamName, sampleExamDescription, sampleExamQuestions);
      } else {
        examId = createLocalExam(sampleExamName, sampleExamDescription, sampleExamQuestions);
      }

      if (examId) {
        await loadExams();
        setSelectedExamId(examId);
      }
    } catch (error) {
      console.error('Failed to load sample exam:', error);
    }
  };

  const handleDeleteExam = async (examId: string) => {
    try {
      let success: boolean;

      if (useFirebase) {
        success = await deleteExam(examId);
      } else {
        success = deleteLocalExam(examId);
      }

      if (success) {
        // If deleted exam was selected, clear selection
        if (selectedExamId === examId) {
          setSelectedExamId(null);
          setCurrentExam(null);
          setUserAnswers(new Map());
        }
        await loadExams();
      }
    } catch (error) {
      console.error('Failed to delete exam:', error);
    }
  };

  const vocabWordsInVault = vocabWords.map(w => w.word.toLowerCase());

  const validPages = ['/', '/exams', '/exams/manage', '/grammar', '/grammar/mixed', '/reading', '/speaking', '/listening', '/listening/toefl', '/writing', '/sentence-lab', '/performance', '/vocabulary'];
  // TOEFL listening moved from /listening to /listening/toefl; keep old links to a TOEFL test working.
  const legacyToeflTest = page === '/listening' && searchParams.get('test')?.startsWith('toefl-') ? searchParams.get('test') : null;

  return (
    <LearningLayout
      isDarkMode={isDarkMode}
      onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      email={user?.email}
      onLogout={logout}
      onLogin={() => { setAuthMode('login'); setShowAuthModal(true); }}
      onRegister={() => { setAuthMode('register'); setShowAuthModal(true); }}
      vocabCount={vocabWords.length}
    >
      {page === '/' && <LearningHome />}
      {page === '/exams/manage' && <AdminPage
        exams={exams}
        onBack={() => navigate('/exams')}
        onImportExam={() => setShowImportModal(true)}
        onDeleteExam={handleDeleteExam}
        onLoadSampleExam={handleLoadSampleExam}
        useFirebase={useFirebase}
      />}
      {page === '/exams' && <section className="exam-page">
        <div className="exam-page-heading"><h1>Sınav</h1><Link to="/exams/manage">Sınav Yönetimi</Link></div>
        <div className={currentExam ? 'exam-page-layout' : 'exam-selection'}>
          <aside className="exam-selection-sidebar">
            <ExamSelector exams={exams} selectedExamId={selectedExamId} onSelectExam={setSelectedExamId} onDeleteExam={handleDeleteExam} isLoading={isLoadingExams} expanded={!selectedExamId} />
            {!isLoadingExams && exams.length === 0 && <button className="btn-primary" onClick={handleLoadSampleExam}>Örnek Sınav Yükle</button>}
            {currentExam && userAnswers.size > 0 && <div className="quick-stats">
              <h3>Hızlı statistik</h3>
              <div className="stat-row"><span>Cevaplanan:</span><span>{userAnswers.size} / {currentExam.questions.length}</span></div>
              <div className="stat-row correct"><span>Doğru:</span><span>{Array.from(userAnswers.values()).filter(a => a.isCorrect).length}</span></div>
              <div className="stat-row incorrect"><span>Yanlış:</span><span>{Array.from(userAnswers.values()).filter(a => !a.isCorrect).length}</span></div>
            </div>}
          </aside>
          <div className="exam-page-content">
            {isLoadingCurrentExam ? <div className="loading-state" role="status"><div className="spinner-large" /><p>Sınav yükleniyor...</p></div> : currentExam ? <ExamView
              exam={currentExam} userAnswers={userAnswers} resumedCount={examResumedCount} onAnswer={handleAnswer} onAddToVault={handleAddToVault} onResetExam={handleResetExam} vocabWordsInVault={vocabWordsInVault}
            /> : null}
          </div>
        </div>
      </section>}
      {page === '/vocabulary' && <VocabVault isOpen onClose={goHome} vocabWords={vocabWords} onRemoveWord={handleRemoveFromVault} />}
      {page === '/performance' && <PerformanceTracker isOpen onClose={goHome} stats={performanceStats} recentMistakes={recentMistakes} onClearData={handleClearTrackingData} getMistakesByCategory={handleGetMistakesByCategory} />}
      {page === '/writing' && <WritingPractice isOpen onClose={goHome} submissions={writingSubmissions} prompts={writingPrompts} onSubmitWriting={handleSubmitWriting} onDeleteSubmission={handleDeleteWritingSubmission} isOpenAIConfigured={openAIConfigured} />}
      {page === '/reading' && <ReadingComprehension isOpen onClose={goHome} passages={sampleReadingPassages} completedPassageIds={completedPassageIds} stats={readingStats} onAnswerQuestion={handleAnswerReadingQuestion} onCompletePassage={handleCompleteReadingPassage} getProgress={handleGetReadingProgress} onResetProgress={handleResetReadingProgress} onAddToVault={handleAddToVaultGeneric} vocabWordsInVault={vocabWordsInVault} />}
      {page === '/speaking' && <SpeakingPractice isOpen onClose={goHome} isOpenAIConfigured={openAIConfigured} />}
      {page === '/listening' && (legacyToeflTest
        ? <Navigate to={`/listening/toefl?test=${encodeURIComponent(legacyToeflTest)}`} replace />
        : <IeltsListening
          key={user?.uid ?? 'guest'}
          tests={ieltsListeningTests}
          audio={ieltsListeningAudio}
          canSave={true}
          localOnlyNote={!user}
          draftKey={user?.uid ?? 'guest'}
          loadProgress={handleGetIeltsListeningProgress}
          saveProgress={handleSaveIeltsListeningProgress}
          resetProgress={handleResetIeltsListeningProgress}
          onClose={goHome}
        />)}
      {page === '/listening/toefl' && <ListeningPractice isOpen onClose={goHome} tests={listeningTests} completedTestIds={completedListeningTestIds} stats={listeningStats} onAnswerQuestion={handleAnswerListeningQuestion} onCompleteTest={handleCompleteListeningTest} getProgress={handleGetListeningProgress} onResetProgress={handleResetListeningProgress} onAddToVault={handleAddToVaultGeneric} vocabWordsInVault={vocabWordsInVault} userId={user?.uid ?? null} />}
      {page === '/grammar' && (
        <GrammarStudio
          isLoggedIn={Boolean(user)}
          userId={user?.uid ?? null}
          vocabWordsInVault={vocabWordsInVault}
          onAddToVault={handleAddToVaultGeneric}
          onPerformanceUpdated={loadPerformanceData}
          onBackHome={goHome}
        />
      )}
      {page === '/grammar/mixed' && (
        <MixedGrammarQuizPage
          isLoggedIn={Boolean(user)}
          userId={user?.uid ?? null}
          vocabWordsInVault={vocabWordsInVault}
          onAddToVault={handleAddToVaultGeneric}
          onPerformanceUpdated={loadPerformanceData}
        />
      )}
      {page === '/sentence-lab' && <SentenceLab isOpen onClose={goHome} userId={user?.uid ?? null} />}
      {!validPages.includes(page) && <Navigate to="/" replace />}
      <ImportExamModal isOpen={showImportModal} onClose={() => setShowImportModal(false)} onImport={handleImportExam} />
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} initialMode={authMode} />
    </LearningLayout>
  );
}

export default App;
