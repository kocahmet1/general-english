import { GrammarCategory } from './index';

// ===================================
// Grammar Studio — Core Types
// ===================================

export enum GrammarTopic {
  // Track 1: Zamanlar & Olay Akışı
  PresentTenses = 'present-tenses',
  PastTenses = 'past-tenses',
  FutureForms = 'future-forms',
  TenseContrast = 'tense-contrast',

  // Track 2: Kelime Yapıları, Edatlar & Fiil Kalıpları
  Articles = 'articles',
  QuantifiersSva = 'quantifiers-sva',
  Prepositions = 'prepositions',
  GerundsInfinitives = 'gerunds-infinitives',
  Comparatives = 'comparatives',

  // Track 3: İfade Gücü & Phrasal Verbs
  ModalVerbs = 'modal-verbs',
  QuestionFormation = 'question-formation',
  PhrasalVerbsCore = 'phrasal-verbs',
  PhrasalVerbsAdvanced = 'phrasal-verbs-advanced',

  // Track 4: Cümle Mühendisliği & Üst Düzey Yapılar
  Conditionals = 'conditionals',
  PassiveVoice = 'passive-voice',
  ReportedSpeech = 'reported-speech',
  RelativeClauses = 'relative-clauses',
  ClausesEmphasis = 'clauses-and-emphasis'
}

export type GrammarTrackId = 'tenses' | 'patterns' | 'expression' | 'architecture';

export type CefrLevel = 'B1' | 'B2' | 'C1';

export type GrammarIconName =
  | 'Clock'
  | 'History'
  | 'Compass'
  | 'GitCompareArrows'
  | 'Tag'
  | 'Scale'
  | 'MapPin'
  | 'Workflow'
  | 'SlidersHorizontal'
  | 'ShieldCheck'
  | 'HelpCircle'
  | 'Layers'
  | 'Sparkles'
  | 'GitBranch'
  | 'Repeat'
  | 'MessageSquareQuote'
  | 'Link2'
  | 'Crown';

export interface GrammarTrackMeta {
  id: GrammarTrackId;
  order: number;
  title: string;
  subtitle: string;
  cefrRange: string;
  accentColor: string;
  accentSoft: string;
  description: string;
}

// ===================================
// Lesson Content Blocks (Structured, Type-Safe)
// ===================================

export interface LessonVocabItem {
  word: string;
  meaningTr: string;
  partOfSpeech: string;
  example: string;
}

export interface TimelineItem {
  label: string;
  badge: string;
  position:
    | 'past-far'
    | 'past'
    | 'past-to-now'
    | 'now'
    | 'future'
    | 'future-before'
    | 'always';
  description: string;
  example: string;
  translationTr: string;
}

export interface TimelineModule {
  id: string;
  kind: 'timeline';
  title: string;
  subtitle?: string;
  items: TimelineItem[];
}

export interface FormulaGroup {
  name: string;
  badge?: string;
  positive: string;
  negative: string;
  question: string;
  note?: string;
}

export interface FormulasModule {
  id: string;
  kind: 'formulas';
  title: string;
  subtitle?: string;
  groups: FormulaGroup[];
}

export interface UsageExample {
  en: string;
  highlight: string;
  tr: string;
  note?: string;
}

export interface UsageCard {
  heading: string;
  logic: string;
  formula?: string;
  signalWords?: string[];
  examples: UsageExample[];
}

export interface UsageCardsModule {
  id: string;
  kind: 'usage-cards';
  title: string;
  subtitle?: string;
  cards: UsageCard[];
}

export interface ContrastRow {
  aspect: string;
  leftText: string;
  leftExample: string;
  rightText: string;
  rightExample: string;
}

export interface ContrastTableModule {
  id: string;
  kind: 'contrast-table';
  title: string;
  subtitle?: string;
  leftHeader: string;
  rightHeader: string;
  rows: ContrastRow[];
  takeaway: string;
}

export interface PatternItem {
  pattern: string;
  meaningTr: string;
  example: string;
}

export interface PatternGroup {
  badge: string;
  title: string;
  logic: string;
  items: PatternItem[];
}

export interface PatternGridModule {
  id: string;
  kind: 'pattern-grid';
  title: string;
  subtitle?: string;
  groups: PatternGroup[];
}

export interface TurkishTrapItem {
  wrong: string;
  right: string;
  whyTr: string;
}

export interface TurkishTrapsModule {
  id: string;
  kind: 'turkish-traps';
  title: string;
  subtitle?: string;
  traps: TurkishTrapItem[];
}

export type LessonModule =
  | TimelineModule
  | FormulasModule
  | UsageCardsModule
  | ContrastTableModule
  | PatternGridModule
  | TurkishTrapsModule;

export interface QuickCheckItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationTr: string;
}

// ===================================
// Quiz Exercises (5 Interactive Types)
// ===================================

