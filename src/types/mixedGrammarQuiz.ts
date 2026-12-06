import { GrammarTopic } from './grammarLesson';

export type MixedTierFilter = 'all' | '1' | '2' | '3' | '2-3';

export interface MixedGrammarQuizRecord {
  id: string;
  title: string;
  note?: string;
  exerciseIds: string[];
  topicCounts: Partial<Record<GrammarTopic, number>>;
  tierFilter: MixedTierFilter;
  shuffled: boolean;
  createdAt: string; // ISO string
  createdBy: string;
  shareToken: string;
}

export interface DecodedMixedQuizPayload {
  id: string;
  title: string;
  note?: string;
  exerciseIds: string[];
}
