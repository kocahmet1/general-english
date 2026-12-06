import { GrammarLesson, GrammarTopic } from '../../types/grammarLesson';
import { GRAMMAR_TRACKS, TRACK_BY_ID } from './meta';
import { track1TensesLessons } from './track1Tenses';
import { track2PatternsLessons } from './track2Patterns';
import { track3ExpressionLessons } from './track3Expression';
import { track4ArchitectureLessons } from './track4Architecture';

export { GRAMMAR_TRACKS, TRACK_BY_ID };

export const grammarLessons: GrammarLesson[] = [
  ...track1TensesLessons,
  ...track2PatternsLessons,
  ...track3ExpressionLessons,
  ...track4ArchitectureLessons
].sort((a, b) => a.order - b.order);

export function getLessonByTopic(topic: GrammarTopic): GrammarLesson | undefined {
  return grammarLessons.find(lesson => lesson.topic === topic);
}