export type ExerciseType =
  | 'mcq'
  | 'contrast'
  | 'spot-error'
  | 'transform'
  | 'context-cloze';

export interface VocabSpotlight {
  word: string;
  meaningTr: string;
  example?: string;
}

interface BaseGrammarExercise {
  id: string;
  tier: 1 | 2 | 3;
  cefr: CefrLevel;
  grammarCategory: GrammarCategory;
  ruleRef: string; // matches a LessonModule.id in the same lesson
  hint: string;
  explanation: string;
  vocabSpotlight?: VocabSpotlight;
}

export interface McqExercise extends BaseGrammarExercise {
  type: 'mcq';
  prompt: string; // includes '___' where the blank renders inline
  context?: string;
  options: [string, string, string, string];
  correctAnswer: string;
}

export interface ContrastExercise extends BaseGrammarExercise {
  type: 'contrast';
  questionTr: string;
  pair?: {
    a: string;
    b: string;
  };
  options: string[];
  correctAnswer: string;
}

export interface SpotErrorExercise extends BaseGrammarExercise {
  type: 'spot-error';
  instructionTr?: string;
  segments: string[]; // sequential chunks forming a natural English sentence
  errorIndex: number; // 0-based index of the erroneous segment
  correctionOptions: string[]; // 3 concise replacement candidates
  correctFix: string;
}

export interface TransformExercise extends BaseGrammarExercise {
  type: 'transform';
  sourceSentence: string;
  keyword: string;
  instructionTr: string;
  targetPrefix: string;
  targetSuffix: string;
  acceptedAnswers: string[]; // acceptedAnswers[0] is displayed as primary model answer
}

export interface ClozeBlank {
  id: number;
  options: string[];
  correctAnswer: string;
  noteTr: string;
}

export interface ContextClozeExercise extends BaseGrammarExercise {
  type: 'context-cloze';
  titleTr: string;
  passageParts: string[]; // length === blanks.length + 1
  blanks: ClozeBlank[];
}

export type GrammarExercise =
  | McqExercise
  | ContrastExercise
  | SpotErrorExercise
  | TransformExercise
  | ContextClozeExercise;

export interface GrammarQuizTier {
  tier: 1 | 2 | 3;
  title: string;
  subtitle: string;
  cefr: CefrLevel;
  exercises: GrammarExercise[];
}

export interface GrammarLesson {
  topic: GrammarTopic;
  track: GrammarTrackId;
  order: number;
  title: string;
  turkishTitle: string;
  subtitle: string;
  cefrRange: string;
  estimatedMinutes: number;
  iconName: GrammarIconName;
  accentColor: string;
  grammarCategory: GrammarCategory;
  summaryPoints: string[];
  keyVocabulary: LessonVocabItem[];
  modules: LessonModule[];
  quickChecks: QuickCheckItem[];
  quizzes: [GrammarQuizTier, GrammarQuizTier, GrammarQuizTier];
}

// ===================================
// Progress & Analytics Types
// ===================================

export interface TierProgress {
  tier: 1 | 2 | 3;
  attempts: number;
  bestScore: number; // 0-100
  lastScore: number; // 0-100
  completed: boolean; // >= 70%
  mastered: boolean; // >= 90%
  questionResults: Record<string, boolean>;
  lastAttemptAt: string; // ISO string
}

export interface TopicProgress {
  topic: GrammarTopic;
  tiers: Partial<Record<1 | 2 | 3, TierProgress>>;
  completedQuickChecks: string[];
  mistakeIds: string[]; // unresolved wrong exercise IDs for Mistake Drill
  totalAnswered: number;
  totalCorrect: number;
  masteryScore: number; // 0-100 across 3 tiers
  lastStudiedAt: string; // ISO string
}

export interface GrammarStudioStats {
  totalTopics: number;
  startedTopics: number;
  completedTopics: number; // all 3 tiers >= 70%
  masteredTopics: number; // masteryScore >= 85% and all 3 tiers completed
  totalTiers: number;
  completedTiers: number;
  masteredTiers: number;
  totalQuestionsAnswered: number;
  totalCorrect: number;
  overallAccuracy: number;
  currentStreak: number;
  longestStreak: number;
  practiceDates: string[]; // YYYY-MM-DD
  unresolvedMistakesCount: number;
  weakTopics: GrammarTopic[];
  strongTopics: GrammarTopic[];
  lastPracticeDate: string | null;
}

export interface GrammarQuestionSubmission {
  exercise: GrammarExercise;
  topic: GrammarTopic;
  isCorrect: boolean;
  userAnswerSummary: string;
  correctAnswerSummary: string;
}

export interface AdminGrammarTopicRow {
  topic: GrammarTopic;
  userEmail: string;
  masteryScore: number;
  completedTiers: number;
  totalAnswered: number;
  totalCorrect: number;
  unresolvedMistakes: number;
  lastStudiedAt: Date;
}
