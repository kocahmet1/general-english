import {
  CefrLevel,
  ExerciseType,
  GrammarTrackId,
  GrammarTrackMeta
} from '../../types/grammarLesson';

export const GRAMMAR_TRACKS: GrammarTrackMeta[] = [
  {
    id: 'tenses',
    order: 1,
    title: 'Zamanlar & Olay Akışı',
    subtitle: 'Geçmiş, şimdi ve geleceği hikâye akışında ustaca yönet',
    cefrRange: 'B1 → B2',
    accentColor: '#58a6ff',
    accentSoft: 'rgba(88, 166, 255, 0.14)',
    description:
      'İngilizcedeki tüm temel zamanları sadece formül olarak değil, birbirleriyle farkları ve doğal olay akışı içinde kavra.'
  },
  {
    id: 'patterns',
    order: 2,
    title: 'Kelime Yapıları & Edatlar',
    subtitle: 'Doğal kelime eşleşmeleri, tanımlıklar ve fiil kalıpları',
    cefrRange: 'B1 → B2',
    accentColor: '#2dd4bf',
    accentSoft: 'rgba(45, 212, 191, 0.14)',
    description:
      'Türkçe düşünen öğrencilerin en çok puan kaybettiği a/an/the, miktar ifadeleri, edat eşleşmeleri ve V-ing / to V1 kalıplarını oturt.'
  },
  {
    id: 'expression',
    order: 3,
    title: 'İfade Gücü & Phrasal Verbs',
    subtitle: 'Kipler, doğal sorular ve iki kademeli Phrasal Verb ustalığı',
    cefrRange: 'B1 → C1',
    accentColor: '#a371f7',
    accentSoft: 'rgba(163, 113, 247, 0.14)',
    description:
      'Geçmiş çıkarımlar, nazik sorular ve konuşma/okuma İngilizcesinin bel kemiği olan Phrasal Verb mantığını eş anlamlılarıyla birlikte çöz.'
  },
  {
    id: 'architecture',
    order: 4,
    title: 'Cümle Mühendisliği',
    subtitle: 'Şartlar, edilgen yapılar, sıfat cümlecikleri ve ileri vurgular',
    cefrRange: 'B2 → C1',
    accentColor: '#f0883e',
    accentSoft: 'rgba(240, 136, 62, 0.14)',
    description:
      'Basit cümlelerden çıkıp akıcı, güçlü ve üst düzey İngilizce kurmanı sağlayan karmaşık cümle mimarilerini pratikle kalıcı hale getir.'
  }
];

export const TRACK_BY_ID: Record<GrammarTrackId, GrammarTrackMeta> =
  GRAMMAR_TRACKS.reduce((acc, track) => {
    acc[track.id] = track;
    return acc;
  }, {} as Record<GrammarTrackId, GrammarTrackMeta>);

export const EXERCISE_TYPE_LABELS: Record<ExerciseType, string> = {
  mcq: 'Bağlam İçi Seçim',
  contrast: 'Anlam Farkı',
  'spot-error': 'Hata Avı',
  transform: 'Cümle Dönüştürme',
  'context-cloze': 'Mini Paragraf'
};

export const CEFR_DESCRIPTIONS: Record<CefrLevel, string> = {
  B1: 'Orta Seviye',
  B2: 'Üst Orta Seviye',
  C1: 'İleri Seviye'
};
