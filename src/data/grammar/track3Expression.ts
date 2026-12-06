import { GrammarLesson, GrammarTopic } from '../../types/grammarLesson';

export const track3ExpressionLessons: GrammarLesson[] = [
  // =========================================================================
  // LESSON 10: MODAL VERBS — PRESENT & PAST DEDUCTION
  // =========================================================================
  {
    topic: GrammarTopic.ModalVerbs,
    track: 'expression',
    order: 10,
    title: 'Modal Verbs: Present & Past Deduction',
    turkishTitle: 'Kipler ve Geçmiş Çıkarım',
    subtitle: 'Yetenek, zorunluluk, uyarı ve dedektif gibi geçmiş çıkarımlar yap',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 18,
    iconName: 'ShieldCheck',
    accentColor: '#a371f7',
    grammarCategory: 'modal_verbs',
    summaryPoints: [
      'Geçmişte tek seferlik zor bir başarı için "could" yerine "was/were able to" veya "managed to" kullanılır.',
      '"Mustn\'t" kesin yasak bildirir; "don\'t have to" ise zorunluluk olmadığını (istersen yapabilirsin) söyler.',
      'Olumsuz çıkarımda "mustn\'t be" asla kullanılmaz: "Olamaz!" anlamı için daima "can\'t be / can\'t have + V3" seçilir.',
      'Geçmiş çıkarım ve pişmanlık "modal + have + V3" ile kurulur: must have (kesin olmuştur), should have (keşke yapsaydın), needn\'t have (yaptın ama gerek yoktu).'
    ],
    keyVocabulary: [
      {
        word: 'deduction',
        meaningTr: 'çıkarım, mantık yürütme',
        partOfSpeech: 'noun',
        example: 'Seeing the wet umbrella, she made a quick deduction that it was raining outside.'
      },
      {
        word: 'prohibition',
        meaningTr: 'yasaklama, yasak',
        partOfSpeech: 'noun',
        example: 'We use "mustn\'t" to express strict prohibition in the chemistry lab.'
      },
      {
        word: 'accomplish',
        meaningTr: 'başarmak, üstesinden gelmek',
        partOfSpeech: 'verb',
        example: 'After hours of debugging, our team was able to accomplish the robotics challenge.'
      },
      {
        word: 'exhausted',
        meaningTr: 'bitkin, çok yorgun',
        partOfSpeech: 'adjective',
        example: 'You have been playing basketball for three hours — you must be exhausted!'
      },
      {
        word: 'reckless',
        meaningTr: 'dikkatsiz, pervasız',
        partOfSpeech: 'adjective',
        example: 'Skateboarding downhill without a helmet was reckless; you could have broken your wrist.'
      },
      {
        word: 'consequence',
        meaningTr: 'sonuç (genellikle olumsuz)',
        partOfSpeech: 'noun',
        example: '"Had better" warns someone that ignoring advice will bring a bad consequence.'
      },
      {
        word: 'prototype',
        meaningTr: 'ilk örnek, prototip',
        partOfSpeech: 'noun',
        example: 'Someone must have moved our solar car prototype from the workbench.'
      },
      {
        word: 'mandatory',
        meaningTr: 'zorunlu, mecburi',
        partOfSpeech: 'adjective',
        example: 'Wearing safety goggles is mandatory during every biology experiment.'
      }
    ],
    modules: [
      {
        id: 'mv-deduction-scale',
        kind: 'pattern-grid',
        title: 'Dedektif Ölçeği: Şimdi ve Geçmiş Çıkarım',
        subtitle: 'Elindeki kanıta göre kesinlik derecesini doğru kiple eşleştir',
        groups: [
          {
            badge: 'ŞİMDİ',
            title: 'Present Deduction (Şimdiki Çıkarım)',
            logic: 'Gördüğün bir ipucundan şu anki duruma dair mantık yürütürken kullanılır.',
            items: [
              {
                pattern: 'must be (+ adj / noun / V-ing)',
                meaningTr: '%95 eminim, kesin öyledir',
                example: 'The lights in the music room are on; they must be rehearsing for the festival.'
              },
              {
                pattern: 'might / may / could be',
                meaningTr: 'belki öyledir, mümkün (~%50)',
                example: 'Deniz isn\'t answering Discord — he might be walking his dog.'
              },
              {
                pattern: 'can\'t be',
                meaningTr: '%95 eminim, kesinlikle olamaz!',
                example: 'That can\'t be Maya in the corridor; she flew to İzmir this morning.'
              }
            ]
          },
          {
            badge: 'GEÇMİŞ',
            title: 'Past Deduction (Modal + have + V3)',
            logic: 'Geçmişte olan bir olay hakkında elindeki izlere bakarak hüküm verirsin.',
            items: [
              {
                pattern: 'must have + V3',
                meaningTr: 'kesinlikle olmuştur / yapmıştır',
                example: 'The stadium seats are soaked — it must have rained heavily overnight.'
              },
              {
                pattern: 'can\'t / couldn\'t have + V3',
                meaningTr: 'kesinlikle olmuş olamaz',
                example: 'Ela can\'t have read that 500-page fantasy novel in just one hour!'
              },
              {
                pattern: 'might / may / could have + V3',
                meaningTr: 'olmuş olabilir, ihtimal dahilinde',
                example: 'I can\'t find my headphones; I might have left them in the library.'
              }
            ]
          },
          {
            badge: 'ELEŞTİRİ & GEREKSİZLİK',
            title: 'Past Regret, Criticism & Unnecessary Actions',
            logic: 'Geçmişteki seçimleri değerlendirirken üç kritik kalıp devreye girer.',
            items: [
              {
                pattern: 'should have + V3',
                meaningTr: 'yapmalıydın / keşke yapsaydın (pişmanlık)',
                example: 'I should have saved my 3D animation file before my laptop froze.'
              },
              {
                pattern: 'shouldn\'t have + V3',
                meaningTr: 'yapmamalıydın (keşke yapmasaydın)',
                example: 'You shouldn\'t have stayed up gaming until 3 a.m. before a track meet.'
              },
              {
                pattern: 'needn\'t have + V3',
                meaningTr: 'yaptın ama aslında hiç gerek yoktu',
                example: 'You needn\'t have brought a second tripod — the film club already has three.'
              },
              {
                pattern: 'could have + V3',
                meaningTr: 'yapabilirdin (imkân vardı ama yapmadın)',
                example: 'We could have won the quiz bowl if we hadn\'t rushed the final question.'
              }
            ]
          }
        ]
      },
      {
        id: 'mv-ability-obligation',
        kind: 'usage-cards',
        title: 'Yetenek, Zorunluluk ve Güçlü Uyarı',
        subtitle: 'Aynı gibi görünen kiplerin ince anlam sınırları',
        cards: [
          {
            heading: 'Ability: can / could vs was able to',
            logic:
              'Geçmişteki genel bir yetenek için "could" kullanılır. Ancak geçmişte ZOR ve TEK SEFERLİK bir şeyi başardığını anlatırken olumlu cümlede "could" kullanılmaz; "was/were able to" veya "managed to" gerekir. (Olumsuzda "couldn\'t" her zaman geçerlidir!)',
            formula: 'Genel geçmiş: could + V1 | Tek başarı: was/were able to + V1',
            signalWords: ['finally', 'in the end', 'manage to', 'despite'],
            examples: [
              {
                en: 'When I was ten, I could solve a Rubik\'s cube in under a minute.',
                highlight: 'could solve',
                tr: 'On yaşındayken Rubik küpünü bir dakikanın altında çözebiliyordum.',
                note: 'Genel geçmiş yeteneği → could doğru.'
              },
              {
                en: 'The trail was muddy, yet our hiking group was able to reach the summit before sunset.',
                highlight: 'was able to reach',
                tr: 'Patika çamurluydu ama yürüyüş grubumuz gün batımından önce zirveye ulaşmayı başardı.',
                note: 'Tek seferlik başarı → could reach yanlış!'
              }
            ]
          },
          {
            heading: 'Obligation: must vs have to',
            logic:
              '"Must" konuşmacının kendi içinden gelen güçlü kararını veya yazılı katı kuralı gösterir. "Have to" ise dışarıdan gelen kural, okul yönetmeliği veya koşulların dayattığı zorunluluktur. Geçmiş ve gelecek zamanlarda "must" yerine "had to / will have to" kullanılır.',
            formula: 'must + V1 (içsel / güçlü) | have/has to + V1 (dış kural)',
            signalWords: ['school rule', 'mandatory', 'had to', 'will have to'],
            examples: [
              {
                en: 'I must practice this guitar riff tonight — I really want to nail the audition.',
                highlight: 'must practice',
                tr: 'Bu gitar rifini bu akşam kesin çalışmalıyım — seçmeleri gerçekten geçmek istiyorum.'
              },
              {
                en: 'All astronomy club members have to sign a permission slip for the overnight camp.',
                highlight: 'have to sign',
                tr: 'Tüm astronomi kulübü üyeleri gece kampı için izin belgesi imzalamak zorunda.'
              }
            ]
          },
          {
            heading: 'Advice & Strong Warning: should / ought to vs had better',
            logic:
              '"Should" ve "ought to" genel tavsiye verir. "Had better" ise çok daha acildir: "Yapmazsan başına kötü bir şey gelir!" anlamında uyarı taşır ve olumsuz hali "had better not" şeklindedir.',
            formula: 'should / ought to + V1 | had better (not) + V1',
            signalWords: ['otherwise', 'or else', 'before it\'s too late'],
            examples: [
              {
                en: 'You ought to back up your coding projects on GitHub regularly.',
                highlight: 'ought to back up',
                tr: 'Kodlama projelerini düzenli olarak GitHub\'a yedeklemelisin.'
              },
              {
                en: 'Dark clouds are rolling in; we had better pitch the tent now before the storm hits.',
                highlight: 'had better pitch',
                tr: 'Kara bulutlar geliyor; fırtına patlamadan çadırı hemen kursak iyi olur.'
              }
            ]
          }
        ]
      },
      {
        id: 'mv-mustnt-contrast',
        kind: 'contrast-table',
        title: 'En Kritik 4 Modal Karşılaştırması',
        subtitle: 'Sınavlarda ve günlük konuşmada anlamı tamamen tersine çeviren çiftler',
        leftHeader: 'Yapı A',
        rightHeader: 'Yapı B',
        rows: [
          {
            aspect: 'Yasak vs Gereksizlik',
            leftText: 'mustn\'t → KESİN YASAK (yapma!)',
            leftExample: 'You mustn\'t touch that live wire in the robotics lab.',
            rightText: 'don\'t have to → GEREK YOK (istersen yap)',
            rightExample: 'You don\'t have to bring a laptop; the lab provides them.'
          },
          {
            aspect: 'Geçmiş Gereksizlik',
            leftText: 'needn\'t have + V3 → YAPTIN ama gereksizdi',
            leftExample: 'You needn\'t have bought snacks; I already made popcorn.',
            rightText: 'didn\'t need to + V1 → Gerek yoktu (genelde yapmadın)',
            rightExample: 'Entry was free for students, so we didn\'t need to pay.'
          },
          {
            aspect: 'Tek Seferlik Başarı',
            leftText: 'could → Genel yetenek / olumsuz başarı',
            leftExample: 'She couldn\'t open the jammed locker by herself.',
            rightText: 'was/were able to → Olumlu tek seferlik başarı',
            rightExample: 'With a wrench, she was able to open the jammed locker.'
          },
          {
            aspect: 'Olumsuz Çıkarım',
            leftText: 'can\'t be / can\'t have V3 → Olamaz! (Çıkarım)',
            leftExample: 'That can\'t be our coach — he\'s much taller.',
            rightText: 'mustn\'t → Sadece YASAK (çıkarım için KULLANILMAZ)',
            rightExample: 'Players mustn\'t step onto the track without spikes.'
          }
        ],
        takeaway:
          'Türkçede hem "yapmamalısın" hem "gerek yok" bazen karışır; İngilizcede yasak = mustn\'t, zorunluluk yok = don\'t have to, imkânsız çıkarım = can\'t be / can\'t have V3 kuralını asla bozma.'
      },
      {
        id: 'mv-formulas',
        kind: 'formulas',
        title: 'Modal Kalıpları ve Çekim Kuralları',
        subtitle: 'Gerçek modallardan sonra fiil daima yalın (V1) veya "have + V3" gelir',
        groups: [
          {
            name: 'Present Simple Modal',
            badge: 'Temel',
            positive: 'Subject + must / can / should / might + V1',
            negative: 'Subject + mustn\'t / can\'t / shouldn\'t / might not + V1',
            question: 'Can / Should / Must + Subject + V1?',
            note: 'Modallardan sonra asla "to" gelmez (ought to ve have to hariç) ve -s takısı eklenmez.'
          },
          {
            name: 'Present Continuous Deduction',
            badge: 'Şu Anki Eylem',
            positive: 'Subject + must / might / can\'t + be + V-ing',
            negative: 'Subject + might not / can\'t + be + V-ing',
            question: 'Could + Subject + be + V-ing?',
            note: 'Şu an devam ettiğini tahmin ettiğin eylemler için: "They must be gaming right now."'
          },
          {
            name: 'Past Modal (Deduction & Regret)',
            badge: 'B2 Kritik',
            positive: 'Subject + must / might / should / could + have + V3',
            negative: 'Subject + can\'t / shouldn\'t / needn\'t / might not + have + V3',
            question: 'Could / Might / Should + Subject + have + V3?',
            note: 'Geçmişte ne olursa olsun "have" değişmez (has/had olmaz) ve fiil mutlaka V3 olur.'
          },
          {
            name: 'Strong Warning (had better)',
            badge: 'Uyarı',
            positive: 'Subject + \'d better / had better + V1',
            negative: 'Subject + \'d better not / had better not + V1',
            question: '(Soru hali nadirdir; genelde "Should we...?" kullanılır)',
            note: 'Dikkat: "had" burada geçmiş zaman değil, kalıbın parçasıdır; gelecek/şimdi için kullanılır.'
          }
        ]
      },
      {
        id: 'mv-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünmekten Doğan 5 Modal Tuzağı',
        subtitle: 'B1–B2 öğrencilerinin en sık düştüğü hataları şimdiden yakala',
        traps: [
          {
            wrong: 'You must to wear a helmet during cycling practice.',
            right: 'You must wear a helmet during cycling practice.',
            whyTr: '"Must, can, should, might" gibi saf modallardan sonra "to" gelmez; fiil doğrudan yalın (V1) kullanılır.'
          },
          {
            wrong: 'He looks twenty years old; he mustn\'t be a 9th grader!',
            right: 'He looks twenty years old; he can\'t be a 9th grader!',
            whyTr: '"Olamaz!" anlamındaki olumsuz çıkarım için İngilizcede asla "mustn\'t" değil, "can\'t" kullanılır.'
          },
          {
            wrong: 'Our drone lost signal, but luckily I could land it safely on the grass.',
            right: 'Our drone lost signal, but luckily I was able to land it safely on the grass.',
            whyTr: 'Geçmişte tek seferlik zor bir başarıyı olumlu cümlede anlatırken "could" değil "was/were able to" kullanılır.'
          },
          {
            wrong: 'You hadn\'t better forget your student ID for the museum trip.',
            right: 'You had better not forget your student ID for the museum trip.',
            whyTr: '"Had better" kalıbının olumsuzu "hadn\'t better" değil, "not" ekini sona alarak "had better not" olur.'
          },
          {
            wrong: 'I should have went to the astronomy club meeting yesterday.',
            right: 'I should have gone to the astronomy club meeting yesterday.',
            whyTr: 'Past modal kalıbında "have" sonrasında fiilin 2. hali (V2) değil, daima 3. hali (V3: gone, taken, written) gelir.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'mv-qc-1',
        prompt: 'The astronomy club provides free telescopes, so you ___ bring your own.',
        options: ['mustn\'t', 'don\'t have to', 'can\'t'],
        correctIndex: 1,
        explanationTr:
          'Yasak değil, gereksizlik söz konusu: İstersen getirebilirsin ama zorunlu değil. Bu yüzden "don\'t have to" doğru.'
      },
      {
        id: 'mv-qc-2',
        prompt: 'The lock was rusted shut, but after ten minutes we ___ open the shed door.',
        options: ['could', 'were able to', 'must'],
        correctIndex: 1,
        explanationTr:
          'Geçmişte tek seferlik ve çaba gerektiren bir başarı anlatıldığı için olumlu cümlede "were able to" gerekir.'
      },
      {
        id: 'mv-qc-3',
        prompt: 'Mert was sitting next to me all afternoon — he ___ broken the classroom speaker!',
        options: ['mustn\'t have', 'can\'t have', 'shouldn\'t have'],
        correctIndex: 1,
        explanationTr:
          'Geçmiş hakkında "kesinlikle yapmış olamaz" çıkarımı "can\'t have + V3" ile yapılır; "mustn\'t have" çıkarım için kullanılmaz.'
      }
    ],
    quizzes: [
      // TIER 1 (7 MCQ + 2 CONTRAST = 9)
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Zorunluluk, yasak, tavsiye ve temel çıkarım kiplerini yerine oturt',
        cefr: 'B1',
        exercises: [
          {
            id: 'mv-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-mustnt-contrast',
            prompt: 'You ___ mix those two acids without the chemistry teacher watching — it is strictly forbidden.',
            options: ['don\'t have to', 'mustn\'t', 'needn\'t', 'might not'],
            correctAnswer: 'mustn\'t',
            hint: 'Cümlede "strictly forbidden" (kesinlikle yasak) ifadesi geçiyor; yasak kipi hangisi?',
            explanation:
              'Kesin bir yasak (prohibition) söz konusu olduğunda "mustn\'t" kullanılır. "Don\'t have to" veya "needn\'t" sadece "gerek yok" anlamına gelir ve burada tehlikeli bir anlam hatası yaratır.',
            vocabSpotlight: {
              word: 'strictly forbidden',
              meaningTr: 'kesinlikle yasak',
              example: 'Flash photography is strictly forbidden near the nocturnal animals.'
            }
          },
          {
            id: 'mv-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-mustnt-contrast',
            prompt: 'Every student gets a school tablet for the coding workshop, so you ___ carry your heavy laptop.',
            options: ['mustn\'t', 'can\'t', 'don\'t have to', 'shouldn\'t have'],
            correctAnswer: 'don\'t have to',
            hint: 'Kendi dizüstünü getirmen yasak değil, sadece buna gerek yok.',
            explanation:
              'Okul zaten tablet verdiği için kendi bilgisayarını taşıma zorunluluğu yok (lack of necessity). "Don\'t have to" tam olarak "zorunda değilsin, gerek yok" anlamını verir.'
          },
          {
            id: 'mv-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            prompt: 'Arda just ran a ten-kilometer cross-country race in the pouring rain — he ___ completely exhausted!',
            options: ['must be', 'can\'t be', 'has to be not', 'shouldn\'t be'],
            correctAnswer: 'must be',
            hint: '10 km yağmur altında koşmuş biri için güçlü bir olumlu çıkarım yapıyoruz.',
            explanation:
              'Elindeki güçlü kanıta dayanarak "kesin öyledir" çıkarımı yaparken "must be" kullanılır. Burada zorunluluk değil, %95 kesinlik taşıyan mantıklı bir tahmin vardır.',
            vocabSpotlight: {
              word: 'pouring rain',
              meaningTr: 'sağanak yağmur',
              example: 'We waited under the stadium roof until the pouring rain stopped.'
            }
          },
          {
            id: 'mv-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            prompt: 'That ___ Selin waving across the food court; she sent me a photo from Antalya ten minutes ago.',
            options: ['mustn\'t be', 'can\'t be', 'doesn\'t have to be', 'shouldn\'t be'],
            correctAnswer: 'can\'t be',
            hint: '10 dakika önce Antalya\'dan fotoğraf attıysa buradaki kişi kesinlikle o olamaz.',
            explanation:
              'Güçlü bir olumsuz çıkarım ("kesinlikle olamaz") için İngilizcede daima "can\'t be" kullanılır. "Mustn\'t be" olumsuz çıkarım olarak kullanılmaz.'
          },
          {
            id: 'mv-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-ability-obligation',
            prompt: 'The last ferry back from the island leaves in ten minutes — we ___ sprint to the pier right now!',
            options: ['had better', 'might have', 'ought', 'needn\'t'],
            correctAnswer: 'had better',
            hint: 'Vapuru kaçırma tehlikesi var; olumsuz sonucu olan acil bir uyarı gerekiyor.',
            explanation:
              'Yapılmadığında hemen olumsuz bir sonuç (son vapuru kaçırmak) doğuracak acil uyarılar için "had better + V1" kullanılır. "Ought" tek başına olmaz ("ought to" gerekir).',
            vocabSpotlight: {
              word: 'sprint',
              meaningTr: 'depar atmak, çok hızlı koşmak',
              example: 'We had to sprint across the schoolyard when the bell rang.'
            }
          },
          {
            id: 'mv-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            prompt: 'My game file crashed and I lost two hours of pixel art. I ___ clicked "auto-save" earlier!',
            options: ['must have', 'should have', 'can\'t have', 'needn\'t have'],
            correctAnswer: 'should have',
            hint: 'Geçmişte yapmadığın bir şey için pişmanlık duyuyorsun: "Keşke yapsaydım!"',
            explanation:
              'Geçmişte yapılmayan ama yapılması gereken bir eylemden duyulan pişmanlık "should have + V3" ile ifade edilir. "I should have clicked" = "Keşke tıklasaydım."'
          },
          {
            id: 'mv-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            prompt: 'I can\'t find my sketchbook anywhere; someone ___ moved it to the art cabinet by mistake.',
            options: ['might have', 'mustn\'t have', 'had better', 'was able to'],
            correctAnswer: 'might have',
            hint: 'Kesin değil ama olası bir geçmiş senaryodan bahsediyorsun ("taşımış olabilir").',
            explanation:
              'Geçmişte gerçekleşmiş olması mümkün olan ama kesin olmayan durumlar için "might have / may have / could have + V3" kullanılır. Burada "might have moved" (taşımış olabilir) tam oturur.'
          },
          {
            id: 'mv-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-mustnt-contrast',
            questionTr: 'Aşağıdaki iki cümle arasındaki anlam farkı nedir?',
            pair: {
              a: 'You mustn\'t record audio during the drama audition.',
              b: 'You don\'t have to record audio during the drama audition.'
            },
            options: [
              'A cümlesi kesin yasak bildirir; B cümlesi kayıt almanın zorunlu olmadığını (isteğe bağlı olduğunu) söyler.',
              'A cümlesi kibarca rica eder; B cümlesi daha sert bir yasak bildirir.',
              'İki cümle de ses kaydının yasak olduğunu anlatır, sadece B daha resmi bir dildir.'
            ],
            correctAnswer:
              'A cümlesi kesin yasak bildirir; B cümlesi kayıt almanın zorunlu olmadığını (isteğe bağlı olduğunu) söyler.',
            hint: '"Mustn\'t" ile "don\'t have to" arasındaki yasak / gereksizlik farkını düşün.',
            explanation:
              '"Mustn\'t" kesinlikle yapmaman gereken bir kuralı (yasak) belirtir. "Don\'t have to" ise bunu yapma mecburiyetin olmadığını, ama istersen yapabileceğini ifade eder.'
          },
          {
            id: 'mv-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            questionTr: 'Hangi cümle bir zorunluluk değil, mantıklı bir ÇIKARIM (deduction) ifade eder?',
            pair: {
              a: 'Can has to wear headphones in the quiet study lounge.',
              b: 'Can must be wearing headphones — he didn\'t hear the doorbell at all.'
            },
            options: [
              'Sadece B cümlesi (ipucuna dayalı çıkarım yapıyor).',
              'Sadece A cümlesi (kuralları tahmin ediyor).',
              'Her iki cümle de çıkarım ifade eder.'
            ],
            correctAnswer: 'Sadece B cümlesi (ipucuna dayalı çıkarım yapıyor).',
            hint: 'Kapı zilini duymaması bir kanıttır; bu kanıttan hangi cümle sonuç çıkarıyor?',
            explanation:
              'A cümlesindeki "has to" sessiz çalışma salonunun kuralını (zorunluluk) belirtir. B cümlesindeki "must be wearing" ise zili duymaması ipucuna dayanarak şu an kulaklık taktığı sonucuna varır.'
          }
        ]
      },
      // TIER 2 (3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9)
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Past modals, tek seferlik başarı ve Türkçe kaynaklı modal tuzaklarını aş',
        cefr: 'B2',
        exercises: [
          {
            id: 'mv-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-ability-obligation',
            instructionTr: 'Tek seferlik geçmiş başarısı anlatan bu cümledeki hatalı parçayı bul ve düzelt.',
            segments: [
              'Our robot\'s wheel jammed mid-round,',
              'but luckily we',
              'could fix it',
              'before the final buzzer.'
            ],
            errorIndex: 2,
            correctionOptions: ['were able to fix it', 'must have fixed it', 'can fix it'],
            correctFix: 'were able to fix it',
            hint: 'Geçmişte tek seferlik ve zor bir başarı için olumlu cümlede "could" kullanılır mı?',
            explanation:
              'Geçmişteki tek seferlik bir başarıdan olumlu cümlede bahsederken "could" yerine "was/were able to" veya "managed to" kullanılır. "Could" sadece genel yetenekler, duyu fiilleri veya olumsuz cümleler içindir.',
            vocabSpotlight: {
              word: 'jam',
              meaningTr: 'sıkışmak, takılıp kalmak',
              example: 'The printer jammed just as we tried to print our science poster.'
            }
          },
          {
            id: 'mv-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-traps',
            instructionTr: 'Olumsuz çıkarım yapan bu cümledeki modal hatasını yakala.',
            segments: [
              'That spoiler online',
              'mustn\'t be real',
              'because the director hasn\'t even',
              'finished filming the sequel.'
            ],
            errorIndex: 1,
            correctionOptions: ['can\'t be real', 'doesn\'t have to be real', 'shouldn\'t be real'],
            correctFix: 'can\'t be real',
            hint: '"Gerçek olamaz!" şeklinde olumsuz çıkarım yaparken hangi kipi seçmelisin?',
            explanation:
              'İngilizcede "mustn\'t" yalnızca yasak bildirir, asla çıkarım için kullanılmaz. Bir şeyin mantıken imkânsız olduğunu söylemek için daima "can\'t be" kullanılır.',
            vocabSpotlight: {
              word: 'sequel',
              meaningTr: 'devam filmi / devam kitabı',
              example: 'Fans waited four years for the animated sequel to hit theaters.'
            }
          },
          {
            id: 'mv-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-traps',
            instructionTr: 'Güçlü uyarı ("had better") kalıbındaki yapısal hatayı bul.',
            segments: [
              'You hadn\'t better',
              'point the laser pointer',
              'anywhere near the observatory',
              'telescope lenses.'
            ],
            errorIndex: 0,
            correctionOptions: ['You had better not', 'You shouldn\'t better', 'You didn\'t better'],
            correctFix: 'You had better not',
            hint: '"Had better" kalıbında "not" kelimesi "had"e mi yoksa "better"dan sonraya mı eklenir?',
            explanation:
              '"Had better" kalıbının olumsuzu her zaman "had better not + V1" şeklindedir ("hadn\'t better" yanlıştır). Buradaki "had" yardımcı fiil gibi kısaltılıp olumsuzlanmaz.'
          },
          {
            id: 'mv-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-mustnt-contrast',
            questionTr: 'Kamp alışverişiyle ilgili bu iki cümlede eylem hangisinde GERÇEKTEN YAPILMIŞTIR?',
            pair: {
              a: 'We needn\'t have bought extra marshmallows — Defne brought three bags.',
              b: 'We didn\'t need to buy extra marshmallows because Defne told us she had plenty.'
            },
            options: [
              'A cümlesinde ekstra lokum/marshmallow alındı ama sonradan gereksiz olduğu anlaşıldı; B\'de gerek olmadığı bilindiği için alınmadı.',
              'B cümlesinde ekstra alındı ama gereksizdi; A\'da ise hiç alınmadı.',
              'İki cümlede de mutlaka satın alınmıştır, anlam farkı yoktur.'
            ],
            correctAnswer:
              'A cümlesinde ekstra lokum/marshmallow alındı ama sonradan gereksiz olduğu anlaşıldı; B\'de gerek olmadığı bilindiği için alınmadı.',
            hint: '"Needn\'t have + V3" ile "didn\'t need to + V1" arasındaki "yaptı mı / yapmadı mı?" farkını hatırla.',
            explanation:
              '"Needn\'t have + V3" eylemin yapıldığını ancak aslında boşa/gereksiz yapıldığını vurgular. "Didn\'t need to + V1" ise zaten ihtiyaç olmadığını (ve genellikle eylemin yapılmadığını) belirtir.'
          },
          {
            id: 'mv-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            questionTr: 'Tiyatro kulübünün kayıp senaryosu hakkındaki iki yorumun kesinlik farkı nedir?',
            pair: {
              a: 'Kaan couldn\'t have taken the script; he left school before drama club started.',
              b: 'Kaan might not have taken the script; maybe it just slipped behind the curtain.'
            },
            options: [
              'A kesinlikle imkânsız olduğunu (%95 emin) söyler; B sadece almamış olabileceğini (%50 olasılık) belirtir.',
              'A daha zayıf bir tahmindir; B ise kesin bir suçlamadır.',
              'Her ikisi de Kaan\'ın senaryoyu aldığından emin olduğunu gösterir.'
            ],
            correctAnswer:
              'A kesinlikle imkânsız olduğunu (%95 emin) söyler; B sadece almamış olabileceğini (%50 olasılık) belirtir.',
            hint: '"Couldn\'t have + V3" ile "might not have + V3" kesinlik ölçeğinde nerede durur?',
            explanation:
              'Geçmiş olumsuz çıkarımda "couldn\'t have + V3" tıpkı "can\'t have + V3" gibi neredeyse tam kesinlik ("imkânsız!") ifade eder. "Might not have + V3" ise sadece bir ihtimali dile getirir.'
          },
          {
            id: 'mv-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            prompt: 'Look at the muddy sneakers by the front door — Kerem ___ come back from football practice already.',
            options: ['must have', 'should have', 'can\'t have', 'needn\'t have'],
            correctAnswer: 'must have',
            hint: 'Kapının önündeki çamurlu kramponlar güçlü bir kanıt: "Kesin dönmüş!"',
            explanation:
              'Fiziksel bir kanıta dayanarak geçmişte gerçekleşmiş bir olay hakkında neredeyse emin olduğumuzda "must have + V3" kullanırız ("must have come back" = kesinlikle geri dönmüştür).'
          },
          {
            id: 'mv-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-mustnt-contrast',
            prompt: 'You ___ stayed up all night drawing that map by hand — our geography teacher said digital maps were fine!',
            options: ['mustn\'t have', 'needn\'t have', 'can\'t have', 'had better not'],
            correctAnswer: 'needn\'t have',
            hint: 'Gece boyu uğraşıp çizdin ama aslında buna hiç gerek yokmuş.',
            explanation:
              'Geçmişte emek harcanarak yapılmış ancak sonradan gereksiz olduğu ortaya çıkmış eylemler için "needn\'t have + V3" kalıbı kullanılır.'
          },
          {
            id: 'mv-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            prompt: 'Ege ___ beaten the final boss on his very first try — even speedrunners need ten attempts!',
            options: ['mustn\'t have', 'can\'t have', 'needn\'t have', 'ought not to'],
            correctAnswer: 'can\'t have',
            hint: 'En iyi oyuncular bile 10 denemede geçiyorsa ilk denemede geçmiş olması imkânsız görünüyor.',
            explanation:
              'Bir şeyin geçmişte gerçekleşmiş olmasının mantıken imkânsız olduğunu vurgulamak için "can\'t have + V3" (veya "couldn\'t have + V3") seçilir. "Mustn\'t have" bu anlamda yanlıştır.'
          },
          {
            id: 'mv-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            prompt: 'Jumping off that wet pier without checking the water depth was reckless; you ___ seriously hurt yourself!',
            options: ['must have', 'could have', 'needn\'t have', 'have to'],
            correctAnswer: 'could have',
            hint: 'Olmadı ama tehlikeli bir şekilde "olabilirdi" anlamını veren geçmiş olasılık hangisi?',
            explanation:
              'Geçmişte gerçekleşme riski olan ama şans eseri gerçekleşmeyen durumlar için "could have + V3" ("kendini ciddi şekilde sakatlayabilirdin") kullanılır.',
            vocabSpotlight: {
              word: 'reckless',
              meaningTr: 'dikkatsiz, pervasız, sonunu düşünmeyen',
              example: 'Riding a bike at night without lights is reckless.'
            }
          }
        ]
      },
      // TIER 3 (2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9)
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Paragraf içinde çıkarım zincirleri kur ve cümleleri past modallarla yeniden yaz',
        cefr: 'B2',
        exercises: [
          {
            id: 'mv-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            titleTr: 'Kayıp Robotik Prototipinin Gizemi',
            passageParts: [
              'When our robotics club unlocked the lab on Monday morning, our solar rover prototype was gone. Since the door wasn\'t forced open, someone with a spare key ',
              ' the room over the weekend. However, an outsider ',
              ' the rover through the main gate because security cameras recorded nothing unusual. Our captain thinks Mr. Kaya ',
              ' it in the storage closet to keep it safe before the science fair.'
            ],
            blanks: [
              {
                id: 1,
                options: ['must have entered', 'can\'t have entered', 'needn\'t have entered'],
                correctAnswer: 'must have entered',
                noteTr: 'Kapı zorlanmadığına göre yedek anahtarlı biri kesinlikle içeri girmiştir → must have + V3.'
              },
              {
                id: 2,
                options: ['mustn\'t have taken', 'can\'t have taken', 'should have taken'],
                correctAnswer: 'can\'t have taken',
                noteTr: 'Kameralarda hiçbir şey yoksa dışarıdan biri götürmüş olamaz → can\'t have + V3.'
              },
              {
                id: 3,
                options: ['might have hidden', 'mustn\'t have hidden', 'had better hide'],
                correctAnswer: 'might have hidden',
                noteTr: 'Kaptanın tahmini kesin değil, sadece bir olasılık → might have + V3.'
              }
            ],
            hint: 'Her boşlukta kanıtın gücünü ölç: %95 kesin olumlu, %95 kesin olumsuz ve %50 olasılık.',
            explanation:
              'İlk cümlede kapının zorlanmaması güçlü bir kanıttır (must have entered). İkincisinde kamera kayıtlarının boş olması dışarıdan hırsızlığı imkânsız kılar (can\'t have taken). Üçüncüde ise sadece bir ihtimal ileri sürülür (might have hidden).',
            vocabSpotlight: {
              word: 'spare key',
              meaningTr: 'yedek anahtar',
              example: 'Always leave a spare key with a trusted neighbor.'
            }
          },
          {
            id: 'mv-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-ability-obligation',
            titleTr: 'Gece Gözlem Kampı Notları',
            passageParts: [
              'Our astronomy club trip to the mountains was unforgettable. Even though thick clouds covered the sky until midnight, we ',
              ' spot three shooting stars right before dawn! Looking back, I ',
              ' two giant flashlights because the campsite already had red night-vision lamps. Still, I ',
              ' the weather forecast more carefully — my thin hoodie was freezing at 2 a.m.!'
            ],
            blanks: [
              {
                id: 1,
                options: ['could', 'were able to', 'must have'],
                correctAnswer: 'were able to',
                noteTr: 'Bulutlara rağmen tek seferlik zor bir gözlem başarısı → were able to.'
              },
              {
                id: 2,
                options: ['needn\'t have packed', 'mustn\'t have packed', 'can\'t have packed'],
                correctAnswer: 'needn\'t have packed',
                noteTr: 'İki büyük feneri yanında götürdü ama sonradan gereksiz olduğu çıktı → needn\'t have + V3.'
              },
              {
                id: 3,
                options: ['should have checked', 'needn\'t have checked', 'can\'t have checked'],
                correctAnswer: 'should have checked',
                noteTr: 'Hava durumuna bakmadığı için üşüdü — geçmiş pişmanlık → should have + V3.'
              }
            ],
            hint: 'Sırasıyla: tek seferlik başarı, yapılmış ama gereksiz eylem, ve geçmiş pişmanlık kalıplarını seç.',
            explanation:
              'İlk boşlukta bulutlara rağmen şafaktan önce yıldızları görmeyi başarmaları tek seferlik bir başarıdır (were able to). İkincisinde gereksiz yere fener taşınmıştır (needn\'t have packed). Üçüncüsünde ise soğukta üşüyünce duyulan pişmanlık (should have checked) anlatılır.'
          },
          {
            id: 'mv-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            sourceSentence: 'I am sure Kerem forgot his phone charger at home.',
            keyword: 'MUST',
            instructionTr: 'Anahtar kelimeyi kullanarak geçmiş hakkında güçlü çıkarım cümlesi kur.',
            targetPrefix: 'Kerem ',
            targetSuffix: ' his phone charger at home.',
            acceptedAnswers: ['must have forgotten', 'must\'ve forgotten'],
            hint: '"I am sure" + geçmiş fiil (forgot) → "must have + V3" kalıbına dönüşür.',
            explanation:
              'Geçmiş bir olaydan emin olduğumuzda "I am sure + V2" yapısı "must have + V3" olarak yeniden yazılır. "Forget" fiilinin 3. hali "forgotten" olur: "Kerem must have forgotten his phone charger at home."'
          },
          {
            id: 'mv-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-mustnt-contrast',
            sourceSentence: 'We printed thirty flyers, even though it was completely unnecessary because the event is online.',
            keyword: 'NEEDN\'T',
            instructionTr: 'Eylemin yapıldığını ama gereksiz olduğunu gösteren geçmiş kipi kullan.',
            targetPrefix: 'We ',
            targetSuffix: ' thirty flyers, because the event is online.',
            acceptedAnswers: ['needn\'t have printed', 'need not have printed'],
            hint: 'Yapılmış ama gereksiz eylem = "needn\'t have + V3".',
            explanation:
              '30 el ilanı basılmış ama etkinlik çevrimiçi olduğu için buna hiç gerek yokmuş. Bu anlamı tam karşılayan B2 kalıbı "needn\'t have + V3" yani "needn\'t have printed" olur.'
          },
          {
            id: 'mv-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            sourceSentence: 'It is impossible that Ela wrote all that Python code in just five minutes.',
            keyword: 'CAN\'T',
            instructionTr: 'Geçmişte bir şeyin imkânsız olduğunu ifade eden modal yapıyla cümleyi dönüştür.',
            targetPrefix: 'Ela ',
            targetSuffix: ' all that Python code in just five minutes.',
            acceptedAnswers: ['can\'t have written', 'cannot have written'],
            hint: '"It is impossible that" + geçmiş zaman → "can\'t have + V3" (write → written).',
            explanation:
              '"İmkânsız" anlamındaki geçmiş çıkarım "can\'t have + V3" ile kurulur. "Write" fiilinin 3. hali "written" olduğundan doğru cevap "can\'t have written" olur.'
          },
          {
            id: 'mv-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-formulas',
            instructionTr: 'Past modal fiil çekimindeki hatayı bul ve düzelt.',
            segments: [
              'The hallway is completely empty;',
              'all the debate club students',
              'must have went',
              'down to the auditorium already.'
            ],
            errorIndex: 2,
            correctionOptions: ['must have gone', 'must had gone', 'must be went'],
            correctFix: 'must have gone',
            hint: '"Must have" sonrasında fiilin 2. hali (went) mi yoksa 3. hali (gone) mi gelir?',
            explanation:
              'Tüm past modal yapılarında (must/might/can\'t/should + have) fiil mutlaka 3. halde (past participle) olmalıdır. "Go" fiilinin 3. hali "gone" olduğu için "must have gone" doğrudur.'
          },
          {
            id: 'mv-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-traps',
            instructionTr: 'Modal yapısındaki gereksiz kelime hatasını bul ve düzelt.',
            segments: [
              'Before entering the 3D printing studio,',
              'every student',
              'must to tie back',
              'long hair for safety.'
            ],
            errorIndex: 2,
            correctionOptions: ['must tie back', 'must tying back', 'musted tie back'],
            correctFix: 'must tie back',
            hint: '"Must" gibi saf modallardan sonra "to" eklenir mi?',
            explanation:
              '"Must" bir saf modal (pure modal) olduğu için ardından doğrudan yalın fiil (bare infinitive) alır; "to" eklenmez ("must tie back"). "To" sadece "have to" ve "ought to" kalıplarında bulunur.'
          },
          {
            id: 'mv-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-formulas',
            prompt: 'Listen to that electric bass echoing from Room 204 — the school rock band ___ for Friday\'s talent show!',
            options: ['must be rehearsing', 'must rehearse', 'must have rehearsed', 'can\'t be rehearsing'],
            correctAnswer: 'must be rehearsing',
            hint: 'Sesi TAM ŞU AN duyuyorsun! Devam eden bir eylem için hangi çıkarım formülü gerekir?',
            explanation:
              'Konuşma anında devam ettiği düşünülen bir eylem hakkında güçlü çıkarım yaparken "must be + V-ing" (Present Continuous Deduction) kullanılır. "Must be rehearsing" = "Kesin şu an prova yapıyorlar!"',
            vocabSpotlight: {
              word: 'rehearse',
              meaningTr: 'prova yapmak',
              example: 'The drama club rehearses twice a week before the spring play.'
            }
          },
          {
            id: 'mv-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'modal_verbs',
            ruleRef: 'mv-deduction-scale',
            prompt: 'Our basketball squad ___ the regional final easily, but we missed four free throws in the last minute.',
            options: ['could have won', 'must have won', 'needn\'t have won', 'shouldn\'t have won'],
            correctAnswer: 'could have won',
            hint: 'Kazanma imkânı vardı ama son dakikada kaçan atışlarla gerçekleşmedi.',
            explanation:
              'Geçmişte potansiyel olarak mümkün olan ancak gerçekleşmeyen bir sonucu anlatmak için "could have + V3" kullanılır ("kolayca kazanabilirdik ama kazanamadık").'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 11: QUESTIONS, TAGS & INDIRECT QUESTIONS
  // =========================================================================
  {
    topic: GrammarTopic.QuestionFormation,
    track: 'expression',
    order: 11,
    title: 'Questions, Tags & Indirect Questions',
    turkishTitle: 'Soru Yapıları ve Dolaylı Sorular',
    subtitle: 'Özne-nesne soruları, kuyruk soruları ve nazik dolaylı sorularda kelime sırasını çöz',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 15,
    iconName: 'HelpCircle',
    accentColor: '#a371f7',
    grammarCategory: 'word_order',
    summaryPoints: [
      'Özne sorularında (Who broke the lens?) özne zaten bilinmediği için "do/does/did" kullanılmaz; nesne sorularında (Who did you call?) yardımcı fiil zorunludur.',
      'Kuyruk sorularında (question tags) "I am → aren\'t I?", "Let\'s → shall we?" ve emir cümlelerinde "will you?" özel kuralları geçerlidir.',
      '"Nobody, nothing, never, hardly, rarely" gibi olumsuz anlamlı kelimeler cümleyi olumsuz saydırır ve POZİTİF kuyruk sorusu ister (Nobody saw it, did they?).',
      'Dolaylı sorularda (Could you tell me..., Do you know...) ikinci kısım düz cümle sırasıyla kurulur; asla devrik (inversion) yapılmaz ve "do/does/did" düşer.'
    ],
    keyVocabulary: [
      {
        word: 'inversion',
        meaningTr: 'devrik yapı (yardımcı fiilin özneden önce gelmesi)',
        partOfSpeech: 'noun',
        example: 'Standard direct questions use inversion, while indirect questions keep normal word order.'
      },
      {
        word: 'embedded',
        meaningTr: 'iç içe geçmiş, cümle içine gömülü',
        partOfSpeech: 'adjective',
        example: 'An embedded question sits inside a polite frame like "Do you know..." or "I wonder..."'
      },
      {
        word: 'hardly',
        meaningTr: 'neredeyse hiç',
        partOfSpeech: 'adverb',
        example: 'He hardly ever misses a coding club session, does he?'
      },
      {
        word: 'belong to',
        meaningTr: '-e ait olmak',
        partOfSpeech: 'phrasal verb',
        example: 'Who does this signed skateboard belong to?'
      },
      {
        word: 'planetarium',
        meaningTr: 'gözlemevi / gökyüzü kubbesi',
        partOfSpeech: 'noun',
        example: 'Could you tell me where the planetarium entrance is?'
      },
      {
        word: 'vintage',
        meaningTr: 'eski dönem, klasik, retro',
        partOfSpeech: 'adjective',
        example: 'Do you know where Lara bought that vintage film camera?'
      },
      {
        word: 'rehearsal',
        meaningTr: 'prova',
        partOfSpeech: 'noun',
        example: 'Let\'s grab a quick snack before band rehearsal, shall we?'
      },
      {
        word: 'skip',
        meaningTr: 'atlamak, katılmamak, ekmek',
        partOfSpeech: 'verb',
        example: 'Kerem rarely skips basketball practice, does he?'
      }
    ],
    modules: [
      {
        id: 'qf-formulas',
        kind: 'formulas',
        title: '4 Temel Soru Mimarisi',
        subtitle: 'Doğrudan, özne ve dolaylı sorularda kelime sırasını yan yana gör',
        groups: [
          {
            name: 'Object Question (QuASM Kuralı)',
            badge: 'Standart',
            positive: 'Question word + Auxiliary + Subject + Main Verb',
            negative: 'Why didn\'t you join the robotics stream?',
            question: 'What did you build in the maker lab?',
            note: 'Cevap nesne olduğu için yardımcı fiil (do/does/did/have/will) mutlaka özneden önce gelir.'
          },
          {
            name: 'Subject Question (Özne Sorusu)',
            badge: 'Yardımcı Fiil Yok!',
            positive: 'Who / What / Which (+ noun) + Verb (düz cümle sırası!)',
            negative: 'Who didn\'t sign the camping checklist?',
            question: 'Who designed the poster for our school film night?',
            note: 'Olumlu özne sorularında "do/does/did" KULLANILMAZ; fiil doğrudan çekimlenir.'
          },
          {
            name: 'Indirect Wh- Question (Dolaylı Wh-)',
            badge: 'Devrik Değil!',
            positive: 'Polite Frame + Wh- word + Subject + Verb',
            negative: 'I don\'t know where the spare controller went.',
            question: 'Could you tell me where the physics lab is?',
            note: 'Soru tonu baştaki "Could you tell me" kısmında biter; devamı tamamen düz cümle sırasıdır.'
          },
          {
            name: 'Indirect Yes/No Question (if / whether)',
            badge: 'Evet/Hayır',
            positive: 'Polite Frame + if / whether + Subject + Verb',
            negative: 'I\'m not sure whether the concert has started yet.',
            question: 'Do you know if she finished the animation project?',
            note: 'Wh- kelimesi olmayan soruları bağlamak için mutlaka "if" veya "whether" kullanılır.'
          }
        ]
      },
      {
        id: 'qf-subject-object',
        kind: 'contrast-table',
        title: 'Özne Sorusu vs Nesne Sorusu & Dolaylı Sıra',
        subtitle: 'Aynı soru kelimesiyle iki bambaşka anlam ve kelime sırası',
        leftHeader: 'Özne Sorusu / Dolaylı Sıra',
        rightHeader: 'Nesne Sorusu / Doğrudan Sıra',
        rows: [
          {
            aspect: 'Who ile kişi sorma',
            leftText: 'Özne sorusu (İşi yapan kim?) → did YOK',
            leftExample: 'Who texted Ece? (Ece\'ye kim mesaj attı?)',
            rightText: 'Nesne sorusu (Ece kime attı?) → did VAR',
            rightExample: 'Who did Ece text? (Ece kime mesaj attı?)'
          },
          {
            aspect: 'What ile olay sorma',
            leftText: 'Özne sorusu (Ne oldu / ne yaptı?)',
            leftExample: 'What caused the server crash?',
            rightText: 'Nesne sorusu (Sen ne yaptın?)',
            rightExample: 'What did you change in the server settings?'
          },
          {
            aspect: 'Which ile seçim',
            leftText: 'Özne sorusu (Hangi takım kazandı?)',
            leftExample: 'Which school won the regional debate trophy?',
            rightText: 'Nesne sorusu (Hangi takımı destekledin?)',
            rightExample: 'Which school did you cheer for?'
          },
          {
            aspect: 'Doğrudan vs Dolaylı',
            leftText: 'Dolaylı soru → Özne + Fiil (düz sıra)',
            leftExample: 'Could you tell me what time the train leaves?',
            rightText: 'Doğrudan soru → Yardımcı fiil + Özne',
            rightExample: 'What time does the train leave?'
          }
        ],
        takeaway:
          'Soru kelimesi işi YAPAN kişiyi/şeyi soruyorsa "do/does/did" ekleme. Dolaylı bir kalıpla (Could you tell me / Do you know / I wonder) başlıyorsan da devrik yapıdan vazgeçip düz sıraya dön!'
      },
      {
        id: 'qf-tags-grid',
        kind: 'pattern-grid',
        title: 'Question Tags (Kuyruk Soruları) Haritası',
        subtitle: 'Olumlu → olumsuz, olumsuz → olumlu kuralı ve sınavların favori istisnaları',
        groups: [
          {
            badge: 'TEMEL DENGE',
            title: 'Standart Kuyruk Soruları',
            logic: 'Ana cümle olumluysa kuyruk olumsuz, ana cümle olumsuzsa kuyruk olumlu olur. Yardımcı fiil aynen taşınır.',
            items: [
              {
                pattern: 'You\'ve played Portal 2, haven\'t you?',
                meaningTr: 'have/has/can/will/be aynen kuyruğa geçer',
                example: 'She can edit videos really fast, can\'t she?'
              },
              {
                pattern: 'He loves sci-fi comics, doesn\'t he?',
                meaningTr: 'Yardımcı fiil yoksa Present/Past Simple → do/does/did',
                example: 'They went camping near Kaş, didn\'t they?'
              }
            ]
          },
          {
            badge: 'ÖZEL İSTİSNALAR',
            title: 'Kural Dışı Altın Kalıplar',
            logic: 'Bu üç kalıp kurala uymaz, sınavlarda doğrudan test edilir.',
            items: [
              {
                pattern: 'I am ..., aren\'t I?',
                meaningTr: '"amn\'t I" diye bir şey YOK; daima "aren\'t I?"',
                example: 'I\'m on the quiz team this year, aren\'t I?'
              },
              {
                pattern: 'Let\'s ..., shall we?',
                meaningTr: 'Öneri cümleleri her zaman "shall we?" alır',
                example: 'Let\'s test the drone on the football field, shall we?'
              },
              {
                pattern: 'Imperative ..., will you?',
                meaningTr: 'Olumlu veya olumsuz emir cümleleri "will you?" alır',
                example: 'Don\'t forget to save the code, will you?'
              }
            ]
          },
          {
            badge: 'GİZLİ OLUMSUZLAR',
            title: 'Negative Words → Pozitif Kuyruk!',
            logic: 'Cümlede "not" olmasa bile anlamı olumsuz yapan kelimeler POZİTİF kuyruk ister.',
            items: [
              {
                pattern: 'nobody / no one / nothing → POZİTİF tag',
                meaningTr: 'Nobody/Everyone → they; Nothing/Everything → it',
                example: 'Nobody noticed the typo on the poster, did they?'
              },
              {
                pattern: 'never / hardly / rarely / seldom → POZİTİF tag',
                meaningTr: 'Neredeyse hiç anlamı cümleyi olumsuz yapar',
                example: 'She hardly ever listens to pop music, does she?'
              },
              {
                pattern: 'There is / There were → isn\'t there / weren\'t there',
                meaningTr: '"There" özne gibi kuyrukta aynen kalır',
                example: 'There\'s a new skatepark by the coast, isn\'t there?'
              }
            ]
          }
        ]
      },
      {
        id: 'qf-indirect-preps',
        kind: 'usage-cards',
        title: 'Nazik Sorular, İfade Cümleleri ve Sonda Edat',
        subtitle: 'Doğal İngilizcede soru cümlelerini kibar ve akıcı kılan iki ince detay',
        cards: [
          {
            heading: 'Prepositions at the End (Sonda Kalan Edatlar)',
            logic:
              'Türkçede "Neye bakıyorsun?" derken edat başa gelir; ama modern ve doğal İngilizcede edat (at, to, for, about, with, from) sorunun EN SONUNDA kalır.',
            formula: 'Wh- word + aux + subject + verb + PREPOSITION?',
            signalWords: ['look at', 'talk to', 'listen to', 'wait for', 'belong to', 'worry about'],
            examples: [
              {
                en: 'Which podcast are you listening to right now?',
                highlight: 'listening to',
                tr: 'Şu an hangi podcast\'i dinliyorsun?'
              },
              {
                en: 'Who does this awesome vinyl record belong to?',
                highlight: 'belong to',
                tr: 'Bu harika plak kime ait?'
              }
            ]
          },
          {
            heading: 'Embedded Statements (Nokta ile Biten Dolaylı Sorular)',
            logic:
              'Eğer cümle "Could you tell me..." gibi bir soruyla değil de "I wonder...", "I\'d like to know...", "I have no idea..." gibi düz bir cümleyle başlıyorsa, sonuna soru işareti değil NOKTA (.) konur ve iç kısım yine düz sırada olur.',
            formula: 'I wonder / I\'d like to know + wh-/if + Subject + Verb.',
            signalWords: ['I wonder', 'I have no idea', 'I can\'t remember', 'I\'d like to know'],
            examples: [
              {
                en: 'I wonder how long the battery on this new headset lasts.',
                highlight: 'how long the battery on this new headset lasts',
                tr: 'Bu yeni kulaklığın pilinin ne kadar dayandığını merak ediyorum.'
              },
              {
                en: 'I have no idea whether the biology quiz covers chapter five.',
                highlight: 'whether the biology quiz covers',
                tr: 'Biyoloji sınavının beşinci bölümü kapsayıp kapsamadığına dair hiçbir fikrim yok.'
              }
            ]
          }
        ]
      },
      {
        id: 'qf-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünmekten Doğan 5 Soru Tuzağı',
        subtitle: 'Konuşma ve yazmada en sık yapılan kelime sırası ve kuyruk hataları',
        traps: [
          {
            wrong: 'Could you tell me where is the school library?',
            right: 'Could you tell me where the school library is?',
            whyTr: 'Dolaylı sorularda "where"den sonra devrik yapı (is the library) kullanılmaz; düz sıra (the library is) gerekir.'
          },
          {
            wrong: 'Who did break the glass in the greenhouse?',
            right: 'Who broke the glass in the greenhouse?',
            whyTr: 'Camı kıran KİM diye özneyi soruyoruz; olumlu özne sorularında "did" yardımcı fiili kullanılmaz.'
          },
          {
            wrong: 'I\'m in charge of the music playlist, amn\'t I?',
            right: 'I\'m in charge of the music playlist, aren\'t I?',
            whyTr: 'İngilizcede "I am" ifadesinin olumsuz kuyruk sorusu istisnai olarak daima "aren\'t I?" şeklindedir.'
          },
          {
            wrong: 'Nobody knew the secret password, didn\'t they?',
            right: 'Nobody knew the secret password, did they?',
            whyTr: '"Nobody" cümleyi zaten olumsuz yapar; bu yüzden kuyruk sorusu pozitif ("did they?") olmak zorundadır.'
          },
          {
            wrong: 'Do you know did Mert join the chess tournament?',
            right: 'Do you know if Mert joined the chess tournament?',
            whyTr: 'Evet/Hayır sorusunu dolaylı yaparken "did" atılır, yerine bağlaç olarak "if / whether" gelir ve fiil geçmişe (joined) çekilir.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'qf-qc-1',
        prompt: '___ invented the first programmable computer algorithm?',
        options: ['Who did invent', 'Who invented', 'Who was invent'],
        correctIndex: 1,
        explanationTr:
          'Özne sorusu ("Kim icat etti?") olduğu için yardımcı fiil "did" kullanılmaz; doğrudan "Who invented" yazılır.'
      },
      {
        id: 'qf-qc-2',
        prompt: 'Defne hardly ever drinks fizzy soda, ___?',
        options: ['doesn\'t she', 'does she', 'isn\'t she'],
        correctIndex: 1,
        explanationTr:
          '"Hardly ever" (neredeyse hiç) olumsuz anlam taşır; bu yüzden kuyruk sorusu POZİTİF ("does she?") olur.'
      },
      {
        id: 'qf-qc-3',
        prompt: 'Could you tell me ___?',
        options: ['where is the nearest bike rack', 'where the nearest bike rack is', 'where does the bike rack be'],
        correctIndex: 1,
        explanationTr:
          'Dolaylı soruda (Could you tell me...) ikinci kısım düz cümle sırasıyla kurulur: özne (the nearest bike rack) + fiil (is).'
      }
    ],
    quizzes: [
      // TIER 1 (7 MCQ + 2 CONTRAST = 9)
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Özne/nesne soruları, temel kuyruk soruları ve dolaylı sıra kuralları',
        cefr: 'B1',
        exercises: [
          {
            id: 'qf-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-subject-object',
            prompt: '___ left this giant telescope lens right on the edge of the desk?',
            options: ['Who', 'Who did', 'Whom did', 'Which did'],
            correctAnswer: 'Who',
            hint: 'Merceği masanın kenarında bırakan KİM? İşi yapan özneyi soruyoruz.',
            explanation:
              'Özne sorularında "did" kullanılmaz; soru kelimesinden hemen sonra çekimli fiil ("left") gelir. "Who left...?" doğrudan "Kim bıraktı?" anlamını verir.'
          },
          {
            id: 'qf-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-subject-object',
            prompt: 'Who ___ to your backyard movie marathon this Saturday?',
            options: ['you invited', 'did you invite', 'invited you did', 'were you invite'],
            correctAnswer: 'did you invite',
            hint: 'Burada davet eden kişi belli ("you"); kimi davet ettiğini (nesneyi) soruyoruz.',
            explanation:
              'Özne ("you") cümlede zaten yer aldığı için bu bir nesne sorusudur. Past Simple nesne sorularında QuASM sırası (did + you + invite) zorunludur.'
          },
          {
            id: 'qf-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-indirect-preps',
            prompt: 'What kind of fossil are you looking ___ under the microscope?',
            options: ['at', 'to', 'on', 'over'],
            correctAnswer: 'at',
            hint: '"Bir şeye bakmak" fiili İngilizcede hangi edatla kullanılır ve soruda nereye yerleşir?',
            explanation:
              '"Look at" (bakmak) fiilinin edatı soru cümlelerinde cümlenin sonunda bırakılır: "What kind of fossil are you looking at?"',
            vocabSpotlight: {
              word: 'fossil',
              meaningTr: 'fosil, taşlaşmış kalıntı',
              example: 'Our biology class examined a 100-million-year-old fern fossil.'
            }
          },
          {
            id: 'qf-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            prompt: 'You\'ve already watched the new Spider-Verse animated film, ___?',
            options: ['didn\'t you', 'haven\'t you', 'aren\'t you', 'don\'t you'],
            correctAnswer: 'haven\'t you',
            hint: 'Cümledeki "\'ve" kısaltması hangi yardımcı fiildir? Onu olumsuza çevir.',
            explanation:
              'Ana cümle Present Perfect ("You have watched") ile kurulduğu için kuyruk sorusu aynı yardımcı fiilin olumsuzuyla yapılır: "haven\'t you?"'
          },
          {
            id: 'qf-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            prompt: 'I\'m in the right robotics classroom for the 3D design session, ___?',
            options: ['amn\'t I', 'aren\'t I', 'don\'t I', 'isn\'t I'],
            correctAnswer: 'aren\'t I',
            hint: '"I am" ifadesinin özel ve kural dışı kuyruk sorusunu hatırla!',
            explanation:
              'İngilizcede "amn\'t I?" kullanılmaz. Olumlu "I am..." cümlelerinin kuyruk sorusu istisnai olarak her zaman "aren\'t I?" şeklinde kurulur.'
          },
          {
            id: 'qf-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            prompt: 'Let\'s grab a cold lemonade before choir rehearsal starts, ___?',
            options: ['don\'t we', 'will we', 'shall we', 'aren\'t we'],
            correctAnswer: 'shall we',
            hint: '"Let\'s..." ile başlayan öneri cümleleri her zaman tek bir özel kuyruk alır.',
            explanation:
              '"Let\'s + V1" kalıbıyla yapılan tüm öneri cümlelerinin standart kuyruk sorusu daima "shall we?" olur.',
            vocabSpotlight: {
              word: 'choir',
              meaningTr: 'koro',
              example: 'Our school choir performed an acoustic song at the spring concert.'
            }
          },
          {
            id: 'qf-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-formulas',
            prompt: 'Excuse me, could you tell me where ___?',
            options: [
              'is the physics lab',
              'the physics lab is',
              'does the physics lab be',
              'is located the physics lab'
            ],
            correctAnswer: 'the physics lab is',
            hint: '"Could you tell me..." ile başlayan dolaylı soruda özne mi önce gelir fiil mi?',
            explanation:
              'Dolaylı sorularda "where" bağlacından sonra devrik soru sırası kullanılmaz; normal düz cümle sırası (özne: "the physics lab" + fiil: "is") uygulanır.'
          },
          {
            id: 'qf-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-subject-object',
            questionTr: 'Aşağıdaki iki sorunun anlam farkı hangisinde doğru açıklanmıştır?',
            pair: {
              a: 'Who called Ece after the chess match?',
              b: 'Who did Ece call after the chess match?'
            },
            options: [
              'A: Ece\'yi kimin aradığını sorar. B: Ece\'nin kimi aradığını sorar.',
              'A: Ece\'nin kimi aradığını sorar. B: Ece\'yi kimin aradığını sorar.',
              'İki soru aynı anlamdadır, sadece B daha resmi bir yapıdır.'
            ],
            correctAnswer: 'A: Ece\'yi kimin aradığını sorar. B: Ece\'nin kimi aradığını sorar.',
            hint: 'Yardımcı fiil ("did") yoksa "Who" arayan kişidir; "did Ece" varsa arayan kişi Ece\'dir.',
            explanation:
              'A bir özne sorusudur: "Who" aramayı yapan kişiyi sorar (X called Ece). B ise bir nesne sorusudur: "Ece" öznedir ve Ece\'nin kimi aradığı sorulur (Ece called X).'
          },
          {
            id: 'qf-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'word_order',
            ruleRef: 'qf-formulas',
            questionTr: 'Bir yabancıya yol sorarken A ve B cümleleri arasındaki ton ve yapı farkı nedir?',
            pair: {
              a: 'Where does the campus shuttle stop?',
              b: 'Could you tell me where the campus shuttle stops?'
            },
            options: [
              'A doğrudan ve devrik bir sorudur; B daha kibar bir dolaylı sorudur ve "does" kalkıp fiil "-s" almıştır.',
              'A daha kibardır; B ise gramer olarak hatalıdır çünkü "does" eksik bırakılmıştır.',
              'İkisi de dolaylı sorudur, sadece B geçmiş zamanı sorar.'
            ],
            correctAnswer:
              'A doğrudan ve devrik bir sorudur; B daha kibar bir dolaylı sorudur ve "does" kalkıp fiil "-s" almıştır.',
            hint: 'Dolaylı soruya çevirirken "does" yardımcı fiiline ve ana fiile ne olduğuna dikkat et.',
            explanation:
              'Dolaylı soruda (B) yardımcı fiil "does" ortadan kalkar ve cümle düz sıraya geçtiği için tekil özneyle fiile "-s" takısı ("stops") geri döner; ayrıca ton çok daha nazik olur.'
          }
        ]
      },
      // TIER 2 (3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9)
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Gizli olumsuz kuyruklar, çoğul zamirler ve dolaylı soru tuzaklarını yakala',
        cefr: 'B2',
        exercises: [
          {
            id: 'qf-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-traps',
            instructionTr: 'Dolaylı sorudaki kelime sırası hatasını bul ve düzelt.',
            segments: [
              'Do you know',
              'what time',
              'does the outdoor concert start',
              'at the park tonight?'
            ],
            errorIndex: 2,
            correctionOptions: [
              'the outdoor concert starts',
              'is the outdoor concert start',
              'did the outdoor concert start'
            ],
            correctFix: 'the outdoor concert starts',
            hint: '"Do you know..." ile başlayan dolaylı soruda "does" kullanılır mı?',
            explanation:
              'Dolaylı sorularda devrik yapı ve "do/does/did" yardımcı fiili kullanılmaz. "Does" kaldırılır ve tekil özne ("the outdoor concert") yüzünden fiile "-s" eklenir: "the outdoor concert starts".'
          },
          {
            id: 'qf-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-subject-object',
            instructionTr: 'Özne sorusundaki gereksiz yardımcı fiil hatasını yakala.',
            segments: [
              'Which player',
              'did score',
              'that unbelievable three-pointer',
              'in the final second?'
            ],
            errorIndex: 1,
            correctionOptions: ['scored', 'was score', 'did scored'],
            correctFix: 'scored',
            hint: 'Basketi atan oyuncuyu (özneyi) soruyoruz — olumlu özne sorusunda "did" gerekir mi?',
            explanation:
              '"Which player" cümlenin öznesidir (işi yapan kişi). Olumlu özne sorularında "did" kullanılmaz; ana fiil doğrudan Past Simple ("scored") olarak çekimlenir.',
            vocabSpotlight: {
              word: 'three-pointer',
              meaningTr: 'üç sayılık basket / üçlük',
              example: 'She sank a clutch three-pointer right as the buzzer sounded.'
            }
          },
          {
            id: 'qf-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-traps',
            instructionTr: 'Gizli olumsuz kelime ("Nobody") ile yapılan kuyruk sorusu hatasını düzelt.',
            segments: [
              'Nobody spotted',
              'the tiny syntax bug',
              'in our Python script,',
              'didn\'t they?'
            ],
            errorIndex: 3,
            correctionOptions: ['did they?', 'didn\'t he?', 'wasn\'t it?'],
            correctFix: 'did they?',
            hint: '"Nobody" cümleyi zaten olumsuz yapıyor; kuyruk pozitif mi negatif mi olmalı?',
            explanation:
              '"Nobody" kelimesi olumsuz anlam taşıdığı için ana cümle olumsuz kabul edilir ve kuyruk sorusu POZİTİF olur. Ayrıca "nobody" kuyrukta daima çoğul zamir ("they") ile karşılanır: "did they?"',
            vocabSpotlight: {
              word: 'spot',
              meaningTr: 'fark etmek, gözüne çarpmak',
              example: 'She spotted a tiny typo on the poster right before printing it.'
            }
          },
          {
            id: 'qf-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-subject-object',
            questionTr: '"What" ile başlayan bu iki sorunun yapısal ve anlamsal farkı nedir?',
            pair: {
              a: 'What made the science model vibrate so loudly?',
              b: 'What did you make for the design showcase?'
            },
            options: [
              'A bir özne sorusudur (titreşime sebep olan şey nedir?); B bir nesne sorusudur (sen ne yaptın?).',
              'A bir nesne sorusudur; B ise özne sorusudur.',
              'Her ikisi de aynı dilbilgisi yapısındadır, sadece A\'da "did" unutulmuştur.'
            ],
            correctAnswer:
              'A bir özne sorusudur (titreşime sebep olan şey nedir?); B bir nesne sorusudur (sen ne yaptın?).',
            hint: 'A\'da titreşime sebep olan şey belirsiz (özne), B\'de ise işi yapan "you" belli.',
            explanation:
              'A cümlesinde "What" doğrudan özne konumundadır (X made the model vibrate), bu yüzden "did" gelmez. B cümlesinde özne "you" olduğu için "did" ile nesne sorusu kurulur.'
          },
          {
            id: 'qf-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            questionTr: 'Bu iki kuyruk sorusu arasındaki fark nasıl açıklanır?',
            pair: {
              a: 'Pass me the guitar capo, will you?',
              b: 'Let\'s tune the guitars first, shall we?'
            },
            options: [
              'A karşıdakinden bir şey isteyen emir/rica cümlesidir (will you?); B konuşmacının da dahil olduğu bir öneridir (shall we?).',
              'A sadece resmi ortamlarda kullanılır; B ise sadece olumsuz cümlelerle kurulur.',
              'Her iki cümlede de "will you?" ve "shall we?" birbirinin yerine geçebilir.'
            ],
            correctAnswer:
              'A karşıdakinden bir şey isteyen emir/rica cümlesidir (will you?); B konuşmacının da dahil olduğu bir öneridir (shall we?).',
            hint: 'Emir cümlesi (Pass me...) ile "Let\'s..." öneri kalıbının sabit kuyruklarını karşılaştır.',
            explanation:
              'Emir cümlelerini kibar bir ricaya dönüştürmek için "will you?" (bazen "won\'t you?") eklenir. "Let\'s" ile yapılan ortak önerilerde ise her zaman "shall we?" kullanılır.'
          },
          {
            id: 'qf-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            prompt: 'Kerem hardly ever skips archery training, ___?',
            options: ['doesn\'t he', 'does he', 'is he', 'didn\'t he'],
            correctAnswer: 'does he',
            hint: '"Hardly ever" (neredeyse hiç) ifadesi cümleye olumsuz anlam katar!',
            explanation:
              '"Hardly, rarely, seldom, never" gibi zarflar cümleyi olumsuz saydırır. Bu nedenle kuyruk sorusu pozitif olmak zorundadır; Present Simple tekil özne için "does he?" seçilir.'
          },
          {
            id: 'qf-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            prompt: 'Everyone enjoyed the mystery escape room last weekend, ___?',
            options: ['didn\'t he', 'didn\'t they', 'did they', 'wasn\'t it'],
            correctAnswer: 'didn\'t they',
            hint: '"Everyone / somebody / nobody" özneleri kuyruk sorusunda hangi zamire dönüşür?',
            explanation:
              'Ana cümlede "everyone" tekil gibi görünse de kuyruk sorusunda cinsiyet belirtmeyen çoğul zamir "they" kullanılır. Olumlu Past Simple cümle olduğu için cevap "didn\'t they?" olur.',
            vocabSpotlight: {
              word: 'escape room',
              meaningTr: 'kaçış odası oyunu',
              example: 'We solved the final puzzle in the escape room with two minutes to spare.'
            }
          },
          {
            id: 'qf-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-formulas',
            prompt: 'Do you have any idea ___ the biology club is going to the botanical garden tomorrow?',
            options: ['that', 'if', 'does', 'what'],
            correctAnswer: 'if',
            hint: 'Bu bir Evet/Hayır sorusu ("Gidiyor mu?"). Dolaylı hale getirirken hangi bağlaç gerekir?',
            explanation:
              'Wh- kelimesi içermeyen Evet/Hayır soruları dolaylı soruya çevrilirken "if" veya "whether" bağlacı kullanılır ("...gidip gitmediğine dair bir fikrin var mı?").'
          },
          {
            id: 'qf-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-indirect-preps',
            prompt: 'Which indie band were you talking ___ during lunch break?',
            options: ['for', 'about', 'at', 'with'],
            correctAnswer: 'about',
            hint: 'Bir grup HAKKINDA konuşmak → "talk ___".',
            explanation:
              'Bir konu veya kişi hakkında konuşmak "talk about" ile ifade edilir. Soru yaparken "about" edatı doğal olarak cümlenin sonunda kalır.'
          }
        ]
      },
      // TIER 3 (2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9)
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Diyaloglarda dolaylı sorular üret ve ileri düzey kuyruk/sıra hatalarını ayıkla',
        cefr: 'B2',
        exercises: [
          {
            id: 'qf-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-formulas',
            titleTr: 'Bilim Müzesinde Nazik Sorular',
            passageParts: [
              'At the city science museum, our school group got separated near the dinosaur hall. I walked up to the guide and asked politely, "Excuse me, could you tell me ',
              '?" She smiled and pointed upstairs. Then I asked, "Do you also know ',
              ' yet, or do we still have time to grab tickets?" Finally, I wondered ',
              ' so we wouldn\'t miss our bus back to school.'
            ],
            blanks: [
              {
                id: 1,
                options: [
                  'where is the planetarium',
                  'where the planetarium is',
                  'where does the planetarium be'
                ],
                correctAnswer: 'where the planetarium is',
                noteTr: '"Could you tell me" sonrası devrik yapı yok; özne + fiil (where the planetarium is).'
              },
              {
                id: 2,
                options: [
                  'has the 3D space show started',
                  'if the 3D space show has started',
                  'did the 3D space show start'
                ],
                correctAnswer: 'if the 3D space show has started',
                noteTr: 'Evet/Hayır sorusu dolaylı olunca "if" + düz sıra (özne + has started) gerekir.'
              },
              {
                id: 3,
                options: [
                  'what time does the museum close',
                  'what time the museum closed',
                  'what time did the museum close'
                ],
                correctAnswer: 'what time the museum closed',
                noteTr: '"I wondered" geçmiş zamanla kurulduğu ve dolaylı olduğu için "did" yok, düz sıra var.'
              }
            ],
            hint: 'Üç boşluğun tamamı dolaylı soru/ifade içinde — hiçbirinde devrik soru sırası olmamalı!',
            explanation:
              'Dolaylı sorularda (Could you tell me / Do you know / I wondered) tüm iç cümleler düz özne-fiil sırasını korur. İkinci boşluk Evet/Hayır sorusu olduğu için "if" alır; üçüncüsü de "wondered" geçmiş zamanıyla uyumlu düz sırada ("what time the museum closed") gelir.'
          },
          {
            id: 'qf-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            titleTr: 'Kutu Oyunu Gecesi Sonrası Dedektiflik',
            passageParts: [
              'After our Friday board-game night, the golden token went missing from the box. "',
              ' the golden token?" Deniz asked, laughing. "Nobody left the table during the final round, ',
              '?" Everything was right there on the coffee table five minutes ago, ',
              '? Let\'s check under the sofa cushions before blaming anyone!'
            ],
            blanks: [
              {
                id: 1,
                options: ['Who did hide', 'Who hid', 'Who was hide'],
                correctAnswer: 'Who hid',
                noteTr: 'Özne sorusu ("Kim sakladı?") olduğu için "did" eklenmez → Who hid.'
              },
              {
                id: 2,
                options: ['did they', 'didn\'t they', 'did he'],
                correctAnswer: 'did they',
                noteTr: '"Nobody" olumsuz + çoğul zamir ("they") ister → pozitif tag: did they?'
              },
              {
                id: 3,
                options: ['weren\'t they', 'wasn\'t it', 'didn\'t it'],
                correctAnswer: 'wasn\'t it',
                noteTr: '"Everything" kuyruk sorusunda "it" olur ve "was" fiili "wasn\'t it?" olarak döner.'
              }
            ],
            hint: 'Sırasıyla özne sorusu (did yok), "nobody" kuralı ve "everything → it" kuralına dikkat et.',
            explanation:
              'İlk boşluk özne sorusudur (Who hid). İkinci boşlukta "nobody" cümleyi olumsuz yaptığı için pozitif ve çoğul "did they?" kullanılır. Üçüncüde ise "everything" tekil cansız varlık gibi "it" ile karşılanır ("wasn\'t it?").',
            vocabSpotlight: {
              word: 'token',
              meaningTr: 'oyun taşı / piyon / jeton',
              example: 'Each player picks a metal token before starting the board game.'
            }
          },
          {
            id: 'qf-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-formulas',
            sourceSentence: 'Where did Lara buy that vintage film camera?',
            keyword: 'KNOW',
            instructionTr: 'Doğrudan soruyu "Do you know" ile başlayan nazik bir dolaylı soruya çevir.',
            targetPrefix: 'Do you know ',
            targetSuffix: ' that vintage film camera?',
            acceptedAnswers: ['where Lara bought'],
            hint: '"Did" yardımcı fiilini at ve "buy" fiilini Past Simple haline (bought) getir!',
            explanation:
              'Past Simple doğrudan sorusu dolaylı hale getirilirken "did" kalkar, özne ("Lara") öne geçer ve fiil 2. hale ("bought") döner: "Do you know where Lara bought that vintage film camera?"'
          },
          {
            id: 'qf-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-formulas',
            sourceSentence: 'Did the coach cancel Friday\'s track practice?',
            keyword: 'IF',
            instructionTr: 'Evet/Hayır sorusunu "Could you tell me" kullanarak dolaylı soruya dönüştür.',
            targetPrefix: 'Could you tell me ',
            targetSuffix: ' Friday\'s track practice?',
            acceptedAnswers: ['if the coach cancelled', 'if the coach canceled'],
            hint: 'Evet/Hayır sorusunda "if" ekle, "did"i at ve "cancel" fiilini geçmiş zamana çek.',
            explanation:
              'Dolaylı Evet/Hayır sorusunda başa "if" konur, "did" düşer ve düz cümle sırasıyla fiil geçmiş zamana alınır: "Could you tell me if the coach cancelled Friday\'s track practice?"'
          },
          {
            id: 'qf-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-indirect-preps',
            sourceSentence: 'How long does the ferry to the island take?',
            keyword: 'WONDER',
            instructionTr: '"I wonder" kalıbıyla nokta ile biten dolaylı bir ifade oluştur.',
            targetPrefix: 'I wonder ',
            targetSuffix: '.',
            acceptedAnswers: ['how long the ferry to the island takes'],
            hint: '"Does" kalktığı için "take" fiiline 3. tekil şahıs "-s" eklemeyi unutma!',
            explanation:
              '"I wonder" bir dolaylı yapı açar; "does" atılır, özne ("the ferry to the island") fiilden önce gelir ve Present Simple tekil özne nedeniyle "takes" kullanılır.'
          },
          {
            id: 'qf-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-traps',
            instructionTr: 'Kuyruk sorusundaki istisna hatasını bul ve düzelt.',
            segments: [
              'I\'m still on the',
              'school robotics roster',
              'for the April finals,',
              'amn\'t I?'
            ],
            errorIndex: 3,
            correctionOptions: ['aren\'t I?', 'am I not?', 'don\'t I?'],
            correctFix: 'aren\'t I?',
            hint: '"I am" ifadesi için günlük ve standart İngilizcede kullanılan istisnai kuyruk hangisi?',
            explanation:
              'Standart İngilizcede "amn\'t I?" yoktur; olumlu "I am" cümlelerinin soru kuyruğu daima "aren\'t I?" olarak yazılır ve söylenir.',
            vocabSpotlight: {
              word: 'roster',
              meaningTr: 'takım listesi, kadro',
              example: 'The coach posted the new volleyball roster on the gym bulletin board.'
            }
          },
          {
            id: 'qf-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-traps',
            instructionTr: 'Dolaylı Evet/Hayır sorusundaki gereksiz yardımcı fiil hatasını düzelt.',
            segments: [
              'Can you remember',
              'if did we lock',
              'the bicycle rack',
              'before heading inside?'
            ],
            errorIndex: 1,
            correctionOptions: ['if we locked', 'did we lock', 'if we did locked'],
            correctFix: 'if we locked',
            hint: '"If" bağlacından sonra soru sırası ("did we") değil, düz cümle sırası ("we locked") gelir.',
            explanation:
              'Dolaylı soruda "if" geldikten sonra "did" ile devrik yapı kurulamaz. "Did" kaldırılır ve fiil doğrudan geçmiş zamana çekilir: "Can you remember if we locked..."'
          },
          {
            id: 'qf-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            prompt: 'Nothing in that haunted horror game scared you at all, ___?',
            options: ['didn\'t it', 'did it', 'did they', 'was it'],
            correctAnswer: 'did it',
            hint: '"Nothing" hem olumsuz anlam taşır hem de cansız tekil ("it") sayılır!',
            explanation:
              '"Nothing" cümleyi olumsuz yaptığı için kuyruk sorusu pozitif olur ("did"). Ayrıca "nothing/everything" kuyrukta "they" değil "it" zamiriyle karşılanır: "did it?"',
            vocabSpotlight: {
              word: 'haunted',
              meaningTr: 'perili, ürkütücü',
              example: 'The mystery novel is set inside a haunted lighthouse.'
            }
          },
          {
            id: 'qf-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'word_order',
            ruleRef: 'qf-tags-grid',
            prompt: 'Don\'t forget to charge your wireless headphones before the bus ride, ___?',
            options: ['won\'t you', 'do you', 'will you', 'shall we'],
            correctAnswer: 'will you',
            hint: 'Olumsuz emir cümleleri ("Don\'t...") her zaman tek bir pozitif kuyruk sorusu alır.',
            explanation:
              'Olumsuz emir cümlelerinden ("Don\'t + V1") sonra daima pozitif "will you?" kuyruk sorusu kullanılır.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 12: PHRASAL VERBS I — PARTICLE LOGIC & CORE (HIGH PRIORITY)
  // =========================================================================
  {
    topic: GrammarTopic.PhrasalVerbsCore,
    track: 'expression',
    order: 12,
    title: 'Phrasal Verbs I: Particle Logic & Core',
    turkishTitle: 'Temel Phrasal Verb Mantığı',
    subtitle: 'Ezber yerine edat (UP, OFF, OUT, DOWN) mantığını çöz ve zamir kuralında hata yapma',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 20,
    iconName: 'Layers',
    accentColor: '#a371f7',
    grammarCategory: 'phrasal_verbs',
    summaryPoints: [
      'Phrasal verb\'leri rastgele ezberlemek yerine edatın mantığını oku: UP (tamamla/artır/ortaya çık), OFF (iptal/ayrıl/kes), OUT (çöz/keşfet/tüket), DOWN (azalt/bozul/sakinleş).',
      'Ayrılabilir (separable) phrasal verb\'lerde isim ortada ya da sonda olabilir (turn the music off / turn off the music), ama ZAMİR (it, them, him, her) MUTLAKA ortaya girer: "turn it off" ✅ ("turn off it" ❌).',
      'Ayrılamayan (inseparable) fiillerde (look after, come across, get over, deal with) zamir bile olsa araya girmez: "look after her" ✅ ("look her after" ❌).',
      '"Put off" (ertelemek) ile "call off" (tamamen iptal etmek) ve "find" (nesne bulmak) ile "find out" (bilgi öğrenmek) farkları B1–B2\'nin en çok çıkan ayrım noktalarıdır.'
    ],
    keyVocabulary: [
      {
        word: 'figure out',
        meaningTr: 'çözmek, mantığını anlamak',
        partOfSpeech: 'phrasal verb',
        example: 'It took me twenty minutes to figure out why my Python loop kept freezing.'
      },
      {
        word: 'put off',
        meaningTr: 'ertelemek (daha sonraki bir zamana)',
        partOfSpeech: 'phrasal verb',
        example: 'Don\'t put off studying for the biology quiz until Sunday night!'
      },
      {
        word: 'call off',
        meaningTr: 'iptal etmek (tamamen vazgeçmek)',
        partOfSpeech: 'phrasal verb',
        example: 'Because of the lightning storm, the referees called off the football tournament.'
      },
      {
        word: 'turn up',
        meaningTr: '1) çıkagelmek, görünmek 2) sesi açmak',
        partOfSpeech: 'phrasal verb',
        example: 'We thought Mert had missed the bus, but he turned up five minutes before kickoff.'
      },
      {
        word: 'break down',
        meaningTr: 'bozulmak, arızalanmak (araç/makine)',
        partOfSpeech: 'phrasal verb',
        example: 'Our school van broke down halfway to the nature reserve.'
      },
      {
        word: 'cheer up',
        meaningTr: 'neşelenmek / neşelendirmek',
        partOfSpeech: 'phrasal verb',
        example: 'We played her favorite indie soundtrack to cheer her up after the tough match.'
      },
      {
        word: 'look after',
        meaningTr: 'ilgilenmek, göz kulak olmak (ayrılmaz!)',
        partOfSpeech: 'phrasal verb',
        example: 'Can you look after my little brother while I practice guitar?'
      },
      {
        word: 'set off',
        meaningTr: 'yola çıkmak',
        partOfSpeech: 'phrasal verb',
        example: 'Our hiking club set off at 6 a.m. to catch the sunrise from the ridge.'
      }
    ],
    modules: [
      {
        id: 'pv1-particle-logic',
        kind: 'pattern-grid',
        title: '4 Büyük Edatın Şifresi: UP · OFF · OUT · DOWN',
        subtitle: 'Her phrasal verb\'ü sıfırdan ezberleme; edatın kattığı gizli anlamı tanı!',
        groups: [
          {
            badge: 'UP',
            title: 'UP = Tamamlama · Artış · Ortaya Çıkma · İyileşme',
            logic: 'UP sadece "yukarı" demek değildir; bir şeyi başlatmayı, tamamen bitirmeyi, artırmayı veya moral yükseltmeyi anlatır.',
            items: [
              {
                pattern: 'give up',
                meaningTr: 'pes etmek, bırakmak (tamamen vazgeçmek)',
                example: 'Even after failing that boss level ten times, she refused to give up.'
              },
              {
                pattern: 'turn up',
                meaningTr: 'çıkagelmek / sesini yükseltmek',
                example: 'Guess who turned up unexpectedly at our skatepark meetup?'
              },
              {
                pattern: 'set up',
                meaningTr: 'kurmak, hazırlamak (sistem, çadır, kulüp)',
                example: 'We set up a Discord channel to share notes for the science fair.'
              },
              {
                pattern: 'wake up',
                meaningTr: 'uyanmak / uyandırmak',
                example: 'My alarm didn\'t ring, so I woke up twenty minutes late.'
              },
              {
                pattern: 'cheer up',
                meaningTr: 'neşelenmek / moralini düzeltmek',
                example: 'Cheer up! You\'ll definitely ace the next coding challenge.'
              },
              {
                pattern: 'look up',
                meaningTr: 'sözlükte/internette aramak',
                example: 'If you don\'t know a biology term, look it up in the glossary.'
              }
            ]
          },
          {
            badge: 'OFF',
            title: 'OFF = İptal · Ayrılma · Bağlantıyı Kesme',
            logic: 'OFF genelde bir şeyden uzaklaşmayı, kapatmayı, ertelemeyi veya tamamen iptal etmeyi işaret eder.',
            items: [
              {
                pattern: 'put off',
                meaningTr: 'ertelemek (sonraya bırakmak)',
                example: 'We had to put off our stargazing night until the clouds cleared.'
              },
              {
                pattern: 'call off',
                meaningTr: 'iptal etmek',
                example: 'The school called off the outdoor archery contest because of hail.'
              },
              {
                pattern: 'take off',
                meaningTr: 'havalanmak (uçak) / kıyafet çıkarmak',
                example: 'Take off your muddy boots before stepping onto the carpet!'
              },
              {
                pattern: 'turn off',
                meaningTr: 'kapatmak (cihaz, ışık, bildirim)',
                example: 'Turn off your phone notifications while reading a chapter.'
              },
              {
                pattern: 'show off',
                meaningTr: 'hava atmak, gösteriş yapmak',
                example: 'He kept doing wheelies on his bike just to show off.'
              },
              {
                pattern: 'set off',
                meaningTr: 'yola çıkmak',
                example: 'We set off early on Saturday morning to beat the coastal traffic.'
              }
            ]
          },
          {
            badge: 'OUT',
            title: 'OUT = Çözme · Keşfetme · Bitirme / Dışarıda Olma',
            logic: 'OUT gizli bir şeyi açığa çıkarmayı, bir sorunu çözmeyi, kaynağın tükenmesini veya dışarıda vakit geçirmeyi verir.',
            items: [
              {
                pattern: 'find out',
                meaningTr: 'öğrenmek, bilgiye ulaşmak',
                example: 'I just found out that our favorite author is releasing a new trilogy!'
              },
              {
                pattern: 'figure out',
                meaningTr: 'çözmek, anlamak (bulmaca, hata, sebep)',
                example: 'Can you help me figure out this tricky geometry proof?'
              },
              {
                pattern: 'work out',
                meaningTr: 'spor yapmak / hesaplayıp çözmek',
                example: 'My sister works out at the school track three afternoons a week.'
              },
              {
                pattern: 'hang out',
                meaningTr: 'takılmak, birlikte vakit geçirmek',
                example: 'We usually hang out at the comic book café after Friday classes.'
              },
              {
                pattern: 'run out',
                meaningTr: 'tükenmek, bitmek (pil, zaman, malzeme)',
                example: 'Hurry up! The timer is about to run out!'
              },
              {
                pattern: 'check out',
                meaningTr: 'göz atmak, incelemek',
                example: 'Check out this indie sci-fi soundtrack I discovered last night.'
              }
            ]
          },
          {
            badge: 'DOWN',
            title: 'DOWN = Azaltma · Durma · Bozulma · Kayda Geçirme',
            logic: 'DOWN enerji, ses, hız ya da moralin düşmesini, makinelerin bozulmasını veya bilgiyi kâğıda geçirmeyi anlatır.',
            items: [
              {
                pattern: 'break down',
                meaningTr: 'bozulmak, yolda kalmak',
                example: 'The team bus broke down ten kilometers before the stadium.'
              },
              {
                pattern: 'calm down',
                meaningTr: 'sakinleşmek / sakinleştirmek',
                example: 'Take three slow breaths and calm down before going on stage.'
              },
              {
                pattern: 'turn down',
                meaningTr: 'sesini kısmak / bir teklifi reddetmek',
                example: 'Could you turn down the speakers a bit? I\'m recording a voiceover.'
              },
              {
                pattern: 'cut down',
                meaningTr: 'azaltmak, kısmak',
                example: 'I\'m trying to cut down my late-night gaming hours on school days.'
              },
              {
                pattern: 'write down',
                meaningTr: 'not almak, kâğıda yazmak',
                example: 'Write down that brilliant plot twist before you forget it!'
              },
              {
                pattern: 'let down',
                meaningTr: 'hayal kırıklığına uğratmak',
                example: 'She trained every single day because she didn\'t want to let her team down.'
              }
            ]
          }
        ]
      },
      {
        id: 'pv1-separable-contrast',
        kind: 'contrast-table',
        title: 'Ayrılabilir vs Ayrılamaz Phrasal Verbs & Altın Zamir Kuralı',
        subtitle: 'Sınavlarda en çok puan kazandıran kelime sırası kuralı',
        leftHeader: 'Separable (Ayrılabilir)',
        rightHeader: 'Inseparable (Ayrılamaz)',
        rows: [
          {
            aspect: 'İsim Nesne (Noun)',
            leftText: 'Ortada VEYA sonda olabilir (ikisi de doğru ✅)',
            leftExample: 'Turn the lamp off. / Turn off the lamp.',
            rightText: 'Sadece sonda olabilir (araya isim girmez!)',
            rightExample: 'Look after the puppy. ✅ (Look the puppy after ❌)'
          },
          {
            aspect: 'Zamir Nesne (it/them/him/her)',
            leftText: 'Zamir MUTLAKA ortaya girer! 🔥',
            leftExample: 'Turn it off. ✅ (Turn off it ❌)',
            rightText: 'Zamir yine edattan SONRA kalır! 🔥',
            rightExample: 'Look after her. ✅ (Look her after ❌)'
          },
          {
            aspect: 'Sık Kullanılan Fiiller',
            leftText: 'turn on/off/down/up, pick up, put off, call off, write down, look up, cheer up, let down, set up',
            leftExample: 'That\'s a great quote — write it down!',
            rightText: 'look after, come across, get over, deal with, run into, look for',
            rightExample: 'I found an old map; I came across it in the attic.'
          },
          {
            aspect: 'Nesnesiz (Intransitive)',
            leftText: 'Bazı phrasal verb\'ler hiç nesne almaz (doğal olarak bölünemez)',
            leftExample: 'My bike broke down. / Let\'s hang out.',
            rightText: 'Nesne almadıkları için sonlarına zamir eklenmez',
            rightExample: 'The plane took off on time. / He finally turned up.'
          }
        ],
        takeaway:
          'Altın Kural: Bir phrasal verb ayrılabiliyorsa zamir (it, them, him, her, me) ASLA en sonda kalamaz — "turn it off", "pick them up", "look it up", "cheer him up"!'
      },
      {
        id: 'pv1-core-groups',
        kind: 'usage-cards',
        title: 'Günlük Hayatta En Sık Kullanılan 4 Senaryo',
        subtitle: 'Kendi hayatından sahnelerle phrasal verb\'leri doğal bağlama bağla',
        cards: [
          {
            heading: 'Tech, Gaming & Coding',
            logic: 'Bilgisayar, oyun ve kulüp projelerinde her gün karşına çıkan temel fiiller.',
            signalWords: ['set up', 'figure out', 'turn off', 'log off', 'run out'],
            examples: [
              {
                en: 'We finally figured out why the multiplayer server kept lagging.',
                highlight: 'figured out',
                tr: 'Çok oyunculu sunucunun neden sürekli donduğunu sonunda çözdük.'
              },
              {
                en: 'My controller ran out of power right during the boss fight!',
                highlight: 'ran out',
                tr: 'Tam bölüm sonu canavarıyla savaşırken oyun kolumun şarjı bitti!'
              }
            ]
          },
          {
            heading: 'School, Study & Discovery',
            logic: 'Bilgi araştırma, not alma ve erteleme alışkanlıklarını anlatan fiiller.',
            signalWords: ['look up', 'write down', 'find out', 'put off', 'give up'],
            examples: [
              {
                en: 'I looked the chemistry formula up and wrote it down in my notebook.',
                highlight: 'wrote it down',
                tr: 'Kimya formülüne baktım ve onu defterime not aldım.'
              },
              {
                en: 'Never put off your science project until the last evening.',
                highlight: 'put off',
                tr: 'Fen projeni asla son akşama erteleme.'
              }
            ]
          },
          {
            heading: 'Friendships & Moods',
            logic: 'Arkadaşlık, duygu durumu ve takım ruhunu anlatan günlük fiiller.',
            signalWords: ['hang out', 'cheer up', 'calm down', 'let down', 'show off'],
            examples: [
              {
                en: 'Thanks for coming to cheer me up — I really needed a laugh today.',
                highlight: 'cheer me up',
                tr: 'Beni neşelendirmeye geldiğin için teşekkürler — bugün gerçekten gülmeye ihtiyacım vardı.'
              },
              {
                en: 'He promised to bring the speakers and he didn\'t let us down.',
                highlight: 'let us down',
                tr: 'Hoparlörleri getireceğine söz verdi ve bizi hayal kırıklığına uğratmadı.'
              }
            ]
          },
          {
            heading: 'Trips, Sports & Plans',
            logic: 'Gezi, kamp, spor turnuvası ve plan değişikliklerinde kullanılan temel fiiller.',
            signalWords: ['set off', 'turn up', 'call off', 'break down', 'take off'],
            examples: [
              {
                en: 'Even though the sky looked grey, we set off for the canyon trail at dawn.',
                highlight: 'set off',
                tr: 'Gökyüzü gri görünse de şafakta kanyon parkuru için yola çıktık.'
              },
              {
                en: 'The referee had to call off the match because the pitch was flooded.',
                highlight: 'call off',
                tr: 'Saha su altında kaldığı için hakem maçı iptal etmek zorunda kaldı.'
              }
            ]
          }
        ]
      },
      {
        id: 'pv1-traps',
        kind: 'turkish-traps',
        title: 'Phrasal Verbs I: 5 Klasik Öğrenci Tuzağı',
        subtitle: 'Bu beş hatayı düzelttiğin an B2 seviyesine dev bir adım atarsın',
        traps: [
          {
            wrong: 'The podcast is too loud — can you turn down it?',
            right: 'The podcast is too loud — can you turn it down?',
            whyTr: '"Turn down" ayrılabilir bir phrasal verb\'dür; nesne zamir ("it") olduğunda mutlaka ortaya girmek zorundadır.'
          },
          {
            wrong: 'My aunt is away, so I\'m looking her cat after this week.',
            right: 'My aunt is away, so I\'m looking after her cat this week.',
            whyTr: '"Look after" (ilgilenmek/bakmak) ayrılamaz bir fiildir; araya ne isim ne de zamir girebilir.'
          },
          {
            wrong: 'They called off the concert until next Friday.',
            right: 'They put off the concert until next Friday.',
            whyTr: '"Until next Friday" yeni bir tarih veriyor! Ertelemek = "put off"; "call off" ise tamamen iptal etmek demektir.'
          },
          {
            wrong: 'I found that our basketball coach used to play professionally!',
            right: 'I found out that our basketball coach used to play professionally!',
            whyTr: 'Kayıp bir eşya bulmak = "find"; yeni bir bilgi/gerçek öğrenmek = "find out"!'
          },
          {
            wrong: 'Don\'t turn off the music, just make it a bit quieter.',
            right: 'Don\'t turn off the music, just turn it down a bit.',
            whyTr: '"Turn off" tamamen kapatmak, "turn down" ise sesini/ışığını kısmak demektir.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'pv1-qc-1',
        prompt: 'The rain is too heavy today, so let\'s ___ our bike ride until Sunday afternoon.',
        options: ['call off', 'put off', 'turn up'],
        correctIndex: 1,
        explanationTr:
          '"Until Sunday afternoon" ileri bir tarihe ertelendiğini gösterir: ertelemek = "put off" (tamamen iptal etmek olsaydı "call off" olurdu).'
      },
      {
        id: 'pv1-qc-2',
        prompt: 'Your alarm has been ringing for five minutes! Please ___!',
        options: ['turn off it', 'turn it off', 'it turn off'],
        correctIndex: 1,
        explanationTr:
          '"Turn off" ayrılabilir bir phrasal verb\'dür ve nesne bir zamir ("it") olduğunda mutlaka ortaya girer: "turn it off".'
      },
      {
        id: 'pv1-qc-3',
        prompt: 'Our neighbor is sick, so I promised to ___ her dog after school.',
        options: ['look after', 'look up', 'look out'],
        correctIndex: 0,
        explanationTr:
          '"Look after" birine veya bir evcil hayvana göz kulak olmak, bakmak demektir ve ayrılamaz.'
      }
    ],
    quizzes: [
      // TIER 1 (7 MCQ + 2 CONTRAST = 9)
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'UP, OFF, OUT ve DOWN edatlarının mantığıyla temel phrasal verb\'leri seç',
        cefr: 'B1',
        exercises: [
          {
            id: 'pv1-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'This final puzzle in the indie game is brutally hard, but I refuse to ___ now!',
            options: ['give up', 'turn off', 'break down', 'call off'],
            correctAnswer: 'give up',
            hint: '"UP" burada tamamen bırakmayı/pes etmeyi anlatıyor: "pes etmeyi reddediyorum".',
            explanation:
              '"Give up" pes etmek, vazgeçmek anlamına gelir. Zor bir bulmacada veya oyunda bırakmamaktan söz ederken en doğal B1–B2 ifadesidir.',
            vocabSpotlight: {
              word: 'give up',
              meaningTr: 'pes etmek, vazgeçmek',
              example: 'She almost gave up on learning guitar, but now she plays in a band.'
            }
          },
          {
            id: 'pv1-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'It took us only ten minutes to ___ our new telescope on the roof terrace.',
            options: ['set up', 'put off', 'run out', 'calm down'],
            correctAnswer: 'set up',
            hint: 'Bir cihazı, çadırı veya sistemi kurup çalışır hale getirmek için "UP" ile hangi fiil kullanılır?',
            explanation:
              '"Set up" bir ekipmanı, sistemi, çadırı veya etkinliği kurmak ve hazır hale getirmek demektir. Burada "UP" kurma/oluşturma mantığını taşır.',
            vocabSpotlight: {
              word: 'set up',
              meaningTr: 'kurmak, hazırlamak',
              example: 'Can you help me set up the microphone before we record the podcast?'
            }
          },
          {
            id: 'pv1-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'Remember to ___ your desktop notifications before you start writing your essay.',
            options: ['turn off', 'turn up', 'hang out', 'find out'],
            correctAnswer: 'turn off',
            hint: '"OFF" bağlantıyı kesmek ve cihaz/özellik kapatmak anlamını taşır.',
            explanation:
              '"Turn off" bir cihazı, ışığı veya bildirimleri kapatmak demektir. "Turn up" ise aksine sesi açmak veya çıkagelmek anlamına gelir.'
          },
          {
            id: 'pv1-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'Did you ___ who won first place in the short-film competition?',
            options: ['find out', 'take off', 'let down', 'show off'],
            correctAnswer: 'find out',
            hint: '"OUT" gizli bir bilgiyi ortaya çıkarmayı anlatır: "öğrendin mi?"',
            explanation:
              'Yeni bir bilgiye veya gerçeğe ulaşmak, öğrenmek anlamında "find out" kullanılır. Yalın "find" daha çok kayıp bir nesneyi bulmak içindir.',
            vocabSpotlight: {
              word: 'find out',
              meaningTr: 'öğrenmek, keşfetmek (bilgi)',
              example: 'Let\'s check the noticeboard to find out when the robotics club meets.'
            }
          },
          {
            id: 'pv1-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'Our charter bus ___ halfway to the nature camp, so we waited an hour for a mechanic.',
            options: ['broke down', 'woke up', 'turned down', 'set off'],
            correctAnswer: 'broke down',
            hint: '"DOWN" bir makinenin veya aracın durup arızalanmasını ifade eder.',
            explanation:
              '"Break down" araçların veya makinelerin arızalanıp çalışmaz hale gelmesi demektir. Past Simple hali "broke down" olarak kullanılır.'
          },
          {
            id: 'pv1-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'Take a deep breath and ___ — you\'ve practiced this violin solo fifty times!',
            options: ['calm down', 'call off', 'show off', 'break down'],
            correctAnswer: 'calm down',
            hint: 'Heyecanı ve stresi aşağı çekmek için "DOWN" edatlı hangi fiil kullanılır?',
            explanation:
              '"Calm down" sakinleşmek, heyecanı veya öfkeyi dindirmek anlamındadır. "DOWN" burada yüksek tansiyonu düşürme mantığını verir.'
          },
          {
            id: 'pv1-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-core-groups',
            prompt: 'After Friday\'s chemistry lab, my friends and I usually ___ at the skatepark for an hour.',
            options: ['hang out', 'put off', 'write down', 'give up'],
            correctAnswer: 'hang out',
            hint: 'Arkadaşlarla dışarıda rahatça vakit geçirmek/takılmak için hangi "OUT" fiili kullanılır?',
            explanation:
              '"Hang out" arkadaşlarla plansız ve keyifli vakit geçirmek, takılmak demektir. Nesne almayan (intransitive) çok yaygın bir günlük phrasal verb\'dür.',
            vocabSpotlight: {
              word: 'hang out',
              meaningTr: 'takılmak, birlikte vakit geçirmek',
              example: 'Do you want to hang out at the bookstore after school?'
            }
          },
          {
            id: 'pv1-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-traps',
            questionTr: 'Hava durumu yüzünden alınan bu iki karar arasındaki fark nedir?',
            pair: {
              a: 'The coach put off the friendly match until next Tuesday.',
              b: 'The coach called off the friendly match completely.'
            },
            options: [
              'A maçı daha sonraki bir tarihe erteledi; B ise maçı tamamen iptal etti.',
              'A maçı tamamen iptal etti; B ise maçı gelecek haftaya erteledi.',
              'Her iki fiil de tamamen aynı anlamdadır.'
            ],
            correctAnswer: 'A maçı daha sonraki bir tarihe erteledi; B ise maçı tamamen iptal etti.',
            hint: '"Put off" = ileri tarihe atmak, "call off" = tamamen vazgeçmek.',
            explanation:
              '"Put off" ertelemek (postpone), "call off" ise tamamen iptal etmek (cancel) demektir. Cümlede yeni bir tarih ("until next Tuesday") varsa daima "put off" seçilir.'
          },
          {
            id: 'pv1-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-traps',
            questionTr: 'Müzik dinleyen bir arkadaşa söylenen bu iki cümle arasındaki fark nedir?',
            pair: {
              a: 'Could you turn the music down a little?',
              b: 'Could you turn the music off for a minute?'
            },
            options: [
              'A sesini kısmasını (azaltmasını) ister; B müziği tamamen kapatmasını ister.',
              'A müziği kapatmasını ister; B sesi yükseltmesini ister.',
              'A müzik türünü değiştirmesini ister; B sesi kısmasını ister.'
            ],
            correctAnswer: 'A sesini kısmasını (azaltmasını) ister; B müziği tamamen kapatmasını ister.',
            hint: 'DOWN (azaltma) ile OFF (kesme/kapatma) edat mantıklarını karşılaştır.',
            explanation:
              'Edat mantığı burada şeffaf çalışır: "DOWN" seviyeyi aşağı çeker (turn down = sesi kısmak), "OFF" ise akışı tamamen keser (turn off = kapatmak).'
          }
        ]
      },
      // TIER 2 (3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9)
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Ayrılabilir/ayrılamaz zamir kuralını uygula ve yakın anlamlı phrasal verb\'leri ayır',
        cefr: 'B2',
        exercises: [
          {
            id: 'pv1-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-separable-contrast',
            instructionTr: 'Ayrılabilir phrasal verb\'de zamir yerleştirme hatasını bul ve düzelt.',
            segments: [
              'The 3D printer has finished',
              'making our rocket fin,',
              'so please turn off it',
              'before leaving the lab.'
            ],
            errorIndex: 2,
            correctionOptions: ['so please turn it off', 'so please it turn off', 'so please turn off them'],
            correctFix: 'so please turn it off',
            hint: '"Turn off" ayrılabilir bir fiildir — "it" zamiri edattan sonra kalabilir mi?',
            explanation:
              'Altın Zamir Kuralı: Ayrılabilir phrasal verb\'lerde nesne bir zamir (it, them, him, her) ise kesinlikle fiil ile edatın arasına girer: "turn it off" ✅ ("turn off it" ❌).'
          },
          {
            id: 'pv1-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-separable-contrast',
            instructionTr: 'Ayrılamayan (inseparable) phrasal verb\'de yapılan kelime sırası hatasını düzelt.',
            segments: [
              'While my parents visit Ankara,',
              'I have to',
              'look our energetic puppy after',
              'all weekend long.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'look after our energetic puppy',
              'look him after',
              'look up our energetic puppy'
            ],
            correctFix: 'look after our energetic puppy',
            hint: '"Look after" ayrılamaz bir phrasal verb\'dür; araya nesne giremez!',
            explanation:
              '"Look after" (bakmak, ilgilenmek) ayrılamaz bir fiildir. Nesne ister isim ister zamir olsun her zaman "after"dan sonra gelir: "look after our energetic puppy".'
          },
          {
            id: 'pv1-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-separable-contrast',
            instructionTr: '"Write down" kalıbındaki zamir sırası hatasını yakala.',
            segments: [
              'That chorus melody',
              'sounds amazing —',
              'write down it quickly',
              'before we forget the chords!'
            ],
            errorIndex: 2,
            correctionOptions: ['write it down quickly', 'write down quickly it', 'it write down quickly'],
            correctFix: 'write it down quickly',
            hint: '"Write down" ayrılabilen bir fiildir; "it" nereye yerleşmeli?',
            explanation:
              '"Write down" ayrılabilir bir phrasal verb olduğu için "it" zamiri araya girmelidir: "write it down quickly". "Write down the melody" doğru olsa da zamirle "write down it" yanlıştır.',
            vocabSpotlight: {
              word: 'chords',
              meaningTr: 'akorlar (müzik)',
              example: 'She learned four basic guitar chords in her very first lesson.'
            }
          },
          {
            id: 'pv1-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-traps',
            questionTr: 'Yalın "find" ile "find out" arasındaki fark bu iki cümlede nasıl ortaya çıkıyor?',
            pair: {
              a: 'I finally found my lost library card inside my biology textbook.',
              b: 'I finally found out why the library closed early yesterday.'
            },
            options: [
              'A kayıp fiziksel bir nesneyi bulmayı anlatır; B bir gerçeği/bilgiyi öğrenmeyi anlatır.',
              'A bir gerçeği öğrenmeyi anlatır; B kayıp bir eşyayı bulmayı anlatır.',
              'İkisi de aynı anlamdadır, "out" sadece cümleyi uzatmak için eklenmiştir.'
            ],
            correctAnswer:
              'A kayıp fiziksel bir nesneyi bulmayı anlatır; B bir gerçeği/bilgiyi öğrenmeyi anlatır.',
            hint: 'Kayıp kart (nesne) vs kapanma sebebi (bilgi)!',
            explanation:
              '"Find" kayıp bir eşyayı veya yeri bulmaktır. "Find out" ise araştırarak, sorarak ya da tesadüfen yeni bir bilgi/gerçek öğrenmektir.'
          },
          {
            id: 'pv1-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            questionTr: 'Aynı phrasal verb ("turn up") bu iki cümlede hangi iki farklı anlamda kullanılmıştır?',
            pair: {
              a: 'Turn up the volume — this is the best guitar solo on the album!',
              b: 'Only half the robotics club turned up for Saturday morning practice.'
            },
            options: [
              'A: Sesi yükseltmek (artış); B: Bir yere gelmek / görünmek (ortaya çıkma).',
              'A: Müziği kapatmak; B: Geç kalıp geri dönmek.',
              'Her iki cümlede de sesi açmak anlamında kullanılmıştır.'
            ],
            correctAnswer: 'A: Sesi yükseltmek (artış); B: Bir yere gelmek / görünmek (ortaya çıkma).',
            hint: 'UP edatının iki temel anlamını düşün: "artırmak" ve "ortaya çıkmak".',
            explanation:
              '"Turn up" hem ayrılabilir nesneli (turn up the volume = sesi açmak) hem de nesnesiz (turn up = bir yere gelmek, çıkagelmek) kullanılabilir. İki anlam da "UP" mantığından gelir.'
          },
          {
            id: 'pv1-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'Our coding team spent an hour trying to ___ why the robot kept spinning in circles.',
            options: ['figure out', 'show off', 'put off', 'turn down'],
            correctAnswer: 'figure out',
            hint: 'Bir sorunun nedenini veya çözümünü akıl yürüterek bulmak ("çözmek") = ...',
            explanation:
              '"Figure out" karmaşık bir problemi, kodu veya sebebi düşünerek çözmek ve anlamak demektir. "OUT" burada belirsizliğin netliğe kavuşmasını gösterir.',
            vocabSpotlight: {
              word: 'figure out',
              meaningTr: 'çözmek, sırrını/mantığını anlamak',
              example: 'Once you figure out particle logic, phrasal verbs become much easier.'
            }
          },
          {
            id: 'pv1-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'Barış kept juggling the basketball on one finger just to ___ in front of the new students.',
            options: ['show off', 'call off', 'set off', 'take off'],
            correctAnswer: 'show off',
            hint: 'Başkalarını etkilemek için gösteriş yapmak / hava atmak hangisi?',
            explanation:
              '"Show off" yeteneğini veya sahip olduğu bir şeyi abartılı biçimde sergileyerek hava atmak, gösteriş yapmak anlamına gelir.'
          },
          {
            id: 'pv1-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-core-groups',
            prompt: 'His teammates trusted Deniz as goalkeeper, so he practiced penalties daily because he didn\'t want to ___.',
            options: ['let them down', 'turn them up', 'put them off', 'call them off'],
            correctAnswer: 'let them down',
            hint: 'Takım arkadaşlarını hayal kırıklığına uğratmak istemiyor → "DOWN" edatlı ayrılabilir fiil + zamir kuralı.',
            explanation:
              '"Let someone down" birini hayal kırıklığına uğratmak, güvenini boşa çıkarmak demektir. Ayrılabilir olduğu için "them" zamiri araya girer ("let them down") ve "DOWN" beklentinin düşmesini simgeler.',
            vocabSpotlight: {
              word: 'let someone down',
              meaningTr: 'birini hayal kırıklığına uğratmak',
              example: 'You can count on Ela; she never lets her friends down.'
            }
          },
          {
            id: 'pv1-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'We were halfway through editing our science vlog when my portable battery completely ___.',
            options: ['ran out', 'turned up', 'calmed down', 'hung out'],
            correctAnswer: 'ran out',
            hint: 'Pil, süre veya malzemenin tamamen tükenip bitmesi için "OUT" ile hangi fiil kullanılır?',
            explanation:
              '"Run out" (geçmiş hali "ran out") bir kaynağın, sürenin veya şarjın tamamen tükenmesi demektir. Nesne almadığında "of" eklenmeden tek başına kullanılır.'
          }
        ]
      },
      // TIER 3 (2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9)
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Mini hikâyelerde doğru phrasal verb\'ü seç ve cümleleri zamir kuralıyla dönüştür',
        cefr: 'B2',
        exercises: [
          {
            id: 'pv1-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-core-groups',
            titleTr: 'Okul Radyosu Podcast Stüdyosu',
            passageParts: [
              'Last Thursday our media club decided to ',
              ' a mini podcast studio in the library corner. Everything looked great until the main microphone suddenly ',
              ' ten minutes before our live interview! Instead of panicking, our sound tech stayed calm and managed to ',
              ' that a loose cable was causing the static noise.'
            ],
            blanks: [
              {
                id: 1,
                options: ['set up', 'call off', 'show off'],
                correctAnswer: 'set up',
                noteTr: 'Stüdyo kurmak / hazırlamak → set up.'
              },
              {
                id: 2,
                options: ['broke down', 'turned up', 'cheered up'],
                correctAnswer: 'broke down',
                noteTr: 'Mikrofonun arızalanması / bozulması → broke down.'
              },
              {
                id: 3,
                options: ['figure out', 'put off', 'give up'],
                correctAnswer: 'figure out',
                noteTr: 'Cızırtının nedenini çözmek / anlamak → figure out.'
              }
            ],
            hint: 'Sırasıyla: kurmak (UP), arızalanmak (DOWN) ve sorunu çözmek (OUT) edatlarını eşleştir.',
            explanation:
              'Paragraf üç farklı edat mantığını birleştiriyor: stüdyoyu kurmak "set up", mikrofonun bozulması "broke down", cızırtının sebebini mantıkla bulmak ise "figure out" olur.',
            vocabSpotlight: {
              word: 'static noise',
              meaningTr: 'cızırtı, parazit sesi',
              example: 'Plug the audio jack all the way in to eliminate the static noise.'
            }
          },
          {
            id: 'pv1-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            titleTr: 'Yağmurlu Drone Yarışı',
            passageParts: [
              'Because heavy rain flooded the school courtyard, the organizers had to ',
              ' the outdoor drone race until Monday afternoon. Even with the weather delay, nearly fifty students still ',
              ' inside the gym to test their flight simulators. When my drone clipped a hoop and crashed, my teammates immediately joked around to ',
              ' me up.'
            ],
            blanks: [
              {
                id: 1,
                options: ['call off', 'put off', 'turn off'],
                correctAnswer: 'put off',
                noteTr: '"Until Monday afternoon" yeni tarih veriyor → ertelemek: put off.'
              },
              {
                id: 2,
                options: ['turned up', 'broke down', 'ran out'],
                correctAnswer: 'turned up',
                noteTr: '50 öğrencinin spor salonuna gelmesi / görünmesi → turned up.'
              },
              {
                id: 3,
                options: ['cheer', 'calm', 'let'],
                correctAnswer: 'cheer',
                noteTr: 'Düşen morali yükseltmek, neşelendirmek → cheer someone up.'
              }
            ],
            hint: 'Yeni tarihe erteleme, etkinliğe katılma/gelme ve moral yükseltme fiillerini seç.',
            explanation:
              'İlk boşlukta pazartesiye erteleme olduğundan "put off" seçilir ("call off" tamamen iptaldir). İkincide 50 öğrencinin gelmesi "turned up", üçüncüde ise "cheer me up" (beni neşelendirmek) kalıbıdır.'
          },
          {
            id: 'pv1-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-traps',
            sourceSentence: 'Because of the sudden hailstorm, they cancelled the outdoor archery contest.',
            keyword: 'CALLED',
            instructionTr: '"Cancel" fiilinin yerine uygun phrasal verb kullanarak cümleyi yeniden yaz.',
            targetPrefix: 'Because of the sudden hailstorm, they ',
            targetSuffix: ' the outdoor archery contest.',
            acceptedAnswers: ['called off'],
            hint: 'Tamamen iptal etmek = "call ___" (Past Simple).',
            explanation:
              '"Cancel" fiilinin doğal phrasal verb karşılığı "call off"tur. Geçmiş zaman olduğu için "called off" kullanılır.'
          },
          {
            id: 'pv1-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-separable-contrast',
            sourceSentence: 'The fire-drill alarm was deafening, so Deniz switched it off immediately.',
            keyword: 'TURNED',
            instructionTr: 'Zamir kuralına dikkat ederek "switch off" yerine "turn" ile kurulan phrasal verb\'ü yaz.',
            targetPrefix: 'The fire-drill alarm was deafening, so Deniz ',
            targetSuffix: ' immediately.',
            acceptedAnswers: ['turned it off'],
            hint: '"It" zamiri "turn" ile "off" arasına mı girmeli, sona mı gelmeli?',
            explanation:
              '"Turn off" ayrılabilir bir phrasal verb\'dür; "it" zamiri mutlaka araya yerleşir: "turned it off". ("Turned off it" kesinlikle yanlıştır.)',
            vocabSpotlight: {
              word: 'deafening',
              meaningTr: 'kulakları sağır eden, çok yüksek sesli',
              example: 'The applause in the auditorium was deafening when the band finished.'
            }
          },
          {
            id: 'pv1-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-traps',
            sourceSentence: 'I discovered that our biology teacher used to play drums in a rock band.',
            keyword: 'FOUND',
            instructionTr: '"Discover" (yeni bilgi öğrenmek) yerine uygun phrasal verb\'ü kullan.',
            targetPrefix: 'I ',
            targetSuffix: ' that our biology teacher used to play drums in a rock band.',
            acceptedAnswers: ['found out'],
            hint: 'Yeni bir gerçeği/bilgiyi öğrenmek = "find ___" (Past Simple).',
            explanation:
              'Bir bilgiyi keşfetmek/öğrenmek anlamındaki "discover" fiilinin günlük İngilizcedeki tam karşılığı "find out" (geçmiş: "found out") olur.'
          },
          {
            id: 'pv1-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-separable-contrast',
            instructionTr: 'Ayrılamaz phrasal verb ("come across") kullanımındaki sıra hatasını düzelt.',
            segments: [
              'While cleaning out the attic,',
              'I came',
              'a vintage comic book across',
              'from 1989!'
            ],
            errorIndex: 2,
            correctionOptions: [
              'across a vintage comic book',
              'it across a comic book',
              'out a vintage comic book'
            ],
            correctFix: 'across a vintage comic book',
            hint: '"Come across" (tesadüfen rastlamak) ayrılabilir mi yoksa ayrılamaz mı?',
            explanation:
              '"Come across" (tesadüfen bulmak/rastlamak) ayrılamaz bir phrasal verb\'dür. Nesne hiçbir zaman araya girmez: "I came across a vintage comic book."',
            vocabSpotlight: {
              word: 'come across',
              meaningTr: 'tesadüfen rastlamak / bulmak',
              example: 'I came across an awesome astronomy channel while browsing videos.'
            }
          },
          {
            id: 'pv1-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-separable-contrast',
            instructionTr: '"Pick up" fiilindeki zamir yerleştirme hatasını yakala ve düzelt.',
            segments: [
              'Your favorite hoodie',
              'fell onto the gym floor;',
              'please pick up it',
              'before someone steps on it.'
            ],
            errorIndex: 2,
            correctionOptions: ['please pick it up', 'please it pick up', 'please pick them up'],
            correctFix: 'please pick it up',
            hint: '"Pick up" ayrılabilir bir fiil — zamir ("it") nerede durmalı?',
            explanation:
              '"Pick up" (yerden almak) ayrılabilir bir fiildir. Nesne tekil zamir "it" olduğunda mutlaka ortaya girer: "please pick it up".'
          },
          {
            id: 'pv1-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-particle-logic',
            prompt: 'Our mountain-biking group ___ at 6:30 a.m. so we could reach the forest overlook before noon.',
            options: ['set off', 'put off', 'called off', 'turned down'],
            correctAnswer: 'set off',
            hint: 'Sabah 6:30\'da bir yolculuğa veya rotaya "başlamak / yola çıkmak" için hangi OFF fiili seçilir?',
            explanation:
              '"Set off" bir geziye, yürüyüşe veya yolculuğa çıkmak demektir. Burada "OFF" başlangıç noktasından ayrılma mantığını taşır.',
            vocabSpotlight: {
              word: 'set off',
              meaningTr: 'yola çıkmak',
              example: 'Check your tire pressure before you set off on a long bike ride.'
            }
          },
          {
            id: 'pv1-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv1-separable-contrast',
            prompt: 'Whenever you see an unfamiliar astronomy term in the article, ___ right away in the glossary.',
            options: ['look up it', 'look it up', 'look after it', 'look it down'],
            correctAnswer: 'look it up',
            hint: 'Sözlükte/kaynakta aramak = "look up" (ayrılabilir!) + zamir kuralını unutma.',
            explanation:
              '"Look up" bir kelimeyi veya bilgiyi sözlükte/internette aramaktır. Ayrılabilir bir fiil olduğu için "it" zamiri ortaya girer: "look it up".'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 13: PHRASAL VERBS II — 3-PART, MULTI-MEANING & SYNONYMS (HIGH PRIORITY)
  // =========================================================================
  {
    topic: GrammarTopic.PhrasalVerbsAdvanced,
    track: 'expression',
    order: 13,
    title: 'Phrasal Verbs II: 3-Part, Multi-Meaning & Synonyms',
    turkishTitle: 'İleri Phrasal Verbs ve Eş Anlamlıları',
    subtitle: '3 parçalı kalıplar, çok anlamlı fiiller ve akademik eş anlamlılarla B2–C1 seviyesine çık',
    cefrRange: 'B2 → C1',
    estimatedMinutes: 20,
    iconName: 'Sparkles',
    accentColor: '#a371f7',
    grammarCategory: 'phrasal_verbs',
    summaryPoints: [
      '3 parçalı phrasal verb\'ler (come up with, put up with, run out of, look forward to, catch up with) ASLA ayrılmaz; zamir bile her zaman en sonda kalır (put up with it ✅).',
      '"Look forward to" içindeki "to" bir mastar değil edattır; bu yüzden ardından fiil gelirse MUTLAKA -ing alır ("look forward to seeing you" ✅).',
      '"Take off, work out, pick up, make up, bring up" gibi çok anlamlı fiillerin anlamı tamamen cümle bağlamından çözülür.',
      'Her yaygın phrasal verb\'ün akademik/resmi tek kelimelik bir ikizi vardır (put off = postpone, look into = investigate, carry out = conduct, bring about = cause) — bunları çiftler halinde öğrenmek kelime hazineni ikiye katlar!'
    ],
    keyVocabulary: [
      {
        word: 'come up with',
        meaningTr: 'fikir / çözüm / plan üretmek (devise)',
        partOfSpeech: 'phrasal verb (3-part)',
        example: 'Our design team came up with a clever solar-powered backpack.'
      },
      {
        word: 'put up with',
        meaningTr: 'katlanmak, tahammül etmek (tolerate)',
        partOfSpeech: 'phrasal verb (3-part)',
        example: 'I can\'t put up with laggy internet during a ranked match!'
      },
      {
        word: 'live up to',
        meaningTr: 'beklentileri karşılamak, hakkını vermek',
        partOfSpeech: 'phrasal verb (3-part)',
        example: 'Did the new fantasy movie live up to all the hype?'
      },
      {
        word: 'carry out',
        meaningTr: 'yürütmek, gerçekleştirmek (conduct)',
        partOfSpeech: 'phrasal verb',
        example: 'The biology students carried out an experiment on plant photosynthesis.'
      },
      {
        word: 'look into',
        meaningTr: 'araştırmak, incelemek (investigate)',
        partOfSpeech: 'phrasal verb',
        example: 'Our robotics mentor promised to look into why the sensor overheated.'
      },
      {
        word: 'bring about',
        meaningTr: 'yol açmak, sebep olmak, doğurmak (cause)',
        partOfSpeech: 'phrasal verb',
        example: 'Clean energy breakthroughs can bring about huge positive changes.'
      },
      {
        word: 'postpone',
        meaningTr: 'ertelemek (= put off)',
        partOfSpeech: 'verb',
        example: 'The tournament committee had to postpone the finals because of snow.'
      },
      {
        word: 'encounter',
        meaningTr: 'karşılaşmak, rastlamak (= come across)',
        partOfSpeech: 'verb',
        example: 'Divers rarely encounter sea turtles so close to the harbor.'
      }
    ],
    modules: [
      {
        id: 'pv2-three-part',
        kind: 'pattern-grid',
        title: '10 Altın 3 Parçalı Phrasal Verb (Asla Bölünmez!)',
        subtitle: 'Fiil + Zarf + Edat: Nesne ve zamir her zaman en sonda kalır',
        groups: [
          {
            badge: 'FİKİR & HEDEF',
            title: 'Yaratıcılık, İlerleme ve Beklenti',
            logic: 'Projelerde, hedeflerde ve okul/kulüp çalışmalarında en sık kullanılan dörtlü.',
            items: [
              {
                pattern: 'come up with',
                meaningTr: 'fikir / çözüm üretmek, bulmak',
                example: 'Can we come up with a catchy name for our indie game studio?'
              },
              {
                pattern: 'look forward to (+ noun / V-ing!)',
                meaningTr: 'dört gözle beklemek',
                example: 'I\'m really looking forward to visiting the space museum next Friday.'
              },
              {
                pattern: 'catch up with',
                meaningTr: 'yetişmek, arayı kapatmak',
                example: 'After missing three days with a cold, I had to catch up with math notes.'
              },
              {
                pattern: 'live up to',
                meaningTr: 'beklentileri karşılamak',
                example: 'The graphic novel totally lived up to my high expectations.'
              }
            ]
          },
          {
            badge: 'İLİŞKİ & TAVIR',
            title: 'Arkadaşlık, Hayranlık ve Sorumluluk',
            logic: 'İnsan ilişkilerini ve davranışları çok doğal şekilde anlatır.',
            items: [
              {
                pattern: 'put up with',
                meaningTr: 'katlanmak, tahammül etmek',
                example: 'How do you put up with that squeaky chair while studying?'
              },
              {
                pattern: 'fall out with',
                meaningTr: 'biriyle bozuşmak, tartışıp küsmek',
                example: 'They fell out with each other over a board game, then laughed about it.'
              },
              {
                pattern: 'look up to',
                meaningTr: 'hayranlık duymak, örnek almak',
                example: 'Many young swimmers look up to our national freestyle champion.'
              },
              {
                pattern: 'get away with',
                meaningTr: 'yanına kâr kalmak, cezasız sıyrılmak',
                example: 'He thought he could get away with skipping warm-ups, but the coach saw him.'
              }
            ]
          },
          {
            badge: 'KAYNAK & ALIŞKANLIK',
            title: 'Tüketim ve Denge Yönetimi',
            logic: 'Kaynakların bitmesi veya bir alışkanlığı azaltmak için kullanılır.',
            items: [
              {
                pattern: 'run out of',
                meaningTr: 'bir şeyi tüketmek, elinde kalmamak',
                example: 'Oh no — we\'ve run out of 3D printer filament halfway through the model!'
              },
              {
                pattern: 'cut down on',
                meaningTr: 'bir şeyi azaltmak (şeker, ekran süresi vb.)',
                example: 'I\'m trying to cut down on sugary sodas during basketball season.'
              }
            ]
          }
        ]
      },
      {
        id: 'pv2-multi-meaning',
        kind: 'usage-cards',
        title: '5 Çok Anlamlı Süper Phrasal Verb',
        subtitle: 'Tek fiil, 2–3 bambaşka anlam — cümlenin bağlamı sana hangisi olduğunu hemen söyler',
        cards: [
          {
            heading: 'TAKE OFF (3 Büyük Anlam)',
            logic: '1) Uçağın havalanması  2) Kıyafet/ekipman çıkarmak  3) Bir projenin/kariyerin aniden patlama yapıp çok başarılı olması.',
            examples: [
              {
                en: 'Our flight to İzmir took off right on schedule.',
                highlight: 'took off',
                tr: 'İzmir uçağımız tam saatinde havalandı.'
              },
              {
                en: 'Take off your helmet once you get off the bike trail.',
                highlight: 'Take off',
                tr: 'Bisiklet parkurundan çıkınca kaskını çıkar.'
              },
              {
                en: 'After one viral short film, her YouTube channel really took off!',
                highlight: 'took off',
                tr: 'Viral olan bir kısa filmden sonra YouTube kanalı gerçekten uçuşa geçti!'
              }
            ]
          },
          {
            heading: 'WORK OUT (3 Büyük Anlam)',
            logic: '1) Spor/antrenman yapmak  2) Hesaplayıp çözmek  3) Sonunda yoluna girmek / iyi sonuçlanmak.',
            examples: [
              {
                en: 'Deniz works out at the climbing gym twice a week.',
                highlight: 'works out',
                tr: 'Deniz haftada iki kez tırmanış salonunda antrenman yapıyor.'
              },
              {
                en: 'Can you help me work out the total voltage for this circuit?',
                highlight: 'work out',
                tr: 'Bu devrenin toplam voltajını hesaplamama yardım eder misin?'
              },
              {
                en: 'We were stressed about the concert soundcheck, but everything worked out.',
                highlight: 'worked out',
                tr: 'Konser ses provası için gergindik ama her şey yoluna girdi.'
              }
            ]
          },
          {
            heading: 'PICK UP (3 Büyük Anlam)',
            logic: '1) Yerden kaldırmak  2) Birini arabayla almak  3) Bir dili veya beceriyi ders almadan doğal yoldan kapmak.',
            examples: [
              {
                en: 'Could you pick up that guitar pick near your foot?',
                highlight: 'pick up',
                tr: 'Ayağının yanındaki gitar penasını yerden alır mısın?'
              },
              {
                en: 'My dad will pick us up outside the science center at five.',
                highlight: 'pick us up',
                tr: 'Babam saat beşte bizi bilim merkezinin önünden arabayla alacak.'
              },
              {
                en: 'She picked up conversational Spanish just by watching shows and chatting online.',
                highlight: 'picked up',
                tr: 'Sadece dizi izleyip sohbet ederek günlük İspanyolcayı kaptı.'
              }
            ]
          },
          {
            heading: 'MAKE UP (3 Büyük Anlam)',
            logic: '1) Hikâye/bahane uydurmak  2) Kavgadan sonra barışmak  3) Bir bütünün belirli bir yüzdesini oluşturmak.',
            examples: [
              {
                en: 'Stop making up excuses — just admit you forgot your gym shoes!',
                highlight: 'making up',
                tr: 'Bahane uydurmayı bırak — spor ayakkabılarını unuttuğunu itiraf et!'
              },
              {
                en: 'They argued about game tactics, but they made up ten minutes later.',
                highlight: 'made up',
                tr: 'Oyun taktikleri yüzünden tartıştılar ama on dakika sonra barıştılar.'
              },
              {
                en: 'Nitrogen makes up about 78 percent of Earth\'s atmosphere.',
                highlight: 'makes up',
                tr: 'Azot, Dünya atmosferinin yaklaşık yüzde 78\'ini oluşturur.'
              }
            ]
          },
          {
            heading: 'BRING UP (2 Büyük Anlam)',
            logic: '1) Bir çocuğu yetiştirmek / büyütmek  2) Sohbette bir konuyu açmak, gündeme getirmek.',
            examples: [
              {
                en: 'His grandparents brought him up in a quiet coastal village.',
                highlight: 'brought him up',
                tr: 'Onu sakin bir sahil köyünde büyükanne ve büyükbabası yetiştirdi.'
              },
              {
                en: 'Please don\'t bring up the surprise birthday cake while Selin is nearby!',
                highlight: 'bring up',
                tr: 'Selin yakındayken lütfen sürpriz doğum günü pastası konusunu açma!'
              }
            ]
          }
        ]
      },
      {
        id: 'pv2-synonyms',
        kind: 'contrast-table',
        title: 'Kelime Gücü: Phrasal Verb ↔ Akademik Tek Kelime Eş Anlamlısı',
        subtitle: 'Okuma parçaları ve kompozisyonlarda (B2–C1) altın değerinde eşleşmeler',
        leftHeader: 'Doğal Phrasal Verb (Konuşma / B1–B2)',
        rightHeader: 'Tek Kelimelik Eş Anlamlısı (Akademik / B2–C1)',
        rows: [
          {
            aspect: 'Ertelemek',
            leftText: 'put off',
            leftExample: 'They put off the robotics demo until Monday.',
            rightText: 'postpone',
            rightExample: 'They postponed the robotics demo until Monday.'
          },
          {
            aspect: 'Tesadüfen rastlamak',
            leftText: 'come across',
            leftExample: 'I came across a rare fossil near the creek.',
            rightText: 'encounter',
            rightExample: 'I encountered a rare fossil near the creek.'
          },
          {
            aspect: 'Araştırmak / incelemek',
            leftText: 'look into',
            leftExample: 'Scientists are looking into how octopuses dream.',
            rightText: 'investigate',
            rightExample: 'Scientists are investigating how octopuses dream.'
          },
          {
            aspect: 'Yürütmek / uygulamak',
            leftText: 'carry out',
            leftExample: 'Our class carried out a water-quality survey.',
            rightText: 'conduct',
            rightExample: 'Our class conducted a water-quality survey.'
          },
          {
            aspect: 'Reddetmek',
            leftText: 'turn down',
            leftExample: 'She turned down the invitation to switch clubs.',
            rightText: 'reject / decline',
            rightExample: 'She rejected the invitation to switch clubs.'
          },
          {
            aspect: 'Sebep olmak / doğurmak',
            leftText: 'bring about',
            leftExample: 'Solar microgrids brought about cleaner energy.',
            rightText: 'cause / trigger',
            rightExample: 'Solar microgrids caused cleaner energy.'
          },
          {
            aspect: 'Katlanmak',
            leftText: 'put up with',
            leftExample: 'I won\'t put up with rude chat messages.',
            rightText: 'tolerate',
            rightExample: 'I won\'t tolerate rude chat messages.'
          }
        ],
        takeaway:
          'Günlük konuşmada phrasal verb\'ler seni doğal gösterir; akademik yazılarda ve reading sorularında ise tek kelimelik eş anlamlılarını (postpone, investigate, conduct, encounter, reject, cause, tolerate) bilmek paragraf sorularını ışık hızında çözmeni sağlar!'
      },
      {
        id: 'pv2-traps',
        kind: 'turkish-traps',
        title: 'İleri Phrasal Verb\'lerde 5 Büyük Tuzak',
        subtitle: 'B2 ve C1 sınavlarında en çok düşülen ince hatalar',
        traps: [
          {
            wrong: 'I\'m really looking forward to meet the visiting astronaut.',
            right: 'I\'m really looking forward to meeting the visiting astronaut.',
            whyTr: '"Look forward to" kalıbındaki "to" bir edattır (preposition); bu yüzden ardından fiil gelirse daima V-ing ("meeting") alır!'
          },
          {
            wrong: 'That buzzing projector is annoying; I can\'t put up it with anymore.',
            right: 'That buzzing projector is annoying; I can\'t put up with it anymore.',
            whyTr: '3 parçalı phrasal verb\'ler (put up with, come up with, run out of) ASLA bölünmez; zamir daima en sona gelir.'
          },
          {
            wrong: 'My grandparents grew up four children in a mountain town.',
            right: 'My grandparents brought up four children in a mountain town.',
            whyTr: '"Grow up" nesne almadan "büyümek" demektir (I grew up in Bursa). Bir çocuğu "yetiştirmek" ise "bring up"tır!'
          },
          {
            wrong: 'We ran out from paint before finishing the mural.',
            right: 'We ran out of paint before finishing the mural.',
            whyTr: 'Türkçedeki "-den bitmek" mantığıyla "from" yazma; kalıp sabit olarak "run out of" şeklindedir.'
          },
          {
            wrong: 'He fell down with his best friend after the chess final.',
            right: 'He fell out with his best friend after the chess final.',
            whyTr: '"Fall down" fiziksel olarak yere düşmektir; biriyle tartışıp bozuşmak/küsmek "fall out with" ile anlatılır.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'pv2-qc-1',
        prompt: 'All the astronomy club members are looking forward to ___ the lunar eclipse tonight.',
        options: ['watch', 'watching', 'watched'],
        correctIndex: 1,
        explanationTr:
          '"Look forward to" içindeki "to" edat olduğu için ardından daima isim veya V-ing ("watching") gelir.'
      },
      {
        id: 'pv2-qc-2',
        prompt: 'What does "pick up" mean in: "He picked up some Japanese while watching anime"?',
        options: ['Yerden kaldırmak', 'Arabayla almak', 'Doğal yoldan öğrenmek / kapmak'],
        correctIndex: 2,
        explanationTr:
          'Bir dili resmi ders almadan dinleyerek/pratikle doğal biçimde öğrenmek anlamında "pick up" kullanılır.'
      },
      {
        id: 'pv2-qc-3',
        prompt: 'Which single-word formal verb matches "look into"?',
        options: ['postpone', 'investigate', 'tolerate'],
        correctIndex: 1,
        explanationTr:
          '"Look into" = "investigate" (araştırmak, incelemek). "Postpone" = put off, "tolerate" = put up with.'
      }
    ],
    quizzes: [
      // TIER 1 (7 MCQ + 2 CONTRAST = 9)
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'En temel 3 parçalı phrasal verb\'leri ve çok anlamlı fiilleri bağlamında tanı',
        cefr: 'B1',
        exercises: [
          {
            id: 'pv2-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'Our eco-club managed to ___ a brilliant idea for recycling plastic bottles into planters.',
            options: ['come up with', 'run out of', 'fall out with', 'put up with'],
            correctAnswer: 'come up with',
            hint: 'Harika bir fikir veya çözüm "üretmek / bulmak" için hangi 3 parçalı fiil kullanılır?',
            explanation:
              '"Come up with" yeni bir fikir, plan veya çözüm üretmek demektir. Yaratıcılık gerektiren projelerde en sık karşılaşılan 3 parçalı phrasal verb\'dür.',
            vocabSpotlight: {
              word: 'come up with',
              meaningTr: 'fikir / çözüm üretmek',
              example: 'We only have ten minutes to come up with a slogan for our poster.'
            }
          },
          {
            id: 'pv2-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'Oh no! The 3D printer has ___ blue filament right before finishing our rocket nose cone.',
            options: ['run out of', 'looked up to', 'caught up with', 'lived up to'],
            correctAnswer: 'run out of',
            hint: 'Malzemenin tamamen tükenip bitmesini anlatan 3 parçalı kalıp hangisi?',
            explanation:
              'Tükenen şeyin adı cümlede geçiyorsa ("blue filament") iki parçalı "run out" yetmez; 3 parçalı "run out of + isim" kullanılır.',
            vocabSpotlight: {
              word: 'filament',
              meaningTr: '3D yazıcı teli / ince lif',
              example: 'Make sure we order an extra spool of green filament for the robotics lab.'
            }
          },
          {
            id: 'pv2-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-traps',
            prompt: 'I\'m really looking forward to ___ the new sci-fi adventure film with you this weekend!',
            options: ['see', 'seeing', 'saw', 'seen'],
            correctAnswer: 'seeing',
            hint: '"Look forward to" içindeki "to" bir edattır — edattan sonra fiil hangi takıyı alır?',
            explanation:
              '"Look forward to" kalıbında "to" mastar eki değil edattır (preposition). Bu yüzden ardından gelen fiil mutlaka -ing ("seeing") alır.'
          },
          {
            id: 'pv2-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'It\'s hard to ___ the noisy roadworks outside the library when I\'m trying to concentrate.',
            options: ['put up with', 'look up to', 'come up with', 'cut down on'],
            correctAnswer: 'put up with',
            hint: 'Rahatsız edici bir gürültüye "katlanmak / tahammül etmek" = ...',
            explanation:
              '"Put up with" (= tolerate) hoşlanmadığın bir sese, davranışa veya duruma katlanmak, sabretmek anlamına gelir.',
            vocabSpotlight: {
              word: 'put up with',
              meaningTr: 'katlanmak, tahammül etmek (= tolerate)',
              example: 'Players shouldn\'t have to put up with toxic comments in online games.'
            }
          },
          {
            id: 'pv2-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'Many younger swimmers in our town ___ Defne because she trains hard and stays humble.',
            options: ['look up to', 'fall out with', 'get away with', 'run out of'],
            correctAnswer: 'look up to',
            hint: 'Birine "hayranlık duymak ve örnek almak" hangi 3 parçalı phrasal verb?',
            explanation:
              '"Look up to someone" birine saygı ve hayranlık duymak, onu rol model olarak görmek demektir. ("UP" burada yukarıdan bakılan bir modeli simgeler.)'
          },
          {
            id: 'pv2-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'After missing a week of school with the flu, Kerem studied all weekend to ___ his physics class.',
            options: ['catch up with', 'live up to', 'put up with', 'get away with'],
            correctAnswer: 'catch up with',
            hint: 'Geri kaldığı derslerde sınıfa "yetişmek / arayı kapatmak" anlamını veren hangisi?',
            explanation:
              '"Catch up with" geri kaldığın bir gruba, kişiye veya ders programına yetişip arayı kapatmak demektir.'
          },
          {
            id: 'pv2-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'Our track coach advised us to ___ sugary energy drinks before the regional race.',
            options: ['cut down on', 'come up with', 'look forward to', 'look up to'],
            correctAnswer: 'cut down on',
            hint: 'Sağlıksız bir alışkanlığı veya tüketimi "azaltmak" = ...',
            explanation:
              '"Cut down on + isim" bir şeyin tüketimini (şeker, kahve, ekran süresi vb.) azaltmak anlamında kullanılan çok yaygın bir 3 parçalı phrasal verb\'dür.'
          },
          {
            id: 'pv2-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-multi-meaning',
            questionTr: 'Aşağıdaki iki cümlede "take off" hangi iki farklı anlamı taşıyor?',
            pair: {
              a: 'The plane took off smoothly despite the gusty wind.',
              b: 'After her pixel-art tutorial went viral, her channel really took off.'
            },
            options: [
              'A: Havalanmak (uçak); B: Aniden büyük başarı kazanıp popülerleşmek.',
              'A: İniş yapmak; B: Kapanmak / yayından kalkmak.',
              'A: Kıyafet çıkarmak; B: Mola vermek.'
            ],
            correctAnswer: 'A: Havalanmak (uçak); B: Aniden büyük başarı kazanıp popülerleşmek.',
            hint: 'Uçağın yerden yükselmesi mecaz olarak bir projenin "uçuşa geçmesine" dönüşür!',
            explanation:
              '"Take off" çok anlamlı bir fiildir: uçak için "havalanmak", bir proje/kanal/kariyer için ise "bir anda büyük ivme ve başarı yakalamak" anlamına gelir.'
          },
          {
            id: 'pv2-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-multi-meaning',
            questionTr: '"Make up" fiilinin bu iki cümledeki anlam farkı nedir?',
            pair: {
              a: 'Can and Arda argued about the band\'s setlist, but they made up before rehearsal.',
              b: 'He made up a wild story about a giant owl stealing his homework.'
            },
            options: [
              'A: Kavga sonrası barışmak; B: Hayali bir hikâye / bahane uydurmak.',
              'A: Bir yüzdeyi oluşturmak; B: Tekrar sınava girmek.',
              'A: Bahane uydurmak; B: Barışmak.'
            ],
            correctAnswer: 'A: Kavga sonrası barışmak; B: Hayali bir hikâye / bahane uydurmak.',
            hint: 'A\'da tartışmadan sonra ne oldu? B\'de dev baykuş hikâyesi gerçek mi?',
            explanation:
              '"Make up" nesnesiz kullanıldığında (they made up) "barışmak", nesneyle kullanıldığında (make up a story/excuse) ise "uydurmak" anlamını verir.'
          }
        ]
      },
      // TIER 2 (3 SPOT-ERROR + 2 CONTRAST + 4 MCQ = 9)
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: '3 parçalı fiil tuzaklarını ayıkla, çok anlamlılık ve eş anlamlıları derinleştir',
        cefr: 'B2',
        exercises: [
          {
            id: 'pv2-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-traps',
            instructionTr: '"Look forward to" kalıbındaki fiil formu hatasını bul ve düzelt.',
            segments: [
              'Everyone in our robotics club',
              'is looking forward',
              'to test the new drone',
              'on the football field.'
            ],
            errorIndex: 2,
            correctionOptions: ['to testing the new drone', 'test the new drone', 'to tested the new drone'],
            correctFix: 'to testing the new drone',
            hint: '"Look forward to" sonrasında fiil yalın mı yoksa -ing takılı mı gelir?',
            explanation:
              '"Look forward to" kalıbındaki "to" bir edat olduğundan ardından mutlaka V-ing (gerund) gelir: "looking forward to testing the new drone".'
          },
          {
            id: 'pv2-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-traps',
            instructionTr: '3 parçalı phrasal verb\'de yapılan zamir yerleştirme hatasını yakala.',
            segments: [
              'That buzzing microphone',
              'ruined our whole recording;',
              'I can\'t put up it with',
              'for another minute!'
            ],
            errorIndex: 2,
            correctionOptions: ['I can\'t put up with it', 'I can\'t put it up with', 'I can\'t put with up it'],
            correctFix: 'I can\'t put up with it',
            hint: '3 parçalı phrasal verb\'ler bölünebilir mi? Zamir ("it") nereye gitmeli?',
            explanation:
              'Üç parçalı phrasal verb\'ler (put up with, come up with, run out of) ASLA bölünmez; zamir bile olsa daima en sona konur: "I can\'t put up with it."'
          },
          {
            id: 'pv2-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-traps',
            instructionTr: '"Büyümek" ile "çocuk yetiştirmek" arasındaki phrasal verb karışıklığını düzelt.',
            segments: [
              'My grandparents',
              'grew up three kids',
              'in a small wooden house',
              'near the Black Sea coast.'
            ],
            errorIndex: 1,
            correctionOptions: ['brought up three kids', 'picked up three kids', 'made up three kids'],
            correctFix: 'brought up three kids',
            hint: '"Grow up" nesne almaz (kendi büyümek). Bir çocuğu "yetiştirmek" hangi fiildir?',
            explanation:
              '"Grow up" geçişsizdir (intransitive): "Three kids grew up there" doğru, ama "grew up three kids" yanlıştır! Bir çocuğu büyütüp yetiştirmek için "bring up" (geçmiş: "brought up") kullanılır.'
          },
          {
            id: 'pv2-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-multi-meaning',
            questionTr: '"Work out" fiili bu iki cümlede hangi iki farklı anlamda kullanılmıştır?',
            pair: {
              a: 'We need to work out how much paint the backdrop requires.',
              b: 'Our travel plan seemed chaotic at first, but everything worked out in the end.'
            },
            options: [
              'A: Hesaplamak / çözmek; B: İyi sonuçlanmak / yoluna girmek.',
              'A: Spor yapmak; B: İptal olmak.',
              'A: İşi bırakmak; B: Hesaplamak.'
            ],
            correctAnswer: 'A: Hesaplamak / çözmek; B: İyi sonuçlanmak / yoluna girmek.',
            hint: 'Boya miktarı hesaplanır; karmaşık plan ise sonunda yoluna girer!',
            explanation:
              '"Work out" (1) bir miktarı/sorunu hesaplayıp çözmek (A), (2) olayların sonunda iyi gitmesi ve yoluna girmesi (B) ve (3) spor yapmak anlamlarına gelir.'
          },
          {
            id: 'pv2-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-synonyms',
            questionTr: 'Aşağıdaki iki akademik cümlenin phrasal verb ↔ tek kelime eş anlamlısı hangisinde doğru eşleştirilmiştir?',
            pair: {
              a: 'The biology club carried out a water-quality test at the lake.',
              b: 'The biology club looked into the sudden drop in oxygen levels.'
            },
            options: [
              'carried out = conducted (yürüttü/uyguladı); looked into = investigated (araştırdı/inceledi).',
              'carried out = postponed (erteledi); looked into = rejected (reddetti).',
              'carried out = encountered (rastladı); looked into = tolerated (katlandı).'
            ],
            correctAnswer:
              'carried out = conducted (yürüttü/uyguladı); looked into = investigated (araştırdı/inceledi).',
            hint: 'Deney yürütmek (carry out) ile bir gizemi araştırmak (look into) eş anlamlılarını düşün.',
            explanation:
              'Bilimsel ve akademik metinlerde "carry out an experiment/test" = "conduct" (yürütmek), "look into a problem" = "investigate" (araştırmak) eşleşmesi çok sık görülür.'
          },
          {
            id: 'pv2-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'He thought he could ___ using a cheat code in the tournament, but the replay exposed him immediately.',
            options: ['get away with', 'live up to', 'look up to', 'cut down on'],
            correctAnswer: 'get away with',
            hint: 'Kuralı çiğneyip "cezasız sıyrılmak / yanına kâr kalmak" = ...',
            explanation:
              '"Get away with (doing) something" yanlış bir şey yapıp yakalanmadan, cezasız sıyrılmak demektir ("yanına kâr kalacağını sandı").',
            vocabSpotlight: {
              word: 'get away with',
              meaningTr: 'cezasız sıyrılmak, yanına kâr kalmak',
              example: 'Nobody gets away with cheating in an official chess tournament.'
            }
          },
          {
            id: 'pv2-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'Ege ___ his co-op gaming partner after a heated argument, but they apologized the next day.',
            options: ['fell out with', 'came up with', 'ran out of', 'caught up with'],
            correctAnswer: 'fell out with',
            hint: 'Sert bir tartışma sonrası "biriyle bozuşmak / küsmek" hangi 3 parçalı fiil?',
            explanation:
              '"Fall out with someone" biriyle kavga edip arasının açılması, bozuşması demektir. (Tam zıttı "make up" = barışmak!)'
          },
          {
            id: 'pv2-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            prompt: 'Everyone was super excited for the sci-fi trilogy finale, and thankfully it totally ___ the hype!',
            options: ['lived up to', 'put up with', 'cut down on', 'got away with'],
            correctAnswer: 'lived up to',
            hint: 'Büyük beklentilerin ve heyecanın "hakkını vermek / karşılamak" = ...',
            explanation:
              '"Live up to expectations / the hype" yüksek beklentileri karşılamak, umulduğu kadar iyi çıkmak demektir.',
            vocabSpotlight: {
              word: 'hype',
              meaningTr: 'büyük heyecan, abartılı beklenti / tanıtım rüzgârı',
              example: 'The indie RPG actually lived up to all the online hype.'
            }
          },
          {
            id: 'pv2-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-multi-meaning',
            prompt: 'Without taking a single formal lesson, Lara ___ conversational Italian just by listening to podcasts and chatting.',
            options: ['picked up', 'brought up', 'made up', 'took off'],
            correctAnswer: 'picked up',
            hint: 'Bir dili veya beceriyi ders almadan doğal yoldan "kapmak / öğrenmek" hangisi?',
            explanation:
              '"Pick up" sadece yerden almak veya arabayla almak demek değildir; bir dili ya da beceriyi pratik içinde kendiliğinden öğrenmek anlamına da gelir.'
          }
        ]
      },
      // TIER 3 (2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ = 9)
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Akademik eş anlamlı dönüşümler yap ve B2–C1 paragraflarında ustalaş',
        cefr: 'C1',
        exercises: [
          {
            id: 'pv2-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-synonyms',
            titleTr: 'Genç Deniz Biyolojisi Keşif Gezisi',
            passageParts: [
              'Last summer, our high school marine club ',
              ' a coastal survey along the Aegean bays to measure seagrass health. While snorkeling near a rocky reef, two students unexpectedly ',
              ' an unusual cluster of glowing jellyfish. Our biology teacher immediately contacted a university lab so researchers could ',
              ' what caused the sudden bloom.'
            ],
            blanks: [
              {
                id: 1,
                options: ['carried out', 'turned down', 'put off'],
                correctAnswer: 'carried out',
                noteTr: 'Bilimsel araştırma/anket yürütmek (= conduct) → carried out.'
              },
              {
                id: 2,
                options: ['came across', 'brought about', 'caught up with'],
                correctAnswer: 'came across',
                noteTr: 'Beklenmedik biçimde rastlamak (= encounter) → came across.'
              },
              {
                id: 3,
                options: ['look into', 'put up with', 'make up'],
                correctAnswer: 'look into',
                noteTr: 'Nedenini bilimsel olarak araştırmak (= investigate) → look into.'
              }
            ],
            hint: 'Her boşluğu akademik ikiziyle eşleştir: conduct → ?, encounter → ?, investigate → ?.',
            explanation:
              'Bu paragraf üç güçlü B2–C1 phrasal verb/eş anlamlı çiftini test eder: "carry out a survey" (conduct), "come across" (encounter) ve "look into" (investigate).',
            vocabSpotlight: {
              word: 'carry out',
              meaningTr: 'yürütmek, gerçekleştirmek (= conduct)',
              example: 'Astronauts carry out dozens of microgravity experiments aboard the ISS.'
            }
          },
          {
            id: 'pv2-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            titleTr: 'Lise Indie Oyun Stüdyosu Hikâyesi',
            passageParts: [
              'Three 9th-grade friends ',
              ' the concept for a cozy astronomy puzzle game during winter break. When they uploaded a free demo online, it quickly ',
              ' and reached fifty thousand downloads in a single week! Players agreed that the full release completely ',
              ' the excitement around the demo.'
            ],
            blanks: [
              {
                id: 1,
                options: ['came up with', 'ran out of', 'fell out with'],
                correctAnswer: 'came up with',
                noteTr: 'Oyun fikrini / konseptini üretmek → came up with.'
              },
              {
                id: 2,
                options: ['took off', 'worked out', 'brought up'],
                correctAnswer: 'took off',
                noteTr: 'Hızla popülerleşip büyük başarı yakalamak → took off.'
              },
              {
                id: 3,
                options: ['lived up to', 'cut down on', 'got away with'],
                correctAnswer: 'lived up to',
                noteTr: 'Oluşan büyük beklentiyi ve heyecanı karşılamak → lived up to.'
              }
            ],
            hint: 'Sırasıyla: fikir üretmek, aniden patlama/başarı yapmak ve beklentileri karşılamak.',
            explanation:
              'İlk boşluk yaratıcı fikir üretmeyi ("came up with"), ikincisi bir projenin hızla parlamasını ("took off"), üçüncüsü ise yüksek beklentilerin hakkını vermeyi ("lived up to") anlatır.'
          },
          {
            id: 'pv2-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-synonyms',
            sourceSentence: 'The climate club is investigating how solar panels can power the school greenhouse.',
            keyword: 'LOOKING',
            instructionTr: '"Investigate" fiilini eş anlamlı phrasal verb ile değiştirerek cümleyi tamamla.',
            targetPrefix: 'The climate club is ',
            targetSuffix: ' how solar panels can power the school greenhouse.',
            acceptedAnswers: ['looking into'],
            hint: 'Investigate = "look ___" (Present Continuous).',
            explanation:
              'Akademik "investigate" (araştırmak, incelemek) fiilinin doğal phrasal verb karşılığı "look into"dur: "is looking into".',
            vocabSpotlight: {
              word: 'investigate',
              meaningTr: 'araştırmak, incelemek (= look into)',
              example: 'Engineers are investigating a faster way to charge solid-state batteries.'
            }
          },
          {
            id: 'pv2-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-synonyms',
            sourceSentence: 'She rejected the offer to switch basketball teams because she loved her current squad.',
            keyword: 'TURNED',
            instructionTr: '"Reject" (reddetmek) yerine uygun phrasal verb kullanarak cümleyi yeniden yaz.',
            targetPrefix: 'She ',
            targetSuffix: ' the offer to switch basketball teams because she loved her current squad.',
            acceptedAnswers: ['turned down'],
            hint: 'Bir teklifi reddetmek (= reject / decline) → "turn ___" (Past Simple).',
            explanation:
              '"Turn down" sadece sesi kısmak değil, aynı zamanda bir teklifi veya daveti reddetmek (= reject/decline) anlamına gelir: "She turned down the offer."'
          },
          {
            id: 'pv2-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-synonyms',
            sourceSentence: 'New battery technology has caused major improvements in electric bicycles.',
            keyword: 'BROUGHT',
            instructionTr: '"Cause" (yol açmak, doğurmak) yerine eş anlamlı phrasal verb\'ü kullan.',
            targetPrefix: 'New battery technology has ',
            targetSuffix: ' major improvements in electric bicycles.',
            acceptedAnswers: ['brought about'],
            hint: 'Büyük değişimlere yol açmak (= cause / trigger) → "bring ___" (V3: brought).',
            explanation:
              'Olumlu ya da önemli değişimlere "yol açmak / sebep olmak" için "bring about" (= cause) kullanılır. Present Perfect olduğu için "has brought about" doğrudur.',
            vocabSpotlight: {
              word: 'bring about',
              meaningTr: 'yol açmak, doğurmak (= cause)',
              example: 'Student-led recycling drives brought about a huge drop in campus waste.'
            }
          },
          {
            id: 'pv2-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-traps',
            instructionTr: '3 parçalı phrasal verb\'deki yanlış edat kullanımını bul ve düzelt.',
            segments: [
              'Halfway up the canyon trail,',
              'we completely',
              'ran out from water',
              'and had to turn back.'
            ],
            errorIndex: 2,
            correctionOptions: ['ran out of water', 'ran off of water', 'ran down on water'],
            correctFix: 'ran out of water',
            hint: '"Tükenmek / elinde kalmamak" kalıbı "from" ile mi yoksa "of" ile mi kurulur?',
            explanation:
              'Türkçedeki "-den" eki yüzünden "from" yazmak sık yapılan bir hatadır; doğru 3 parçalı kalıp her zaman "run out of" (geçmiş: "ran out of") şeklindedir.'
          },
          {
            id: 'pv2-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-three-part',
            instructionTr: '"Tahammül etmek / katlanmak" anlamındaki 3 parçalı fiildeki yanlış edatı düzelt.',
            segments: [
              'No young player',
              'should ever have to',
              'put out with',
              'rude messages in online games.'
            ],
            errorIndex: 2,
            correctionOptions: ['put up with', 'put down with', 'put away with'],
            correctFix: 'put up with',
            hint: '"Tolerate" (katlanmak) anlamını veren doğru 3 parçalı kalıp hangisi?',
            explanation:
              '"Put out" (ateş söndürmek) ile karıştırılmamalıdır: bir şeye katlanmak, tahammül etmek daima "put up with" kalıbıyla ifade edilir.'
          },
          {
            id: 'pv2-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-multi-meaning',
            prompt: 'Shh! Don\'t ___ the surprise concert tickets while Selin is standing right next to us!',
            options: ['bring up', 'make up', 'pick up', 'work out'],
            correctAnswer: 'bring up',
            hint: 'Sohbette bir konuyu "açmak / gündeme getirmek" anlamındaki çok anlamlı fiil hangisi?',
            explanation:
              '"Bring up" hem çocuk yetiştirmek hem de bir konuşmada bir konuyu açmak, sözünü etmek (= mention) anlamına gelir.',
            vocabSpotlight: {
              word: 'bring up',
              meaningTr: '1) konuyu açmak (= mention) 2) çocuk yetiştirmek',
              example: 'I\'m glad you brought up the audio issue before the live stream.'
            }
          },
          {
            id: 'pv2-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'phrasal_verbs',
            ruleRef: 'pv2-multi-meaning',
            prompt: 'Wind and solar energy now ___ nearly forty percent of the island\'s total electricity supply.',
            options: ['make up', 'take off', 'bring about', 'carry out'],
            correctAnswer: 'make up',
            hint: 'Bir bütünün belirli bir yüzdesini/parçasını "oluşturmak" (= constitute) hangisi?',
            explanation:
              '"Make up" akademik ve bilimsel metinlerde "constitute / form" (bir bütünün belirli bir oranını oluşturmak) anlamında sıkça kullanılır.',
            vocabSpotlight: {
              word: 'constitute',
              meaningTr: 'oluşturmak, teşkil etmek (= make up)',
              example: 'Oceans constitute more than seventy percent of Earth\'s surface.'
            }
          }
        ]
      }
    ]
  }
];
