import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  X
} from 'lucide-react';
import { GRAMMAR_TRACKS } from '../../data/grammar/meta';
import {
  GrammarLesson,
  GrammarStudioStats,
  GrammarTopic,
  GrammarTrackId,
  TopicProgress
} from '../../types/grammarLesson';
import { GrammarIcon } from './GrammarIcon';

interface GrammarHubProps {
  lessons: GrammarLesson[];
  progressMap: Record<string, TopicProgress>;
  stats: GrammarStudioStats;
  recommendation: { topic: GrammarTopic; tier: 1 | 2 | 3; reasonTr: string };
  onSelectLesson: (topic: GrammarTopic) => void;
  onQuickStartQuiz: (topic: GrammarTopic, tier: 1 | 2 | 3) => void;
  onStartMistakeDrill: () => void;
  onResetProgress: () => void;
  onBackHome: () => void;
}

export function GrammarHub({
  lessons,
  progressMap,
  stats,
  recommendation,
  onSelectLesson,
  onQuickStartQuiz,
  onStartMistakeDrill,
  onResetProgress,
  onBackHome
}: GrammarHubProps) {
  const [selectedTrack, setSelectedTrack] = useState<'all' | GrammarTrackId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const recommendedLesson = useMemo(
    () => lessons.find(l => l.topic === recommendation.topic) || lessons[0],
    [lessons, recommendation.topic]
  );

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.filter(lesson => {
      if (selectedTrack !== 'all' && lesson.track !== selectedTrack) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        lesson.title,
        lesson.turkishTitle,
        lesson.subtitle,
        lesson.cefrRange,
        ...lesson.summaryPoints,
        ...lesson.keyVocabulary.map(v => `${v.word} ${v.meaningTr}`)
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [lessons, selectedTrack, searchQuery]);

  const tracksToDisplay = useMemo(() => {
    return GRAMMAR_TRACKS.filter(track =>
      filteredLessons.some(lesson => lesson.track === track.id)
    );
  }, [filteredLessons]);

  const totalCompletionPct =
    stats.totalTiers > 0
      ? Math.round((stats.completedTiers / stats.totalTiers) * 100)
      : 0;

  return (
    <div className="gs-hub">
      {/* Top Back Bar */}
      <div className="gs-hub-topbar">
        <button className="gs-ghost-btn" onClick={onBackHome}>
          <ArrowLeft size={16} />
          <span>Ana Sayfaya Dön</span>
        </button>

        <div className="gs-hub-topbar-right">
          {stats.startedTopics > 0 && (
            <button
              className="gs-ghost-btn gs-danger-ghost"
              onClick={onResetProgress}
              title="Tüm gramer ilerlemesini sıfırla"
            >
              <RotateCcw size={15} />
              <span>İlerlemeyi Sıfırla</span>
            </button>
          )}
        </div>
      </div>

      {/* Hero Section */}
      <section className="gs-hero">
        <div className="gs-hero-main">
          <div className="gs-kicker">
            <Sparkles size={13} />
            <span>GRAMER STÜDYOSU · 18 KONU · B1 → C1</span>
          </div>
          <h1>Kuralları Ezberleme, Akışında Ustalaş.</h1>
          <p className="gs-hero-subtitle">
            4 aşamalı yol haritası, Türkçe düşünme tuzakları, 5 farklı alıştırma tipi ve
            Kelime Kasası bağlantısıyla İngilizce cümle mimarini güçlendir.
          </p>

          <div className="gs-hero-actions">
            {recommendedLesson && (
              <button
                className="gs-primary-cta"
                onClick={() => onSelectLesson(recommendedLesson.topic)}
              >
                <Target size={18} />
                <div className="gs-cta-copy">
                  <strong>
                    {stats.startedTopics === 0 ? 'Yolculuğa Başla' : 'Kaldığın Yerden Devam Et'}
                  </strong>
                  <span>
                    {recommendedLesson.title} · {recommendation.reasonTr}
                  </span>
                </div>
                <ArrowRight size={18} className="gs-cta-arrow" />
              </button>
            )}

            {stats.unresolvedMistakesCount > 0 && (
              <button className="gs-mistake-cta" onClick={onStartMistakeDrill}>
                <AlertTriangle size={18} />
                <div className="gs-cta-copy">
                  <strong>Hatalarımı Tekrar Et</strong>
                  <span>{stats.unresolvedMistakesCount} bekleyen soru</span>
                </div>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>

        <div className="gs-hero-metrics">
          <div className="gs-metric-card gs-tone-sky">
            <div className="gs-metric-icon gs-icon-blue">
              <CheckCircle2 size={18} />
            </div>
            <div className="gs-metric-body">
              <span className="gs-metric-label">Kademe İlerlemesi</span>
              <strong className="gs-metric-value">
                {stats.completedTiers}
                <small>/{stats.totalTiers}</small>
              </strong>
              <div className="gs-mini-bar">
                <div className="gs-mini-bar-fill" style={{ width: `${totalCompletionPct}%` }} />
              </div>
            </div>
          </div>

          <div className="gs-metric-card gs-tone-sage">
            <div className="gs-metric-icon gs-icon-emerald">
              <TrendingUp size={18} />
            </div>
            <div className="gs-metric-body">
              <span className="gs-metric-label">Genel Doğruluk</span>
              <strong className="gs-metric-value">%{stats.overallAccuracy}</strong>
              <span className="gs-metric-sub">{stats.totalQuestionsAnswered} soru çözüldü</span>
            </div>
          </div>

          <div className="gs-metric-card gs-tone-apricot">
            <div className="gs-metric-icon gs-icon-amber">
              <Flame size={18} />
            </div>
            <div className="gs-metric-body">
              <span className="gs-metric-label">Günlük Seri</span>
              <strong className="gs-metric-value">
                {stats.currentStreak}
                <small> gün</small>
              </strong>
              <span className="gs-metric-sub">En uzun: {stats.longestStreak} gün</span>
            </div>
          </div>

          <div className="gs-metric-card gs-tone-lavender">
            <div className="gs-metric-icon gs-icon-violet">
              <Award size={18} />
            </div>
            <div className="gs-metric-body">
              <span className="gs-metric-label">Ustalaşılan Konu</span>
              <strong className="gs-metric-value">
                {stats.masteredTopics}
                <small>/{stats.totalTopics}</small>
              </strong>
              <span className="gs-metric-sub">
                {stats.completedTopics} konu tamamen bitti
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <div className="gs-toolbar">
        <div className="gs-track-pills" role="tablist" aria-label="Aşama filtreleri">
          <button
            className={`gs-filter-pill ${selectedTrack === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedTrack('all')}
          >
            <span>Tümü</span>
            <span className="gs-pill-count">{lessons.length}</span>
          </button>
          {GRAMMAR_TRACKS.map(track => {
            const count = lessons.filter(l => l.track === track.id).length;
            return (
              <button
                key={track.id}
                className={`gs-filter-pill ${selectedTrack === track.id ? 'active' : ''}`}
                style={{ '--pill-accent': track.accentColor } as React.CSSProperties}
                onClick={() => setSelectedTrack(track.id)}
              >
                <span
                  className="gs-pill-dot"
                  style={{ backgroundColor: track.accentColor }}
                />
                <span>
                  {track.order}. {track.title}
                </span>
                <span className="gs-pill-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="gs-search-box">
          <Search size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Konu, kural veya kalıp ara..."
            aria-label="Konu veya kural ara"
          />
          {searchQuery && (
            <button
              className="gs-search-clear"
              onClick={() => setSearchQuery('')}
              aria-label="Aramayı temizle"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Tracks & Lesson Cards */}
      {tracksToDisplay.length === 0 ? (
        <div className="gs-empty-search">
          <Search size={36} />
          <h3>Aramana uygun gramer konusu bulunamadı</h3>
          <p>Farklı bir anahtar kelime dene veya tüm aşamaları görüntüle.</p>
          <button
            className="gs-secondary-btn"
            onClick={() => {
              setSearchQuery('');
              setSelectedTrack('all');
            }}
          >
            Filtreleri Temizle
          </button>
        </div>
      ) : (
        <div className="gs-tracks-list">
          {tracksToDisplay.map(track => {
            const trackLessons = filteredLessons.filter(l => l.track === track.id);
            const allTrackLessons = lessons.filter(l => l.track === track.id);
            const trackTotalTiers = allTrackLessons.length * 3;
            const trackCompletedTiers = allTrackLessons.reduce((sum, l) => {
              const p = progressMap[l.topic];
              if (!p) return sum;
              return sum + ([1, 2, 3] as const).filter(t => p.tiers[t]?.completed).length;
            }, 0);

            return (
              <section
                key={track.id}
                className="gs-track-section"
                style={{ '--track-accent': track.accentColor, '--track-soft': track.accentSoft } as React.CSSProperties}
              >
                <div className="gs-track-header">
                  <div className="gs-track-title-group">
                    <span className="gs-track-badge">AŞAMA {track.order}</span>
                    <div>
                      <h2>{track.title}</h2>
                      <p>{track.description}</p>
                    </div>
                  </div>
                  <div className="gs-track-meta">
                    <span className="gs-cefr-chip">{track.cefrRange}</span>
                    <span className="gs-track-progress-label">
                      {trackCompletedTiers}/{trackTotalTiers} kademe
                    </span>
                  </div>
                </div>

                <div className="gs-lesson-grid">
                  {trackLessons.map(lesson => {
                    const progress = progressMap[lesson.topic];
                    const isRecommended = recommendation.topic === lesson.topic;
                    const mistakesCount = progress?.mistakeIds?.length || 0;
                    const masteryScore = progress?.masteryScore || 0;
                    const allCompleted =
                      Boolean(progress?.tiers[1]?.completed) &&
                      Boolean(progress?.tiers[2]?.completed) &&
                      Boolean(progress?.tiers[3]?.completed);

                    return (
                      <article
                        key={lesson.topic}
                        className={`gs-lesson-card ${isRecommended ? 'recommended' : ''} ${allCompleted ? 'completed' : ''}`}
                        style={{ '--card-accent': lesson.accentColor } as React.CSSProperties}
                        onClick={() => onSelectLesson(lesson.topic)}
                      >
                        <div className="gs-card-top">
                          <div className="gs-card-icon">
                            <GrammarIcon name={lesson.iconName} size={20} />
                          </div>
                          <div className="gs-card-badges">
                            {isRecommended && (
                              <span className="gs-rec-pill">Önerilen</span>
                            )}
                            <span className="gs-cefr-chip">{lesson.cefrRange}</span>
                            <span className="gs-time-chip">
                              <Clock size={12} />
                              {lesson.estimatedMinutes} dk
                            </span>
                          </div>
                        </div>

                        <div className="gs-card-body">
                          <div className="gs-card-order">Konu {String(lesson.order).padStart(2, '0')}</div>
                          <h3>{lesson.title}</h3>
                          <div className="gs-card-tr-title">{lesson.turkishTitle}</div>
                          <p>{lesson.subtitle}</p>
                        </div>

                        {/* 3-Tier Status Row */}
                        <div
                          className="gs-card-tiers"
                          onClick={e => e.stopPropagation()}
                        >
                          {([1, 2, 3] as const).map(tierNum => {
                            const tp = progress?.tiers[tierNum];
                            const statusClass = tp?.mastered
                              ? 'mastered'
                              : tp?.completed
                              ? 'completed'
                              : tp
                              ? 'attempted'
                              : 'idle';

                            return (
                              <button
                                key={tierNum}
                                type="button"
                                className={`gs-tier-chip ${statusClass}`}
                                onClick={() => onQuickStartQuiz(lesson.topic, tierNum)}
                                title={`Kademe ${tierNum} quiz'ine direkt başla`}
                              >
                                <span className="gs-tier-chip-label">K{tierNum}</span>
                                <span className="gs-tier-chip-score">
                                  {tp ? `%${tp.bestScore}` : '—'}
                                </span>
                                {tp?.mastered && <Star size={11} className="gs-star-icon" />}
                              </button>
                            );
                          })}
                        </div>

                        <div className="gs-card-footer">
                          <div className="gs-card-footer-left">
                            {mistakesCount > 0 ? (
                              <span className="gs-mistake-pill">
                                {mistakesCount} hata bekliyor
                              </span>
                            ) : masteryScore > 0 ? (
                              <span className="gs-mastery-pill">
                                Ustalık %{masteryScore}
                              </span>
                            ) : (
                              <span className="gs-new-pill">27 soru · 3 kademe</span>
                            )}
                          </div>
                          <span className="gs-card-action">
                            Derse Gir <ArrowRight size={14} />
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
