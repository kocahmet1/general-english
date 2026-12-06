import { GrammarLesson, GrammarTopic } from '../../types/grammarLesson';

// ============================================================================
// TRACK 4: CÜMLE MÜHENDİSLİĞİ & ÜST DÜZEY YAPILAR (Architecture Track)
// Lessons 14–18 | Accent: #f0883e | 5 Lessons × 27 Exercises = 135 Exercises
// ============================================================================

export const track4ArchitectureLessons: GrammarLesson[] = [
  // ==========================================================================
  // LESSON 14: CONDITIONALS & WISH CLAUSES
  // ==========================================================================
  {
    topic: GrammarTopic.Conditionals,
    track: 'architecture',
    order: 14,
    title: 'Conditionals & Wish Clauses',
    turkishTitle: 'Şart ve Keşke Cümleleri',
    subtitle:
      'Gerçek olasılıklardan hayali senaryolara, çapraz zamanlı karışık şartlara (Mixed) ve "keşke" (I wish / If only) yapılarına tam hakimiyet',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 20,
    iconName: 'GitBranch',
    accentColor: '#f0883e',
    grammarCategory: 'conditionals',
    summaryPoints: [
      'Zero ve 1st Conditional bilimsel gerçekler ile gerçekleşebilir gelecek senaryoları için kullanılır; if-clause içinde asla "will" yer almaz.',
      '2nd Conditional şu anki hayali durumları (özellikle "If I were..."), 3rd Conditional ise geçmişte gerçekleşmemiş olayları ve pişmanlıkları anlatır.',
      'Mixed Conditionals iki farklı zamanı köprüler: geçmişteki bir eylemin bugünkü sonucu (If + Past Perfect, would + V1) veya kalıcı bir özelliğin geçmişteki etkisi (If + Past Simple, would have + V3).',
      '"I wish / If only" yapısında bugünkü dilekler için Past Simple, geçmiş pişmanlıklar için Past Perfect, rahatsız edici alışkanlıkların değişmesi için "would + V1" kullanılır.'
    ],
    keyVocabulary: [
      {
        word: 'postpone',
        meaningTr: 'ertelemek',
        partOfSpeech: 'verb',
        example: 'If heavy clouds roll in, the astronomy club will postpone the stargazing night.'
      },
      {
        word: 'precaution',
        meaningTr: 'önlem, tedbir',
        partOfSpeech: 'noun',
        example: 'Pack a spare flashlight as a precaution in case the batteries die on the trail.'
      },
      {
        word: 'spare',
        meaningTr: 'yedek, fazladan',
        partOfSpeech: 'adjective',
        example: 'Mert always carries a spare guitar string in case one snaps mid-song.'
      },
      {
        word: 'qualify',
        meaningTr: 'elemeyi geçmek, hak kazanmak',
        partOfSpeech: 'verb',
        example: 'If our robotics team had fixed the sensor, we would have qualified for the finals.'
      },
      {
        word: 'calibrate',
        meaningTr: 'kalibre etmek, hassas ayar yapmak',
        partOfSpeech: 'verb',
        example: 'The drone will not fly straight unless you calibrate its compass first.'
      },
      {
        word: 'provided that',
        meaningTr: '... şartıyla, koşuluyla',
        partOfSpeech: 'conjunction',
        example: 'You can borrow my vintage lens provided that you keep the cap on.'
      },
      {
        word: 'spoiler',
        meaningTr: 'sürprizbozan (film/kitap sonunu açığa çıkaran bilgi)',
        partOfSpeech: 'noun',
        example: 'I wish my classmates would stop posting spoilers before the weekend.'
      }
    ],
    modules: [
      {
        id: 'cd-formulas',
        kind: 'formulas',
        title: 'Şart Cümleleri Formül Haritası (Zero → Mixed)',
        subtitle: 'Koşul (if-clause) ve sonuç (main clause) zaman uyumu',
        groups: [
          {
            name: 'Zero Conditional (Bilimsel Gerçekler & Kurallar)',
            badge: 'Her Zaman Geçerli',
            positive: 'If + Present Simple, Present Simple',
            negative: 'If + don\'t/doesn\'t + V1, don\'t/doesn\'t + V1',
            question: 'What happens if you heat ice above 0°C?',
            note: 'Genel doğa yasaları ve kesin alışkanlıklarda "if" yerine "when" de kullanılabilir.'
          },
          {
            name: '1st Conditional (Gerçek Gelecek Olasılığı)',
            badge: 'Olası Gelecek',
            positive: 'If + Present Simple, will / can / might / should + V1',
            negative: 'If + don\'t/doesn\'t + V1, won\'t + V1',
            question: 'Will we cancel the hike if it rains tomorrow?',
            note: 'If bulunan yan cümlede Türkçedeki "-ecek" hissine kapılıp asla "will" kullanma!'
          },
          {
            name: '2nd Conditional (Şimdiki / Gelecek Hayali Durum)',
            badge: 'Gerçek Dışı (Şimdi)',
            positive: 'If + Past Simple (were), would / could / might + V1',
            negative: 'If + didn\'t + V1, wouldn\'t + V1',
            question: 'What would you build if you had a 3D printer?',
            note: 'Tüm öznelerde (özellikle "If I were you") "were" kullanımı B2/C1 düzeyinde çok doğaldır.'
          },
          {
            name: '3rd Conditional (Geçmişteki Gerçekleşmemiş Senaryo)',
            badge: 'Geçmiş Pişmanlık',
            positive: 'If + had + V3, would / could / might + have + V3',
            negative: 'If + hadn\'t + V3, wouldn\'t have + V3',
            question: 'Would they have won if the goalkeeper hadn\'t slipped?',
            note: 'Geçmişi artık değiştiremeyiz; sadece "öyle olsaydı böyle olurdu" diye kurgularız.'
          },
          {
            name: 'Mixed Conditional (Çapraz Zaman Köprüleri)',
            badge: 'B2 Üst Düzey',
            positive: 'Geçmiş → Şimdi: If + had + V3, would + V1 (now)  |  Genel → Geçmiş: If + Past Simple, would have + V3 (yesterday)',
            negative: 'If I hadn\'t forgotten the map, we wouldn\'t be lost now.',
            question: 'If she spoke Japanese, would she have needed subtitles last night?',
            note: 'Cümledeki "now / today / right now" veya "yesterday / last week" gibi zaman ipuçları Mixed şartı hemen ele verir.'
          }
        ]
      },
      {
        id: 'cd-mixed-wish',
        kind: 'usage-cards',
        title: 'Mixed Conditionals & "I wish / If only" Kullanımı',
        subtitle: 'Zamanları çaprazlamak ve gerçek dışı dilekleri doğru tense ile kurmak',
        cards: [
          {
            heading: 'Mixed Tip 1: Geçmişteki Karar → Bugünkü Sonuç',
            logic: 'Geçmişte yaptığımız (ya da yapmadığımız) bir şeyin etkisini ŞU AN hâlâ yaşıyorsak 3rd + 2nd birleşir.',
            formula: 'If + Past Perfect (had + V3), would / could + V1 (+ now / today)',
            signalWords: ['now', 'right now', 'today', 'still', 'at the moment'],
            examples: [
              {
                en: 'If we had backed up the game server last night, we wouldn\'t be rebuilding our castle right now.',
                highlight: 'had backed up ... wouldn\'t be rebuilding',
                tr: 'Dün gece oyun sunucusunu yedekleseydik, şu an kalemizi yeniden inşa ediyor olmazdık.'
              },
              {
                en: 'If I had taken guitar lessons in middle school, I could play in the school band today.',
                highlight: 'had taken ... could play',
                tr: 'Ortaokulda gitar dersi alsaydım, bugün okul grubunda çalabilirdim.'
              }
            ]
          },
          {
            heading: 'Mixed Tip 2: Genel / Kalıcı Özellik → Geçmişteki Sonuç',
            logic: 'Kişinin genel bir karakter özelliği veya kalıcı bir durumu (2nd) geçmişteki belli bir olayı (3rd) etkilemişse kullanılır.',
            formula: 'If + Past Simple (were / V2), would / could + have + V3 (+ yesterday / last week)',
            signalWords: ['yesterday', 'last night', 'last summer', 'at that match'],
            examples: [
              {
                en: 'If Efe weren\'t afraid of heights, he would have tried the zip-line with us yesterday.',
                highlight: 'weren\'t ... would have tried',
                tr: 'Efe\'nin yükseklik korkusu olmasaydı (genel durum), dün bizimle zipline denerdi (geçmiş).'
              },
              {
                en: 'If I knew Python better, I could have solved that coding puzzle in five minutes.',
                highlight: 'knew ... could have solved',
                tr: 'Python\'ı daha iyi bilseydim, o kodlama bulmacasını beş dakikada çözebilirdim.'
              }
            ]
          },
          {
            heading: 'I wish / If only: Şimdiki Dilek ve Geçmiş Pişmanlık',
            logic: '"If only" anlamca "I wish" ile aynıdır ama duygusu daha güçlüdür. Gerçeğin bir zaman gerisine çekilir.',
            formula: 'Şimdi: wish + Past Simple / could  |  Geçmiş: wish + Past Perfect (had + V3)',
            examples: [
              {
                en: 'I wish our town had an indoor climbing wall.',
                highlight: 'wish ... had',
                tr: 'Keşke şehrimizde kapalı bir tırmanış duvarı olsaydı. (Şu an yok)'
              },
              {
                en: 'If only I hadn\'t deleted my raw sketch files before the art contest!',
                highlight: 'If only ... hadn\'t deleted',
                tr: 'Keşke resim yarışmasından önce ham eskiz dosyalarımı silmeseydim! (Geçmiş pişmanlık)'
              }
            ]
          },
          {
            heading: 'I wish / If only + would: Şikâyet ve Değişim İsteği',
            logic: 'Başkasının sinir bozucu bir alışkanlığının veya hava gibi kontrolümüz dışındaki bir durumun değişmesini istediğimizde "would + V1" kullanılır.',
            formula: 'I wish + (someone else / it) + would / wouldn\'t + V1',
            examples: [
              {
                en: 'I wish my brother would stop humming that game soundtrack while I study.',
                highlight: 'would stop humming',
                tr: 'Keşke kardeşim ben ders çalışırken o oyun müziğini mırıldanmayı bıraksa.'
              },
              {
                en: 'If only it would stop raining so we could launch our model rocket!',
                highlight: 'would stop raining',
                tr: 'Keşke yağmur dursa da model roketimizi fırlatabilsek!'
              }
            ]
          }
        ]
      },
      {
        id: 'cd-contrast',
        kind: 'contrast-table',
        title: 'Kritik Karşılaştırmalar: Saf Şartlar, Karışık Şartlar ve İnce Farklar',
        subtitle: 'Sınavlarda en çok puan kaybettiren ikili ayrımlar',
        leftHeader: 'Yapı A (Standart / Temel)',
        rightHeader: 'Yapı B (İnce Fark / İleri)',
        rows: [
          {
            aspect: '3rd vs Mixed (Geçmiş → Şimdi)',
            leftText: '3rd Conditional: Hem koşul hem sonuç geçmişte biter.',
            leftExample: 'If we had left earlier, we would have caught the 8 a.m. ferry.',
            rightText: 'Mixed Conditional: Koşul geçmişte, sonuç ŞU AN devam ediyor.',
            rightExample: 'If we had left earlier, we would be sitting on the island beach right now.'
          },
          {
            aspect: '1st vs 2nd Conditional',
            leftText: '1st: Konuşmacı bunu gerçekçi ve olası görür.',
            leftExample: 'If our team wins on Saturday, we will qualify for the regional cup.',
            rightText: '2nd: Konuşmacı bunu hayali veya çok düşük ihtimalli görür.',
            rightExample: 'If our school built a Mars simulator, everyone would sign up.'
          },
          {
            aspect: 'if vs in case',
            leftText: 'if: Olay gerçekleştiğinde tepki olarak ne yapacağını söyler.',
            leftExample: 'Put on your raincoat if it starts raining.',
            rightText: 'in case: Olay olma ihtimaline karşı ÖNCEDEN önlem almayı anlatır.',
            rightExample: 'Pack your raincoat in case it starts raining.'
          },
          {
            aspect: 'wish + Past Simple vs wish + would',
            leftText: 'Past Simple: Değiştiremediğin mevcut bir durum / sahip olma (be, have, know).',
            leftExample: 'I wish I knew how to animate 3D characters.',
            rightText: 'would + V1: Başkasının rahatsız edici davranışı / değişmesini istediğin eylem.',
            rightExample: 'I wish the neighbors would turn down their speakers at midnight.'
          },
          {
            aspect: 'unless vs if ... not',
            leftText: 'unless: Olumlu fiille kurulur; "...medikçe / olmazsa" anlamındadır.',
            leftExample: 'You can\'t enter the robotics lab unless you wear safety goggles.',
            rightText: 'if ... not: Olumsuz fiille kurulur; gerçek dışı hayallerde unless yerine tercih edilir.',
            rightExample: 'If you didn\'t live so far away, we could cycle to school together.'
          }
        ],
        takeaway:
          'İpucu: Önce eylemin ZAMANINI (şimdi mi, geçmiş mi, çapraz mı?) ve GERÇEKLİK DERECESİNİ kontrol et; sonra bağlacın önlem mi (in case) yoksa şart mı (if/unless) anlattığına bak.'
      },
      {
        id: 'cd-linkers',
        kind: 'pattern-grid',
        title: '"If" Dışındaki Şart Bağlaçları & Wish Kalıp Kütüphanesi',
        subtitle: 'Cümlelerine B2/C1 zenginliği katan alternatif bağlaçlar',
        groups: [
          {
            badge: 'Olumsuz / Sınır',
            title: 'Koşul Kısıtlayıcılar',
            logic: 'Cümleye "aksi hâlde" veya "... bile" anlamı katarlar.',
            items: [
              {
                pattern: 'unless + olumlu fiil',
                meaningTr: '...medikçe, ... olmazsa (= if ... not)',
                example: 'We won\'t spot the meteor shower unless the sky clears up.'
              },
              {
                pattern: 'even if + cümle',
                meaningTr: '...se bile (koşul sonucu değiştirmez)',
                example: 'Even if it rains, the archery club will practice indoors.'
              },
              {
                pattern: 'otherwise / or else',
                meaningTr: 'aksi takdirde, yoksa',
                example: 'Save your code frequently; otherwise, you might lose hours of work.'
              }
            ]
          },
          {
            badge: 'Kesin Şart & Önlem',
            title: 'Anlaşma ve Tedbir Bağlaçları',
            logic: 'Bir kural koyarken veya tedbirli davranırken "if" yerine çok daha net anlam verirler.',
            items: [
              {
                pattern: 'as long as / so long as',
                meaningTr: '...dığı sürece, ... şartıyla',
                example: 'You can play co-op with us as long as you use headphones.'
              },
              {
                pattern: 'provided (that) / providing (that)',
                meaningTr: '... koşuluyla (biraz daha resmi)',
                example: 'We can host the film night in the gym provided that we clean up afterward.'
              },
              {
                pattern: 'in case + Present / Past Simple',
                meaningTr: '... olur diye, ihtimaline karşı (önlem)',
                example: 'Bring a spare power bank in case your phone runs out of battery.'
              }
            ]
          },
          {
            badge: 'Dilek & Pişmanlık',
            title: 'I wish / If only Üçlüsü',
            logic: 'Kendi kontrolün, zaman ve fiil türüne göre üç net kalıp vardır.',
            items: [
              {
                pattern: 'I wish + S + V2 / were / could V1',
                meaningTr: 'Keşke şu an ... olsa / yapabilsem',
                example: 'I wish I could speak fluent Korean without subtitles.'
              },
              {
                pattern: 'I wish + S + had + V3',
                meaningTr: 'Keşke geçmişte ... yapsaydım',
                example: 'If only we had checked the tide timetable before kayaking!'
              },
              {
                pattern: 'I wish + (başka özne) + would + V1',
                meaningTr: 'Keşke (biri/bir şey) ... yapmayı bıraksa / yapsa',
                example: 'I wish this editing app would stop crashing right before I export.'
              }
            ]
          }
        ]
      },
      {
        id: 'cd-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünme Tuzakları (L1 Interference)',
        subtitle: 'Türkçeden birebir çevirirken yapılan en yaygın 5 şart/dilek hatası',
        traps: [
          {
            wrong: 'If it will rain tomorrow, we will stay inside.',
            right: 'If it rains tomorrow, we will stay inside.',
            whyTr: 'Türkçede "yarın yağmur yağacaksa" diyebildiğimiz için if-clause içine "will" koyma eğilimi olur. İngilizcede şart yan cümlesinde gelecek anlamı Present Simple ile verilir.'
          },
          {
            wrong: 'If I would have known about the comic fair, I would have gone.',
            right: 'If I had known about the comic fair, I would have gone.',
            whyTr: '3rd Conditional\'da "would have" sadece ana cümlede (sonuçta) kullanılır; if-clause mutlaka Past Perfect (had + V3) almalıdır.'
          },
          {
            wrong: 'You won\'t pass the level unless you don\'t upgrade your shield.',
            right: 'You won\'t pass the level unless you upgrade your shield.',
            whyTr: '"Unless" zaten içinde "not" anlamını taşır ("...medikçe"). Yanına bir de "don\'t" eklersen çift olumsuzluk oluşur ve anlam bozulur.'
          },
          {
            wrong: 'I wish I would have a faster laptop for video editing.',
            right: 'I wish I had a faster laptop for video editing.',
            whyTr: '"I wish I would..." kalıbı kendi durumlarımız ve durum fiilleriyle (have, know, be) kullanılmaz. Mevcut durum dileği Past Simple (had) ile kurulur.'
          },
          {
            wrong: 'I packed a spare torch if the campsite gets dark early.',
            right: 'I packed a spare torch in case the campsite gets dark early.',
            whyTr: 'Feneri karanlık olmasını beklemeden ÖNLEM olarak çantaya koyduğun için "if" değil "in case" (olur diye) kullanmalısın.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'cd-qc-1',
        prompt: 'If the telescope lenses ___ properly aligned tonight, we will be able to see Saturn\'s rings.',
        options: ['are', 'will be', 'would be'],
        correctIndex: 0,
        explanationTr: 'Bu gerçek bir gelecek olasılığı (1st Conditional). If-clause içinde asla "will" kullanılmaz; Present Simple ("are") seçilir.'
      },
      {
        id: 'cd-qc-2',
        prompt: 'If Mert hadn\'t stayed up gaming until 3 a.m., he ___ so sleepy during science lab right now.',
        options: ['wouldn\'t have been', 'wouldn\'t be', 'isn\'t'],
        correctIndex: 1,
        explanationTr: 'Geçmişteki bir eylemin (dün gece geç yatmak) ŞU ANKİ sonucunu ("right now") anlattığımız için Mixed Conditional gerekir: would/wouldn\'t + V1.'
      },
      {
        id: 'cd-qc-3',
        prompt: 'I wish my little sister ___ borrowing my sketchbooks without asking!',
        options: ['stopped', 'would stop', 'had stopped'],
        correctIndex: 1,
        explanationTr: 'Başka birinin tekrarlayan, rahatsız edici bir alışkanlığını değiştirmesini isterken "I wish + özne + would + V1" kullanılır.'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Zero, 1st, 2nd, 3rd Conditional, unless, in case ve temel I wish kalıpları',
        cefr: 'B1',
        exercises: [
          {
            id: 'cd-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-formulas',
            prompt: 'In chemistry class, we learned that when you mix baking soda and vinegar, the mixture immediately ___ carbon dioxide gas.',
            options: ['produces', 'will produce', 'produced', 'would produce'],
            correctAnswer: 'produces',
            hint: 'Her zaman geçerli olan bir bilimsel gerçekten söz ediyoruz; hangi şart tipi kullanılır?',
            explanation: 'Bilimsel gerçekler ve her zaman doğru olan doğa yasaları Zero Conditional ile (Present Simple + Present Simple) ifade edilir. Bu nedenle tekil özne "the mixture" ile "produces" doğru cevaptır.'
          },
          {
            id: 'cd-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-formulas',
            prompt: 'If the sky ___ clear by nine o\'clock, our astronomy club will set up the telescopes on the roof.',
            options: ['will stay', 'stays', 'stayed', 'would stay'],
            correctAnswer: 'stays',
            hint: 'Ana cümlede "will set up" var; if-clause içinde "will" kullanılabilir mi?',
            explanation: '1st Conditional yapısında ana cümle "will + V1" alırken, if-clause mutlaka Present Simple olur. "The sky" üçüncü tekil şahıs olduğu için "stays" kullanılır; if-clause içinde "will" gelmez.',
            vocabSpotlight: {
              word: 'set up',
              meaningTr: 'kurmak, hazırlamak (ekipman/sistem)',
              example: 'We set up the tripod before the lunar eclipse began.'
            }
          },
          {
            id: 'cd-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-formulas',
            prompt: 'If I ___ you, I would back up the animation project on an external drive before updating the computer.',
            options: ['am', 'was being', 'were', 'will be'],
            correctAnswer: 'were',
            hint: 'Tavsiye verirken kullanılan en klasik 2nd Conditional kalıbını hatırla.',
            explanation: '2nd Conditional ile hayali bir rol değişimi üzerinden tavsiye verirken tüm öznelerle özellikle "If I were you, I would..." kalıbı tercih edilir. "am" veya "will be" gerçek dışı tavsiye vermez.'
          },
          {
            id: 'cd-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-formulas',
            prompt: 'If our robotics team had noticed the loose wire earlier, we ___ for the national finals last weekend.',
            options: ['will qualify', 'would qualify', 'would have qualified', 'qualified'],
            correctAnswer: 'would have qualified',
            hint: 'Koşul "had noticed" (Past Perfect) ve zaman "last weekend"; yani tamamen geçmişte kalan bir senaryo.',
            explanation: 'Hem koşul (gevşek kabloyu fark etmek) hem de sonuç (geçen hafta sonu finale kalmak) geçmişte kaldığı için 3rd Conditional gerekir: "If + had + V3, would have + V3".',
            vocabSpotlight: {
              word: 'qualify',
              meaningTr: 'elemeyi geçmek, katılmaya hak kazanmak',
              example: 'Only the top four school teams qualify for the championship.'
            }
          },
          {
            id: 'cd-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-linkers',
            prompt: 'You won\'t unlock the secret ending of the RPG ___ you collect all five ancient runes.',
            options: ['unless', 'if', 'in case', 'provided'],
            correctAnswer: 'unless',
            hint: 'Boşluktan sonra olumlu bir fiil var ve anlam "beş rünü toplamazsan / toplamadıkça" olmalı.',
            explanation: '"Unless" kendi içinde "...medikçe / eğer ...mezsen" (if ... not) anlamı taşır ve olumlu fiille kullanılır. "If" veya "provided" burada tam tersi mantıksız bir anlam doğururdu.'
          },
          {
            id: 'cd-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            prompt: 'I really love filmmaking; I wish our school ___ a quiet room where we could record podcasts.',
            options: ['has', 'had', 'will have', 'would have'],
            correctAnswer: 'had',
            hint: 'Şu an okulumuzda böyle bir oda yok; mevcut bir durumla ilgili dileklerde "wish" sonrası hangi zaman gelir?',
            explanation: 'Şu anki gerçekliğin farklı olmasını dilerken "I wish + Past Simple" kullanılır. "Have" bir durum fiili olduğu için "would have" kullanılmaz; doğru yanıt "had" olur.'
          },
          {
            id: 'cd-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-linkers',
            prompt: 'Before leaving for the forest trail, Deniz packed an extra pair of dry socks ___ they had to cross a stream.',
            options: ['unless', 'as long as', 'in case', 'even if'],
            correctAnswer: 'in case',
            hint: 'Deniz çorapları dereyi geçme İHTİMALİNE KARŞI önceden tedbir olarak çantasına koymuş.',
            explanation: 'Olası bir duruma karşı önceden önlem almayı anlatırken "in case" (... olur diye / ihtimaline karşı) kullanılır. Geçmiş anlatımda "in case + Past Simple" tamamen doğrudur.',
            vocabSpotlight: {
              word: 'precaution',
              meaningTr: 'önlem, tedbir',
              example: 'Carrying a whistle on a mountain hike is a smart precaution.'
            }
          },
          {
            id: 'cd-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-contrast',
            questionTr: 'Aşağıdaki iki cümle arasındaki anlam farkı nedir?',
            pair: {
              a: 'If our short film wins the youth festival, we will buy a better microphone.',
              b: 'If our short film won the youth festival, we would buy a better microphone.'
            },
            options: [
              'A cümlesi kazanmayı gerçekçi bir olasılık olarak görür; B cümlesi ise bunu daha uzak bir hayal gibi sunar.',
              'A cümlesi geçmiş bir olayı anlatır; B cümlesi gelecek planını anlatır.',
              'İki cümle arasında hiçbir anlam farkı yoktur; sadece B daha kibardır.'
            ],
            correctAnswer: 'A cümlesi kazanmayı gerçekçi bir olasılık olarak görür; B cümlesi ise bunu daha uzak bir hayal gibi sunar.',
            hint: '1st Conditional (wins / will buy) ile 2nd Conditional (won / would buy) arasındaki gerçeklik algısına odaklan.',
            explanation: '1st Conditional konuşmacının gerçekten olabileceğine inandığı senaryolar için kullanılır. 2nd Conditional ise şimdiki/gelecekteki hayali ya da gerçekleşme ihtimali düşük görülen durumları ifade eder.'
          },
          {
            id: 'cd-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-contrast',
            questionTr: 'Kamp yürüyüşü öncesi "hava soğuma ihtimaline karşı polarını ŞİMDİDEN çantana koy" demek için hangi cümle doğrudur?',
            pair: {
              a: 'Pack your fleece jacket in case the temperature drops after sunset.',
              b: 'Pack your fleece jacket if the temperature drops after sunset.'
            },
            options: [
              'A cümlesi — çünkü "in case" önceden alınan önlemi anlatır.',
              'B cümlesi — çünkü "if" her zaman tedbir bildirir.',
              'Her ikisi de aynı anda aynı önlemi ifade eder.'
            ],
            correctAnswer: 'A cümlesi — çünkü "in case" önceden alınan önlemi anlatır.',
            hint: 'B cümlesine dikkat et: sıcaklık düştükten sonra mı çantana koyacaksın, yoksa düşmeden önce tedbir olarak mı?',
            explanation: '"In case" bir olasılığa karşı önceden tedbir almayı belirtir (hava soğursa diye şimdiden çantana koy). "If" ise koşul gerçekleşince yapılacak tepkiyi anlatır (hava soğursa üstüne giy).'
          }
        ]
      },
      // TIER 2: 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Mixed Conditionals, Türkçe düşünme tuzakları ve ince bağlaç ayrımları',
        cefr: 'B2',
        exercises: [
          {
            id: 'cd-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-traps',
            instructionTr: 'Cümledeki dilbilgisi hatasını içeren parçayı seç ve düzelt.',
            segments: [
              'If heavy fog',
              'will roll in',
              'before midnight,',
              'we will postpone',
              'our rooftop meteor watch.'
            ],
            errorIndex: 1,
            correctionOptions: ['rolls in', 'rolled in', 'would roll in'],
            correctFix: 'rolls in',
            hint: '1st Conditional yapısında "if" yan cümlesi gelecek zaman eki (will) alabilir mi?',
            explanation: 'Türkçeden çevirirken "sis çökecekse" diye düşünüp "will" yazmak en yaygın tuzaktır. Ana cümlede "will postpone" olduğu için if-clause Present Simple ("rolls in") olmalıdır.',
            vocabSpotlight: {
              word: 'postpone',
              meaningTr: 'ertelemek',
              example: 'They had to postpone the outdoor concert due to lightning.'
            }
          },
          {
            id: 'cd-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-traps',
            instructionTr: 'Çift olumsuzluk hatasını bul ve doğru ifadeyle değiştir.',
            segments: [
              'Unless you',
              'don\'t warm up',
              'before basketball practice,',
              'you might pull',
              'a muscle.'
            ],
            errorIndex: 1,
            correctionOptions: ['warm up', 'will warm up', 'didn\'t warm up'],
            correctFix: 'warm up',
            hint: '"Unless" zaten olumsuz bir bağlaçtır; yanındaki fiil nasıl olmalıdır?',
            explanation: '"Unless" = "if ... not" anlamına gelir. Yanına "don\'t" eklemek "ısınmazsan değilse" gibi hatalı bir çift olumsuzluk yaratır; bu yüzden olumlu Present Simple ("warm up") kullanılmalıdır.'
          },
          {
            id: 'cd-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-traps',
            instructionTr: '3rd Conditional zaman yapısındaki hatayı yakala.',
            segments: [
              'If Defne',
              'would have read',
              'the board game rules,',
              'she wouldn\'t have lost',
              'three turns in a row.'
            ],
            errorIndex: 1,
            correctionOptions: ['had read', 'read', 'has read'],
            correctFix: 'had read',
            hint: '"Would have + V3" sadece ana cümlede kullanılır; if-clause hangi zamanı alır?',
            explanation: '3rd Conditional\'da if-clause mutlaka Past Perfect ("had + V3") alır; "would have" yalnızca sonuç cümlesinde bulunur. Doğru biçim "If Defne had read..." şeklindedir.'
          },
          {
            id: 'cd-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-contrast',
            questionTr: 'Bu iki cümleden hangisi geçmişteki bir unutkanlığın ŞU ANKİ sonucunu anlatmaktadır?',
            pair: {
              a: 'If Kerem had brought his charger, his phone wouldn\'t have died on the train.',
              b: 'If Kerem had brought his charger, his phone wouldn\'t be dead right now.'
            },
            options: [
              'B cümlesi (Mixed Conditional: geçmiş koşul → şimdiki sonuç)',
              'A cümlesi (3rd Conditional: geçmiş koşul → şimdiki sonuç)',
              'Her iki cümle de sadece geçmişte bitmiş bir sonucu anlatır.'
            ],
            correctAnswer: 'B cümlesi (Mixed Conditional: geçmiş koşul → şimdiki sonuç)',
            hint: 'Sonuç cümlelerindeki "wouldn\'t have died" ile "wouldn\'t be dead right now" farkına dikkat et.',
            explanation: 'A cümlesi tamamen geçmişte kalmış bir olayı (trende şarjın bitmesi) anlatan saf 3rd Conditional\'dır. B cümlesi ise geçmişteki eylemi (şarjı getirmemek) bugünkü duruma ("right now") bağlayan Mixed Conditional\'dır.'
          },
          {
            id: 'cd-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-contrast',
            questionTr: 'Hangisi birinin sinir bozucu alışkanlığından şikâyet etmek için doğru kurulmuştur?',
            pair: {
              a: 'I wish my deskmate would stop tapping his pen during reading time.',
              b: 'I wish I would have longer weekends to finish my manga series.'
            },
            options: [
              'Yalnızca A doğrudur; B\'de durum fiili ve aynı özne olduğu için "had" kullanılmalıdır.',
              'Yalnızca B doğrudur; A\'da "stopped" kullanılmalıdır.',
              'Her iki cümle de standart B2 İngilizcesinde tamamen doğrudur.'
            ],
            correctAnswer: 'Yalnızca A doğrudur; B\'de durum fiili ve aynı özne olduğu için "had" kullanılmalıdır.',
            hint: '"I wish + would" hangi durumlarda yasaktır? (Aynı özne + durum fiili kuralını hatırla.)',
            explanation: '"Wish + would" başkasının kontrol edebileceği, rahatsız edici bir eylemin değişmesini isterken kullanılır (A doğru). Kendi sahip olduğumuz bir durum için "I wish I would have" yanlış, "I wish I had" doğrudur.'
          },
          {
            id: 'cd-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            prompt: 'If we had saved our collaborative pixel-art world before the power cut, we ___ it from scratch right now.',
            options: [
              'wouldn\'t have rebuilt',
              'wouldn\'t be rebuilding',
              'won\'t rebuild',
              'didn\'t rebuild'
            ],
            correctAnswer: 'wouldn\'t be rebuilding',
            hint: 'Koşul geçmişte ("had saved"), ama sonuç cümlesinde "right now" (şu an) var!',
            explanation: 'Geçmişte yapılmayan bir kaydetme işleminin ŞU AN devam eden sonucunu anlattığımız için Mixed Conditional (If + Past Perfect, would/wouldn\'t + be V-ing) gerekir. "Right now" ifadesi continuous biçimi mükemmel kılar.'
          },
          {
            id: 'cd-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            prompt: 'If Efe ___ so terrified of deep water, he would have joined our snorkeling trip in Kaş last summer.',
            options: ['hadn\'t been', 'isn\'t', 'weren\'t', 'wouldn\'t be'],
            correctAnswer: 'weren\'t',
            hint: 'Efe\'nin derin su korkusu genel ve hâlâ süren bir özelliği; geçen yazki olayı bu genel durum etkilemiş.',
            explanation: 'Kalıcı bir karakter özelliğinin veya mevcut durumun geçmişteki bir olayı nasıl etkilediğini anlatmak için 2. tür Mixed Conditional kullanılır: "If + Past Simple (weren\'t), would have + V3 (last summer)".'
          },
          {
            id: 'cd-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-linkers',
            prompt: 'Our science teacher said we can test the mini solar car in the courtyard ___ we record every measurement carefully.',
            options: ['unless', 'provided that', 'in case', 'otherwise'],
            correctAnswer: 'provided that',
            hint: '"Her ölçümü dikkatlice kaydetmemiz ŞARTIYLA" anlamını veren bağlacı seç.',
            explanation: '"Provided that" (... şartıyla, koşuluyla) kesin bir koşul koyar ve ardından tam cümle alır. "Unless" olumsuz koşul, "in case" önlem, "otherwise" ise aksi hâlde anlamına geldiği için uymaz.',
            vocabSpotlight: {
              word: 'provided that',
              meaningTr: '... şartıyla, ... koşuluyla',
              example: 'You can join the night hike provided that your parents sign the permission slip.'
            }
          },
          {
            id: 'cd-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            prompt: 'If only I ___ my archery bow string before the semifinal; it snapped on my very first arrow!',
            options: ['checked', 'would check', 'had checked', 'have checked'],
            correctAnswer: 'had checked',
            hint: 'Yarı finalde ip koptu — yani geçmişte yapılmamış bir kontrol için derin bir pişmanlık var.',
            explanation: 'Geçmişteki bir olaydan duyulan pişmanlık "If only / I wish + Past Perfect (had + V3)" ile ifade edilir. "Checked" şimdiki zamana dair dilek olurdu, oysa yarı final geçmişte kaldı.'
          }
        ]
      },
      // TIER 3: 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Bağlam içinde şart akışı, cümle dönüştürme ve ileri düzey hata avı',
        cefr: 'B2',
        exercises: [
          {
            id: 'cd-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            titleTr: 'Uludağ Gece Gözlem Kampı Günlüğü',
            passageParts: [
              'Before boarding the bus to Uludağ, our physics club advisor told us to bring thermal gloves ',
              ' the mountain wind turned freezing after midnight. I ignored the advice and forgot mine on my desk. If I ',
              ' my gloves like everyone else, my fingers ',
              ' completely numb right now while I try to focus the telescope!'
            ],
            blanks: [
              {
                id: 1,
                options: ['in case', 'unless', 'provided that'],
                correctAnswer: 'in case',
                noteTr: 'Gece rüzgârının dondurucu olma ihtimaline karşı ÖNLEM olarak eldiven getirmek: "in case".'
              },
              {
                id: 2,
                options: ['packed', 'had packed', 'would pack'],
                correctAnswer: 'had packed',
                noteTr: 'Geçmişteki gerçek dışı koşul (keşke çantama koysaydım) Past Perfect alır: "had packed".'
              },
              {
                id: 3,
                options: ['wouldn\'t be', 'wouldn\'t have been', 'won\'t be'],
                correctAnswer: 'wouldn\'t be',
                noteTr: '"Right now" (şu an) vurgusu geçmiş koşulun bugünkü sonucunu gösterir: Mixed Conditional ("wouldn\'t be").'
              }
            ],
            hint: 'İlk boşlukta tedbir bağlacına, ikinci ve üçüncü boşluklarda ise geçmiş eylem → "right now" sonucuna odaklan.',
            explanation: 'Metin üç kritik şart yapısını birleştiriyor: (1) önceden önlem almak için "in case", (2) geçmişte yapılmamış bir eylem için "If I had packed", (3) bunun şu anki ("right now") etkisi için Mixed Conditional sonucu "wouldn\'t be".'
          },
          {
            id: 'cd-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-linkers',
            titleTr: '48 Saatlik Bağımsız Oyun Geliştirme Maratonu',
            passageParts: [
              'The judges announced that every student team can enter the final showcase ',
              ' they submit a playable demo before 6 p.m. Our puzzle game looks awesome, and if our sound engine ',
              ' ten minutes ago, we would already be uploading the build. I honestly wish my laptop ',
              ' freezing whenever I export an audio file!'
            ],
            blanks: [
              {
                id: 1,
                options: ['unless', 'provided that', 'in case'],
                correctAnswer: 'provided that',
                noteTr: 'Saat 18.00\'den önce oynanabilir demo yükleme ŞARTIYLA: "provided that".'
              },
              {
                id: 2,
                options: ['hadn\'t crashed', 'didn\'t crash', 'wouldn\'t crash'],
                correctAnswer: 'hadn\'t crashed',
                noteTr: '"Ten minutes ago" geçmiş bir olaydır; koşul Past Perfect ("hadn\'t crashed") olmalıdır.'
              },
              {
                id: 3,
                options: ['stopped', 'would stop', 'had stopped'],
                correctAnswer: 'would stop',
                noteTr: 'Kontrol dışı ve tekrarlayan sinir bozucu bir durumdan (laptop\'ın donması) şikâyet ederken "would stop" kullanılır.'
              }
            ],
            hint: 'Sırasıyla: kesin koşul bağlacı, 10 dakika önceki geçmiş koşul ve can sıkıcı bir durumdan şikâyet kalıbını seç.',
            explanation: '1. boşlukta "... şartıyla" anlamında "provided that", 2. boşlukta 10 dakika önceki çökme için Mixed Conditional\'ın Past Perfect kısmı "hadn\'t crashed", 3. boşlukta ise bilgisayarın sürekli donmasından şikâyet için "wish + would stop" doğru seçimdir.'
          },
          {
            id: 'cd-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-linkers',
            sourceSentence: 'If you don\'t calibrate the compass, the drone won\'t fly straight.',
            keyword: 'UNLESS',
            instructionTr: 'Verilen anahtar kelimeyi kullanarak anlamı koruyacak şekilde cümleyi tamamla.',
            targetPrefix: 'The drone won\'t fly straight ',
            targetSuffix: ' the compass.',
            acceptedAnswers: ['unless you calibrate'],
            hint: '"Unless" kendi içinde olumsuz anlam taşır; "if you don\'t" yerine olumlu fiille kullan.',
            explanation: '"If you don\'t calibrate" ifadesi "unless you calibrate" ile birebir eşdeğerdir. Çift olumsuzluk ("unless you don\'t") yapmamaya dikkat etmelisin.',
            vocabSpotlight: {
              word: 'calibrate',
              meaningTr: 'hassas ayar yapmak, kalibre etmek',
              example: 'You have to calibrate the color sensor before the robot follows the line.'
            }
          },
          {
            id: 'cd-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            sourceSentence: 'I regret not joining the school drama club last autumn.',
            keyword: 'WISH',
            instructionTr: 'Geçmiş pişmanlık bildiren "wish" yapısını kullanarak cümleyi yeniden yaz.',
            targetPrefix: 'I ',
            targetSuffix: ' the school drama club last autumn.',
            acceptedAnswers: ['wish I had joined', 'wish I\'d joined'],
            hint: 'Geçmişe yönelik pişmanlıklarda "I wish + özne + Past Perfect" yapısını kullan.',
            explanation: '"Regret not doing sth" (yapmadığına pişman olmak) ifadesi "I wish + Past Perfect" ile dönüştürülür. "Last autumn" geçmişe işaret ettiği için "wish I had joined" (veya kısaltmalı "wish I\'d joined") doğrudur.'
          },
          {
            id: 'cd-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            sourceSentence: 'Selin didn\'t save the GPS coordinates last night, so she isn\'t on the right trail now.',
            keyword: 'WOULD',
            instructionTr: 'Mixed Conditional kullanarak geçmişteki hatayı bugünkü sonuca bağla.',
            targetPrefix: 'If Selin had saved the GPS coordinates last night, she ',
            targetSuffix: ' on the right trail now.',
            acceptedAnswers: ['would be', '\'d be'],
            hint: 'Sonuç cümlesinin sonunda "now" var; bu yüzden "would have been" yerine şimdiki sonuca odaklan.',
            explanation: 'Geçmişteki bir eylemin (dün gece koordinatları kaydetmemek) şu anki durumunu ("now") ifade ederken Mixed Conditional kullanılır: "If + had + V3, would + V1 (would be)".'
          },
          {
            id: 'cd-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-traps',
            instructionTr: 'Dilek (wish) cümlesindeki ince hatayı bul ve düzelt.',
            segments: [
              'I wish',
              'I would know',
              'how to read musical notation',
              'so I could play',
              'that anime theme on piano.'
            ],
            errorIndex: 1,
            correctionOptions: ['I knew', 'I had known', 'I know'],
            correctFix: 'I knew',
            hint: '"Know" bir durum fiilidir (stative verb) ve özne yine "I". Bu durumda "would" kullanılabilir mi?',
            explanation: 'Aynı özneyle ("I wish I...") ve özellikle "know, have, be" gibi durum fiilleriyle "would" kullanılmaz. Şu an bilmediğin bir şeyi dilerken Past Simple ("I knew") kullanılmalıdır.'
          },
          {
            id: 'cd-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            instructionTr: 'Mixed Conditional zaman uyumsuzluğunu tespit et ve düzelt.',
            segments: [
              'If Arda had kept',
              'his library pass safe,',
              'he would have been',
              'able to borrow',
              'that graphic novel right now.'
            ],
            errorIndex: 2,
            correctionOptions: ['he would be', 'he will be', 'he was'],
            correctFix: 'he would be',
            hint: 'Cümlenin sonundaki "right now" ifadesine bak; sonuç geçmişte mi yoksa şu anda mı?',
            explanation: '"Right now" ifadesi sonucun şu anda geçerli olduğunu gösterir. Bu yüzden 3rd Conditional sonucu olan "he would have been" yerine Mixed Conditional sonucu "he would be" kullanılmalıdır.'
          },
          {
            id: 'cd-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-mixed-wish',
            prompt: 'I really wish my friends ___ spoilers in the group chat before I finish watching the season finale!',
            options: ['stopped posting', 'would stop posting', 'had stopped posting', 'will stop posting'],
            correctAnswer: 'would stop posting',
            hint: 'Arkadaşlarının tekrar eden ve seni sinirlendiren bir alışkanlığını bırakmasını istiyorsun.',
            explanation: 'Başka kişilerin sinir bozucu, tekrarlanan bir davranışını değiştirmesini dilerken "I wish + özne + would + V1" kullanılır ("would stop posting").',
            vocabSpotlight: {
              word: 'spoiler',
              meaningTr: 'sürprizbozan bilgi',
              example: 'Please put a spoiler warning before talking about the ending.'
            }
          },
          {
            id: 'cd-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conditionals',
            ruleRef: 'cd-linkers',
            prompt: 'Mert tucked a spare guitar string into his gig bag ___ one snapped during the school talent show.',
            options: ['unless', 'as long as', 'in case', 'if only'],
            correctAnswer: 'in case',
            hint: 'Telin kopma ihtimaline karşı konserde önceden alınan bir önlemden söz ediliyor.',
            explanation: 'Geçmiş zamanda alınan bir tedbiri anlatırken "in case + Past Simple" ("in case one snapped" — kopar diye) kullanılır. "As long as" şart koyar, "unless" ise "...medikçe" demektir.',
            vocabSpotlight: {
              word: 'spare',
              meaningTr: 'yedek, fazladan',
              example: 'Always keep a spare eraser in your pencil case for exams.'
            }
          }
        ]
      }
    ]
  },
  // ==========================================================================
  // LESSON 15: PASSIVE VOICE & CAUSATIVES
  // ==========================================================================
  {
    topic: GrammarTopic.PassiveVoice,
    track: 'architecture',
    order: 15,
    title: 'Passive Voice & Causatives',
    turkishTitle: 'Edilgen ve Ettirgen Yapılar',
    subtitle:
      'Tüm zamanlarda ve modallarda edilgen çatı, by vs with ayrımı, bilimsel aktarım yapıları (It is believed that...) ve ettirgen (have/get something done)',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 18,
    iconName: 'Repeat',
    accentColor: '#f0883e',
    grammarCategory: 'passive_voice',
    summaryPoints: [
      'Edilgen çatının (Passive Voice) değişmez çekirdeği "be + V3" yapısıdır; zaman ve modal değişimleri sadece "be" fiiline uygulanır (is being built, has been discovered, must be done).',
      'Eylemi gerçekleştiren kişi veya güç (fail) için "by", eylemi yaparken kullanılan alet, araç veya madde için "with" edatı kullanılır.',
      'Bilimsel metinlerde ve haberlerde "It is thought that..." (genel edilgen) ve "Mars is thought to have..." (kişisel edilgen) yapıları nesnel bir ton oluşturur.',
      '"Have / get + nesne + V3" (Causative) kalıbı, bir işi kendimiz yapmak yerine başkasına yaptırdığımızı (I had my bike repaired) veya başımıza gelen istenmeyen bir olayı anlatır.'
    ],
    keyVocabulary: [
      {
        word: 'excavate',
        meaningTr: 'kazı yapmak, yer altından çıkarmak',
        partOfSpeech: 'verb',
        example: 'Several Roman mosaics were excavated near the coastal cliffs.'
      },
      {
        word: 'restore',
        meaningTr: 'restore etmek, aslına uygun onarmak',
        partOfSpeech: 'verb',
        example: 'The fragile parchment is being restored by museum specialists.'
      },
      {
        word: 'preserve',
        meaningTr: 'korumak, bozulmadan saklamak',
        partOfSpeech: 'verb',
        example: 'The wooden ship is believed to have been preserved by cold mud.'
      },
      {
        word: 'estimate',
        meaningTr: 'tahmin etmek, yaklaşık hesaplamak',
        partOfSpeech: 'verb',
        example: 'The Bronze Age seal is estimated to have been carved 3,000 years ago.'
      },
      {
        word: 'manuscript',
        meaningTr: 'el yazması eser',
        partOfSpeech: 'noun',
        example: 'An illustrated medieval manuscript was discovered inside the attic chest.'
      },
      {
        word: 'gears',
        meaningTr: 'vites / dişli sistemi',
        partOfSpeech: 'noun',
        example: 'Before the weekend rally, I had my bicycle gears adjusted.'
      },
      {
        word: 'chisel',
        meaningTr: 'keski (taş veya ahşap oyma aleti)',
        partOfSpeech: 'noun',
        example: 'The temple pillars were shaped with iron chisels.'
      }
    ],
    modules: [
      {
        id: 'ps-formulas',
        kind: 'formulas',
        title: 'Edilgen & Ettirgen Formül Tablosu',
        subtitle: 'Zamanlara, modallara ve ettirgen yapıya göre "be + V3" dönüşümleri',
        groups: [
          {
            name: 'Present & Past Simple Passive',
            badge: 'Temel Zamanlar',
            positive: 'am / is / are + V3   |   was / were + V3',
            negative: 'isn\'t / aren\'t + V3   |   wasn\'t / weren\'t + V3',
            question: 'When was this telescope invented?',
            note: 'Eylemi kimin yaptığı önemsiz, bilinmiyor veya zaten belliyse edilgen yapı tercih edilir.'
          },
          {
            name: 'Continuous Passive (Şimdiki & Geçmiş Süreç)',
            badge: 'being + V3',
            positive: 'am / is / are + being + V3   |   was / were + being + V3',
            negative: 'isn\'t being + V3   |   wasn\'t being + V3',
            question: 'Is the new skatepark still being built?',
            note: 'Süreç bildiren edilgenlerde "being" sözcüğü asla atlanamaz!'
          },
          {
            name: 'Perfect Passive (Present & Past Perfect)',
            badge: 'been + V3',
            positive: 'have / has + been + V3   |   had + been + V3',
            negative: 'haven\'t / hasn\'t + been + V3   |   hadn\'t + been + V3',
            question: 'Have the robotics scores been announced yet?',
            note: 'Perfect zamanlarda "be" fiili 3. hâline ("been") dönüşür.'
          },
          {
            name: 'Modal Passive (Şimdiki & Geçmiş Modallar)',
            badge: 'modal + be + V3',
            positive: 'must / can / should / will + be + V3   |   should / must + have been + V3',
            negative: 'mustn\'t be + V3   |   couldn\'t have been + V3',
            question: 'Should the drone battery have been charged earlier?',
            note: 'Modallardan sonra daima yalın "be + V3" (geçmiş için "have been + V3") gelir.'
          },
          {
            name: 'Causative (Ettirgen Yapı: have / get sth done)',
            badge: 'Başkasına Yaptırma',
            positive: 'Subject + have / get + OBJECT + V3',
            negative: 'Subject + didn\'t have / don\'t get + OBJECT + V3',
            question: 'Where did you have your bike repaired?',
            note: 'Dikkat: Nesne (my bike) mutlaka "have/get" ile "V3" (repaired) ARASINA girer!'
          }
        ]
      },
      {
        id: 'ps-impersonal',
        kind: 'usage-cards',
        title: 'By vs With, Tarafsız Aktarım ve Ettirgen (Causative)',
        subtitle: 'B2 seviyesinin en kritik 4 edilgen/ettirgen mekanizması',
        cards: [
          {
            heading: 'by (Fail / Yapan) vs with (Alet / Malzeme)',
            logic: 'İşi yapan canlı veya doğa gücü için "by", işi yaparken elde tutulan alet ya da kullanılan malzeme için "with" kullanılır.',
            formula: 'V3 + by [kişi / kurum / doğa gücü]   |   V3 + with [alet / malzeme / içerik]',
            examples: [
              {
                en: 'The fantasy novel cover was illustrated by a 16-year-old artist with digital brushes.',
                highlight: 'by a 16-year-old artist with digital brushes',
                tr: 'Fantastik romanın kapağı 16 yaşında bir sanatçı tarafından dijital fırçalarla çizildi.'
              },
              {
                en: 'The wooden courtyard was covered with autumn leaves after the storm.',
                highlight: 'covered with autumn leaves',
                tr: 'Fırtınadan sonra ahşap avlu sonbahar yapraklarıyla kaplandı.'
              }
            ]
          },
          {
            heading: 'Genel Edilgen Aktarım (It is believed / said that...)',
            logic: '"İnsanlar şöyle düşünüyor / Bilim insanları şöyle tahmin ediyor" demek yerine nesnel ve akademik bir giriş yapar.',
            formula: 'It + is / was + believed / thought / reported / known + that + tam cümle',
            signalWords: ['believe', 'think', 'report', 'estimate', 'expect', 'claim'],
            examples: [
              {
                en: 'It is believed that the ancient city traded obsidian across the Aegean.',
                highlight: 'It is believed that',
                tr: 'Antik kentin Ege boyunca obsidyen ticareti yaptığına inanılıyor.'
              }
            ]
          },
          {
            heading: 'Kişisel Edilgen Aktarım (Subject + is thought to...)',
            logic: 'Asıl özneyi cümle başına alıp "to + V1" (şimdi/genel) veya "to have + V3" (geçmiş olay) ile devam ederiz.',
            formula: 'Şimdi: S + is thought + to V1   |   Geçmiş: S + is thought + to have V3 / to have been V3',
            examples: [
              {
                en: 'Europa is believed to hide a salty ocean beneath its icy crust.',
                highlight: 'is believed to hide',
                tr: 'Europa\'nın buzlu kabuğunun altında tuzlu bir okyanus gizlediğine inanılıyor.'
              },
              {
                en: 'Mars is thought to have had flowing rivers billions of years ago.',
                highlight: 'is thought to have had',
                tr: 'Mars\'ın milyarlarca yıl önce akan nehirlere sahip olduğu düşünülüyor.'
              }
            ]
          },
          {
            heading: 'Causative: have / get something done',
            logic: 'İki temel anlamı vardır: (1) Bir hizmeti profesyonele yaptırmak, (2) Kontrolümüz dışında başımıza gelen talihsiz bir olayı anlatmak.',
            formula: 'Subject + have / get (herhangi bir zaman) + object + V3',
            examples: [
              {
                en: 'I had my bike repaired at the neighborhood workshop before the weekend ride.',
                highlight: 'had my bike repaired',
                tr: 'Hafta sonu sürüşünden önce bisikletimi mahalledeki atölyede tamir ettirdim.'
              },
              {
                en: 'Poor Ozan had his backpack stolen while waiting for the ferry.',
                highlight: 'had his backpack stolen',
                tr: 'Zavallı Ozan vapuru beklerken sırt çantasını çaldırdı.'
              }
            ]
          }
        ]
      },
      {
        id: 'ps-contrast',
        kind: 'contrast-table',
        title: 'Etken, Edilgen ve Ettirgen Karşılaştırması',
        subtitle: 'İşi kimin yaptığını tek bakışta ayırt etme rehberi',
        leftHeader: 'Etken (Active) / Edilgen (Passive)',
        rightHeader: 'Ettirgen (Causative) / İleri Edilgen',
        rows: [
          {
            aspect: 'Bisikleti kim tamir etti?',
            leftText: 'Active: İşi bizzat ben yaptım. / Passive: Bisiklet tamir edildi (yapan belirsiz).',
            leftExample: 'I repaired my bike. / My bike was repaired.',
            rightText: 'Causative: İşi bir ustaya/teknisyene ben yaptırdım.',
            rightExample: 'I had my bike repaired (by the mechanic).'
          },
          {
            aspect: 'Şimdiki zaman vs Geçmiş zaman aktarım',
            leftText: 'Şimdiki / genel inanç: to + V1',
            leftExample: 'The comet is expected to pass near Earth next month.',
            rightText: 'Geçmişte olmuş olay hakkında şimdiki inanç: to have + V3',
            rightExample: 'The comet is thought to have formed outside the solar system.'
          },
          {
            aspect: 'by vs with',
            leftText: 'by: Eylemi yapan fail (canlı veya güç).',
            leftExample: 'The stage lights were programmed by the drama club.',
            rightText: 'with: Kullanılan alet, ekipman veya malzeme.',
            rightExample: 'The stage was decorated with glowing paper lanterns.'
          },
          {
            aspect: 'have sth done vs get sth done',
            leftText: 'have sth done: Standart, biraz daha nötr ve yazıda sık.',
            leftExample: 'She had her eyes tested before getting new glasses.',
            rightText: 'get sth done: Günlük konuşmada çok yaygın; bazen çaba vurgular.',
            rightExample: 'I finally got my cracked phone screen replaced!'
          }
        ],
        takeaway:
          'Altın Kural: "Ben kestirdim / tamir ettirdim / kontrol ettirdim" gibi uzman işi eylemlerde "I cut my hair" (kendim kestim!) tuzağına düşme; daima "I had my hair cut" kullan.'
      },
      {
        id: 'ps-patterns',
        kind: 'pattern-grid',
        title: 'Edilgen Aktarım, Ettirgen Kalıplar & Geçişsiz Fiiller',
        subtitle: 'Sınav ve okuma parçalarında en çok karşılaşılan sabit gruplar',
        groups: [
          {
            badge: 'Bilim & Tarih',
            title: 'Tarafsız Aktarım Kalıpları',
            logic: 'Haber, belgesel ve bilim metinlerinde yüksek puan kazandıran yapılar.',
            items: [
              {
                pattern: 'is believed / thought to + V1',
                meaningTr: '... yaptığına inanılıyor / düşünülüyor',
                example: 'This cave painting is believed to represent a solar eclipse.'
              },
              {
                pattern: 'is estimated to have + V3',
                meaningTr: 'geçmişte ... yaptığı tahmin ediliyor',
                example: 'The volcano is estimated to have erupted 4,000 years ago.'
              },
              {
                pattern: 'is reported to have been + V3',
                meaningTr: 'geçmişte ... edildiği bildiriliyor (edilgen mastar)',
                example: 'The bronze helmet is reported to have been crafted in Anatolia.'
              }
            ]
          },
          {
            badge: 'Günlük Hayat',
            title: 'Sık Kullanılan Causative Kalıpları',
            logic: 'Kendi yapmadığımız hizmetler ve talihsiz deneyimler.',
            items: [
              {
                pattern: 'have / get one\'s hair cut',
                meaningTr: 'saçını kestirmek',
                example: 'Kerem got his hair cut before school photo day.'
              },
              {
                pattern: 'have / get one\'s bike / phone repaired',
                meaningTr: 'bisikletini / telefonunu tamir ettirmek',
                example: 'I\'m having my skateboard wheels replaced this afternoon.'
              },
              {
                pattern: 'have one\'s bag / bike stolen',
                meaningTr: 'çantasını / bisikletini çaldırmak',
                example: 'He had his headphones stolen from his unlocked locker.'
              }
            ]
          },
          {
            badge: 'Edilgen Yasağı',
            title: 'Asla Edilgen Olmayan Geçişsiz Fiiller',
            logic: 'Nesne almayan (intransitive) fiiller kesinlikle Passive Voice ile kurulamaz.',
            items: [
              {
                pattern: 'happen / occur / take place',
                meaningTr: 'olmak, meydana gelmek (was happened YANLIŞ!)',
                example: 'The power outage happened right during the final level.'
              },
              {
                pattern: 'disappear / appear / arrive',
                meaningTr: 'kaybolmak, belirmek, varmak',
                example: 'The stray cat suddenly disappeared behind the garden wall.'
              },
              {
                pattern: 'exist / consist of / belong to',
                meaningTr: 'var olmak, ...den oluşmak, ait olmak',
                example: 'Our astronomy team consists of nine enthusiastic students.'
              }
            ]
          }
        ]
      },
      {
        id: 'ps-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünme Tuzakları (L1 Interference)',
        subtitle: 'Edilgen ve ettirgen yapılarda en sık yapılan 5 hata',
        traps: [
          {
            wrong: 'The indie game is still designing by our coding club.',
            right: 'The indie game is still being designed by our coding club.',
            whyTr: 'Şimdiki zaman edilgende "being" sözcüğü unutulursa cümle etken gibi görünür ("oyun hâlâ tasarlıyor" gibi anlamsız olur). Mutlaka "is being + V3" gerekir.'
          },
          {
            wrong: 'The secret message was written by invisible lemon ink.',
            right: 'The secret message was written with invisible lemon ink.',
            whyTr: 'Türkçede hem fail hem araç "... ile / tarafından" çevrilebildiği için karışır. Limon mürekkebi bir malzeme/araç olduğu için "with" kullanılır.'
          },
          {
            wrong: 'I cut my hair at the barber near the park yesterday.',
            right: 'I had my hair cut at the barber\'s near the park yesterday.',
            whyTr: '"I cut my hair" dersen makası alıp kendi saçını kendin kestiğin anlaşılır! Berberde kestirdiysen mutlaka ettirgen (had my hair cut) kullanmalısın.'
          },
          {
            wrong: 'A huge solar storm was happened last autumn.',
            right: 'A huge solar storm happened last autumn.',
            whyTr: '"Happen, occur, disappear, arrive" gibi nesne almayan geçişsiz fiiller İngilizcede asla edilgen (was happened) yapılmaz.'
          },
          {
            wrong: 'Mars is thought that it had ancient oceans.',
            right: 'It is thought that Mars had ancient oceans. / Mars is thought to have had ancient oceans.',
            whyTr: 'Genel edilgen ("It is thought that...") ile kişisel edilgen ("Mars is thought to...") kalıplarını birbirine karıştırmamalısın; özneden sonra "that" gelmez, "to" gelir.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'ps-qc-1',
        prompt: 'Look at the courtyard — the murals for the spring festival ___ right now.',
        options: ['are painting', 'are being painted', 'have painted'],
        correctIndex: 1,
        explanationTr: 'Duvar resimleri (murals) şu an boyanıyor; yani şimdiki zaman edilgen (Present Continuous Passive) gerekir: "are being painted".'
      },
      {
        id: 'ps-qc-2',
        prompt: 'The ancient stone inscription was carefully cleaned ___ a soft camel-hair brush.',
        options: ['by', 'with', 'from'],
        correctIndex: 1,
        explanationTr: 'Yumuşak fırça eylemi yapan kişi değil, kullanılan alettir; alet ve malzemelerle "with" kullanılır.'
      },
      {
        id: 'ps-qc-3',
        prompt: 'My acoustic guitar sounded flat, so I ___ at the local luthier\'s shop.',
        options: ['had tuned it', 'had it tuned', 'tuned it by him'],
        correctIndex: 1,
        explanationTr: 'Causative kalıbında nesne mutlaka "have/get" ile V3 arasına girer: "had + object (it) + V3 (tuned)".'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Zamanlara göre edilgen çatı, modallar, by/with ve temel ettirgen yapı',
        cefr: 'B1',
        exercises: [
          {
            id: 'ps-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-formulas',
            prompt: 'A brand-new outdoor skatepark ___ right next to our municipal library at the moment.',
            options: ['is building', 'is being built', 'has built', 'builds'],
            correctAnswer: 'is being built',
            hint: '"At the moment" şu an süren bir işlemi gösteriyor; kaykay parkı kendi kendini inşa edemez.',
            explanation: 'Şu anda yapılmakta olan bir eylemi edilgen anlatmak için Present Continuous Passive ("is/are + being + V3") kullanılır. "Being" olmadan cümle etken kalır ve anlam bozulur.'
          },
          {
            id: 'ps-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-formulas',
            prompt: 'More than five thousand exoplanets ___ by space telescopes since the 1990s.',
            options: ['have discovered', 'were discovering', 'have been discovered', 'are being discovered'],
            correctAnswer: 'have been discovered',
            hint: '"Since the 1990s" Present Perfect ister; gezegenler keşfeden değil keşfedilen konumunda.',
            explanation: '"Since" ile geçmişten bugüne uzanan süreçte Present Perfect kullanılır. Özne (exoplanets) eylemden etkilendiği için Present Perfect Passive ("have been discovered") doğru yanıttır.'
          },
          {
            id: 'ps-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-formulas',
            prompt: 'Protective lab goggles ___ whenever students handle acids during chemistry experiments.',
            options: ['must wear', 'must be worn', 'must have worn', 'are wearing'],
            correctAnswer: 'must be worn',
            hint: 'Zorunluluk bildiren "must" modalının edilgen biçimi nasıl kurulur?',
            explanation: 'Modal fiillerin edilgen yapısı "modal + be + V3" şeklindedir. Koruyucu gözlükler takıldığı için "must be worn" (wear → wore → worn) kullanılmalıdır.'
          },
          {
            id: 'ps-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            prompt: 'The intricate lion figures on the ancient gate were carved ___ hardened bronze chisels.',
            options: ['by', 'with', 'from', 'of'],
            correctAnswer: 'with',
            hint: 'Bronz keskiler oymayı yapan kişi mi yoksa kullanılan alet mi?',
            explanation: 'Edilgen cümlelerde eylemi yapan kişi için "by", eylemi gerçekleştirmede kullanılan alet veya malzeme için "with" kullanılır. Bronz keskiler bir araçtır.',
            vocabSpotlight: {
              word: 'chisel',
              meaningTr: 'keski (oyma aleti)',
              example: 'The sculptor used a fine steel chisel for the small details.'
            }
          },
          {
            id: 'ps-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-formulas',
            prompt: 'Several colorful Roman mosaics ___ beneath the hillside olive grove during last summer\'s dig.',
            options: ['excavated', 'were excavating', 'were excavated', 'have excavated'],
            correctAnswer: 'were excavated',
            hint: '"Last summer\'s dig" belirli bir geçmiş zamandır; mozaikler kazıyı yapan değil ortaya çıkarılan şeydir.',
            explanation: 'Geçmişte belirli bir zamanda ("last summer") gerçekleşmiş edilgen eylem Past Simple Passive ("was/were + V3") ile kurulur. Çoğul özne "mosaics" ile "were excavated" doğrudur.',
            vocabSpotlight: {
              word: 'excavate',
              meaningTr: 'kazı yapmak, yer altından ortaya çıkarmak',
              example: 'Archaeologists plan to excavate the eastern courtyard next spring.'
            }
          },
          {
            id: 'ps-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            prompt: 'My mountain bike\'s rear brake snapped on Saturday, so I ___ at the neighborhood cycle shop.',
            options: ['had repaired it', 'had it repaired', 'repaired it by them', 'was repaired it'],
            correctAnswer: 'had it repaired',
            hint: 'Bir işi tamirciye yaptırırken nesneyi ("it") nereye yerleştiriyoruz?',
            explanation: 'Ettirgen yapı (Causative) "have/get + nesne + V3" dizilimiyle kurulur. "Had it repaired" (onu tamir ettirdim) ifadesinde nesne daima "had" ile V3 arasında yer alır.'
          },
          {
            id: 'ps-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            prompt: '___ that the legendary library once held over two hundred thousand papyrus scrolls.',
            options: ['It is believed', 'It believes', 'There is believed', 'He is believed'],
            correctAnswer: 'It is believed',
            hint: '"... olduğuna inanılıyor" anlamına gelen genel edilgen aktarım nasıl başlar?',
            explanation: 'Tarafsız genel aktarım yapısı "It + is/was + V3 (believed/thought/said) + that + cümle" kalıbıyla kurulur. "There is believed" veya etken "It believes" dilbilgisel olarak yanlıştır.'
          },
          {
            id: 'ps-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-contrast',
            questionTr: 'Aşağıdaki iki cümle arasındaki temel anlam farkı nedir?',
            pair: {
              a: 'Deniz painted her skateboard deck in bright neon stripes.',
              b: 'Deniz had her skateboard deck painted in bright neon stripes.'
            },
            options: [
              'A\'da kaykayı bizzat Deniz boyadı; B\'de ise Deniz bunu bir sanatçıya veya başka birine boyattı.',
              'A\'da kaykay henüz boyanmadı; B\'de geçmişte boyandı.',
              'Her iki cümle de Deniz\'in kendi eliyle boyadığını anlatır.'
            ],
            correctAnswer: 'A\'da kaykayı bizzat Deniz boyadı; B\'de ise Deniz bunu bir sanatçıya veya başka birine boyattı.',
            hint: 'Etken cümle ("painted") ile ettirgen cümle ("had ... painted") arasındaki işi yapan kişi farkına odaklan.',
            explanation: 'Etken yapıda (A) özne eylemi bizzat gerçekleştirir. Ettirgen yapıda (B — "have + nesne + V3") ise özne bu işin başka biri tarafından yapılmasını ayarlamıştır.'
          },
          {
            id: 'ps-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-contrast',
            questionTr: 'Hangi eşleşme "by" ve "with" edatlarının doğru kullanımını göstermektedir?',
            pair: {
              a: 'The club logo was sketched by Ali with waterproof ink.',
              b: 'The club logo was sketched with Ali by waterproof ink.'
            },
            options: [
              'A doğrudur: kişi (fail) için "by", kullanılan malzeme için "with" kullanılır.',
              'B doğrudur: kişi için "with", malzeme için "by" kullanılır.',
              'İngilizcede "by" ve "with" edilgen cümlelerde birbirinin yerine serbestçe kullanılabilir.'
            ],
            correctAnswer: 'A doğrudur: kişi (fail) için "by", kullanılan malzeme için "with" kullanılır.',
            hint: 'Ali logoyu çizen kişi (fail), suya dayanıklı mürekkep ise çizim malzemesidir.',
            explanation: 'Edilgen çatıda eylemi gerçekleştiren kişi veya kurum "by" ile, kullanılan araç ya da malzeme "with" ile bağlanır. Bu nedenle A cümlesi eksiksiz doğrudur.'
          }
        ]
      },
      // TIER 2: 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Geçişsiz fiil tuzağı, kişisel edilgen aktarım ve ileri ettirgen kullanımlar',
        cefr: 'B2',
        exercises: [
          {
            id: 'ps-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-traps',
            instructionTr: 'Şimdiki zaman edilgen yapısındaki eksik/hatalı parçayı bul ve düzelt.',
            segments: [
              'Quiet, please —',
              'the sound effects',
              'are recording',
              'for our school radio drama',
              'in the studio next door.'
            ],
            errorIndex: 2,
            correctionOptions: ['are being recorded', 'have recorded', 'were recording'],
            correctFix: 'are being recorded',
            hint: 'Ses efektleri (sound effects) kayıt mı yapıyor yoksa şu an kaydediliyor mu?',
            explanation: 'Özne "the sound effects" eylemi yapan değil etkilenendir. Şu an süren edilgen eylem için Present Continuous Passive ("are being recorded") kullanılmalıdır.'
          },
          {
            id: 'ps-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-traps',
            instructionTr: 'Edilgen olamayan fiil hatasını tespit et ve düzelt.',
            segments: [
              'A breathtaking meteor shower',
              'was happened',
              'over the Cappadocia valleys',
              'shortly after midnight',
              'last August.'
            ],
            errorIndex: 1,
            correctionOptions: ['happened', 'was happening to', 'had been happened'],
            correctFix: 'happened',
            hint: '"Happen" nesne alan bir fiil midir? Geçişsiz fiiller edilgen yapılabilir mi?',
            explanation: '"Happen" (meydana gelmek) geçişsiz bir fiildir; yani nesne almaz ve asla Passive Voice ile ("was happened") kullanılmaz. Basit geçmiş zaman etken hâli "happened" doğrudur.'
          },
          {
            id: 'ps-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-traps',
            instructionTr: 'Edat kullanımındaki hatayı bul ve düzelt.',
            segments: [
              'In our escape room game,',
              'the hidden clue',
              'was written',
              'by ultraviolet ink',
              'on the wooden map.'
            ],
            errorIndex: 3,
            correctionOptions: ['with ultraviolet ink', 'from ultraviolet ink', 'about ultraviolet ink'],
            correctFix: 'with ultraviolet ink',
            hint: 'Ultraviyole mürekkep ipucunu yazan kişi değil, yazmak için kullanılan maddedir.',
            explanation: 'Kullanılan madde, alet veya araç bildirilirken "by" değil "with" kullanılır ("written with ultraviolet ink"). "By" yalnızca yazan kişi veya kurum için geçerlidir.'
          },
          {
            id: 'ps-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-contrast',
            questionTr: 'Bu iki kişisel edilgen cümle arasındaki zaman farkı nedir?',
            pair: {
              a: 'The distant asteroid is thought to contain rare platinum.',
              b: 'The distant asteroid is thought to have struck a moon millions of years ago.'
            },
            options: [
              'A şimdiki/genel bir durumu ("to contain"), B ise geçmişte tamamlanmış bir olayı ("to have struck") aktarır.',
              'A geçmişi, B ise geleceği aktarır.',
              'İki cümle de aynı geçmiş zaman olayını farklı kelimelerle anlatır.'
            ],
            correctAnswer: 'A şimdiki/genel bir durumu ("to contain"), B ise geçmişte tamamlanmış bir olayı ("to have struck") aktarır.',
            hint: '"to + V1" ile "to have + V3" mastar yapılarının zaman değerine dikkat et.',
            explanation: 'Kişisel edilgen aktarımda, hakkında konuşulan durum şu an geçerliyse "to + V1" (to contain), inanç bugün ama olay geçmişte kalmışsa "to have + V3" (to have struck) kullanılır.'
          },
          {
            id: 'ps-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            questionTr: 'Her iki cümlede de "had + nesne + V3" var; ancak anlamları nasıl farklılaşıyor?',
            pair: {
              a: 'Ece had her acoustic guitar strings replaced before the talent show.',
              b: 'Ece had her locker broken into during the afternoon match.'
            },
            options: [
              'A planlayıp bir ustaya yaptırılan bir hizmeti, B ise Ece\'nin kontrolü dışında başına gelen talihsiz bir olayı anlatır.',
              'A\'da işi Ece kendi yaptı, B\'de başkasından rica etti.',
              'B cümlesi dilbilgisel olarak yanlıştır çünkü "have sth done" olumsuz olaylarda kullanılmaz.'
            ],
            correctAnswer: 'A planlayıp bir ustaya yaptırılan bir hizmeti, B ise Ece\'nin kontrolü dışında başına gelen talihsiz bir olayı anlatır.',
            hint: 'Causative yapısının hem hizmet aldırma hem de "başına bir iş gelme" (mishap) kullanımını hatırla.',
            explanation: '"Have something done" sadece kendi istediğimiz hizmetlerde (A) değil, çalınma, kırılma gibi başımıza gelen istenmeyen olaylarda da (B — dolabının kırılması) yaygın biçimde kullanılır.'
          },
          {
            id: 'ps-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            prompt: 'Planetary scientists say ancient Mars is thought ___ wide rivers and shallow lakes billions of years ago.',
            options: ['to have', 'to have had', 'that it had', 'having had'],
            correctAnswer: 'to have had',
            hint: 'İnanç bugün ("is thought"), ama nehirler milyarlarca yıl önceymiş; geçmiş mastar nasıl kurulur?',
            explanation: 'Kişisel edilgen yapıda geçmişte kalmış bir durumu aktarmak için Perfect Infinitive ("to have + V3") gerekir. "Have" fiilinin 3. hâli "had" olduğu için doğru form "to have had" olur.'
          },
          {
            id: 'ps-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-formulas',
            prompt: 'Our filming drone dropped into the grass after two minutes — its battery ___ overnight before the trip.',
            options: [
              'should charge',
              'should be charged',
              'should have charged',
              'should have been charged'
            ],
            correctAnswer: 'should have been charged',
            hint: 'Geziden önce şarj edilmesi gerekirdi ama edilmedi (geçmiş eleştiri + edilgen).',
            explanation: 'Geçmişte yapılması gerekip yapılmayan edilgen bir eylem "should have been + V3" kalıbıyla ifade edilir. Pil şarj edilen nesne olduğu için "should have been charged" doğrudur.'
          },
          {
            id: 'ps-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            prompt: 'I can\'t join your online co-op raid this afternoon because I ___ my cracked tablet screen replaced.',
            options: ['get', 'am getting', 'am gotten', 'have been getting to'],
            correctAnswer: 'am getting',
            hint: 'Bugün öğleden sonra planlanmış/sürmekte olan bir ettirgen (Causative) işlem var.',
            explanation: '"Get + nesne + V3" kalıbı her zamana çekilebilir. Yakın plan / şu anki randevu için Present Continuous Causative ("am getting my cracked tablet screen replaced") en doğal seçimdir.'
          },
          {
            id: 'ps-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-formulas',
            prompt: 'While the giant dragon puppet ___ onto the school stage, a sudden gust of wind nearly toppled it.',
            options: ['was carrying', 'was being carried', 'has been carried', 'carried'],
            correctAnswer: 'was being carried',
            hint: 'Geçmişte başka bir olay ("nearly toppled") olurken devam eden edilgen bir süreç var.',
            explanation: '"While" bağlacıyla geçmişte devam eden edilgen bir arka plan eylemini anlatırken Past Continuous Passive ("was/were + being + V3") kullanılır.',
            vocabSpotlight: {
              word: 'topple',
              meaningTr: 'devrilmek, devirmek',
              example: 'A strong gust of wind nearly toppled our cardboard rocket model.'
            }
          }
        ]
      },
      // TIER 3: 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Arkeoloji ve günlük yaşam bağlamında edilgen/ettirgen üretimi',
        cefr: 'B2',
        exercises: [
          {
            id: 'ps-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            titleTr: 'Efes Yakınlarında Bulunan Antik El Yazması',
            passageParts: [
              'Last month, a sealed bronze cylinder containing a rare astronomical manuscript ',
              ' by archaeology volunteers near Ephesus. The fragile parchment is believed ',
              ' for nearly two millennia thanks to the dry volcanic soil. Right now, its faded star charts ',
              ' under specialized infrared lamps in a university lab.'
            ],
            blanks: [
              {
                id: 1,
                options: ['discovered', 'was discovered', 'has discovered'],
                correctAnswer: 'was discovered',
                noteTr: '"Last month" belirli geçmiş zamandır ve bronz silindir gönüllüler tarafından keşfedilmiştir: Past Simple Passive.'
              },
              {
                id: 2,
                options: ['to preserve', 'to have been preserved', 'that it was preserved'],
                correctAnswer: 'to have been preserved',
                noteTr: 'Parşömenin yaklaşık iki bin yıl boyunca korunmuş olduğu düşünülüyor: geçmiş edilgen mastar "to have been preserved".'
              },
              {
                id: 3,
                options: ['are restoring', 'are being restored', 'were being restored'],
                correctAnswer: 'are being restored',
                noteTr: '"Right now" şu anda devam eden edilgen restorasyon sürecini gösterir: "are being restored".'
              }
            ],
            hint: 'Zaman zarflarına dikkat et: "Last month", "for nearly two millennia (believed ...)" ve "Right now".',
            explanation: 'Metin üç farklı edilgen katmanı birleştirir: (1) geçmiş keşif için "was discovered", (2) geçmişte edilgen biçimde korunmuş olma inancı için "to have been preserved", (3) şu an süren restorasyon için "are being restored".',
            vocabSpotlight: {
              word: 'restore',
              meaningTr: 'aslına uygun biçimde onarmak, restore etmek',
              example: 'Volunteers helped restore the century-old wooden library.'
            }
          },
          {
            id: 'ps-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-contrast',
            titleTr: 'Okullar Arası Bisiklet Rallisine Hazırlık',
            passageParts: [
              'Because the mountain route is steep, I ',
              ' at the cycle workshop yesterday instead of trying to fix them myself. According to the safety handbook, every helmet strap ',
              ' before the starting whistle blows. Also, the dusty trails will be marked ',
              ' bright biodegradable chalk arrows so no rider gets lost.'
            ],
            blanks: [
              {
                id: 1,
                options: ['adjusted my gears', 'had my gears adjusted', 'had adjusted my gears'],
                correctAnswer: 'had my gears adjusted',
                noteTr: 'Vitesleri kendim değil atölyede ustaya ayarlatıyorum: Causative "had my gears adjusted".'
              },
              {
                id: 2,
                options: ['must check', 'must be checked', 'is checking'],
                correctAnswer: 'must be checked',
                noteTr: 'Her kask kayışı kontrol edilmelidir: Modal Passive "must be checked".'
              },
              {
                id: 3,
                options: ['by', 'with', 'from'],
                correctAnswer: 'with',
                noteTr: 'Tebeşir okları işaretlemede kullanılan malzemedir; malzeme için "with" kullanılır.'
              }
            ],
            hint: '1. boşlukta işi ustaya yaptırma (Causative), 2. boşlukta zorunlu edilgen kural, 3. boşlukta malzeme edatı gerekiyor.',
            explanation: 'Sırasıyla: (1) "instead of trying to fix them myself" ipucu Causative ("had my gears adjusted") ister, (2) kask kayışı kontrol edilen nesne olduğu için "must be checked", (3) tebeşir malzeme olduğu için "with" seçilir.',
            vocabSpotlight: {
              word: 'gears',
              meaningTr: 'vites / dişli sistemi',
              example: 'Shift to a lower gear when climbing a steep hill.'
            }
          },
          {
            id: 'ps-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            sourceSentence: 'A technician upgraded my gaming PC\'s cooling fan last Friday.',
            keyword: 'HAD',
            instructionTr: 'Ettirgen (Causative) yapıyı kullanarak cümleyi yeniden kur.',
            targetPrefix: 'I ',
            targetSuffix: ' last Friday.',
            acceptedAnswers: ['had my gaming PC\'s cooling fan upgraded'],
            hint: '"I had + [yükseltilen nesne] + V3" sırasını dikkatlice uygula.',
            explanation: 'Bir teknisyene yaptırdığımız işi "Subject + had + object + V3" kalıbıyla anlatırız: "I had my gaming PC\'s cooling fan upgraded last Friday."'
          },
          {
            id: 'ps-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-impersonal',
            sourceSentence: 'Astronomers believe that this icy moon hides a deep underground ocean.',
            keyword: 'BELIEVED',
            instructionTr: 'Kişisel edilgen aktarım (Personal Passive) kullanarak cümleyi dönüştür.',
            targetPrefix: 'This icy moon ',
            targetSuffix: ' a deep underground ocean.',
            acceptedAnswers: ['is believed to hide'],
            hint: 'İnanç da durum da şimdiki/genel zamanda; bu yüzden "is believed + to V1" kullan.',
            explanation: '"Astronomers believe that X hides..." cümlesi özne başa alınarak "X is believed to hide..." şeklinde kişisel edilgen aktarıma dönüştürülür.'
          },
          {
            id: 'ps-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-formulas',
            sourceSentence: 'The art club students are repainting the theater stage backdrop right now.',
            keyword: 'BEING',
            instructionTr: 'Cümleyi Present Continuous Passive (şimdiki zaman edilgen) biçimine çevir.',
            targetPrefix: 'The theater stage backdrop ',
            targetSuffix: ' by the art club students right now.',
            acceptedAnswers: ['is being repainted'],
            hint: 'Özne tekil ("backdrop"); şimdiki zaman edilgen için "is + being + V3" gerekir.',
            explanation: 'Etken "are repainting" ifadesi, tekil nesne ("the theater stage backdrop") özne yapıldığında Present Continuous Passive formuna, yani "is being repainted" yapısına dönüşür.'
          },
          {
            id: 'ps-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-traps',
            instructionTr: 'Kişisel edilgen aktarımdaki yapısal karışıklığı bul ve düzelt.',
            segments: [
              'The sunken Viking ship',
              'is believed that it dates',
              'back to',
              'the ninth century.'
            ],
            errorIndex: 1,
            correctionOptions: ['is believed to date', 'believes to date', 'is believing that it dates'],
            correctFix: 'is believed to date',
            hint: 'Cümle "It" ile değil gerçek özneyle ("The sunken Viking ship") başlıyorsa devamında "that" gelebilir mi?',
            explanation: 'Cümle gerçek özneyle başladığında "that + clause" kullanılamaz; mutlaka "to-infinitive" gerekir. Doğru yapı "The sunken Viking ship is believed to date back to..." şeklindedir.'
          },
          {
            id: 'ps-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-formulas',
            instructionTr: 'Ettirgen (Causative) cümledeki sözcük dizilimi hatasını düzelt.',
            segments: [
              'Yesterday afternoon,',
              'I',
              'had repaired my violin bow',
              'at the tiny music workshop',
              'near the ferry pier.'
            ],
            errorIndex: 2,
            correctionOptions: ['had my violin bow repaired', 'repaired my violin bow by', 'got repaired my violin bow'],
            correctFix: 'had my violin bow repaired',
            hint: '"Had repaired" Past Perfect olur (kendim tamir etmiştim!); başkasına tamir ettirmek için nesne nereye gitmeli?',
            explanation: '"Had repaired my violin bow" Past Perfect (etken) anlamı verir. Ettirgen yapıda nesne daima "had" ile V3 arasına yerleştirilmelidir: "had my violin bow repaired".'
          },
          {
            id: 'ps-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-patterns',
            prompt: 'This tiny Hittite seal is estimated ___ by a royal craftsman more than three thousand years ago.',
            options: [
              'to carve',
              'to have carved',
              'to be carved',
              'to have been carved'
            ],
            correctAnswer: 'to have been carved',
            hint: 'Mühür 3000 yıl önce oyulmuş (hem geçmiş zaman hem de edilgen anlamlı mastar gerekli!).',
            explanation: 'Geçmişte gerçekleşmiş VE edilgen olan bir eylemi kişisel edilgen aktarımla vermek için Perfect Passive Infinitive ("to have been + V3") kullanılır: "to have been carved".',
            vocabSpotlight: {
              word: 'estimate',
              meaningTr: 'tahmin etmek, hesaplamak',
              example: 'Scientists estimate the crater to be fifty kilometers wide.'
            }
          },
          {
            id: 'ps-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'passive_voice',
            ruleRef: 'ps-patterns',
            prompt: 'During the crowded outdoor youth concert, poor Ozan ___ while he was buying a bottle of water.',
            options: [
              'had stolen his backpack',
              'had his backpack stolen',
              'was stolen his backpack',
              'stole his backpack by someone'
            ],
            correctAnswer: 'had his backpack stolen',
            hint: 'Ozan çantasını çalmadı, çantasını çaldırdı! Talihsiz olaylar için Causative dizilimini seç.',
            explanation: 'Birinin başına gelen hırsızlık veya hasar gibi olumsuz olaylar "have + nesne + V3" ile anlatılır ("had his backpack stolen"). "Had stolen" dersek Ozan hırsız olurdu!'
          }
        ]
      }
    ]
  },
  // ==========================================================================
  // LESSON 16: REPORTED SPEECH & REPORTING VERBS
  // ==========================================================================
  {
    topic: GrammarTopic.ReportedSpeech,
    track: 'architecture',
    order: 16,
    title: 'Reported Speech & Reporting Verbs',
    turkishTitle: 'Dolaylı Anlatım ve Aktarım Fiilleri',
    subtitle:
      'Zaman ve yer kaydırmaları, say vs tell, dolaylı soru/emir cümleleri ve anlamı zenginleştiren B2 aktarım fiilleri (suggest, deny, warn, accuse, apologize)',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 18,
    iconName: 'MessageSquareQuote',
    accentColor: '#f0883e',
    grammarCategory: 'reported_speech',
    summaryPoints: [
      'Aktarım fiili geçmiş zamandaysa (said, told, asked) cümle içi zaman bir adım geriye kayar (backshift) ve zaman/yer ifadeleri uyum sağlar (today → that day, tomorrow → the next day, here → there).',
      '"Say" doğrudan cümle alır veya "to" ister (said to me); "tell" ise mutlaka hemen arkasından kişi nesnesi almalıdır (told me that...).',
      'Dolaylı sorularda (asked if/whether, asked where/what) asla soru devrikliği veya "do/does/did" yardımcı fiili kullanılmaz; her zaman düz cümle sırası (Özne + Fiil) uygulanır.',
      'Her yerde "said" demek yerine niyeti aktaran fiiller (advise/warn sb to, refuse/offer to, suggest/deny/admit + V-ing, apologize for + V-ing, accuse sb of + V-ing) ifadeyi çok daha doğal ve güçlü kılar.'
    ],
    keyVocabulary: [
      {
        word: 'admit',
        meaningTr: 'itiraf etmek, kabul etmek',
        partOfSpeech: 'verb',
        example: 'Can admitted turning the lab burner too high.'
      },
      {
        word: 'deny',
        meaningTr: 'inkâr etmek, yapmadığını söylemek',
        partOfSpeech: 'verb',
        example: 'He firmly denied touching the missing stage prop.'
      },
      {
        word: 'accuse',
        meaningTr: 'suçlamak, itham etmek (+ sb of V-ing)',
        partOfSpeech: 'verb',
        example: 'In the mystery game, Zeynep accused Kerem of stealing the cipher.'
      },
      {
        word: 'persuade',
        meaningTr: 'ikna etmek (+ sb to V1)',
        partOfSpeech: 'verb',
        example: 'Maya persuaded me to join the school chess tournament.'
      },
      {
        word: 'apologize',
        meaningTr: 'özür dilemek (+ for V-ing)',
        partOfSpeech: 'verb',
        example: 'Ozan apologized for breaking the camera tripod.'
      },
      {
        word: 'insist',
        meaningTr: 'ısrar etmek (+ on V-ing)',
        partOfSpeech: 'verb',
        example: 'Our band leader insisted on practicing the chorus one more time.'
      },
      {
        word: 'warn',
        meaningTr: 'uyarmak (+ sb (not) to V1)',
        partOfSpeech: 'verb',
        example: 'The park ranger warned the hikers not to wander off the trail.'
      }
    ],
    modules: [
      {
        id: 'rs-backshift',
        kind: 'formulas',
        title: 'Zaman Kaydırma (Backshift), Zaman Zarfları ve Temel Kalıplar',
        subtitle: 'Doğrudan sözü geçmiş aktarım fiiliyle dolaylıya çevirme kuralları',
        groups: [
          {
            name: 'Tense Backshift (Bir Adım Geri Zaman)',
            badge: 'Zaman Kaydırma',
            positive: 'Present Simple → Past Simple  |  Present Cont. → Past Cont.  |  Past Simple / Present Perf. → Past Perfect',
            negative: '"I don\'t play" → said he didn\'t play  |  "I haven\'t seen" → said he hadn\'t seen',
            question: 'Aktarım fiili Present (says) ise veya genel bilimsel gerçek anlatılıyorsa backshift yapılmaz.',
            note: 'Past Perfect ("had V3") ve "would / could / might / should" zaten en geri düzeydedir, değişmez.'
          },
          {
            name: 'Modal & Zaman / Yer Kaydırmaları',
            badge: 'Shift Tablosu',
            positive: 'will → would | can → could | must → had to | may → might',
            negative: 'today → that day | now → then | here → there | this → that',
            question: 'yesterday → the day before | tomorrow → the next/following day | next week → the following week',
            note: 'Zamirler (I, my, we, our) de konuşan ve dinleyen kişiye göre mutlaka uyarlanır.'
          },
          {
            name: 'Reported Questions (Dolaylı Sorular)',
            badge: 'Düz Cümle Sırası!',
            positive: 'Yes/No: asked (sb) + if / whether + Subject + Verb',
            negative: 'Wh- Soru: asked (sb) + what / where / why / how + Subject + Verb',
            question: '"Where did you go?" → She asked me where I had gone. (Soru işareti YOK, "did" YOK!)',
            note: 'En kritik kural: Dolaylı soru artık soru cümlesi değildir; özne fiilden önce gelir!'
          },
          {
            name: 'Reported Commands & Requests (Emir & Rica)',
            badge: '(not) to + V1',
            positive: 'told / asked / ordered / advised + somebody + to + V1',
            negative: 'told / asked / warned + somebody + NOT to + V1',
            question: '"Don\'t touch the laser!" → She warned us not to touch the laser.',
            note: 'Olumsuzlarda "not" daima "to"dan ÖNCE gelir ("not to touch", asla "to not touch" değil).'
          }
        ]
      },
      {
        id: 'rs-questions-commands',
        kind: 'usage-cards',
        title: 'Say vs Tell, Dolaylı Sorular & İstisnalar',
        subtitle: 'Sınavlarda en çok sınanan ince ayrıntılar',
        cards: [
          {
            heading: 'say vs tell Kuralı',
            logic: '"Tell" fiilinin hemen arkasından kime söylendiği (me, us, him, the class) gelmek zorundadır. "Say" ise nesnesiz kullanılır ya da "to" ile bağlanır.',
            formula: 'say (to sb) (that) ...   |   tell + sb + (that) ...',
            examples: [
              {
                en: 'The science mentor told us that our Mars rover design had passed inspection.',
                highlight: 'told us that',
                tr: 'Bilim mentoru bize Mars aracı tasarımımızın incelemeden geçtiğini söyledi.'
              },
              {
                en: 'She said that the astronomy documentary was streaming for free.',
                highlight: 'said that',
                tr: 'Astronomi belgeselinin ücretsiz yayınlandığını söyledi.'
              }
            ]
          },
          {
            heading: 'Dolaylı Sorularda "do / does / did" Silinir!',
            logic: 'Doğrudan soruda soru yapmak için gelen "do/does/did" yardımcı fiilleri, cümle düz sıraya geçince ortadan kalkar ve fiil doğrudan çekimlenir.',
            formula: '"What time does the match start?" → He asked what time the match started.',
            examples: [
              {
                en: 'Duru asked whether I had downloaded the latest patch for the game.',
                highlight: 'whether I had downloaded',
                tr: 'Duru oyunun son yamasını indirip indirmediğimi sordu.'
              },
              {
                en: 'The librarian asked where we had found that old atlas.',
                highlight: 'where we had found',
                tr: 'Kütüphaneci o eski atlası nerede bulduğumuzu sordu.'
              }
            ]
          },
          {
            heading: 'Emir, Rica ve Uyarıları Aktarma',
            logic: 'Rica için "asked sb to", kesin emir için "told/ordered sb to", uyarı için "warned sb (not) to" seçilir.',
            formula: 'ask / tell / warn / remind + sb + (not) to + V1',
            examples: [
              {
                en: 'Our coach told us not to rush the first lap of the rowing race.',
                highlight: 'told us not to rush',
                tr: 'Antrenörümüz bize kürek yarışının ilk turunda acele etmememizi söyledi.'
              }
            ]
          },
          {
            heading: 'Backshift Ne Zaman Zorunlu Değildir?',
            logic: 'Aktarılan bilgi değişmeyen bir bilimsel gerçekse veya hâlâ şu an geçerliyse zamanı değiştirmeden de aktarabiliriz.',
            formula: 'Our physics teacher said that sound travels slower than light.',
            examples: [
              {
                en: 'Our biology teacher explained that whales are mammals, not fish.',
                highlight: 'are mammals',
                tr: 'Biyoloji öğretmenimiz balinaların balık değil memeli olduğunu açıkladı.'
              }
            ]
          }
        ]
      },
      {
        id: 'rs-contrast',
        kind: 'contrast-table',
        title: 'Doğrudan Anlatım vs Dolaylı Anlatım Dönüşümleri',
        subtitle: 'Tırnak içindeki konuşmanın B2 dolaylı cümleye adım adım dönüşümü',
        leftHeader: 'Direct Speech (Tırnak İçi)',
        rightHeader: 'Reported Speech (Dolaylı Aktarım)',
        rows: [
          {
            aspect: 'Düz Cümle + Zaman Zarfı',
            leftText: 'Present Continuous + "today"',
            leftExample: '"I\'m editing our podcast episode today," said Ece.',
            rightText: 'Past Continuous + "that day"',
            rightExample: 'Ece said (that) she was editing their podcast episode that day.'
          },
          {
            aspect: 'Evet/Hayır Sorusu',
            leftText: 'Yardımcı fiil başta + soru işareti',
            leftExample: '"Did you bring the spare dice?" Bora asked me.',
            rightText: 'if / whether + Özne + Fiil + nokta',
            rightExample: 'Bora asked me if/whether I had brought the spare dice.'
          },
          {
            aspect: 'Wh- Sorusu',
            leftText: 'Soru kelimesi + did + Özne + V1',
            leftExample: '"Where did you buy that sketchbook?" she asked.',
            rightText: 'Soru kelimesi + Özne + çekimli fiil (did YOK)',
            rightExample: 'She asked where I had bought that sketchbook.'
          },
          {
            aspect: 'Olumsuz Emir / Uyarı',
            leftText: '"Don\'t + V1!"',
            leftExample: '"Don\'t lean over the canyon rail!" the guide warned.',
            rightText: 'warned sb + not to + V1',
            rightExample: 'The guide warned us not to lean over the canyon rail.'
          },
          {
            aspect: 'Güçlü Aktarım Fiili (B2)',
            leftText: 'Uzun doğrudan özür / öneri',
            leftExample: '"I\'m sorry I scratched your vinyl record," said Can.',
            rightText: 'Tek fiille niyeti ve eylemi özetleme',
            rightExample: 'Can apologized for scratching my vinyl record.'
          }
        ],
        takeaway:
          'Kontrol Listesi: Dolaylı cümle kurduktan sonra 4 şeyi denetle: (1) Zamirler, (2) Zaman kaydırma, (3) Zaman/yer zarfları, (4) Soruysa düz cümle sırası!'
      },
      {
        id: 'rs-verbs',
        kind: 'pattern-grid',
        title: 'Güçlü Aktarım Fiilleri (Expressive Reporting Verbs)',
        subtitle: 'Her fiilin kendine özel gramer kalıbı vardır — gruplarına göre ezberle!',
        groups: [
          {
            badge: 'Grup 1: + to V1',
            title: 'Özne + Fiil + to V1',
            logic: 'Kişi nesnesi olmadan doğrudan eyleme bağlanan fiiller.',
            items: [
              {
                pattern: 'refuse to + V1',
                meaningTr: 'yapmayı reddetmek',
                example: 'The goalie refused to leave the pitch despite the rain.'
              },
              {
                pattern: 'promise to + V1',
                meaningTr: 'yapmaya söz vermek',
                example: 'Ali promised to send us the camping photos by tonight.'
              },
              {
                pattern: 'offer to + V1',
                meaningTr: 'yapmayı teklif etmek (gönüllü olmak)',
                example: 'Selin offered to carry the heavy telescope tripod.'
              }
            ]
          },
          {
            badge: 'Grup 2: + sb + to V1',
            title: 'Özne + Fiil + KİŞİ + (not) to V1',
            logic: 'Başka birini yönlendiren, uyaran veya ikna eden fiiller.',
            items: [
              {
                pattern: 'advise / warn sb (not) to + V1',
                meaningTr: 'birine tavsiye vermek / birini uyarmak',
                example: 'Our mentor advised us to test the parachute twice.'
              },
              {
                pattern: 'remind sb to + V1',
                meaningTr: 'birine yapması gerekeni hatırlatmak',
                example: 'Mom reminded me to pack my student ID for the museum.'
              },
              {
                pattern: 'persuade / encourage sb to + V1',
                meaningTr: 'birini ikna etmek / cesaretlendirmek',
                example: 'Defne persuaded her cousin to audition for the school play.'
              }
            ]
          },
          {
            badge: 'Grup 3: + V-ing',
            title: 'Özne + Fiil + V-ing (Gerund)',
            logic: 'Özellikle "suggest, deny, admit" doğrudan V-ing alır — asla "+ sb + to" almaz!',
            items: [
              {
                pattern: 'suggest / recommend + V-ing',
                meaningTr: 'yapmayı önermek / tavsiye etmek',
                example: 'He suggested taking the coastal bike path instead.'
              },
              {
                pattern: 'deny + V-ing',
                meaningTr: 'yaptığını inkâr etmek',
                example: 'She denied peeking at the escape room solution.'
              },
              {
                pattern: 'admit + V-ing',
                meaningTr: 'yaptığını itiraf etmek',
                example: 'He admitted forgetting to lock the robotics cabinet.'
              }
            ]
          },
          {
            badge: 'Grup 4: + prep + V-ing',
            title: 'Edatlı Aktarım Fiilleri',
            logic: 'İngilizcede edattan (for, on, of) sonra fiil daima V-ing olur.',
            items: [
              {
                pattern: 'apologize for + V-ing',
                meaningTr: 'yaptığı bir şey için özür dilemek',
                example: 'I apologized for arriving late to band rehearsal.'
              },
              {
                pattern: 'insist on + V-ing',
                meaningTr: 'yapmakta ısrar etmek',
                example: 'The captain insisted on reviewing every match replay.'
              },
              {
                pattern: 'accuse sb of + V-ing / congratulate sb on + V-ing',
                meaningTr: 'birini ... ile suçlamak / birini ... için tebrik etmek',
                example: 'Everyone congratulated Ela on winning the coding badge.'
              }
            ]
          }
        ]
      },
      {
        id: 'rs-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünme Tuzakları (L1 Interference)',
        subtitle: 'Dolaylı anlatımda en çok puan götüren 5 klasik hata',
        traps: [
          {
            wrong: 'She told that the school concert would start at seven.',
            right: 'She said that the school concert would start at seven. / She told us that...',
            whyTr: '"Tell" fiili nesnesiz asla kullanılamaz! Kime söylendiğini belirtmiyorsan "said", belirtiyorsan "told us/me/him" kullanmalısın.'
          },
          {
            wrong: 'He asked me where did I learn digital drawing.',
            right: 'He asked me where I had learned digital drawing.',
            whyTr: 'Türkçede dolaylı soruda soru tonu kalır ama İngilizcede dolaylı soru düz cümle sırasına geçer; "did" yardımcı fiili tamamen silinir.'
          },
          {
            wrong: 'Mert suggested me to watch that space documentary.',
            right: 'Mert suggested watching that space documentary. / suggested that I watch...',
            whyTr: 'En meşhur B2 tuzağı! "Suggest" kesinlikle "sb + to V1" almaz; ya doğrudan V-ing ("suggested watching") ya da "that + Özne + fiil" alır.'
          },
          {
            wrong: 'The coach told us to not panic during the final minute.',
            right: 'The coach told us not to panic during the final minute.',
            whyTr: 'Olumsuz mastarda "not" daima "to" sözcüğünün ÖNÜNDE yer alır: "not to panic".'
          },
          {
            wrong: 'They accused him for hiding the treasure clue.',
            right: 'They accused him of hiding the treasure clue.',
            whyTr: '"Blame sb FOR" doğrudur ama "accuse" fiili daima "OF" edatıyla kullanılır: "accuse somebody OF doing something".'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'rs-qc-1',
        prompt: 'The museum guide asked us ___ we wanted to see the ancient sun clock first.',
        options: ['that', 'whether', 'did'],
        correctIndex: 1,
        explanationTr: 'Evet/Hayır sorularını dolaylıya çevirirken "that" değil, "if" veya "whether" kullanılır.'
      },
      {
        id: 'rs-qc-2',
        prompt: 'Because it was pouring outside, Deniz suggested ___ board games in the clubroom.',
        options: ['us to play', 'playing', 'to play'],
        correctIndex: 1,
        explanationTr: '"Suggest" fiili "sb + to V1" veya "to V1" almaz; doğrudan gerund ("V-ing") ile kullanılır: "suggested playing".'
      },
      {
        id: 'rs-qc-3',
        prompt: 'Before we entered the dark cave, our scout leader warned us ___ our helmets.',
        options: ['to not remove', 'not to remove', 'not removing'],
        correctIndex: 1,
        explanationTr: '"Warn somebody not to do something" kalıbında "not" daima "to"dan önce gelir: "not to remove".'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Backshift, say vs tell, dolaylı sorular, emirler ve temel aktarım fiilleri',
        cefr: 'B1',
        exercises: [
          {
            id: 'rs-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-questions-commands',
            prompt: 'The robotics mentor ___ us that the obstacle course would include a steeper ramp this year.',
            options: ['said', 'told', 'spoke', 'explained'],
            correctAnswer: 'told',
            hint: 'Boşluktan hemen sonra "us" kişi nesnesi var; hangi fiil doğrudan kişi nesnesi alır?',
            explanation: '"Tell" fiili doğrudan kişi nesnesi ("told us that...") alır. "Said", "spoke" ve "explained" fiillerinden sonra kişi nesnesi gelecekse mutlaka "to" edatı gerekir ("said to us").'
          },
          {
            id: 'rs-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-backshift',
            prompt: '"I\'m programming the spaceship\'s landing physics today," Kerem said. → Kerem said that he ___ the spaceship\'s landing physics that day.',
            options: ['is programming', 'was programming', 'programs', 'will program'],
            correctAnswer: 'was programming',
            hint: 'Present Continuous ("am programming") geçmiş aktarım fiiliyle ("said") hangi zamana kayar?',
            explanation: 'Aktarım fiili geçmiş ("said") olduğunda Present Continuous bir adım geriye kayarak Past Continuous olur ("was programming"), "today" ise "that day" biçimine dönüşür.'
          },
          {
            id: 'rs-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-backshift',
            prompt: '"We can launch the weather balloon tomorrow," the science club said. → The science club said they ___ launch the weather balloon the next day.',
            options: ['can', 'could', 'will', 'must'],
            correctAnswer: 'could',
            hint: 'Dolaylı anlatımda "can" modalı geçmiş aktarımda neye dönüşür?',
            explanation: 'Zaman kaydırmada (backshift) "can → could", "will → would", "tomorrow → the next day" dönüşümü uygulanır. Bu nedenle "could" doğru yanıttır.'
          },
          {
            id: 'rs-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-questions-commands',
            prompt: 'Duru asked me ___ I had finished reading the final volume of the fantasy trilogy yet.',
            options: ['that', 'whether', 'what', 'did'],
            correctAnswer: 'whether',
            hint: 'Orijinal soru "Have you finished...?" şeklinde bir Evet/Hayır sorusudur.',
            explanation: 'Evet/Hayır sorularını dolaylı anlatıma çevirirken "if" veya "whether" kullanılır ("asked me whether I had finished..."). "That" yalnızca düz cümleleri bağlar.'
          },
          {
            id: 'rs-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-questions-commands',
            prompt: 'Our astronomy teacher asked us where ___ the best view of the lunar eclipse.',
            options: ['did we get', 'had we gotten', 'we had gotten', 'do we get'],
            correctAnswer: 'we had gotten',
            hint: 'Dolaylı soruda soru devrikliği ve "did" yardımcı fiili yasaktır; düz cümle sırasını seç!',
            explanation: 'Dolaylı Wh- sorularında sözcük dizilimi daima "soru kelimesi + Özne + Fiil" şeklindedir ("where we had gotten"). "Did we get" veya "had we gotten" soru devrikliği olduğu için yanlıştır.'
          },
          {
            id: 'rs-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            prompt: 'Before we set off into the pine forest, the park ranger warned the hikers ___ off the marked trail.',
            options: ['don\'t wander', 'to not wander', 'not to wander', 'not wandering'],
            correctAnswer: 'not to wander',
            hint: '"Warn somebody..." yapısının olumsuz mastar sırası nasıl kurulur?',
            explanation: 'Olumsuz emir ve uyarılar "warn/tell/advise + sb + not to + V1" kalıbıyla aktarılır. "Not" sözcüğü her zaman "to"dan önce yer alır ("not to wander").',
            vocabSpotlight: {
              word: 'warn',
              meaningTr: 'uyarmak, ikaz etmek',
              example: 'The lifeguard warned swimmers not to go beyond the yellow buoys.'
            }
          },
          {
            id: 'rs-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            prompt: 'When our school band\'s drummer sprained his wrist, Berk immediately offered ___ in for him at the concert.',
            options: ['filling', 'to fill', 'us to fill', 'for filling'],
            correctAnswer: 'to fill',
            hint: '"Offer" (gönüllü olarak teklif etmek) fiilinden sonra doğrudan hangi yapı gelir?',
            explanation: '"Offer", "promise" ve "refuse" fiilleri nesne almadan doğrudan "to + V1" mastar yapısıyla kullanılır ("offered to fill in for him").'
          },
          {
            id: 'rs-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-questions-commands',
            questionTr: 'Aşağıdaki iki cümleden hangisi "tell" kullanımı açısından dilbilgisel olarak doğrudur?',
            pair: {
              a: 'My cousin told me that the comic book expo had been moved to Sunday.',
              b: 'My cousin told that the comic book expo had been moved to Sunday.'
            },
            options: [
              'Yalnızca A doğrudur; çünkü "tell" hemen arkasından kişi nesnesi ("me") ister.',
              'Yalnızca B doğrudur; çünkü "tell" kişi nesnesi olmadan kullanılır.',
              'Her ikisi de tamamen doğrudur.'
            ],
            correctAnswer: 'Yalnızca A doğrudur; çünkü "tell" hemen arkasından kişi nesnesi ("me") ister.',
            hint: '"Say" ile "tell" arasındaki nesne alma kuralını hatırla.',
            explanation: '"Tell" geçişli bir aktarım fiilidir ve mutlaka kime söylendiğini ("told me / told us") belirtmelidir. B cümlesini düzeltmek için ya "said that" denmeli ya da "me/us" eklenmelidir.'
          },
          {
            id: 'rs-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-contrast',
            questionTr: 'Bir arkadaşının sana sorduğu soruyu aktarırken hangi cümle doğru sözcük sırasına sahiptir?',
            pair: {
              a: 'She asked me where the nearest archery club was.',
              b: 'She asked me where was the nearest archery club?'
            },
            options: [
              'A doğrudur: dolaylı soruda özne fiilden önce gelir ve cümle noktayla biter.',
              'B doğrudur: "where" olduğu için fiil özneden önce gelmeli ve soru işareti konmalıdır.',
              'Her iki biçim de resmi İngilizcede eşdeğerdir.'
            ],
            correctAnswer: 'A doğrudur: dolaylı soruda özne fiilden önce gelir ve cümle noktayla biter.',
            hint: 'Dolaylı soru artık bir soru değil, soruyu aktaran bir bildirim cümlesidir.',
            explanation: 'Dolaylı sorularda (A) özne ("the nearest archery club") mutlaka fiilden ("was") önce yer alır ve cümle sonuna nokta konur. B cümlesindeki devrik sıra doğrudan soru hatasıdır.'
          }
        ]
      },
      // TIER 2: 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Aktarım fiili kalıpları (V-ing / prep + V-ing), suggest tuzağı ve anlam ayrımları',
        cefr: 'B2',
        exercises: [
          {
            id: 'rs-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-traps',
            instructionTr: '"Suggest" fiilinin kullanımındaki klasik hatayı bul ve düzelt.',
            segments: [
              'After lunch,',
              'Bora',
              'suggested us to try',
              'the new co-op rhythm game',
              'in the media room.'
            ],
            errorIndex: 2,
            correctionOptions: ['suggested trying', 'suggested to try', 'suggested for trying'],
            correctFix: 'suggested trying',
            hint: '"Suggest" asla "sb + to V1" almaz! Doğrudan hangi fiil biçimini alır?',
            explanation: 'Türkçedeki "bize denememizi önerdi" yapısını "suggested us to try" diye çevirmek en yaygın B2 hatasıdır. "Suggest" ya doğrudan V-ing ("suggested trying") ya da "that we (should) try" alır.'
          },
          {
            id: 'rs-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-traps',
            instructionTr: 'Dolaylı sorudaki sözcük sırası ve yardımcı fiil hatasını düzelt.',
            segments: [
              'The school librarian',
              'asked me',
              'what time did the manga club meet',
              'in the reading room',
              'on Wednesdays.'
            ],
            errorIndex: 2,
            correctionOptions: ['what time the manga club met', 'what time does the manga club meet', 'that what time the manga club met'],
            correctFix: 'what time the manga club met',
            hint: 'Dolaylı soruda "did" yardımcı fiili silinir ve fiil doğrudan özneye göre geçmiş zamanda çekimlenir.',
            explanation: 'Dolaylı Wh- sorularında soru devrikliği ve "did" yardımcı fiili ortadan kalkar. Cümle düz sıraya geçer ve "meet" fiili geçmişe çekimlenir: "asked me what time the manga club met".'
          },
          {
            id: 'rs-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-traps',
            instructionTr: 'Aktarım fiilinin edat hatasını yakala ve düzelt.',
            segments: [
              'Nobody in the class',
              'accused Arda',
              'for erasing',
              'the physics formulas',
              'from the smartboard.'
            ],
            errorIndex: 2,
            correctionOptions: ['of erasing', 'about erasing', 'to erase'],
            correctFix: 'of erasing',
            hint: '"Accuse somebody ___ doing something" kalıbında hangi edat kullanılır?',
            explanation: '"Blame sb for V-ing" kalıbıyla karıştırıldığı için sıkça "accuse for" denir; ancak "accuse" fiili daima "of" edatıyla kurulur: "accuse Arda of erasing".',
            vocabSpotlight: {
              word: 'accuse',
              meaningTr: 'suçlamak, itham etmek',
              example: 'She accused her rival of hiding the clue card.'
            }
          },
          {
            id: 'rs-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-questions-commands',
            questionTr: 'A cümlesinde neden zaman kaydırma (backshift) yapılmamış olmasına rağmen cümle tamamen doğrudur?',
            pair: {
              a: 'Our physics teacher said that sound travels faster in water than in air.',
              b: 'Our physics teacher said that the lab microscope needed a new bulb.'
            },
            options: [
              'Çünkü A cümlesi her zaman geçerli, değişmeyen bir bilimsel gerçeği aktarmaktadır.',
              'Çünkü "said" fiiliyle hiçbir zaman backshift yapılmaz.',
              'Çünkü "travel" fiilinin geçmiş zaman biçimi yoktur.'
            ],
            correctAnswer: 'Çünkü A cümlesi her zaman geçerli, değişmeyen bir bilimsel gerçeği aktarmaktadır.',
            hint: 'Sesin suda havadan hızlı yayılması geçmişte kalmış bir olay mı, yoksa evrensel bir fizik yasası mı?',
            explanation: 'Aktarılan bilgi değişmeyen bir bilimsel yasa veya genel gerçekse (A) Present Simple korunabilir. B cümlesindeki gibi belirli bir ana özgü durumlarda ise standart backshift ("needed") uygulanır.'
          },
          {
            id: 'rs-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            questionTr: '"Refuse to" ile "deny + V-ing" arasındaki anlam farkı nedir?',
            pair: {
              a: 'Emre refused to open the mysterious wooden chest.',
              b: 'Emre denied opening the mysterious wooden chest.'
            },
            options: [
              'A\'da Emre sandığı açmayı kabul etmedi (yapmadı); B\'de ise sandığı daha önce açtığı iddiasını inkâr etti.',
              'A ve B tam olarak aynı anlama gelir, sadece gramer kalıpları farklıdır.',
              'A\'da Emre sandığı açtı, B\'de açmaya söz verdi.'
            ],
            correctAnswer: 'A\'da Emre sandığı açmayı kabul etmedi (yapmadı); B\'de ise sandığı daha önce açtığı iddiasını inkâr etti.',
            hint: '"Refuse" gelecekteki bir isteğe "Hayır, yapmam" demek; "deny" ise geçmişteki bir iddiaya "Ben yapmadım" demektir.',
            explanation: '"Refuse to V1" bir şeyi yapmayı reddetmek, kabul etmemektir. "Deny + V-ing" ise bir suçlamayı veya bir eylemi yaptığını inkâr etmektir; hem anlam hem yapı bakımından çok farklıdırlar.',
            vocabSpotlight: {
              word: 'deny',
              meaningTr: 'inkâr etmek, yapmadığını savunmak',
              example: 'The goalkeeper denied touching the ball outside the box.'
            }
          },
          {
            id: 'rs-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            prompt: 'After the glass beaker cracked in science lab, Can honestly admitted ___ the burner flame too high.',
            options: ['to turn', 'turning', 'us turning', 'for turning'],
            correctAnswer: 'turning',
            hint: '"Admit" (itiraf etmek) fiili hangi gramer grubunda yer alır?',
            explanation: '"Admit" fiili doğrudan gerund (V-ing) alır ("admitted turning" veya "admitted having turned"). "Admit to turning" de mümkündür ama burada "to turn" (yalın mastar) yanlıştır.',
            vocabSpotlight: {
              word: 'admit',
              meaningTr: 'itiraf etmek, kabul etmek',
              example: 'I have to admit enjoying that historical documentary.'
            }
          },
          {
            id: 'rs-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            prompt: 'Elif immediately apologized ___ the wrong background music file to the school radio crew.',
            options: ['to send', 'for sending', 'of sending', 'about to send'],
            correctAnswer: 'for sending',
            hint: '"Apologize" fiili hangi edatla bağlanır ve edattan sonra fiil hangi eki alır?',
            explanation: '"Apologize" daima "for + V-ing" kalıbıyla kurulur ("apologized for sending" — gönderdiği için özür diledi).',
            vocabSpotlight: {
              word: 'apologize',
              meaningTr: 'özür dilemek',
              example: 'He apologized for interrupting my chess move.'
            }
          },
          {
            id: 'rs-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            prompt: 'Right before the hiking bus departed, my dad reminded me ___ my waterproof headlamp.',
            options: ['packing', 'to pack', 'that packing', 'for packing'],
            correctAnswer: 'to pack',
            hint: 'Birine gelecekte yapması gereken bir şeyi hatırlatırken "remind sb ..." nasıl devam eder?',
            explanation: 'Birine bir görevi yapmasını hatırlatmak için "remind + somebody + to + V1" kullanılır ("reminded me to pack").'
          },
          {
            id: 'rs-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            prompt: 'Even after a two-hour theater rehearsal, our student director insisted ___ the final duel scene one more time.',
            options: ['to rehearse', 'on rehearsing', 'for rehearsing', 'us to rehearse'],
            correctAnswer: 'on rehearsing',
            hint: '"Insist" (ısrar etmek) fiili hangi sabit edatla kullanılır?',
            explanation: '"Insist" fiili "on + V-ing" kalıbıyla kullanılır ("insisted on rehearsing" — prova yapmakta ısrar etti).',
            vocabSpotlight: {
              word: 'insist',
              meaningTr: 'ısrar etmek, diretmek',
              example: 'My grandmother insisted on packing extra sandwiches for our trip.'
            }
          }
        ]
      },
      // TIER 3: 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Bağlam içinde aktarım fiilleri, anahtar kelimeli dönüştürme ve hassas hata avı',
        cefr: 'B2',
        exercises: [
          {
            id: 'rs-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            titleTr: 'Kayıp Sahne Kılıcının Gizemi',
            passageParts: [
              'Ten minutes before our school theater showcase, the foam medieval sword vanished from backstage. At first, Mert firmly ',
              ' the prop box at all. Our drama teacher stayed calm and asked ',
              ' anyone moving a blue backpack near the curtains. Moments later, our youngest stagehand giggled and ',
              ' it behind the speakers as a prank!'
            ],
            blanks: [
              {
                id: 1,
                options: ['denied touching', 'denied to touch', 'refused touching'],
                correctAnswer: 'denied touching',
                noteTr: 'Bir eylemi yaptığını inkâr etmek "deny + V-ing" ile kurulur: "denied touching".'
              },
              {
                id: 2,
                options: ['if had we seen', 'whether we had seen', 'that we had seen'],
                correctAnswer: 'whether we had seen',
                noteTr: 'Dolaylı Evet/Hayır sorusu: "whether" + düz cümle sırası ("we had seen").'
              },
              {
                id: 3,
                options: ['admitted to hide', 'admitted hiding', 'promised hiding'],
                correctAnswer: 'admitted hiding',
                noteTr: 'Yaptığı şakayı itiraf etmek "admit + V-ing" ile ifade edilir: "admitted hiding".'
              }
            ],
            hint: 'Sırasıyla: "deny" kalıbı, dolaylı Evet/Hayır sorusu (düz sıra!) ve "admit" kalıbına dikkat et.',
            explanation: 'Bağlamda (1) inkâr için "denied touching", (2) dolaylı soru için düz sıralı "whether we had seen", (3) itiraf için "admitted hiding" kullanılması tüm aktarım kurallarını kusursuzca birleştirir.'
          },
          {
            id: 'rs-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            titleTr: 'Kürek Yarışı Öncesi ve Sonrası Antrenör Konuşması',
            passageParts: [
              'Before our school crew pushed the boat into the Golden Horn, Coach Hakan ',
              ' a steady rhythm even if the water got choppy. He also ',
              ' at the other boats during the final stretch. After we crossed the finish line in second place, he proudly ',
              ' our personal best time by four seconds!'
            ],
            blanks: [
              {
                id: 1,
                options: ['encouraged us to keep', 'encouraged us keeping', 'suggested us to keep'],
                correctAnswer: 'encouraged us to keep',
                noteTr: '"Encourage + somebody + to V1" kalıbı: "encouraged us to keep".'
              },
              {
                id: 2,
                options: ['warned us to not look', 'warned us not to look', 'warned not looking'],
                correctAnswer: 'warned us not to look',
                noteTr: 'Olumsuz uyarıda "not" daima "to"dan önce gelir: "warned us not to look".'
              },
              {
                id: 3,
                options: ['congratulated us for beating', 'congratulated us on beating', 'congratulated us to beat'],
                correctAnswer: 'congratulated us on beating',
                noteTr: 'Birini başarısından dolayı tebrik etmek "congratulate sb ON + V-ing" ile kurulur.'
              }
            ],
            hint: 'Üç ayrı aktarım fiilinin (encourage, warn, congratulate) sabit nesne + mastar/edat kalıplarını eşleştir.',
            explanation: '(1) "Encourage sb to V1", (2) olumsuz uyarı "warn sb not to V1", (3) tebrik kalıbı "congratulate sb on V-ing" B2 düzeyinde en sık test edilen üçlü aktarım fiil yapılarıdır.'
          },
          {
            id: 'rs-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            sourceSentence: '"I\'m really sorry I cracked your camera tripod," Ozan said to me.',
            keyword: 'APOLOGIZED',
            instructionTr: 'Verilen aktarım fiilini kullanarak cümleyi dolaylı anlatıma çevir.',
            targetPrefix: 'Ozan ',
            targetSuffix: ' my camera tripod.',
            acceptedAnswers: ['apologized for cracking', 'apologised for cracking'],
            hint: '"Apologize" fiilinden sonra hangi edat ve fiil biçimi ("V-ing") gelir?',
            explanation: '"I\'m sorry I did sth" cümlesi "apologize for + V-ing" ile çok daha doğal aktarılır: "Ozan apologized for cracking my camera tripod."'
          },
          {
            id: 'rs-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-questions-commands',
            sourceSentence: '"Where did you download this pixel-art brush?" Selin asked me.',
            keyword: 'ASKED',
            instructionTr: 'Doğrudan Wh- sorusunu dolaylı soruya (düz cümle sırasıyla) dönüştür.',
            targetPrefix: 'Selin ',
            targetSuffix: ' that pixel-art brush.',
            acceptedAnswers: [
              'asked me where I had downloaded',
              'asked me where I\'d downloaded',
              'asked me where I downloaded'
            ],
            hint: '"Did" yardımcı fiilini kaldır, düz cümle sırasına geç ("where I ...") ve zamanı Past Perfect\'e çek.',
            explanation: 'Past Simple doğrudan soru ("Where did you download...?") dolaylıya çevrilirken "did" düşer, özne başa gelir ve zaman Past Perfect\'e kayar: "asked me where I had downloaded".'
          },
          {
            id: 'rs-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            sourceSentence: '"Come on, sign up for the chess tournament — you\'ll love it!" Maya said to me, and I agreed.',
            keyword: 'PERSUADED',
            instructionTr: 'Anahtar kelimeyi kullanarak ikna etme eylemini tek kalıpla aktar.',
            targetPrefix: 'Maya ',
            targetSuffix: ' for the chess tournament.',
            acceptedAnswers: ['persuaded me to sign up'],
            hint: '"Persuade + kişi + to + V1" kalıbını "sign up" phrasal verb\'ü ile birleştir.',
            explanation: 'Birini bir şey yapmaya ikna edip kabul ettirmek "persuade somebody to do something" kalıbıyla aktarılır: "Maya persuaded me to sign up for the chess tournament."',
            vocabSpotlight: {
              word: 'persuade',
              meaningTr: 'ikna etmek',
              example: 'We finally persuaded our music teacher to let us play a rock cover.'
            }
          },
          {
            id: 'rs-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-traps',
            instructionTr: 'Olumsuz dolaylı emirdeki sözcük sırası hatasını düzelt.',
            segments: [
              'During our diving lesson,',
              'the instructor',
              'told us to not hold',
              'our breath',
              'while swimming back up.'
            ],
            errorIndex: 2,
            correctionOptions: ['told us not to hold', 'said us not to hold', 'told us not holding'],
            correctFix: 'told us not to hold',
            hint: 'Olumsuz mastar ("not to") sıralamasına dikkat et.',
            explanation: 'Dolaylı olumsuz emirlerde "not" mutlaka "to"nun önünde yer alır: "told us not to hold". "To not hold" standart gramerde hatalı kabul edilir.'
          },
          {
            id: 'rs-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-traps',
            instructionTr: 'Aktarım fiilindeki nesne eksikliği hatasını tespit et ve düzelt.',
            segments: [
              'After the encore,',
              'the indie band\'s lead singer',
              'told',
              'that they would release',
              'a live acoustic album in October.'
            ],
            errorIndex: 2,
            correctionOptions: ['said', 'asked', 'told to'],
            correctFix: 'said',
            hint: 'Boşluktan/fiilden hemen sonra "that" geliyor; kişi nesnesi yoksa "told" kullanılabilir mi?',
            explanation: '"Tell" hemen arkasından kişi nesnesi ("told the crowd / told us") gerektirir. Kişi nesnesi bulunmadığı için "said" (veya "announced") kullanılmalıdır.'
          },
          {
            id: 'rs-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            prompt: 'During our detective board game night, Zeynep dramatically accused Kerem ___ the secret cipher key.',
            options: ['for hiding', 'of hiding', 'to hide', 'on hiding'],
            correctAnswer: 'of hiding',
            hint: '"Accuse somebody ___ doing something" sabit edat yapısını hatırla.',
            explanation: '"Accuse" fiili daima "of + V-ing" ile kullanılır: "accused Kerem of hiding". "For" edatı "blame" ve "apologize" ile, "on" ise "insist" ve "congratulate" ile kullanılır.'
          },
          {
            id: 'rs-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'reported_speech',
            ruleRef: 'rs-verbs',
            prompt: 'Since heavy rain had turned the forest path to mud, our scout guide suggested ___ the coastal boardwalk instead.',
            options: ['us to take', 'to take', 'taking', 'us taking to'],
            correctAnswer: 'taking',
            hint: '"Suggest" fiilinden sonra doğrudan hangi fiil biçimi gelir?',
            explanation: '"Suggest" fiili asla "sb + to V1" veya "to V1" almaz; doğrudan V-ing ("suggested taking") ya da "that + Özne + (should) + V1" ile kurulur.'
          }
        ]
      }
    ]
  },
  // ==========================================================================
  // LESSON 17: RELATIVE CLAUSES
  // ==========================================================================
  {
    topic: GrammarTopic.RelativeClauses,
    track: 'architecture',
    order: 17,
    title: 'Relative Clauses',
    turkishTitle: 'Sıfat Cümlecikleri',
    subtitle:
      'Tanımlayıcı (Defining) vs Tanımlayıcı Olmayan (Non-defining) ayrımı, zamir düşürme, tüm cümleye gönderme (, which...), edatlı yapılar ve kısaltılmış sıfat cümlecikleri',
    cefrRange: 'B2',
    estimatedMinutes: 18,
    iconName: 'Link2',
    accentColor: '#f0883e',
    grammarCategory: 'relative_clauses',
    summaryPoints: [
      'Sıfat cümlecikleri "who, which, that, whose, where, when" ile bir ismi ayrıntılandırır ve kopuk kısa cümleleri akıcı B2 cümlelerine dönüştürür.',
      'Defining (virgülsüz) cümlecikte nesne konumundaki "who/which/that" düşebilir; Non-defining (virgüllü) cümlecikte ise asla "that" kullanılmaz ve zamir kesinlikle düşürülmez.',
      'Virgülden sonra gelen ", which..." yapısı tek bir isme değil, öncesindeki tüm cümleye gönderme yapar ("Our team won, which surprised everyone").',
      'Kısaltılmış sıfat cümleciklerinde (Reduced Relative Clauses) etken eylem V-ing ("Students living near..."), edilgen eylem V3 ("The book written by...") ile doğrudan kısaltılır.'
    ],
    keyVocabulary: [
      {
        word: 'illustrator',
        meaningTr: 'çizer, illüstratör',
        partOfSpeech: 'noun',
        example: 'That\'s the student illustrator whose comic strip won first place.'
      },
      {
        word: 'observatory',
        meaningTr: 'gözlemevi, rasathane',
        partOfSpeech: 'noun',
        example: 'The observatory, which overlooks the strait, opens to students on Fridays.'
      },
      {
        word: 'craft',
        meaningTr: 'özenle el emeğiyle yapmak / zanaat',
        partOfSpeech: 'verb',
        example: 'The wooden kayak crafted by my grandfather still glides smoothly.'
      },
      {
        word: 'scenic',
        meaningTr: 'manzaralı, doğal güzelliğe sahip',
        partOfSpeech: 'adjective',
        example: 'The coastal trail which we filmed was extraordinarily scenic.'
      },
      {
        word: 'relieved',
        meaningTr: 'rahatlamış, içi ferahlamış',
        partOfSpeech: 'adjective',
        example: 'Our rover passed the waterproof test, which made us super relieved.'
      },
      {
        word: 'panoramic',
        meaningTr: 'panoramik, geniş açılı manzaralı',
        partOfSpeech: 'adjective',
        example: 'Galata Tower, which dates back to the 14th century, offers a panoramic view.'
      },
      {
        word: 'reigning',
        meaningTr: 'son şampiyon, mevcut unvanı elinde tutan',
        partOfSpeech: 'adjective',
        example: 'Our chess team beat the reigning champions, which shocked the crowd.'
      }
    ],
    modules: [
      {
        id: 'rc-pronouns',
        kind: 'pattern-grid',
        title: 'İlgi Zamirleri & Zarfları (Relative Pronouns & Adverbs)',
        subtitle: 'Hangi isim türüne ve işlevine hangi bağlaç gelir?',
        groups: [
          {
            badge: 'Temel Zamirler',
            title: 'İnsan, Nesne ve İyelik',
            logic: 'Tanımlayıcı cümleciklerde "that" hem insan hem nesne için kullanılabilir; ancak "whose" daima iyelik bildirir.',
            items: [
              {
                pattern: 'who / that (insanlar için)',
                meaningTr: '... olan (kişi)',
                example: 'The programmer who built this pixel engine is only fifteen.'
              },
              {
                pattern: 'which / that (nesne / hayvan / kavram)',
                meaningTr: '... olan (şey)',
                example: 'The soundtrack which plays during the final level gives me chills.'
              },
              {
                pattern: 'whose + isim (insan veya nesne iyeliği)',
                meaningTr: '...sı / ...si ... olan',
                example: 'We met a filmmaker whose short movie screened at Antalya.'
              }
            ]
          },
          {
            badge: 'Yer, Zaman & Tüm Cümle',
            title: 'Where vs Which, When ve Sentential ", which"',
            logic: 'Bir yer isminden sonra fiil doğrudan nesne alıyorsa (visit, photograph) "where" değil "which" seçilir!',
            items: [
              {
                pattern: 'where (= in/at which — yer zarfı)',
                meaningTr: 'içinde / orada ... yapılan yer',
                example: 'This is the youth studio where our school band records demos.'
              },
              {
                pattern: 'when (= on/in which — zaman zarfı)',
                meaningTr: '... yapılan zaman / yıl / gün',
                example: 'I\'ll never forget the night when we spotted Halley\'s dust trail.'
              },
              {
                pattern: ', which + fiil (tüm cümleye gönderme)',
                meaningTr: '... ki bu da (öncesindeki tüm olayı niteler)',
                example: 'The ferry arrived twenty minutes early, which gave us time for simit.'
              }
            ]
          },
          {
            badge: 'Resmi & B2+',
            title: 'Edat + which / whom & Miktar Kalıpları',
            logic: 'Edattan hemen sonra insan için "whom", nesne için "which" gelir; edattan sonra asla "that" veya "who" gelmez!',
            items: [
              {
                pattern: 'in which / through which / at which',
                meaningTr: 'içinde / aracılığıyla / ... hızda',
                example: 'The telescope through which we saw Jupiter belongs to the club.'
              },
              {
                pattern: 'with whom / to whom / about whom',
                meaningTr: 'birlikte / kendisine / hakkında',
                example: 'The mentor with whom we built the solar car inspired us all.'
              },
              {
                pattern: 'some / two / none / most of whom / which',
                meaningTr: 'ki bunlardan ikisi / hiçbiri / çoğu...',
                example: 'We tested four propellers, two of which cracked at top speed.'
              }
            ]
          }
        ]
      },
      {
        id: 'rc-contrast',
        kind: 'contrast-table',
        title: 'Defining (Tanımlayıcı) vs Non-defining (Ek Bilgi) Karşılaştırması',
        subtitle: 'Virgül sadece noktalama değil; kuralları ve anlamı tamamen değiştirir!',
        leftHeader: 'Defining (Virgülsüz — Zorunlu Bilgi)',
        rightHeader: 'Non-defining (Virgüllü — Ekstra Bilgi)',
        rows: [
          {
            aspect: 'Görev & Virgül',
            leftText: 'Hangi kişi/şeyden söz edildiğini belirler; virgül KULLANILMAZ.',
            leftExample: 'The students who joined the drama club stayed after school.',
            rightText: 'Özne zaten tekil ve bellidir (özel isim, my mom vb.); virgül ZORUNLUDUR.',
            rightExample: 'Ada Lovelace, who lived in the 1800s, wrote the first algorithm.'
          },
          {
            aspect: '"that" Kullanımı',
            leftText: 'who veya which yerine "that" rahatlıkla kullanılabilir.',
            leftExample: 'The board game that we played yesterday took three hours.',
            rightText: 'Virgülden sonra "that" KESİNLİKLE YASAKTIR! (Sadece who/which)',
            rightExample: 'Catan, which we played yesterday, took three hours.'
          },
          {
            aspect: 'Zamir Düşürme (Omission)',
            leftText: 'Zamir nesne konumundaysa (arkasından yeni özne geliyorsa) düşebilir.',
            leftExample: 'The hoodie (that/which) you lent me is super warm.',
            rightText: 'Non-defining cümlecikte zamir ASLA düşürülemez.',
            rightExample: 'This vintage jacket, which my uncle gave me, is super warm.'
          },
          {
            aspect: 'Anlam Farkı Testi',
            leftText: 'Birden fazla kız kardeşim var; ben İzmir\'de yaşayanından söz ediyorum.',
            leftExample: 'My sister who lives in İzmir plays competitive rowing.',
            rightText: 'Sadece tek kız kardeşim var; İzmir\'de yaşaması ek bilgidir.',
            rightExample: 'My sister, who lives in İzmir, plays competitive rowing.'
          },
          {
            aspect: 'Yer İsimleri: where vs which',
            leftText: 'where: O yerin İÇİNDE bir eylem oluyor ("oraya/orada").',
            leftExample: 'The bookshop where we bought these comics is closing.',
            rightText: 'which: O yer fiilin doğrudan nesnesidir (visit, film, love).',
            rightExample: 'The bookshop which we visited last week is closing.'
          }
        ],
        takeaway:
          'İki Altın Kural: (1) Virgülden sonra asla "that" koyma! (2) Bir yer isminden sonra "where" mi "which" mi seçeceğini anlamak için cümlenin sonuna "there" koyup dene — "we visited there" değil "we visited IT" deniyorsa cevap "which"tir!'
      },
      {
        id: 'rc-reductions',
        kind: 'usage-cards',
        title: 'Zamir Düşürme, Sentential ", which" ve Kısaltmalar (Reductions)',
        subtitle: 'Cümleleri daha kompakt, akıcı ve C1 düzeyine yakın kurma teknikleri',
        cards: [
          {
            heading: 'Zamir Düşürme Testi (Özne vs Nesne)',
            logic: 'Defining cümlecikte zamirden hemen sonra bir ÖZNE (I, you, we, Maya...) geliyorsa zamir nesnedir ve düşebilir. Zamirden hemen sonra FİİL geliyorsa zamir öznedir ve düşemez!',
            formula: 'Nesne (Düşer): The song (that) Maya wrote...  |  Özne (Düşmez): The student who wrote the song...',
            examples: [
              {
                en: 'The documentary we watched in geography class was filmed in Patagonia.',
                highlight: 'The documentary [that] we watched',
                tr: 'Coğrafya dersinde izlediğimiz belgesel Patagonya\'da çekilmiş.'
              }
            ]
          },
          {
            heading: 'Sentential ", which..." (Tüm Cümleye Gönderme)',
            logic: 'Bazen tek bir ismi değil, bir önceki cümlenin bütün sonucunu yorumlarız. Bu durumda mutlaka virgül + "which" kullanılır; asla "what" veya "that" kullanılmaz.',
            formula: '[Tam Cümle], which + (tekil fiil: surprised / meant / made...)',
            examples: [
              {
                en: 'Our drone landed safely on the target pad, which relieved the entire club.',
                highlight: ', which relieved the entire club',
                tr: 'Dronumuz hedef alana güvenle indi ki bu da tüm kulübü rahatlattı.'
              }
            ]
          },
          {
            heading: 'Etken Kısaltma (Active Reduced Relative: V-ing)',
            logic: 'Nitelediğimiz isim eylemi KENDİ YAPIYORSA, ilgi zamiri + yardımcı fiil atılır ve fiil V-ing (Present Participle) hâline gelir.',
            formula: 'Students who live near the park → Students living near the park',
            examples: [
              {
                en: 'Students living near the campus often walk to Saturday robotics workshops.',
                highlight: 'Students living near the campus',
                tr: 'Kampüse yakın oturan öğrenciler cumartesi robotik atölyelerine sıkça yürüyerek gelir.'
              }
            ]
          },
          {
            heading: 'Edilgen Kısaltma (Passive Reduced Relative: V3) & "to V1"',
            logic: 'İsim eylemden ETKİLENİYORSA zamir + "be" atılır ve sadece V3 kalır. Ayrıca "the first / the only / the youngest" gibi ifadelerden sonra "to + V1" kısaltması yapılır.',
            formula: 'The book which was written by... → The book written by...  |  the first teen to sail solo',
            examples: [
              {
                en: 'The comic book written by our senior students sold out in two days.',
                highlight: 'written by our senior students',
                tr: 'Üst sınıf öğrencilerimiz tarafından yazılan çizgi roman iki günde tükendi.'
              },
              {
                en: 'Ece was the youngest coder in our school to publish an indie puzzle game.',
                highlight: 'the youngest coder ... to publish',
                tr: 'Ece okulumuzda bağımsız bir bulmaca oyunu yayınlayan en genç yazılımcı oldu.'
              }
            ]
          }
        ]
      },
      {
        id: 'rc-formulas',
        kind: 'formulas',
        title: 'Sıfat Cümleciği Formül Özeti',
        subtitle: 'Uzun biçimden kısaltılmış B2/C1 biçime doğrudan dönüşüm',
        groups: [
          {
            name: 'Defining Relative Clause (Özne & Nesne)',
            badge: 'Virgülsüz',
            positive: 'Özne: Noun + who/which/that + Verb   |   Nesne: Noun + (who/which/that) + Subject + Verb',
            negative: 'The app (that) we didn\'t update stopped syncing.',
            question: 'Who is the artist who painted the library mural?',
            note: 'Nesne zamirini atmak konuşma ve yazma dilini çok daha doğal yapar.'
          },
          {
            name: 'Non-defining Relative Clause',
            badge: 'Virgüllü',
            positive: 'Proper Noun / Unique Noun, who/which/whose/where + ..., Main Verb',
            negative: 'My acoustic guitar, which isn\'t electric, sounds great in small halls.',
            question: 'Have you visited Troy, which lies near the Dardanelles?',
            note: 'Cümlecik cümle ortasındaysa hem başında hem sonunda virgül (çift virgül) bulunur.'
          },
          {
            name: 'Preposition + Relative Pronoun',
            badge: 'Resmi vs Günlük',
            positive: 'Resmi: Noun + prep + which/whom + S + V   |   Günlük: Noun + (that/who) + S + V + prep',
            negative: 'The friend with whom I went camping → The friend (who) I went camping with',
            question: 'What is the frequency on which the club radio broadcasts?',
            note: 'Edat öne gelirse insan için yalnızca "whom", nesne için yalnızca "which" kullanılır.'
          },
          {
            name: 'Reduced Relative Clauses (Kısaltma)',
            badge: 'V-ing / V3 / to V1',
            positive: 'Etken: Noun + V-ing   |   Edilgen: Noun + V3   |   Sıra/Üstünlük: the first/only + Noun + to V1',
            negative: 'Anyone not wearing a lab coat cannot enter the experiment zone.',
            question: 'Did you read the article published in the school science zine?',
            note: 'Kısaltma sadece zamirin ÖZNE olduğu tanımlayıcı cümleciklerde yapılır.'
          }
        ]
      },
      {
        id: 'rc-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünme Tuzakları (L1 Interference)',
        subtitle: 'Sıfat cümleciklerinde en sık yapılan 5 kritik hata',
        traps: [
          {
            wrong: 'The strategy game which I downloaded it last night is brilliant.',
            right: 'The strategy game (which) I downloaded last night is brilliant.',
            whyTr: '"Which" zaten "the strategy game" nesnesinin yerini tutar; fiilden sonra tekrar "it" eklemek çift nesne hatası oluşturur.'
          },
          {
            wrong: 'Cappadocia, that is famous for its volcanic valleys, looks surreal at dawn.',
            right: 'Cappadocia, which is famous for its volcanic valleys, looks surreal at dawn.',
            whyTr: 'Virgülden sonra (Non-defining cümlecikte) "that" asla kullanılamaz; nesneler ve yerler için "which", insanlar için "who" seçilmelidir.'
          },
          {
            wrong: 'The observatory where we visited on Saturday had an antique dome.',
            right: 'The observatory which/that we visited on Saturday had an antique dome.',
            whyTr: '"Visit" fiili doğrudan nesne alır ("visit the observatory", asla "visit in the observatory" değil). Bu yüzden yer ismi olsa bile "where" değil "which/that" kullanılır.'
          },
          {
            wrong: 'I helped a classmate whose his bike chain had come loose.',
            right: 'I helped a classmate whose bike chain had come loose.',
            whyTr: '"Whose" zaten iyelik ("onun") anlamını taşır; arkasından bir daha "his/her/its" getirilmez.'
          },
          {
            wrong: 'Our ferry arrived ahead of schedule, what gave us extra time at the museum.',
            right: 'Our ferry arrived ahead of schedule, which gave us extra time at the museum.',
            whyTr: 'Önceki tüm cümleye gönderme yaparken "what" değil daima virgül + "which" kullanılır.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'rc-qc-1',
        prompt: 'The Aegean island of Bozcaada, ___ is famous for its starry summer skies, is our favorite camp spot.',
        options: ['that', 'which', 'what'],
        correctIndex: 1,
        explanationTr: 'Virgülden sonra gelen Non-defining cümlecikte "that" kesinlikle yasaktır; yer/nesne için "which" kullanılır.'
      },
      {
        id: 'rc-qc-2',
        prompt: 'The old stone bridge ___ by Ottoman architects in the 16th century still carries hikers today.',
        options: ['building', 'built', 'was built'],
        correctIndex: 1,
        explanationTr: 'Köprü inşa eden değil inşa edilen (edilgen) konumda. "which was built" kısaltılınca sadece V3 ("built") kalır; "was built" yazarsan iki ana fiil çakışır.'
      },
      {
        id: 'rc-qc-3',
        prompt: 'Our team solved the final escape-room cipher with ten seconds left, ___ made everyone jump up and cheer.',
        options: ['that', 'what', 'which'],
        correctIndex: 2,
        explanationTr: 'Öncesindeki tüm cümleye (şifreyi son 10 saniyede çözmeye) gönderme yapmak için virgülden sonra daima "which" kullanılır.'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'who, which, whose, where, sentential ", which" ve temel kısaltmalar',
        cefr: 'B2',
        exercises: [
          {
            id: 'rc-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-pronouns',
            prompt: 'That\'s the ninth-grade illustrator ___ sci-fi comic strip won first place at the youth art festival.',
            options: ['who', 'which', 'whose', 'whom'],
            correctAnswer: 'whose',
            hint: 'Çizerin çizgi romanı ("her/his sci-fi comic strip") — iyelik ilişkisi hangi zamirle kurulur?',
            explanation: 'Boşluktan hemen sonra iyelik bildiren bir isim öbeği ("sci-fi comic strip") geldiği için iyelik zamiri "whose" kullanılmalıdır ("çizgi romanı birincilik kazanan çizer").',
            vocabSpotlight: {
              word: 'illustrator',
              meaningTr: 'çizer, illüstratör',
              example: 'My favorite fantasy book illustrator shares sketching tips online.'
            }
          },
          {
            id: 'rc-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-contrast',
            prompt: 'The Kandilli Observatory, ___ sits on a wooded hill overlooking the Bosphorus, welcomes high school science clubs.',
            options: ['that', 'which', 'where', 'what'],
            correctAnswer: 'which',
            hint: 'Boşluktan önce virgül var ve boşluktan hemen sonra fiil ("sits") geliyor!',
            explanation: 'İki kural birden "which"i zorunlu kılar: (1) Virgülden sonra "that" kullanılamaz, (2) "sits" fiiline özne gerektiği için yer zarfı "where" değil zamir "which" seçilir.',
            vocabSpotlight: {
              word: 'observatory',
              meaningTr: 'gözlemevi, rasathane',
              example: 'We booked an evening visit to the university observatory.'
            }
          },
          {
            id: 'rc-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-pronouns',
            prompt: 'Do you still remember the tiny secondhand bookshop ___ we discovered those out-of-print mystery novels?',
            options: ['which', 'where', 'whose', 'whom'],
            correctAnswer: 'where',
            hint: 'Kitapları o dükkânın İÇİNDE bulduk ("we discovered them IN that bookshop").',
            explanation: 'Cümle içinde "discovered" fiilinin nesnesi ("those novels") zaten mevcut; eksik olan şey yer zarfıdır ("in that bookshop"). Bu nedenle "where" (= in which) doğrudur.'
          },
          {
            id: 'rc-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-contrast',
            prompt: 'The ancient seaside theater ___ our history club explored last weekend was carved straight into limestone.',
            options: ['where', 'which', 'what', 'whose'],
            correctAnswer: 'which',
            hint: '"Explore" fiili bir yerin içinde olmak mı ister, yoksa doğrudan nesne mi alır ("explore the theater")?',
            explanation: '"Explore" doğrudan nesne alan geçişli bir fiildir ("explored the theater"). Cümlede "explored" fiilinin nesnesi eksik olduğu için yer zarfı "where" değil nesne zamiri "which" kullanılmalıdır.'
          },
          {
            id: 'rc-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            prompt: 'Our school chess squad unexpectedly beat the reigning champions, ___ made the entire auditorium erupt in cheers.',
            options: ['that', 'what', 'which', 'who'],
            correctAnswer: 'which',
            hint: 'Tüm salonun tezahürat etmesine yol açan şey tek bir kelime değil, önceki cümlenin tamamı!',
            explanation: 'Öncesindeki tüm cümleye (şampiyonları yenme olayına) gönderme yapan Sentential Relative Clause yalnızca virgülden sonra "which" ile kurulur; "that" veya "what" kullanılamaz.',
            vocabSpotlight: {
              word: 'reigning',
              meaningTr: 'mevcut / son şampiyon',
              example: 'The reigning robotics champions unveiled a faster four-wheel rover.'
            }
          },
          {
            id: 'rc-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            prompt: 'The cedar kayak ___ by my grandfather in 1988 still glides effortlessly across the quiet bay.',
            options: ['crafting', 'crafted', 'was crafted', 'to craft'],
            correctAnswer: 'crafted',
            hint: 'Kano yapan değil, büyükbaba tarafından YAPILAN konumda ("which was crafted" kısaltması).',
            explanation: 'Edilgen bir sıfat cümleciği ("which was crafted by...") kısaltılırken ilgi zamiri ve "was" atılır, geriye sadece V3 ("crafted") kalır. "Was crafted" yazılırsa cümlede iki çekimli ana fiil çakışır.',
            vocabSpotlight: {
              word: 'craft',
              meaningTr: 'el emeğiyle özenle yapmak',
              example: 'She crafted a miniature Viking ship out of balsa wood.'
            }
          },
          {
            id: 'rc-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            prompt: 'Students ___ within walking distance of the campus rarely miss our Saturday morning coding jams.',
            options: ['live', 'lived', 'living', 'are living'],
            correctAnswer: 'living',
            hint: 'Öğrenciler kendileri orada yaşıyor (etken!). "Students who live..." nasıl kısaltılır?',
            explanation: 'Etken anlamlı sıfat cümleciği ("Students who live...") kısaltılırken "who" kaldırılır ve fiil V-ing ("living") biçimine getirilir. "Live" veya "are living" ana fiil ("miss") ile çakışır.'
          },
          {
            id: 'rc-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-contrast',
            questionTr: 'Virgülün varlığı bu iki cümlede konuşmacının ailesi hakkında hangi bilgiyi değiştirir?',
            pair: {
              a: 'My cousin who lives in Antalya plays competitive beach volleyball.',
              b: 'My cousin, who lives in Antalya, plays competitive beach volleyball.'
            },
            options: [
              'A birden fazla kuzen arasından Antalya\'da olanı ayırt eder; B ise konuşmacının yalnızca tek kuzeni olduğunu (veya bağlamda zaten belli olduğunu) ima eder.',
              'A geçmiş zamanı, B şimdiki zamanı anlatır.',
              'Virgül yalnızca okuma hızını ayarlar; iki cümlenin anlamı tamamen aynıdır.'
            ],
            correctAnswer: 'A birden fazla kuzen arasından Antalya\'da olanı ayırt eder; B ise konuşmacının yalnızca tek kuzeni olduğunu (veya bağlamda zaten belli olduğunu) ima eder.',
            hint: 'Defining (virgülsüz) küme daraltır, Non-defining (virgüllü) ise zaten tek olan özneye ek bilgi verir.',
            explanation: 'Defining cümlecik (A) hangi kuzenden söz edildiğini tanımlar (birden çok kuzen vardır). Non-defining cümlecik (B) ise kuzenin zaten tekil ve belli olduğunu, Antalya\'da yaşamasının sadece ekstra bilgi olduğunu gösterir.'
          },
          {
            id: 'rc-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            questionTr: 'Aşağıdaki iki cümlenin hangisinde "that / who" ilgi zamiri dilbilgisi bozulmadan DÜŞÜRÜLEBİLİR?',
            pair: {
              a: 'The lo-fi study playlist that Maya shared with our class is amazing.',
              b: 'The classmate who shared that lo-fi study playlist loves vinyl records.'
            },
            options: [
              'Yalnızca A\'da düşürülebilir; çünkü "that" fiilin ("shared") nesnesi konumundadır.',
              'Yalnızca B\'de düşürülebilir; çünkü "who" özne konumundadır.',
              'Her iki cümlede de ilgi zamiri serbestçe düşürülebilir.'
            ],
            correctAnswer: 'Yalnızca A\'da düşürülebilir; çünkü "that" fiilin ("shared") nesnesi konumundadır.',
            hint: 'Zamirden hemen sonra yeni bir özne ("Maya") mi geliyor, yoksa doğrudan fiil ("shared") mi?',
            explanation: 'A cümlesinde "that"ten sonra yeni özne ("Maya") geldiği için "that" nesnedir ve düşebilir ("The lo-fi study playlist Maya shared..."). B\'de "who" özne olduğundan asla düşürülemez.'
          }
        ]
      },
      // TIER 2: 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Virgül + that yasağı, fazladan zamir tuzağı, edatlı yapılar ve miktar kalıpları',
        cefr: 'B2',
        exercises: [
          {
            id: 'rc-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-traps',
            instructionTr: 'Non-defining sıfat cümleciğindeki yasaklı bağlacı bul ve düzelt.',
            segments: [
              'Galata Tower,',
              'that was built',
              'in the fourteenth century,',
              'offers a panoramic view',
              'of the Golden Horn.'
            ],
            errorIndex: 1,
            correctionOptions: ['which was built', 'where was built', 'what was built'],
            correctFix: 'which was built',
            hint: 'Virgülden sonra başlayan Non-defining cümlecikte "that" kullanılabilir mi?',
            explanation: 'Özel bir yapı ("Galata Tower") hakkında iki virgül arasında ek bilgi veren Non-defining cümlecikte "that" kesinlikle yasaktır; nesneler ve yapılar için "which" kullanılmalıdır.',
            vocabSpotlight: {
              word: 'panoramic',
              meaningTr: 'panoramik, geniş açılı manzaralı',
              example: 'From the hilltop, we took a panoramic photo of the bay.'
            }
          },
          {
            id: 'rc-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-traps',
            instructionTr: 'Türkçeden kaynaklanan fazladan zamir hatasını yakala ve düzelt.',
            segments: [
              'The animated fantasy film',
              'which we watched it',
              'at the outdoor cinema',
              'had an unforgettable',
              'orchestral soundtrack.'
            ],
            errorIndex: 1,
            correctionOptions: ['which we watched', 'which watched it', 'where we watched'],
            correctFix: 'which we watched',
            hint: '"Which" zaten filmin yerini tutan nesnedir; fiilden sonra tekrar "it" gerekebilir mi?',
            explanation: 'Sıfat cümleciğinde ilgi zamiri ("which") zaten "watched" fiilinin nesnesi görevini üstlenir. Cümle içinde ikinci kez "it" bırakmak dilbilgisel hatadır; doğru hâli "which we watched" olur.'
          },
          {
            id: 'rc-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-traps',
            instructionTr: '"Where" ile "which" arasındaki yer/nesne hatasını düzelt.',
            segments: [
              'The rocky coastal trail',
              'where we filmed',
              'for our geography vlog',
              'turned out to be',
              'extraordinarily scenic.'
            ],
            errorIndex: 1,
            correctionOptions: ['which we filmed', 'whose we filmed', 'what we filmed'],
            correctFix: 'which we filmed',
            hint: '"Film" (kameraya çekmek) fiilinin nesnesi o patika ("filmed the trail") mı, yoksa patikanın içinde başka bir şey mi?',
            explanation: '"Film" fiili doğrudan nesne alır ("We filmed the coastal trail"). Nesne eksik olduğundan yer zarfı "where" değil nesne zamiri "which" (veya "that") kullanılmalıdır.',
            vocabSpotlight: {
              word: 'scenic',
              meaningTr: 'manzaralı, doğal güzelliği yüksek',
              example: 'We took the longer, more scenic route along the lake.'
            }
          },
          {
            id: 'rc-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-contrast',
            questionTr: 'İki cümlede de aynı yer ("the library") niteleniyor; neden A\'da "where", B\'de "which" kullanılmıştır?',
            pair: {
              a: 'That is the old municipal library where we recorded our history podcast.',
              b: 'That is the old municipal library which inspired the mysterious castle in my novel.'
            },
            options: [
              'A\'da eylem kütüphanenin İÇİNDE gerçekleşiyor (yer zarfı); B\'de ise kütüphane "inspired" fiilinin bizzat ÖZNESİ konumunda.',
              'A tanımlayıcı, B tanımlayıcı olmayan cümleciktir.',
              'B cümlesinde "where" de kullanılabilirdi; aralarında kural farkı yoktur.'
            ],
            correctAnswer: 'A\'da eylem kütüphanenin İÇİNDE gerçekleşiyor (yer zarfı); B\'de ise kütüphane "inspired" fiilinin bizzat ÖZNESİ konumunda.',
            hint: 'B\'de boşluktan hemen sonra bir fiil ("inspired") geldiğine dikkat et; "where" özne olabilir mi?',
            explanation: '"Where" yalnızca yer zarfı ("in that place") görevini görür; asla özne veya doğrudan nesne olamaz. A\'da "podcast\'i orada kaydettik" (yer), B\'de "kütüphane ilham verdi" (özne → "which").'
          },
          {
            id: 'rc-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            questionTr: 'Bu iki kısaltılmış sıfat cümleciği arasındaki etken/edilgen farkı nedir?',
            pair: {
              a: 'The hikers crossing the suspension bridge waved at our drone camera.',
              b: 'The suspension bridge built across the canyon sways gently in the wind.'
            },
            options: [
              'A etken kısaltmadır (who were crossing → crossing); B edilgen kısaltmadır (which was built → built).',
              'A geçmişi, B geleceği anlatır.',
              'A edilgen kısaltmadır, B etken kısaltmadır.'
            ],
            correctAnswer: 'A etken kısaltmadır (who were crossing → crossing); B edilgen kısaltmadır (which was built → built).',
            hint: 'Yürüyüşçüler köprüyü GEÇEN (etken), köprü ise İNŞA EDİLEN (edilgen) konumda.',
            explanation: 'Kısaltılmış sıfat cümleciklerinde isim eylemi yapıyorsa V-ing ("crossing"), eylemden etkileniyorsa V3 ("built") kullanılır. Bu ayrım B2 okuma ve yazmada kilit rol oynar.'
          },
          {
            id: 'rc-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-pronouns',
            prompt: 'The university mentor with ___ our club built the miniature weather satellite recently moved to Ankara.',
            options: ['who', 'whom', 'that', 'which'],
            correctAnswer: 'whom',
            hint: 'İnsan için kullanılan ilgi zamirinin HEMEN ÖNÜNDE bir edat ("with") varsa tek doğru biçim hangisidir?',
            explanation: 'Edattan ("with, to, for, about") hemen sonra insan için asla "who" veya "that" kullanılmaz; yalnızca nesne biçimi olan "whom" ("with whom") doğrudur.'
          },
          {
            id: 'rc-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-pronouns',
            prompt: 'The giant optical telescope through ___ astronomers spotted the faint comet sits high in the Atacama Desert.',
            options: ['that', 'where', 'which', 'whom'],
            correctAnswer: 'which',
            hint: 'Bir nesneden ("telescope") söz ediyoruz ve zamirden hemen önce "through" edatı bulunuyor.',
            explanation: 'Edattan hemen sonra nesneler için sadece "which" kullanılır ("through which"). Edattan sonra "that" kullanımı İngilizcede kesinlikle yanlıştır.'
          },
          {
            id: 'rc-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-pronouns',
            prompt: 'Our engineering club 3D-printed four lightweight drone propellers, two of ___ cracked during the speed test.',
            options: ['them', 'that', 'which', 'whom'],
            correctAnswer: 'which',
            hint: 'Virgülden sonra iki cümleyi tek cümlede bağlayan miktar + ilgi zamiri kalıbı ("two of ...") nedir?',
            explanation: 'Virgülden sonra bağlaçsız devam ederken "two of them" virgül hatası (comma splice) yaratır. Nesnelere gönderme yapan ilgi zamiriyle "two of which" (veya insanlar için "two of whom") kullanılmalıdır.'
          },
          {
            id: 'rc-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-contrast',
            prompt: 'Ada Lovelace, ___ detailed notes contained the first published computer algorithm, is celebrated by coders worldwide.',
            options: ['who', 'which', 'whose', 'that'],
            correctAnswer: 'whose',
            hint: 'Ada Lovelace\'ın ayrıntılı notları — Non-defining cümlecikte iyelik nasıl verilir?',
            explanation: 'Hem Defining hem Non-defining cümleciklerde iyelik ("onun ayrıntılı notları") daima "whose + isim" ile ifade edilir.'
          }
        ]
      },
      // TIER 3: 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Kısaltma, tüm cümleye gönderme ve resmi edatlı cümlecik üretimi',
        cefr: 'B2',
        exercises: [
          {
            id: 'rc-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-pronouns',
            titleTr: 'Dağ Gözlemevine Gece Gezisi',
            passageParts: [
              'Last Friday, we visited the hilltop observatory ',
              ' dome had just been repainted white. Our guide showed us the main brass telescope ',
              ' generations of Turkish astronomers have mapped binary stars. Halfway through the night, the thick clouds suddenly vanished, ',
              ' allowed every single student to photograph Jupiter\'s four largest moons!'
            ],
            blanks: [
              {
                id: 1,
                options: ['which', 'whose', 'where'],
                correctAnswer: 'whose',
                noteTr: 'Gözlemevinin kubbesi (nesne iyeliği): "whose dome".'
              },
              {
                id: 2,
                options: ['through that', 'through which', 'where'],
                correctAnswer: 'through which',
                noteTr: 'Teleskobun içinden bakarak haritalamak: edat + nesne için "through which" ("through that" yanlış!).'
              },
              {
                id: 3,
                options: ['what', 'that', 'which'],
                correctAnswer: 'which',
                noteTr: 'Bulutların dağılması olayının tamamına gönderme: virgülden sonra "which".'
              }
            ],
            hint: '1. boşlukta iyelik, 2. boşlukta "edat + zamir", 3. boşlukta virgülden sonra tüm cümleye gönderme aranıyor.',
            explanation: 'Sırasıyla: (1) nesne iyeliği için "whose dome", (2) edattan sonra sadece "which" geldiği için "through which", (3) bulutların dağılması olayına bütün olarak atıf için ", which" doğrudur.'
          },
          {
            id: 'rc-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            titleTr: 'Öğrenci Kısa Filmimizin Kamera Arkası',
            passageParts: [
              'The mystery short film ',
              ' in our school\'s empty courtyard last month just got accepted to a regional youth festival. The five friends ',
              ' on the sound design spent three whole weekends mixing footsteps and thunder effects. Even the principal watched the premiere and applauded loudly, ',
              ' made our tired crew feel like real filmmakers.'
            ],
            blanks: [
              {
                id: 1,
                options: ['filming', 'filmed', 'was filmed'],
                correctAnswer: 'filmed',
                noteTr: 'Film kendi çekmiyor, çekiliyor (edilgen kısaltma: "which was filmed" → "filmed").'
              },
              {
                id: 2,
                options: ['working', 'worked', 'were working'],
                correctAnswer: 'working',
                noteTr: 'Beş arkadaş ses tasarımı üzerinde bizzat çalışıyor (etken kısaltma: "who worked/were working" → "working").'
              },
              {
                id: 3,
                options: ['which', 'what', 'who'],
                correctAnswer: 'which',
                noteTr: 'Müdürün alkışlaması olayının tümüne gönderme: virgülden sonra "which".'
              }
            ],
            hint: 'İlk iki boşlukta edilgen (V3) ve etken (V-ing) kısaltmaları ayırt et; üçüncü boşlukta sentential yapıyı seç.',
            explanation: 'Cümlelerin kendi ana fiilleri ("got accepted", "spent") zaten mevcut olduğu için ilk iki boşluk kısaltılmış sıfat cümleciğidir: edilgen "filmed" ve etken "working". Son boşluk tüm cümleye atıf yapan ", which"tir.'
          },
          {
            id: 'rc-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            sourceSentence: 'The fantasy novel that was illustrated by my older sister won a national youth award.',
            keyword: 'ILLUSTRATED',
            instructionTr: 'Edilgen sıfat cümleciğini kısaltarak (Reduced Relative Clause) cümleyi yeniden yaz.',
            targetPrefix: 'The fantasy novel ',
            targetSuffix: ' won a national youth award.',
            acceptedAnswers: ['illustrated by my older sister'],
            hint: '"That was" kısmını atıp doğrudan V3 ("illustrated") ile devam et.',
            explanation: 'Edilgen tanımlayıcı sıfat cümleciği ("that was illustrated by...") kısaltılırken "that was" kaldırılır ve doğrudan geçmiş ortaçla devam edilir: "The fantasy novel illustrated by my older sister...".'
          },
          {
            id: 'rc-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            sourceSentence: 'Our robotics prototype passed the waterproof test on the first try, and that made us super relieved.',
            keyword: 'WHICH',
            instructionTr: 'Tüm cümleye gönderme yapan ", which" yapısıyla iki cümleyi birleştir.',
            targetPrefix: 'Our robotics prototype passed the waterproof test on the first try, ',
            targetSuffix: '.',
            acceptedAnswers: ['which made us super relieved'],
            hint: '"And that" yerine doğrudan "which" kullanarak cümleyi akıcı hâle getir.',
            explanation: '", and that made..." ifadesi virgülden sonra tek bir Sentential Relative Clause ile birleştirilir: ", which made us super relieved."',
            vocabSpotlight: {
              word: 'relieved',
              meaningTr: 'rahatlamış, endişeden kurtulmuş',
              example: 'I felt so relieved when my lost sketchbook turned up in the art room.'
            }
          },
          {
            id: 'rc-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-pronouns',
            sourceSentence: 'That\'s the young composer. Her soundtrack was featured in an indie adventure game.',
            keyword: 'WHOSE',
            instructionTr: 'İki cümleyi iyelik bildiren sıfat cümleciği ile birleştir.',
            targetPrefix: 'That\'s the young composer ',
            targetSuffix: ' in an indie adventure game.',
            acceptedAnswers: ['whose soundtrack was featured'],
            hint: '"Her" iyelik sıfatını çıkarıp yerine "whose" koyarak iki cümleyi bağla.',
            explanation: '"Her soundtrack" ifadesindeki "her" kaldırılıp yerine iyelik zamiri "whose" getirildiğinde tek bir akıcı cümle oluşur: "That\'s the young composer whose soundtrack was featured in an indie adventure game."'
          },
          {
            id: 'rc-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-traps',
            instructionTr: 'Tüm cümleye gönderme yapan bağlaçtaki hatayı yakala ve düzelt.',
            segments: [
              'The heavy drizzle',
              'stopped right before',
              'the open-air band concert began,',
              'what surprised',
              'everyone in the park.'
            ],
            errorIndex: 3,
            correctionOptions: ['which surprised', 'that surprised', 'who surprised'],
            correctFix: 'which surprised',
            hint: 'Bir önceki cümlenin tamamına gönderme yaparken virgülden sonra "what" kullanılabilir mi?',
            explanation: 'Türkçede "ki bu da" anlamı verirken sıkça "what" hatası yapılır. Oysa virgülden sonra tüm cümleye gönderme yapan tek doğru zamir "which"tir ("which surprised").'
          },
          {
            id: 'rc-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            instructionTr: 'Kısaltılmış sıfat cümleciğindeki etken/edilgen uyumsuzluğunu düzelt.',
            segments: [
              'The marine fossils',
              'discovering inside',
              'the coastal limestone cliff',
              'belonged to',
              'an ancient sea reptile.'
            ],
            errorIndex: 1,
            correctionOptions: ['discovered inside', 'were discovered inside', 'to discover inside'],
            correctFix: 'discovered inside',
            hint: 'Fosiller keşfeden mi yoksa keşfedilen mi? Ayrıca cümlenin ana fiili ("belonged") zaten var!',
            explanation: 'Fosiller kendi kendilerini keşfedemez; edilgen anlam gerekir ("which were discovered"). Ana fiil "belonged" mevcut olduğundan kısaltılmış edilgen ortaç "discovered inside" doğru düzeltmedir.'
          },
          {
            id: 'rc-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-reductions',
            prompt: 'Ece became the youngest teenager in our district ___ a full-length 2D adventure game from scratch.',
            options: ['coding', 'coded', 'to code', 'who coding'],
            correctAnswer: 'to code',
            hint: '"The first / the only / the youngest + isim" ifadelerinden sonra sıfat cümleciği nasıl kısaltılır?',
            explanation: 'Sıra sayıları ("the first, the second"), "the only" ve üstünlük dereceleri ("the youngest") ile kurulan sıfat cümlecikleri "to + V1" mastarıyla kısaltılır ("the youngest teenager ... to code").'
          },
          {
            id: 'rc-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'relative_clauses',
            ruleRef: 'rc-pronouns',
            prompt: 'The incredible speed ___ the bright green meteor streaked across the autumn sky left all of us speechless.',
            options: ['at which', 'on that', 'in where', 'for whom'],
            correctAnswer: 'at which',
            hint: 'İngilizcede "belli bir hızda" derken hangi edat kullanılır ("at a speed")?',
            explanation: '"Speed" kelimesi "at" edatıyla eşleşir ("streak at a speed"). Resmi sıfat cümleciğinde edat öne gelince "at which" ("the speed at which...") yapısı oluşur.',
            vocabSpotlight: {
              word: 'streak',
              meaningTr: 'hızla çizgi gibi geçmek, süzülmek',
              example: 'A bright shooting star streaked across the northern horizon.'
            }
          }
        ]
      }
    ]
  },
  // ==========================================================================
  // LESSON 18: LINKING WORDS, PARTICIPLES & EMPHASIS
  // ==========================================================================
  {
    topic: GrammarTopic.ClausesEmphasis,
    track: 'architecture',
    order: 18,
    title: 'Linking Words, Participles & Emphasis',
    turkishTitle: 'Bağlaçlar, Ortaçlar ve Vurgu Yapıları',
    subtitle:
      'Zıtlık ve neden-sonuç bağlaçlarının sözdizimi (although vs despite, due to), ortaç cümlecikleri (Participle Clauses), Cleft vurguları ve olumsuz devriklik (Negative Inversion)',
    cefrRange: 'B2 → C1',
    estimatedMinutes: 20,
    iconName: 'Crown',
    accentColor: '#f0883e',
    grammarCategory: 'conjunctions',
    summaryPoints: [
      'Zıtlık ve neden bağlaçlarında sözdizimi esastır: "although / even though / because / since" tam cümle (Özne + Fiil) alırken, "despite / in spite of / because of / due to / owing to" isim öbeği veya V-ing alır.',
      'Ortaç cümlecikleri (Walking into the lab..., Inspired by..., Having finished...) anlatımı C1 akıcılığına taşır; ancak ortaç ile ana cümlenin öznesi daima AYNI olmalıdır.',
      'Cleft cümleleri ("It was Maya who..." ve "What I love most is...") cümlede özellikle öne çıkarmak istediğin ögeyi sahne ışığına alır.',
      '"Not only, Never, Rarely, Seldom, Little, No sooner, Only after" gibi olumsuz/sınırlayıcı yapılar cümle başına geldiğinde yardımcı fiil + özne devrikliği (Inversion) zorunludur.'
    ],
    keyVocabulary: [
      {
        word: 'whereas',
        meaningTr: 'oysa, ... iken (doğrudan karşılaştırma)',
        partOfSpeech: 'conjunction',
        example: 'Mert prefers fast strategy games, whereas his sister loves cozy puzzles.'
      },
      {
        word: 'consequently',
        meaningTr: 'sonuç olarak, bunun neticesinde',
        partOfSpeech: 'adverb',
        example: 'The drone\'s compass wasn\'t calibrated; consequently, it drifted sideways.'
      },
      {
        word: 'owing to',
        meaningTr: '... yüzünden, ... nedeniyle (+ isim)',
        partOfSpeech: 'preposition',
        example: 'Owing to the crystal-clear sky, we spotted four meteor trails.'
      },
      {
        word: 'nevertheless',
        meaningTr: 'buna rağmen, yine de',
        partOfSpeech: 'adverb',
        example: 'The trail was muddy; nevertheless, our hiking group reached the ridge.'
      },
      {
        word: 'cipher',
        meaningTr: 'şifre, gizli şifreleme sistemi',
        partOfSpeech: 'noun',
        example: 'Only after reading the diary did the teens crack the bronze cipher.'
      },
      {
        word: 'stunning',
        meaningTr: 'büyüleyici, nefes kesici',
        partOfSpeech: 'adjective',
        example: 'Despite the thunderstorm, the school orchestra gave a stunning performance.'
      },
      {
        word: 'squall',
        meaningTr: 'ani sert rüzgâr / fırtına sağanağı',
        partOfSpeech: 'noun',
        example: 'No sooner had we pitched the tent than a sudden mountain squall hit.'
      }
    ],
    modules: [
      {
        id: 'ce-linkers-grid',
        kind: 'pattern-grid',
        title: 'Bağlaç Aileleri & Devriklik Tetikleyicileri',
        subtitle: 'Her bağlacın arkasına TAM CÜMLE mi yoksa İSİM/V-ing mi aldığını gruplayarak öğren',
        groups: [
          {
            badge: 'Zıtlık & Ödün',
            title: 'Contrast & Concession Bağlaçları',
            logic: 'Aynı anlamı verseler de gramer kuralları keskin biçimde ayrılır.',
            items: [
              {
                pattern: 'although / though / even though + Cümle (S+V)',
                meaningTr: '...mesine rağmen ("even though" daha güçlü)',
                example: 'Even though the wind was biting, we finished the rowing heat.'
              },
              {
                pattern: 'despite / in spite of + İsim / V-ing / the fact that',
                meaningTr: '...e rağmen (asla "despite of" deme!)',
                example: 'Despite having minimal budget, the club shot an awesome sci-fi clip.'
              },
              {
                pattern: 'whereas / while + Cümle  |  ; however / nevertheless,',
                meaningTr: 'oysa (iki şeyi kıyaslama) | ancak / buna rağmen (cümle zarfı)',
                example: 'Astronomy fascinates me, whereas my best friend prefers marine biology.'
              }
            ]
          },
          {
            badge: 'Neden & Sonuç',
            title: 'Cause & Result Bağlaçları',
            logic: 'Sebebi bağlarken tam cümle mi isim öbeği mi geldiğini mutlaka kontrol et.',
            items: [
              {
                pattern: 'because / since / as + Cümle (S+V)',
                meaningTr: 'çünkü, ...dığı için',
                example: 'Since the gym roof was leaking, volleyball practice moved outdoors.'
              },
              {
                pattern: 'because of / due to / owing to + İsim / V-ing',
                meaningTr: '... yüzünden, ... sebebiyle',
                example: 'The star party was rescheduled due to unexpected coastal fog.'
              },
              {
                pattern: 'so + Cümle  |  ; therefore / consequently / as a result,',
                meaningTr: 'bu yüzden, sonuç olarak',
                example: 'We forgot to lock the tripod; consequently, the night shots were blurry.'
              }
            ]
          },
          {
            badge: 'C1 Devriklik',
            title: 'Olumsuz & Sınırlayıcı Devriklik (Inversion)',
            logic: 'Bu ifadeler cümle başına gelince hemen arkalarından "Yardımcı Fiil + Özne + Fiil" gelir.',
            items: [
              {
                pattern: 'Not only + aux + S + V..., but ... also...',
                meaningTr: 'Sadece ... değil, aynı zamanda...',
                example: 'Not only did she code the game, but she also drew every sprite.'
              },
              {
                pattern: 'Never / Rarely / Seldom / Little + aux + S + V',
                meaningTr: 'Asla / Nadiren / Hiç bilmiyorlardı ki...',
                example: 'Never have I seen such a bright green comet tail!'
              },
              {
                pattern: 'No sooner had + S + V3 + than... / Hardly had + S + V3 + when...',
                meaningTr: '... yapar yapmaz ... oldu',
                example: 'No sooner had we stepped off the ferry than the rainbow appeared.'
              }
            ]
          }
        ]
      },
      {
        id: 'ce-contrast',
        kind: 'contrast-table',
        title: 'Sözdizimi Karşılaştırması: Cümle vs İsim, Ortaçlar & Vurgu',
        subtitle: 'B2 ve C1 yazı kalitesini anında ayıran 5 temel eksen',
        leftHeader: 'Yapı A (Tam Cümle / Standart)',
        rightHeader: 'Yapı B (İsim Öbeği / Kısaltma / Vurgu)',
        rows: [
          {
            aspect: 'Although vs Despite',
            leftText: 'Although / Even though + Özne + Fiil',
            leftExample: 'Although it rained steadily, the festival band kept playing.',
            rightText: 'Despite / In spite of + İsim / V-ing / the fact that...',
            rightExample: 'Despite the steady rain, the festival band kept playing.'
          },
          {
            aspect: 'Because vs Due to / Owing to',
            leftText: 'Because / Since / As + Özne + Fiil',
            leftExample: 'We packed extra sweaters because the valley was chilly.',
            rightText: 'Because of / Due to / Owing to + İsim Öbeği',
            rightExample: 'We packed extra sweaters due to the chilly valley air.'
          },
          {
            aspect: 'Normal vs Ortaç Cümleciği',
            leftText: 'Uzun yan cümle: After she finished the match, she cheered.',
            leftExample: 'After she finished the match, Ela hugged her teammates.',
            rightText: 'Perfect Participle: Having + V3 (daha akıcı ve kompakt)',
            rightExample: 'Having finished the match, Ela hugged her teammates.'
          },
          {
            aspect: 'Normal Cümle vs Cleft Vurgu',
            leftText: 'Düz bilgi aktarımı (tüm ögeler eşit ağırlıkta)',
            leftExample: 'Maya solved the ancient cipher.',
            rightText: 'It-cleft / What-cleft (belirli bir ögeye spot ışığı)',
            rightExample: 'It was Maya who solved the ancient cipher.'
          },
          {
            aspect: 'Düz Sıra vs Negative Inversion',
            leftText: 'Normal sıra: I have never heard a cooler synth melody.',
            leftExample: 'I have never heard such a haunting soundtrack before.',
            rightText: 'Devrik vurgu: Olumsuz zarf başta + yardımcı fiil + özne',
            rightExample: 'Never have I heard such a haunting soundtrack before.'
          }
        ],
        takeaway:
          'Hatırlatma: "Despite"ten sonra tam cümle kurmak istersen tek yasal köprü "despite the fact that + S + V" kalıbıdır!'
      },
      {
        id: 'ce-participles',
        kind: 'usage-cards',
        title: 'Ortaç Cümlecikleri (Participle Clauses) & Özne Kuralı',
        subtitle: 'Eş zamanlı, edilgen ve ardışık eylemleri tek nefeste bağlamak',
        cards: [
          {
            heading: 'Present Participle (V-ing): Eş Zamanlı Etken Eylem',
            logic: 'İki eylem aynı anda oluyorsa veya biri diğerinin doğrudan nedeni/yöntemi ise etken fiil V-ing ile cümle başına alınır.',
            formula: 'V-ing ..., Subject + Main Verb',
            examples: [
              {
                en: 'Walking into the chemistry lab, we immediately noticed the smell of citrus.',
                highlight: 'Walking into the chemistry lab, we',
                tr: 'Kimya laboratuvarına girerken hemen narenciye kokusunu fark ettik.'
              }
            ]
          },
          {
            heading: 'Past Participle (V3): Edilgen Neden veya Durum',
            logic: 'Özne ilk eylemden ETKİLENİYORSA ("ilham alarak", "bitkin düşerek", "yüzyıllar önce inşa edilerek") doğrudan V3 kullanılır.',
            formula: 'V3 ..., Subject + Main Verb',
            examples: [
              {
                en: 'Inspired by a sci-fi documentary, Kerem started designing a moon base in Blender.',
                highlight: 'Inspired by a sci-fi documentary, Kerem',
                tr: 'Bir bilimkurgu belgeselinden ilham alan Kerem, Blender\'da bir ay üssü tasarlamaya başladı.'
              }
            ]
          },
          {
            heading: 'Perfect Participle (Having + V3): Önce Tamamlanan Eylem',
            logic: 'Birinci eylemin ikinci eylemden ÖNCE tamamen bittiğini vurgulamak için "Having + V3" (edilgense "Having been + V3") kullanılır.',
            formula: 'Having + V3 ..., Subject + Main Verb',
            examples: [
              {
                en: 'Having finished the archery tournament, the teammates celebrated with cold lemonade.',
                highlight: 'Having finished the archery tournament',
                tr: 'Okçuluk turnuvasını bitirdikten sonra takım arkadaşları soğuk limonata ile kutlama yaptı.'
              }
            ]
          },
          {
            heading: 'Altın Kural: Sallanan Ortaçtan (Dangling Participle) Kaçın!',
            logic: 'Virgülden HEMEN SONRA gelen özne, ortaçtaki eylemi gerçekten yapan kişi/şey olmak zorundadır! Yoksa cümle komik ve hatalı olur.',
            formula: 'YANLIŞ: Cycling up the hill, a hawk flew overhead. (Şahin bisiklet sürmüyor!)\nDOĞRU: Cycling up the hill, we saw a hawk fly overhead.',
            examples: [
              {
                en: 'Climbing onto the wooden pier, Selin spotted three sea turtles below.',
                highlight: 'Climbing ... Selin',
                tr: 'Ahşap iskeleye çıkarken Selin aşağıda üç deniz kaplumbağası gördü.'
              }
            ]
          }
        ]
      },
      {
        id: 'ce-emphasis',
        kind: 'formulas',
        title: 'Vurgu Yapıları: Cleft Cümleleri & Olumsuz Devriklik',
        subtitle: 'Kompozisyonlarına ve konuşmalarına C1 dramatik güç katan 4 kalıp',
        groups: [
          {
            name: 'It-Cleft (Ögeye Spot Işığı Tutma)',
            badge: 'It is / was ... who / that',
            positive: 'It + is/was + [VURGULANAN ÖGE] + who/that + cümlenin geri kalanı',
            negative: 'It wasn\'t the graphics that hooked me; it was the story.',
            question: 'Was it Can who fixed the broken amplifier?',
            note: 'Kişi vurgularken "who" veya "that", zaman/yer/nesne vurgularken daima "that" kullanılır ("It was on Friday that...").'
          },
          {
            name: 'What-Cleft (Pseudo-Cleft)',
            badge: 'What ... is / was ...',
            positive: 'What + Özne + Fiil + is/was + [VURGULANAN BİLGİ]',
            negative: 'What we don\'t need right now is another power outage.',
            question: 'What I love most about robotics is seeing our code move a real machine.',
            note: '"What" burada "the thing that" (en çok sevdiğim/ihtiyacımız olan şey) anlamına gelir ve ardından tekil "is/was" alır.'
          },
          {
            name: 'Negative Inversion (Olumsuz Zarf Devrikliği)',
            badge: 'C1 Altın Yapı',
            positive: 'Never / Rarely / Seldom / Little + Auxiliary (do/did/have/had/can) + Subject + Main Verb',
            negative: 'Not only + aux + S + V1, but + S + also + V',
            question: 'Rarely do teenagers get to tour a working radio telescope.',
            note: 'Present/Past Simple cümlelerde yardımcı fiil yoksa devriklik için mutlaka "do / does / did" getirilir!'
          },
          {
            name: 'Restrictive Time Inversion (Only after / No sooner)',
            badge: 'Zaman Devrikliği',
            positive: 'No sooner had + S + V3 + than + Past Simple   |   Only after [clause/noun] + aux + S + V',
            negative: 'Hardly / Scarcely had + S + V3 + when + Past Simple',
            question: 'Only after testing the lens did we notice the tiny scratch.',
            note: '"Only after / Only when" ile devriklik yan cümlede değil, ANA CÜMLEDE uygulanır!'
          }
        ]
      },
      {
        id: 'ce-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünme Tuzakları (L1 Interference)',
        subtitle: 'Bağlaç, ortaç ve devriklikte en sık puan kaybettiren 5 tuzak',
        traps: [
          {
            wrong: 'Although the trail was icy, but we finished the hike safely.',
            right: 'Although the trail was icy, we finished the hike safely.',
            whyTr: 'Türkçede "Her ne kadar ... olsa da, yine de/ama..." diyebildiğimiz için "although" ve "but" aynı cümleye konur. İngilizcede ya "although" ya "but" kullanılır; ikisi aynı cümlede asla birleşmez!'
          },
          {
            wrong: 'Despite of the sudden rain, the astronomy club stayed cheerful.',
            right: 'Despite the sudden rain, ... / In spite of the sudden rain, ...',
            whyTr: '"In spite of" üç kelimedir ama "despite" tek kelimedir ve asla "of" edatıyla birleştirilmez!'
          },
          {
            wrong: 'Because of the projector overheated, we moved the film night.',
            right: 'Because the projector overheated, ... / Because of the overheated projector, ...',
            whyTr: '"Because of / due to / owing to" edat öbekleridir; arkalarından tam cümle (özne + çekimli fiil) gelemez, yalnızca isim öbeği veya V-ing gelir.'
          },
          {
            wrong: 'Not only she coded the app, but she also composed the soundtrack.',
            right: 'Not only did she code the app, but she also composed the soundtrack.',
            whyTr: '"Not only" cümle başına gelince devriklik zorunludur; geçmiş zamanda mutlaka "did + Özne + V1" ("did she code") kurulmalıdır.'
          },
          {
            wrong: 'Walking through the pine woods, a red fox darted across the path.',
            right: 'Walking through the pine woods, we saw a red fox dart across the path.',
            whyTr: 'İlk cümlede "ormanda yürüyen" biz olduğumuz hâlde virgülden sonra "a red fox" gelince sanki tilki yürüyüş yapıyormuş gibi sallanan ortaç (dangling participle) hatası oluşur.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'ce-qc-1',
        prompt: '___ the steep climb, every member of our hiking club reached the mountain hut before dusk.',
        options: ['Although', 'Despite', 'Despite of'],
        correctIndex: 1,
        explanationTr: '"The steep climb" bir isim öbeğidir (çekimli fiil yok). İsim öbeğiyle "Although" değil "Despite" kullanılır; "Despite of" ise İngilizcede yoktur.'
      },
      {
        id: 'ce-qc-2',
        prompt: '___ all the coding bugs before midnight, our hackathon team finally got some sleep.',
        options: ['Fixing', 'Fixed', 'Having fixed'],
        correctIndex: 2,
        explanationTr: 'Önce hataları düzeltip ARDINDAN uyudukları için (tamamlanmış önceki eylem) Perfect Participle ("Having fixed") en doğru ve net seçimdir.'
      },
      {
        id: 'ce-qc-3',
        prompt: 'Never ___ such a thrilling comeback in the final thirty seconds of a school basketball game!',
        options: ['I have witnessed', 'have I witnessed', 'did I witnessed'],
        correctIndex: 1,
        explanationTr: '"Never" cümle başına gelince devriklik zorunludur: yardımcı fiil + özne + V3 ("have I witnessed").'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Zıtlık ve neden bağlaçları, temel ortaçlar ve It/What cleft vurguları',
        cefr: 'B2',
        exercises: [
          {
            id: 'ce-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-linkers-grid',
            prompt: '___ the sudden summer thunderstorm, our youth orchestra delivered a stunning performance inside the historic hall.',
            options: ['Although', 'Despite', 'Even though', 'Despite of'],
            correctAnswer: 'Despite',
            hint: 'Boşluktan sonra çekimli fiil içeren bir cümle mi var, yoksa bir isim öbeği mi ("the sudden summer thunderstorm")?',
            explanation: '"The sudden summer thunderstorm" bir isim öbeğidir. İsim öbekleriyle zıtlık kurarken "Despite" (veya "In spite of") kullanılır; "Although/Even though" tam cümle ister, "Despite of" ise yanlıştır.',
            vocabSpotlight: {
              word: 'stunning',
              meaningTr: 'büyüleyici, nefes kesici',
              example: 'The telescope revealed a stunning view of the Orion Nebula.'
            }
          },
          {
            id: 'ce-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-linkers-grid',
            prompt: '___ our solar rover weighed slightly more than our blueprint predicted, it still climbed the gravel ramp smoothly.',
            options: ['Despite', 'In spite of', 'Even though', 'Due to'],
            correctAnswer: 'Even though',
            hint: 'Boşluktan sonra özne ("our solar rover") ve çekimli fiil ("weighed") içeren tam bir cümle geliyor.',
            explanation: 'Özne + fiil içeren tam cümleyle güçlü zıtlık kurmak için "Even though" (veya "Although") kullanılır. "Despite" ve "In spite of" doğrudan tam cümle alamaz.'
          },
          {
            id: 'ce-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-linkers-grid',
            prompt: 'The rooftop stargazing night had to be moved to Saturday ___ thick mist rolling in from the sea.',
            options: ['because', 'since', 'due to', 'although'],
            correctAnswer: 'due to',
            hint: '"Thick mist rolling in from the sea" çekimli ana fiili olmayan bir isim öbeğidir.',
            explanation: 'Neden bildirirken isim öbeği önünde "due to / owing to / because of" kullanılır. "Because" ve "since" mutlaka özne + çekimli fiil içeren tam cümle gerektirir.'
          },
          {
            id: 'ce-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-linkers-grid',
            prompt: 'Mert enjoys fast-paced sci-fi strategy games, ___ his twin sister prefers atmospheric hand-drawn puzzle adventures.',
            options: ['whereas', 'despite', 'therefore', 'because of'],
            correctAnswer: 'whereas',
            hint: 'İki kardeşin farklı oyun zevklerini doğrudan karşılaştıran ("oysa") bağlacı seç.',
            explanation: '"Whereas" (veya "while") iki farklı kişi veya durumu karşılaştırarak zıtlık kurar ("oysa / ... iken"). "Despite" ve "because of" isim ister, "therefore" ise sonuç bildirir.',
            vocabSpotlight: {
              word: 'whereas',
              meaningTr: 'oysa, buna karşılık',
              example: 'Mars has two tiny moons, whereas Earth has one large moon.'
            }
          },
          {
            id: 'ce-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-participles',
            prompt: '___ by a nature documentary about Aegean coral reefs, Deniz decided to volunteer for the coastal cleanup project.',
            options: ['Inspiring', 'Inspired', 'To inspire', 'Having inspire'],
            correctAnswer: 'Inspired',
            hint: 'Deniz belgesele ilham veren değil, belgeselden ilham ALAN (edilgen) konumda.',
            explanation: 'Özne ("Deniz") eylemden etkilendiği için ("Because she was inspired by...") Past Participle ("Inspired") kullanılır. "Inspiring" dersek "ilham veren Deniz" gibi hatalı etken anlam çıkar.'
          },
          {
            id: 'ce-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            prompt: 'Everyone guessed Kerem solved the riddle, but it was actually Maya ___ cracked the final Morse code message.',
            options: ['what', 'which', 'who', 'whose'],
            correctAnswer: 'who',
            hint: 'Bir kişiyi ("Maya") vurgulayan It-cleft yapısında hangi ilgi zamiri kullanılır?',
            explanation: 'It-cleft cümlesinde ("It was + kişi + who/that...") insan vurgularken "who" (veya "that") kullanılır; "which" ve "what" insanlar için kullanılamaz.'
          },
          {
            id: 'ce-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            prompt: '___ I love most about camping in Kazdağları is waking up to fresh pine air and birdsong.',
            options: ['That', 'Which', 'What', 'How'],
            correctAnswer: 'What',
            hint: '"En çok sevdiğim şey..." anlamını veren What-cleft (Pseudo-cleft) cümlesi nasıl başlar?',
            explanation: 'What-cleft cümlesi "What (= the thing that) + Özne + Fiil + is/was + vurgulanan öge" şeklinde kurulur: "What I love most about camping ... is waking up..."'
          },
          {
            id: 'ce-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-contrast',
            questionTr: 'Aynı zıtlık anlamını veren bu iki cümle arasındaki gramer farkı nedir?',
            pair: {
              a: 'Although the skatepark ramps were damp, the skaters practiced basic balance drills.',
              b: 'Despite the damp skatepark ramps, the skaters practiced basic balance drills.'
            },
            options: [
              'A\'da "Although" özne + fiil içeren tam cümle alır; B\'de "Despite" sadece isim öbeği alır.',
              'A daha resmidir, B ise yalnızca konuşma dilinde kullanılır.',
              'A geçmiş zamanı, B şimdiki zamanı ifade eder.'
            ],
            correctAnswer: 'A\'da "Although" özne + fiil içeren tam cümle alır; B\'de "Despite" sadece isim öbeği alır.',
            hint: 'Bağlaçların hemen arkasından gelen sözcük türlerine (tam cümle vs isim öbeği) bak.',
            explanation: '"Although" bir bağlaçtır ve tam yan cümle ("the skatepark ramps were damp") gerektirir. "Despite" ise bir edattır ve arkasından sadece isim öbeği ("the damp skatepark ramps") veya V-ing alabilir.'
          },
          {
            id: 'ce-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-contrast',
            questionTr: 'B cümlesi A cümlesine göre okura nasıl bir ek vurgu kazandırır?',
            pair: {
              a: 'Kerem composed the chiptune soundtrack for our indie game.',
              b: 'It was Kerem who composed the chiptune soundtrack for our indie game.'
            },
            options: [
              'B, It-cleft yapısıyla "başkası değil, bizzat Kerem besteledi" diyerek özneyi güçlü biçimde öne çıkarır.',
              'B, Kerem\'in müziği henüz bestelemediğini gösterir.',
              'B edilgen çatıdır ve işi kimin yaptığını gizler.'
            ],
            correctAnswer: 'B, It-cleft yapısıyla "başkası değil, bizzat Kerem besteledi" diyerek özneyi güçlü biçimde öne çıkarır.',
            hint: '"It was [X] who..." yapısının temel iletişim amacını hatırla.',
            explanation: 'It-cleft cümlesi (B) dinleyicinin dikkatini özellikle "Kerem" ögesine çeker; genellikle yanlış bir varsayımı düzeltmek veya bir kişinin katkısını öne çıkarmak için kullanılır.'
          }
        ]
      },
      // TIER 2: 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Although+but tuzağı, despite of hatası, sallanan ortaçlar ve olumsuz devriklik',
        cefr: 'B2',
        exercises: [
          {
            id: 'ce-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-traps',
            instructionTr: 'Çift zıtlık bağlacı hatasını bul ve cümleyi düzelt.',
            segments: [
              'Although the mountain trail',
              'was steep and muddy,',
              'but nobody',
              'turned back',
              'before reaching the waterfall.'
            ],
            errorIndex: 2,
            correctionOptions: ['nobody', 'however nobody', 'yet nobody'],
            correctFix: 'nobody',
            hint: 'Cümle zaten "Although" ile başlıyorsa ana cümlede tekrar "but" kullanılabilir mi?',
            explanation: 'İngilizcede "although" ve "but" aynı cümlede asla birlikte kullanılmaz; iki cümlecik yalnızca bir bağlaçla bağlanır. "But" kaldırılıp doğrudan "nobody" ile devam edilmelidir.'
          },
          {
            id: 'ce-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-traps',
            instructionTr: 'Zıtlık edatındaki en yaygın yazım/kullanım hatasını düzelt.',
            segments: [
              'Despite of having',
              'only two afternoons',
              'to rehearse the play,',
              'our drama club',
              'remembered every single line.'
            ],
            errorIndex: 0,
            correctionOptions: ['Despite having', 'Although having', 'Because having'],
            correctFix: 'Despite having',
            hint: '"In spite of" ile "despite" arasındaki "of" kuralını hatırla!',
            explanation: '"Despite" asla "of" edatıyla kullanılmaz ("Despite of" her zaman yanlıştır). Ya "Despite having..." ya da "In spite of having..." kullanılmalıdır.'
          },
          {
            id: 'ce-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-traps',
            instructionTr: '"Not only" ile başlayan cümledeki devriklik eksikliğini düzelt.',
            segments: [
              'Not only Ece built',
              'the school weather station,',
              'but she also coded',
              'a live dashboard',
              'for the science website.'
            ],
            errorIndex: 0,
            correctionOptions: ['Not only did Ece build', 'Not only did Ece built', 'Not only was Ece build'],
            correctFix: 'Not only did Ece build',
            hint: '"Not only" cümle başına gelince Past Simple devrikliği "did + Özne + V1" ile kurulur.',
            explanation: '"Not only" cümle başında yer aldığında ilk bölümde soru sırası (devriklik) zorunludur. Past Simple fiil ("built") yardımcı fiil "did" alır ve yalın hâle ("build") döner: "Not only did Ece build".'
          },
          {
            id: 'ce-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-participles',
            questionTr: 'Aşağıdaki iki cümleden hangisi sallanan ortaç (Dangling Participle) hatası YAPMADAN doğru kurulmuştur?',
            pair: {
              a: 'Cycling down the pine-lined hill, a playful puppy darted across the lane.',
              b: 'Cycling down the pine-lined hill, Arda saw a playful puppy dart across the lane.'
            },
            options: [
              'B doğrudur; çünkü yokuştan bisikletle inen kişi yavru köpek değil Arda\'dır.',
              'A doğrudur; çünkü virgülden sonra olayın sürpriz ögesi gelmelidir.',
              'Her iki cümle de standart akademik İngilizcede tamamen doğrudur.'
            ],
            correctAnswer: 'B doğrudur; çünkü yokuştan bisikletle inen kişi yavru köpek değil Arda\'dır.',
            hint: 'A cümlesini dikkatlice oku: gramer olarak yokuştan aşağı bisiklet süren kim gibi görünüyor?',
            explanation: 'Ortaç cümleciğinin öznesi ile ana cümlenin öznesi aynı olmak zorundadır. A cümlesi yavru köpeğin bisiklet sürdüğünü ima ederek Dangling Participle hatası yapar; B ise "Arda" öznesiyle kusursuzdur.'
          },
          {
            id: 'ce-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-participles',
            questionTr: 'A ve B cümlelerindeki ortaçlar eylemlerin zaman sırasını nasıl farklı gösterir?',
            pair: {
              a: 'Stepping into the planetarium dome, we marveled at the glowing Milky Way.',
              b: 'Having finished the planetarium show, we walked over to the science bookshop.'
            },
            options: [
              'A iki eylemin neredeyse eş zamanlı olduğunu, B ise ilk eylemin tamamen bitip ardından ikincisinin başladığını gösterir.',
              'A edilgen, B etken cümledir.',
              'A gelecek zamanı, B şimdiki zamanı anlatır.'
            ],
            correctAnswer: 'A iki eylemin neredeyse eş zamanlı olduğunu, B ise ilk eylemin tamamen bitip ardından ikincisinin başladığını gösterir.',
            hint: 'Present Participle ("Stepping") ile Perfect Participle ("Having finished") arasındaki zaman sırası farkına bak.',
            explanation: 'Present Participle ("Stepping into...") eş zamanlı veya anında peş peşe gelen eylemleri anlatır. Perfect Participle ("Having finished...") ise birinci eylemin tamamen sona erdiğini net biçimde vurgular.'
          },
          {
            id: 'ce-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-participles',
            prompt: '___ all twelve chapters of the detective novel in one rainy weekend, Selin immediately posted her plot theory online.',
            options: ['Finished', 'Having finished', 'Have finished', 'Being finished'],
            correctAnswer: 'Having finished',
            hint: 'Selin önce 12 bölümü tamamen okudu (etken + tamamlanmış), SONRA teorisini paylaştı.',
            explanation: 'Özne ("Selin") eylemi kendi gerçekleştirdiği ve ilk eylem tamamen bittikten sonra ikincisine geçtiği için Perfect Participle ("Having finished") doğru seçimdir.'
          },
          {
            id: 'ce-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-linkers-grid',
            prompt: 'We forgot to calibrate the mini drone\'s compass before takeoff; ___, it drifted sideways toward the school bleachers.',
            options: ['whereas', 'despite', 'consequently', 'although'],
            correctAnswer: 'consequently',
            hint: 'Noktalı virgül ile virgül arasında yer alan ve "bunun sonucunda" anlamına gelen sonuç zarfı hangisidir?',
            explanation: '"; consequently," (veya "; therefore,") kendinden önceki nedenin mantıksal sonucunu bağlayan cümle zarfıdır ("pusulayı kalibre etmeyi unuttuk; sonuç olarak yana sürüklendi").',
            vocabSpotlight: {
              word: 'consequently',
              meaningTr: 'sonuç olarak, bunun neticesinde',
              example: 'The battery overheated; consequently, the tablet shut down automatically.'
            }
          },
          {
            id: 'ce-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-contrast',
            prompt: 'Our astronomy team captured crisp photos of the lunar craters ___ the western horizon was partly cloudy.',
            options: ['despite', 'in spite of', 'despite the fact that', 'due to'],
            correctAnswer: 'despite the fact that',
            hint: 'Boşluktan sonra "the western horizon was partly cloudy" şeklinde tam bir cümle var!',
            explanation: '"Despite" ve "in spite of" tek başlarına tam cümle alamazlar; ancak "despite the fact that" kalıbıyla tam cümleye ("the western horizon was partly cloudy") kusursuzca bağlanabilirler.'
          },
          {
            id: 'ce-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            prompt: 'Never ___ such an intense emerald glow across the northern sky, even in high-resolution space documentaries!',
            options: ['I have seen', 'have I seen', 'I saw', 'did I saw'],
            correctAnswer: 'have I seen',
            hint: '"Never" cümle başına çekilmiş; hangi seçenek doğru Present Perfect devrikliğini verir?',
            explanation: 'Olumsuz zarf ("Never") cümle başına gelince yardımcı fiil özneden önce gelir: "Never have I seen...". "Did I saw" gramer olarak yanlıştır ("did + V1" olmalıydı), "I have seen" ise devrik değildir.'
          }
        ]
      },
      // TIER 3: 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'C1 düzeyinde bağlaç akışı, devriklik dönüştürmeleri ve ileri hata avı',
        cefr: 'C1',
        exercises: [
          {
            id: 'ce-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            titleTr: 'Bölge Robotik Finallerinde Büyük Geri Dönüş',
            passageParts: [
              '',
              ' our four-wheel rover for weeks in the school hallway, we felt confident entering the regional finals. ',
              ' a broken ultrasonic sensor right before the last round, our mechanics stayed calm and swapped in a spare part in ninety seconds. ',
              ' cross the obstacle course with zero penalties, but it also set the fastest lap time of the entire tournament!'
            ],
            blanks: [
              {
                id: 1,
                options: ['Tested', 'Having tested', 'Have tested'],
                correctAnswer: 'Having tested',
                noteTr: 'Haftalarca test etme işlemi önce tamamlandı (etken, bitmiş eylem): "Having tested".'
              },
              {
                id: 2,
                options: ['Although', 'Despite', 'Because'],
                correctAnswer: 'Despite',
                noteTr: '"A broken ultrasonic sensor" bir isim öbeğidir; zıtlık için "Despite" kullanılır.'
              },
              {
                id: 3,
                options: ['Not only our rover did', 'Not only did our rover', 'Not only our rover'],
                correctAnswer: 'Not only did our rover',
                noteTr: 'Cümle sonundaki "but it also..." ipucu "Not only + did + Özne + V1" devrikliğini zorunlu kılar.'
              }
            ],
            hint: 'Sırasıyla: tamamlanmış etken ortaç, isim öbeğiyle zıtlık edatı ve "Not only ... but also" devrikliğini eşleştir.',
            explanation: 'Metin üç üst düzey yapıyı birleştirir: (1) önce tamamlanmış hazırlık için "Having tested", (2) isim öbeğiyle zıtlık için "Despite", (3) "but it also" ile eşleşen devrik yapı "Not only did our rover".'
          },
          {
            id: 'ce-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-linkers-grid',
            titleTr: 'Gece Yarısı Meteor Gözlemi Notları',
            passageParts: [
              '',
              ' the crystal-clear mountain air far from city streetlights, we could see the Milky Way stretching straight across the zenith. ',
              ' was watching three bright Perseid meteors flash within a single minute. ',
              ' experience such complete silence under a sky packed with thousands of stars.'
            ],
            blanks: [
              {
                id: 1,
                options: ['Because', 'Owing to', 'Although'],
                correctAnswer: 'Owing to',
                noteTr: '"The crystal-clear mountain air" bir isim öbeğidir; neden belirtmek için "Owing to" (= due to) kullanılır.'
              },
              {
                id: 2,
                options: ['What amazed us most', 'That amazed us most', 'Which amazed us most'],
                correctAnswer: 'What amazed us most',
                noteTr: 'Cümleyi "Bizi en çok büyüleyen şey ... idi" şeklinde açan What-cleft yapısı.'
              },
              {
                id: 3,
                options: ['Rarely city teenagers', 'Rarely do city teenagers', 'Rarely are city teenagers'],
                correctAnswer: 'Rarely do city teenagers',
                noteTr: '"Rarely" cümle başında Present Simple devrikliği ister ("experience" yalın fiil olduğu için "do" gerekir).'
              }
            ],
            hint: '1. boşlukta isim öbeğiyle neden, 2. boşlukta What-cleft vurgusu, 3. boşlukta "Rarely" devrikliği seç.',
            explanation: 'Sırasıyla: (1) isim öbeğiyle sebep anlatan "Owing to", (2) vurgu yapan What-cleft "What amazed us most", (3) Present Simple olumsuz zarf devrikliği "Rarely do city teenagers" C1 akıcılığı sağlar.',
            vocabSpotlight: {
              word: 'owing to',
              meaningTr: '... nedeniyle, ... sayesinde (+ isim)',
              example: 'Owing to an early snowstorm, the ski club opened its season in November.'
            }
          },
          {
            id: 'ce-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-contrast',
            sourceSentence: 'Although the wind was freezing, our kayaking crew finished the morning lap.',
            keyword: 'DESPITE',
            instructionTr: '"Although + cümle" yapısını "despite + isim öbeği" biçimine dönüştür.',
            targetPrefix: 'Our kayaking crew finished the morning lap ',
            targetSuffix: '.',
            acceptedAnswers: [
              'despite the freezing wind',
              'despite the fact that the wind was freezing'
            ],
            hint: '"The wind was freezing" cümlesini kısa ve doğal bir isim öbeğine ("the freezing wind") çevir.',
            explanation: '"Although the wind was freezing" yan cümlesi, sıfat + isim öbeğine indirgenerek "despite the freezing wind" (veya "despite the fact that the wind was freezing") biçiminde yazılır.'
          },
          {
            id: 'ce-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            sourceSentence: 'I have never heard such an atmospheric guitar solo at a school concert.',
            keyword: 'NEVER',
            instructionTr: 'Olumsuz devriklik (Negative Inversion) kullanarak cümleyi güçlü vurguyla yeniden yaz.',
            targetPrefix: 'Never ',
            targetSuffix: ' such an atmospheric guitar solo at a school concert.',
            acceptedAnswers: ['have I heard'],
            hint: '"Never" başa geldiğinde "I have heard" dizilimi soru sırasına nasıl döner?',
            explanation: '"Never" cümle başına taşındığında Present Perfect yardımcı fiili ("have") öznenin ("I") önüne geçer: "Never have I heard such an atmospheric guitar solo..."'
          },
          {
            id: 'ce-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            sourceSentence: 'Defne sketched the storyboard, and she also animated the opening credits.',
            keyword: 'ONLY',
            instructionTr: '"Not only ... but also" devrik yapısını kullanarak iki başarıyı vurgula.',
            targetPrefix: 'Not ',
            targetSuffix: ' the storyboard, but she also animated the opening credits.',
            acceptedAnswers: ['only did Defne sketch'],
            hint: 'Past Simple fiil ("sketched") "Not only" sonrası "did + Özne + V1" biçimine devrilir.',
            explanation: '"Not only" cümle başında devriklik gerektirir; Past Simple olduğu için yardımcı fiil "did" eklenir ve fiil yalın hâle döner: "Not only did Defne sketch the storyboard, but she also animated..."'
          },
          {
            id: 'ce-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-participles',
            instructionTr: 'Sallanan ortaç (Dangling Participle) hatasını tespit et ve özne uyumunu sağla.',
            segments: [
              'Walking through',
              'the quiet archaeology gallery,',
              'a gleaming bronze helmet caught my eye',
              'inside',
              'the illuminated glass case.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'I spotted a gleaming bronze helmet',
              'a gleaming bronze helmet was seen',
              'there was a gleaming bronze helmet'
            ],
            correctFix: 'I spotted a gleaming bronze helmet',
            hint: 'Müze koridorunda yürüyen parlak bronz miğfer mi yoksa "ben" mi? Ana cümle kiminle başlamalı?',
            explanation: 'Virgülden önce "Walking through..." (yürüyen) öznesi "I" olmalıdır. "A gleaming bronze helmet" ile devam etmek miğferin koridorda yürüdüğü anlamını verir; doğru düzeltme "I spotted a gleaming bronze helmet"tir.'
          },
          {
            id: 'ce-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            instructionTr: '"No sooner" devrik kalıbının eşleşen bağlacındaki hatayı yakala.',
            segments: [
              'No sooner',
              'had we pitched the tent',
              'when a sudden mountain squall',
              'rattled the fiberglass poles',
              'in the dark.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'than a sudden mountain squall',
              'that a sudden mountain squall',
              'before a sudden mountain squall'
            ],
            correctFix: 'than a sudden mountain squall',
            hint: '"Hardly ... when" ile eşleşir; peki karşılaştırma yapısı olan "No sooner" hangi bağlaçla eşleşir?',
            explanation: '"No sooner" içinde karşılaştırma ("sooner") barındırdığı için daima "than" ile eşleşir ("No sooner had we pitched the tent than..."). "When" yalnızca "Hardly/Scarcely" ile kullanılır.',
            vocabSpotlight: {
              word: 'squall',
              meaningTr: 'ani sert rüzgâr / kısa şiddetli sağanak',
              example: 'The sailors lowered the mainsail as a dark squall approached.'
            }
          },
          {
            id: 'ce-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            prompt: 'Little ___ that the quirky puzzle app they coded during ninth-grade summer break would reach fifty thousand downloads.',
            options: ['they knew', 'did they know', 'they did know', 'had they knew'],
            correctAnswer: 'did they know',
            hint: '"Little" (hiç bilmiyorlardı ki...) olumsuz anlamla cümle başına gelince hangi devrik yapı kullanılır?',
            explanation: '"Little" olumsuz/sınırlayıcı anlamıyla ("neredeyse hiç") cümle başında kullanıldığında Past Simple devrikliği zorunludur: "Little did they know that...".'
          },
          {
            id: 'ce-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'ce-emphasis',
            prompt: 'Only after decoding the curator\'s faded margin notes ___ the hidden message inside the antique bronze cipher.',
            options: [
              'the teens understood',
              'did the teens understand',
              'understood the teens',
              'did the teens understood'
            ],
            correctAnswer: 'did the teens understand',
            hint: '"Only after..." ile başlayan sınırlayıcı ifade ana cümlede devriklik yaratır; "did" ile fiil nasıl olur?',
            explanation: '"Only after + V-ing / cümle" başa geldiğinde ana cümle devrik kurulur: "did + Özne + V1" ("did the teens understand"). "Did + understood" fiilin çift geçmiş çekimidir ve yanlıştır.',
            vocabSpotlight: {
              word: 'cipher',
              meaningTr: 'şifre, gizli kod sistemi',
              example: 'Historians spent decades trying to decode the Renaissance cipher.'
            }
          }
        ]
      }
    ]
  }
];
