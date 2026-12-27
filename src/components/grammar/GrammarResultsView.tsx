import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  RotateCcw,
  Star,
  XCircle
} from 'lucide-react';
import { EXERCISE_TYPE_LABELS } from '../../data/grammar/meta';
import {
  getExerciseCorrectAnswerSummary,
  getExercisePromptSummary
} from '../../services/grammarLessonService';
import { GrammarExercise, GrammarLesson } from '../../types/grammarLesson';

export interface QuizRunRecord {
  exercise: GrammarExercise;
  lessonTitle: string;
  lessonTurkishTitle?: string;
  lessonAccentColor?: string;
  isCorrect: boolean;
  userAnswerSummary: string;
  correctAnswerSummary: string;
}

interface GrammarResultsViewProps {
  mode: 'tier' | 'mistake-drill' | 'mixed';
  customTitle?: string;
  lesson?: GrammarLesson;
  tier?: 1 | 2 | 3;
  records: QuizRunRecord[];
  currentStreak: number;
  onRetryAll: () => void;
  onRetryMistakes: (wrongExercises: GrammarExercise[]) => void;
  onNextTier?: () => void;
  onBackToLesson?: () => void;
  onBackToHub: () => void;
}

export function GrammarResultsView({
  mode,
  customTitle,
  lesson,
  tier,
  records,
  currentStreak,
  onRetryAll,
  onRetryMistakes,
  onNextTier,
  onBackToLesson,
  onBackToHub
}: GrammarResultsViewProps) {
  const [filter, setFilter] = useState<'all' | 'wrong' | 'correct'>('all');

  const total = records.length;
  const correctCount = records.filter(r => r.isCorrect).length;
  const wrongRecords = records.filter(r => !r.isCorrect);
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const isMastered = percentage >= 90;
  const isPassed = percentage >= 70;
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percentage / 100) * circumference;

  const filteredRecords = records.filter(r => {
    if (filter === 'wrong') return !r.isCorrect;
    if (filter === 'correct') return r.isCorrect;
    return true;
  });

  const topicBreakdown = (() => {
    const map = new Map<
      string,
      { title: string; turkishTitle?: string; accent: string; total: number; correct: number }
    >();
    for (const r of records) {
      const existing = map.get(r.lessonTitle);
      if (existing) {
        existing.total++;
        if (r.isCorrect) existing.correct++;
      } else {
        map.set(r.lessonTitle, {
          title: r.lessonTitle,
          turkishTitle: r.lessonTurkishTitle,
          accent: r.lessonAccentColor || '#58a6ff',
          total: 1,
          correct: r.isCorrect ? 1 : 0
        });
      }
    }
    return Array.from(map.values());
  })();

  const ringColor = isMastered
    ? '#3fb950'
    : isPassed
    ? '#58a6ff'
    : '#f0883e';

  return (
    <div className="gs-results">
      <div className="gs-results-topbar">
        <button
          className="gs-ghost-btn"
          onClick={onBackToLesson || onBackToHub}
        >
          <ArrowLeft size={16} />
          <span>{onBackToLesson ? 'Derse Dön' : 'Gramer Merkezi'}</span>
        </button>
      </div>

      {/* Summary Hero */}
      <div className="gs-results-hero">
        <div className="gs-score-ring-wrap">
          <svg viewBox="0 0 180 180" className="gs-score-ring">
            <circle className="gs-ring-bg" cx="90" cy="90" r={radius} />
            <circle
              className="gs-ring-fill"
              cx="90"
              cy="90"
              r={radius}
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ stroke: ringColor }}
            />
          </svg>
          <div className="gs-ring-center">
            <strong>%{percentage}</strong>
            <span>
              {correctCount}/{total} doğru
            </span>
          </div>
        </div>

        <div className="gs-results-summary">
          <div className={`gs-results-badge ${isMastered ? 'mastered' : isPassed ? 'passed' : 'retry'}`}>
            {isMastered ? (
              <>
                <Star size={14} /> Ustalık Seviyesi
              </>
            ) : isPassed ? (
              <>
                <Award size={14} /> Kademe Tamamlandı
              </>
            ) : (
              <>
                <RotateCcw size={14} /> Bir Tur Daha Deneyelim
              </>
            )}
          </div>

          <h2>
            {mode === 'mistake-drill'
              ? 'Hata Tekrarı Tamamlandı!'
              : mode === 'mixed'
              ? customTitle || 'Karma Gramer Quiz Tamamlandı!'
              : `${lesson?.title} — Kademe ${tier}`}
          </h2>

          <p>
            {isMastered
              ? 'Harika bir performans! Kuralları bağlam içinde neredeyse hatasız uyguluyorsun.'
              : isPassed
              ? 'Çok iyi gidiyorsun! Aşağıdaki yanlış açıklamalarına göz atıp bir sonraki kademeye geçebilirsin.'
              : 'İyi bir ısınma oldu. Özellikle yanlış yapılan soruların açıklamalarını okuyup tekrar dene—kalıcı öğrenme tam burada başlıyor.'}
          </p>

          <div className="gs-results-pills">
            <span className="gs-res-pill good">
              <CheckCircle2 size={14} /> {correctCount} Doğru
            </span>
            <span className="gs-res-pill bad">
              <XCircle size={14} /> {wrongRecords.length} Yanlış
            </span>
            <span className="gs-res-pill streak">
              <Flame size={14} /> {currentStreak} Günlük Seri
            </span>
          </div>

          <div className="gs-results-actions">
            {onNextTier && isPassed && (
              <button className="gs-accent-btn" onClick={onNextTier}>
                <span>Kademe {(tier || 1) + 1}&apos;e Geç</span>
                <ArrowRight size={16} />
              </button>
            )}

            {wrongRecords.length > 0 && (
              <button
                className="gs-secondary-btn gs-btn-warm"
                onClick={() => onRetryMistakes(wrongRecords.map(r => r.exercise))}
              >
                <RotateCcw size={15} />
                <span>Sadece Yanlışları Tekrarla ({wrongRecords.length})</span>
              </button>
            )}

            <button className="gs-restart-results-btn" onClick={onRetryAll}>
              <RotateCcw size={17} />
              <span>Testi Sıfırdan Yeniden Başlat</span>
            </button>

            {onBackToLesson && (
              <button className="gs-ghost-btn" onClick={onBackToLesson}>
                <BookOpen size={15} />
                <span>Dersi İncele</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Per-Topic Breakdown for Mixed / Multi-topic runs */}
      {(mode === 'mixed' || topicBreakdown.length > 1) && (
        <section className="gs-topic-breakdown">
          <div className="gs-review-head">
            <h3>Konu Bazlı Performans</h3>
            <span className="gs-dots-count">{topicBreakdown.length} farklı konu</span>
          </div>
          <div className="gs-topic-breakdown-grid">
            {topicBreakdown.map(tb => {
              const pctVal = Math.round((tb.correct / tb.total) * 100);
              const tone = pctVal >= 80 ? 'good' : pctVal >= 60 ? 'mid' : 'low';
              return (
                <div
                  key={tb.title}
                  className={`gs-tb-card ${tone}`}
                  style={{ '--tb-accent': tb.accent } as React.CSSProperties}
                >
                  <div className="gs-tb-top">
                    <div>
                      <strong>{tb.title}</strong>
                      {tb.turkishTitle && <span>{tb.turkishTitle}</span>}
                    </div>
                    <strong className={`gs-tb-pct ${tone}`}>%{pctVal}</strong>
                  </div>
                  <div className="gs-mini-bar">
                    <div className="gs-mini-bar-fill" style={{ width: `${pctVal}%` }} />
                  </div>
                  <div className="gs-tb-foot">
                    <span>
                      {tb.correct}/{tb.total} doğru
                    </span>
                    {tb.total - tb.correct > 0 && (
                      <span className="gs-tb-wrong">{tb.total - tb.correct} yanlış</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Detailed Question Review */}
      <section className="gs-review-section">
        <div className="gs-review-head">
          <h3>Soru İncelemesi</h3>
          <div className="gs-review-filters">
            <button
              className={`gs-filter-pill ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Tümü ({total})
            </button>
            <button
              className={`gs-filter-pill ${filter === 'wrong' ? 'active' : ''}`}
              onClick={() => setFilter('wrong')}
            >
              Yanlışlar ({wrongRecords.length})
            </button>
            <button
              className={`gs-filter-pill ${filter === 'correct' ? 'active' : ''}`}
              onClick={() => setFilter('correct')}
            >
              Doğrular ({correctCount})
            </button>
          </div>
        </div>

        <div className="gs-review-list">
          {filteredRecords.map((rec, idx) => (
            <div
              key={`${rec.exercise.id}-${idx}`}
              className={`gs-review-item ${rec.isCorrect ? 'correct' : 'wrong'}`}
            >
              <div className="gs-review-item-head">
                <span className={`gs-review-status ${rec.isCorrect ? 'correct' : 'wrong'}`}>
                  {rec.isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  {rec.isCorrect ? 'Doğru' : 'Yanlış'}
                </span>
                <span className="gs-type-chip">{EXERCISE_TYPE_LABELS[rec.exercise.type]}</span>
                <span className="gs-cefr-chip">{rec.exercise.cefr}</span>
                {(mode === 'mistake-drill' || mode === 'mixed') && (
                  <span className="gs-review-lesson-tag">{rec.lessonTitle}</span>
                )}
              </div>

              <div className="gs-review-prompt">{getExercisePromptSummary(rec.exercise)}</div>

              <div className="gs-review-answers">
                <div className={`gs-ans-box ${rec.isCorrect ? 'correct' : 'wrong'}`}>
                  <small>Senin cevabın:</small>
                  <strong>{rec.userAnswerSummary}</strong>
                </div>
                {!rec.isCorrect && (
                  <div className="gs-ans-box correct">
                    <small>Doğru cevap:</small>
                    <strong>{getExerciseCorrectAnswerSummary(rec.exercise)}</strong>
                  </div>
                )}
              </div>

              <p className="gs-review-explanation">{rec.exercise.explanation}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
