import { GrammarLesson, GrammarTopic } from '../../types/grammarLesson';

export const track1TensesLessons: GrammarLesson[] = [
  // =========================================================================
  // LESSON 1: Present Tenses (Şimdiki ve Geniş Zamanlar)
  // =========================================================================
  {
    topic: GrammarTopic.PresentTenses,
    track: 'tenses',
    order: 1,
    title: 'Present Tenses',
    turkishTitle: 'Şimdiki ve Geniş Zamanlar',
    subtitle:
      'Rutinlerden anlık eylemlere, durum fiillerinin çift anlamlarından geçmişi bugüne bağlayan Present Perfect köprüsüne kadar tüm şimdiki zamanlar.',
    cefrRange: 'B1',
    estimatedMinutes: 15,
    iconName: 'Clock',
    accentColor: '#58a6ff',
    grammarCategory: 'present_simple',
    summaryPoints: [
      'Present Simple kalıcı alışkanlıkları, bilimsel gerçekleri ve sabit gerçekleri anlatır; Present Continuous ise tam şu anı, geçici dönemleri ve değişen eğilimleri yakalar.',
      'Durum fiilleri (know, belong, own, believe) duygu, bilgi ve sahiplik anlattığında -ing almaz; ancak think, have, see, taste ve look eylem anlamına geçince -ing alabilir.',
      'Present Perfect geçmişte başlayıp bugüne uzanan durumları veya bugünü etkileyen sonuçları verir; for süre miktarını, since ise başlangıç noktasını gösterir.',
      'Present Perfect Simple tamamlanan sonuca ve sayıya odaklanırken (three chapters), Present Perfect Continuous sürecin kendisine ve gözle görülür yan etkiye odaklanır.'
    ],
    keyVocabulary: [
      {
        word: 'figure out',
        meaningTr: 'çözmek, anlamak (bir sorunu veya gizemi)',
        partOfSpeech: 'phrasal verb',
        example: 'We still haven\'t figured out why the rover sensor keeps restarting.'
      },
      {
        word: 'come across',
        meaningTr: 'tesadüfen karşılaşmak, rastlamak',
        partOfSpeech: 'phrasal verb',
        example: 'I have never come across such a strange bug in Python before.'
      },
      {
        word: 'depend on',
        meaningTr: '-e bağlı olmak, güvenmek',
        partOfSpeech: 'phrasal verb',
        example: 'A telescope\'s clarity depends on the weather and light pollution.'
      },
      {
        word: 'keep track of',
        meaningTr: 'takip etmek, kaydını tutmak',
        partOfSpeech: 'collocation',
        example: 'Our astronomy club keeps track of every meteor shower in a shared notebook.'
      },
      {
        word: 'get the hang of',
        meaningTr: 'elini alıştırmak, mantığını kavramak',
        partOfSpeech: 'idiom',
        example: 'I have been practicing barre chords all week and I\'m finally getting the hang of them.'
      },
      {
        word: 'break down',
        meaningTr: 'bozulmak, arızalanmak (makine/sistem)',
        partOfSpeech: 'phrasal verb',
        example: 'The 3D printer in the lab always breaks down right before a science fair.'
      },
      {
        word: 'tend to',
        meaningTr: 'eğiliminde olmak, genellikle yapmak',
        partOfSpeech: 'verb pattern',
        example: 'High-altitude clouds tend to scatter starlight during winter nights.'
      }
    ],
    modules: [
      {
        id: 'pt-timeline',
        kind: 'timeline',
        title: 'Zaman Çizgisinde Şimdiki Zaman Ailesi',
        subtitle: 'Her şimdiki zamanın odaklandığı zaman penceresini tek bakışta gör.',
        items: [
          {
            label: 'Present Simple',
            badge: 'Genel & Kalıcı',
            position: 'always',
            description: 'Her zaman geçerli gerçekler, bilimsel yasalar ve tekrar eden rutinler.',
            example: 'Jupiter rotates on its axis in less than ten hours.',
            translationTr: 'Jüpiter kendi ekseni etrafında on saatten kısa sürede döner.'
          },
          {
            label: 'Stative Verbs',
            badge: 'Durum & Algı',
            position: 'always',
            description: 'Eylem değil zihinsel durum, sahiplik veya duyu bildiren fiiller (-ing almaz).',
            example: 'This vintage guitar belongs to my older sister.',
            translationTr: 'Bu klasik gitar ablama ait.'
          },
          {
            label: 'Present Continuous',
            badge: 'Tam Şu An & Geçici',
            position: 'now',
            description: 'Konuşma anında süren işler, bu döneme özgü geçici alışkanlıklar ve yükselen trendler.',
            example: 'I am learning Blender this semester to animate a short film.',
            translationTr: 'Kısa film canlandırmak için bu dönem Blender öğreniyorum.'
          },
          {
            label: 'Present Perfect Simple',
            badge: 'Geçmiş → Bugün (Sonuç)',
            position: 'past-to-now',
            description: 'Geçmişte başlayıp süren durumlar, yaşam deneyimleri ve bugünü etkileyen tamamlanmış sonuçlar.',
            example: 'I have known Deniz since we joined the coding club in sixth grade.',
            translationTr: 'Altıncı sınıfta kodlama kulübüne katıldığımızdan beri Deniz\'i tanıyorum.'
          },
          {
            label: 'Present Perfect Continuous',
            badge: 'Geçmiş → Bugün (Süreç)',
            position: 'past-to-now',
            description: 'Geçmişte başlayıp hâlâ süren ya da az önce bitip izi kalan kesintisiz eylemler.',
            example: 'My fingers are sore because I have been rehearsing that solo all afternoon.',
            translationTr: 'Tüm öğleden sonra o soloyu prova ettiğim için parmaklarım ağrıyor.'
          }
        ]
      },
      {
        id: 'pt-formulas',
        kind: 'formulas',
        title: 'Dört Temel Kalıp ve Kurulum',
        subtitle: 'Yardımcı fiilleri ve fiil çekimlerini karıştırmadan hızlıca karşılaştır.',
        groups: [
          {
            name: 'Present Simple',
            badge: 'V1 / V-s',
            positive: 'Subject + V1 (he/she/it + V-s/es)',
            negative: 'Subject + do / does not + V1',
            question: 'Do / Does + Subject + V1?',
            note: 'Soru ve olumsuzda fiil yalın hâle (V1) döner: Does she play? (plays değil!).'
          },
          {
            name: 'Present Continuous',
            badge: 'am/is/are + V-ing',
            positive: 'Subject + am / is / are + V-ing',
            negative: 'Subject + am / is / are not + V-ing',
            question: 'Am / Is / Are + Subject + V-ing?',
            note: 'Sadece tam şu an için değil; "this week / these days" gibi geçici süreçler için de kullanılır.'
          },
          {
            name: 'Present Perfect Simple',
            badge: 'have/has + V3',
            positive: 'Subject + have / has + V3 (past participle)',
            negative: 'Subject + haven\'t / hasn\'t + V3',
            question: 'Have / Has + Subject + V3?',
            note: 'just, already, yet, ever, never, so far, for ve since en güçlü ipuçlarıdır.'
          },
          {
            name: 'Present Perfect Continuous',
            badge: 'have/has been + V-ing',
            positive: 'Subject + have / has + been + V-ing',
            negative: 'Subject + haven\'t / hasn\'t + been + V-ing',
            question: 'Have / Has + Subject + been + V-ing?',
            note: 'Durum fiilleriyle (know, own, believe) kullanılmaz; bunlarda Present Perfect Simple seçilir.'
          }
        ]
      },
      {
        id: 'pt-usage',
        kind: 'usage-cards',
        title: 'Kullanım İncelikleri ve Çift Anlamlı Fiiller',
        subtitle: 'B1 seviyesinden B2\'ye sıçratan kritik anlam farkları.',
        cards: [
          {
            heading: 'Kalıcı Rutin vs Geçici Dönem (ve Rahatsız Eden "always")',
            logic: 'Present Simple genel düzeni anlatır. Present Continuous geçici durumları ve "always" ile birlikte tekrarlanan sinir bozucu alışkanlıkları ifade eder.',
            signalWords: ['usually', 'tend to', 'this semester', 'currently', 'always + V-ing'],
            examples: [
              {
                en: 'Our robotics club meets every Thursday after school.',
                highlight: 'meets',
                tr: 'Robotik kulübümüz her perşembe okuldan sonra toplanır.'
              },
              {
                en: 'We are meeting twice a week this month to prepare for the tournament.',
                highlight: 'are meeting',
                tr: 'Turnuvaya hazırlanmak için bu ay haftada iki kez toplanıyoruz.',
                note: 'Geçici program değişikliği → Present Continuous.'
              },
              {
                en: 'My little brother is always borrowing my headphones without asking!',
                highlight: 'is always borrowing',
                tr: 'Küçük kardeşim kulaklığımı hep sormadan ödünç alıyor!',
                note: 'Şikâyet/sitem tonu → always + Present Continuous.'
              }
            ]
          },
          {
            heading: 'Durum Fiilleri ve Çift Anlamlı 5 Kritik Fiil',
            logic: 'think, have, see, taste ve look fiilleri "durum" bildirirken yalın kalır; "aktif eylem" bildirirken -ing alır.',
            formula: 'State (Simple) ≠ Action (Continuous)',
            signalWords: ['think', 'have', 'see', 'taste', 'look'],
            examples: [
              {
                en: 'I think this indie game has an incredible soundtrack.',
                highlight: 'think',
                tr: 'Bence bu bağımsız oyunun harika bir müziği var.',
                note: 'Fikir/görüş = durum → Present Simple.'
              },
              {
                en: 'I am thinking about designing a pixel-art level over the weekend.',
                highlight: 'am thinking',
                tr: 'Hafta sonu piksel sanatlı bir bölüm tasarlamayı düşünüyorum.',
                note: 'Zihninde değerlendirme süreci = eylem → Present Continuous.'
              },
              {
                en: 'The tomato soup tastes amazing, and the chef is tasting the pasta sauce now.',
                highlight: 'tastes',
                tr: 'Domates çorbasının tadı harika; şef de şu an makarna sosunu tadıyor.',
                note: 'tastes = tadı öyle (durum) / is tasting = tadına bakıyor (eylem).'
              }
            ]
          },
          {
            heading: 'Present Perfect: Sonuç, Deneyim ve Bitmemiş Zaman',
            logic: 'Eylemin tam ne zaman olduğu değil, şu anki etkisi veya bugüne kadar kaç kez yaşandığı önemlidir.',
            signalWords: ['just', 'already', 'yet', 'ever', 'never', 'so far', 'recently'],
            examples: [
              {
                en: 'I have just uploaded our astronomy podcast to the school website.',
                highlight: 'have just uploaded',
                tr: 'Astronomi podcast\'imizi okul web sitesine az önce yükledim.'
              },
              {
                en: 'Have you figured out the final puzzle in the escape room game yet?',
                highlight: 'Have you figured out',
                tr: 'Kaçış odası oyunundaki son bulmacayı hâlâ çözmedin mi / çözdün mü?'
              },
              {
                en: 'Ece has been to the planetarium twice, and she wants to go again.',
                highlight: 'has been to',
                tr: 'Ece gezegen evine iki kez gitti ve tekrar gitmek istiyor.',
                note: 'been to = gidip döndü / gone to = gitti, hâlâ orada.'
              }
            ]
          },
          {
            heading: 'Present Perfect Continuous: Süreç ve Gözle Görülür İz',
            logic: 'Bir işin ne kadar süredir kesintisiz devam ettiğini ya da az önce bittiğini gösteren fiziksel kanıtları vurgular.',
            signalWords: ['for two hours', 'since morning', 'all afternoon', 'lately', 'How long...?'],
            examples: [
              {
                en: 'We have been debugging this Python script since four o\'clock.',
                highlight: 'have been debugging',
                tr: 'Saat dörtten beri bu Python kodundaki hataları ayıklıyoruz.'
              },
              {
                en: 'Your sneakers are covered in mud — have you been hiking in the forest?',
                highlight: 'have you been hiking',
                tr: 'Spor ayakkabıların çamur içinde — ormanda yürüyüş mü yapıyordun?',
                note: 'Şimdiki kanıt (çamurlu ayakkabı) + az önce biten uzun eylem.'
              }
            ]
          }
        ]
      },
      {
        id: 'pt-contrast',
        kind: 'contrast-table',
        title: 'Present Perfect Simple vs Present Perfect Continuous',
        subtitle: 'Aynı geçmiş-bugün köprüsünde hangisini seçeceğini 5 net ölçüt belirler.',
        leftHeader: 'Present Perfect Simple (have/has + V3)',
        rightHeader: 'Present Perfect Continuous (have/has been + V-ing)',
        rows: [
          {
            aspect: 'Ana Odak',
            leftText: 'Tamamlanmış sonuç veya başarı',
            leftExample: 'I have repaired my bike, so we can ride to the park.',
            rightText: 'Devam eden veya yoğun çaba gerektiren süreç',
            rightExample: 'I have been repairing my bike all morning, so my hands are greasy.'
          },
          {
            aspect: 'Sayı & Miktar ("How many?")',
            leftText: 'Biten adet/miktar belirtildiğinde ZORUNLUDUR',
            leftExample: 'She has written four short stories this term.',
            rightText: 'Biten kesin adetle KULLANILMAZ',
            rightExample: 'She has been writing short stories since September.'
          },
          {
            aspect: 'Süre ("How long?")',
            leftText: 'Özellikle durum fiilleri ve kalıcı durumlarda',
            leftExample: 'I have owned this sketchbook for two years.',
            rightText: 'Aktif ve geçici süreçlerin uzunluğunda çok doğal',
            rightExample: 'He has been sketching comic characters for two hours.'
          },
          {
            aspect: 'Durum Fiilleri (know, believe, own)',
            leftText: 'Her zaman Simple biçimi kullanılır',
            leftExample: 'We have known each other since primary school.',
            rightText: 'Durum fiilleriyle kullanılmaz',
            rightExample: '(Yanlış: have been knowing → Doğru: have known)'
          },
          {
            aspect: 'Bitiş Durumu',
            leftText: 'Eylem genellikle tamamlanmıştır',
            leftExample: 'I have read the manga you lent me — the ending shocked me!',
            rightText: 'Eylem hâlâ sürüyor ya da yarıda olabilir',
            rightExample: 'I have been reading the manga you lent me; I\'m halfway through.'
          }
        ],
        takeaway: 'Soru "Kaç tane / bitti mi?" ise Simple; "Ne kadar süredir / neden yorgunsun?" ise Continuous seç!'
      },
      {
        id: 'pt-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünmekten Doğan 5 Klasik Tuzak',
        subtitle: 'Türkçedeki "-yor" eki İngilizcede üç farklı zamana bölünür; bu tuzaklara düşme!',
        traps: [
          {
            wrong: 'I am knowing Kerem for five years.',
            right: 'I have known Kerem for five years.',
            whyTr: 'Türkçede "beş yıldır tanıyorum" derken şimdiki zaman (-yor) kullanırız. İngilizcede geçmişte başlayıp süren durumlar Present Perfect ister; ayrıca "know" durum fiili olduğu için -ing alamaz.'
          },
          {
            wrong: 'She is living in Izmir since 2021.',
            right: 'She has lived / has been living in Izmir since 2021.',
            whyTr: '"2021\'den beri yaşıyor" cümlesindeki "since" belirteci geçmişten bugüne köprü kurar; Present Continuous bu köprüyü kuramaz.'
          },
          {
            wrong: 'I am thinking this sci-fi trilogy is overrated.',
            right: 'I think this sci-fi trilogy is overrated.',
            whyTr: 'Türkçede fikir belirtirken "düşünüyorum" deriz. İngilizcede görüş/kanaat bildirirken "think" durum fiilidir ve Present Simple kullanılır.'
          },
          {
            wrong: 'I have been coding three game levels today.',
            right: 'I have coded three game levels today.',
            whyTr: '"Three game levels" tamamlanmış kesin bir miktar verir. Sayılabilir bitmiş çıktılarda Present Perfect Continuous değil, Simple kullanılır.'
          },
          {
            wrong: 'Have you seen the meteor shower last night?',
            right: 'Did you see the meteor shower last night?',
            whyTr: '"Last night" tamamen bitmiş ve kapalı bir geçmiş zamandır. Belirli geçmiş zaman zarflarıyla Present Perfect asla kullanılmaz.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'pt-qc-1',
        prompt: 'Hangisi "Bence bu bulmaca çok zekice" anlamında doğrudur?',
        options: [
          'I am thinking this puzzle is super clever.',
          'I think this puzzle is super clever.',
          'I have been thinking this puzzle is super clever.'
        ],
        correctIndex: 1,
        explanationTr: 'Fikir/görüş belirtirken "think" durum fiilidir ve Present Simple ile kullanılır. "I am thinking about..." ise bir şeyi kafanda değerlendirme eylemini anlatır.'
      },
      {
        id: 'pt-qc-2',
        prompt: 'Boşluğu doğru doldur: "Selin ___ in the school orchestra since seventh grade."',
        options: ['is playing', 'plays', 'has been playing'],
        correctIndex: 2,
        explanationTr: '"Since seventh grade" geçmişte başlayan ve hâlâ devam eden bir süreci gösterir; bu yüzden Present Continuous değil Present Perfect (Simple/Continuous) gerekir.'
      },
      {
        id: 'pt-qc-3',
        prompt: 'Hangi cümle kitabı tamamen bitirdiğini anlatır?',
        options: [
          'I have read your fantasy novel — what a twist at the end!',
          'I have been reading your fantasy novel all week.'
        ],
        correctIndex: 0,
        explanationTr: 'Present Perfect Simple (have read) tamamlanmış sonucu vurgular. Present Perfect Continuous (have been reading) ise okuma sürecinin devam ettiğini hissettirir.'
      }
    ],
    quizzes: [
      // -------- TIER 1 (B1): 7 MCQ + 2 CONTRAST --------
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Present Simple, Continuous ve Perfect yapılarını temel ipuçlarıyla ayırt et.',
        cefr: 'B1',
        exercises: [
          {
            id: 'pt-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_simple',
            ruleRef: 'pt-timeline',
            context: 'Astronomi kulübü notları',
            prompt: 'Light from the Sun ___ about eight minutes to reach Earth.',
            options: ['is taking', 'takes', 'has taken', 'has been taking'],
            correctAnswer: 'takes',
            hint: 'Değişmeyen bir doğa ve bilim yasasından söz ediyoruz; hangi zaman kullanılır?',
            explanation: 'Bilimsel gerçekler ve her zaman geçerli doğa yasaları Present Simple ile ifade edilir. "Light" tekil özne olduğu için fiil -s alır: "takes". "Is taking" yalnızca şu anki geçici bir olayı anlatırdı.'
          },
          {
            id: 'pt-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pt-usage',
            context: 'Okul fotoğrafçılık kulübü',
            prompt: 'Usually I shoot digital photos, but this semester I ___ how to develop film in a darkroom.',
            options: ['learn', 'have learned', 'am learning', 'am learn'],
            correctAnswer: 'am learning',
            hint: '"Usually" ile "this semester" arasındaki geçici dönem karşıtlığına dikkat et.',
            explanation: '"This semester" (bu dönem) kalıcı rutinden ayrılan geçici bir öğrenme sürecini gösterir. Bu nedenle Present Continuous ("am learning") gerekir; "learn" genel rutini anlatırdı ve "am learn" dilbilgisel olarak yanlıştır.'
          },
          {
            id: 'pt-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_simple',
            ruleRef: 'pt-usage',
            prompt: 'Whether we can spot Saturn tonight completely ___ on how clear the sky is.',
            options: ['is depending', 'depends', 'has been depending', 'depend'],
            correctAnswer: 'depends',
            hint: '"Depend on" bir eylem değil durum fiilidir; öznenin tekil olduğuna da bak.',
            explanation: '"Depend on" (-e bağlı olmak) bir durum fiilidir ve genellikle -ing almaz. Cümlenin öznesi "Whether we can spot Saturn tonight" tekil bir ifade sayıldığı için Present Simple\'da "depends" kullanılır.',
            vocabSpotlight: {
              word: 'depend on',
              meaningTr: '-e bağlı olmak, güvenmek',
              example: 'Our camping trip depends on the weekend forecast.'
            }
          },
          {
            id: 'pt-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-usage',
            context: 'Kodlama atölyesi',
            prompt: 'We still ___ out why our mini-drone drifts to the left when it takes off.',
            options: ['didn\'t figure', 'aren\'t figuring', 'haven\'t figured', 'don\'t figure'],
            correctAnswer: 'haven\'t figured',
            hint: 'Geçmişten bugüne kadar henüz tamamlanmamış bir sonuçtan bahsediyoruz ("still").',
            explanation: 'Sorunun şimdiye kadar çözülmediğini vurgulamak için Present Perfect olumsuz ("haven\'t figured") kullanılır. "Don\'t figure" genel bir alışkanlık anlamı verir; "aren\'t figuring" ise o anki durumu değil süreci anlatır.',
            vocabSpotlight: {
              word: 'figure out',
              meaningTr: 'çözmek, anlamak (bir sorunu/gizemi)',
              example: 'Can you help me figure out this geometry proof?'
            }
          },
          {
            id: 'pt-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-formulas',
            prompt: 'Arda ___ in the school robotics lab since last September.',
            options: ['is volunteering', 'volunteers', 'has been volunteering', 'was volunteering'],
            correctAnswer: 'has been volunteering',
            hint: '"Since last September" geçmişteki bir başlangıç noktasını bugüne bağlar.',
            explanation: '"Since + başlangıç zamanı" geçmişte başlayıp bugün de süren eylemleri anlatır ve Present Perfect (Simple veya Continuous) ister. Türkçedeki "Eylül\'den beri çalışıyor" ifadesi yüzünden "is volunteering" seçmek en sık yapılan hatadır.'
          },
          {
            id: 'pt-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pt-usage',
            context: 'Okul bahçesi',
            prompt: 'Why are your hands covered in blue paint? ___ posters for the music festival all afternoon?',
            options: [
              'Do you paint',
              'Have you been painting',
              'Are you painting',
              'Did you paint'
            ],
            correctAnswer: 'Have you been painting',
            hint: 'Ellerdeki boya izi ve "all afternoon" uzun süren bir etkinliğin güncel kanıtıdır.',
            explanation: 'Az önce bitmiş veya hâlâ süren uzun bir eylemin şimdiki gözle görülür izini (boyalı eller) açıklarken Present Perfect Continuous ("Have you been painting") kullanılır. "All afternoon" süre vurgusunu pekiştirir.'
          },
          {
            id: 'pt-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_simple',
            ruleRef: 'pt-usage',
            prompt: 'This homemade lemon cake ___ incredible — did you add fresh mint to it?',
            options: ['is tasting', 'tastes', 'has been tasting', 'taste'],
            correctAnswer: 'tastes',
            hint: 'Kek bir tadım eylemi yapmıyor; sahip olduğu tadı tarif ediyoruz.',
            explanation: '"Taste" bir yiyeceğin tadının nasıl olduğunu anlatırken durum fiilidir ve Present Simple ("tastes") alır. "Is tasting" yalnızca bir kişinin aktif olarak tadına bakması durumunda kullanılır.'
          },
          {
            id: 'pt-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_simple',
            ruleRef: 'pt-usage',
            questionTr: 'Aşağıdaki iki cümle arasındaki anlam farkını en doğru hangisi açıklar?',
            pair: {
              a: 'Maya thinks the new strategy game is too easy.',
              b: 'Maya is thinking about designing her own strategy game.'
            },
            options: [
              'A cümlesi Maya\'nın fikrini bildirir; B cümlesi bir planı kafasında değerlendirdiğini gösterir.',
              'A cümlesi şu anı, B cümlesi ise her zamanki alışkanlığını anlatır.',
              'İki cümle de aynı anlamdadır; yalnızca B daha resmidir.'
            ],
            correctAnswer: 'A cümlesi Maya\'nın fikrini bildirir; B cümlesi bir planı kafasında değerlendirdiğini gösterir.',
            hint: '"Think" fiilinin görüş/kanaat anlamı ile zihinsel değerlendirme anlamını ayır.',
            explanation: 'A cümlesinde "thinks" bir görüşü (opinion) bildirdiği için durum fiilidir ve -ing almaz. B cümlesinde ise "is thinking about" bir fikri zihninde tartma ve planlama sürecini (considering) anlattığı için Present Continuous kullanılır.'
          },
          {
            id: 'pt-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-contrast',
            questionTr: 'Hangi cümle konuşmacının kitabı tamamen bitirdiğini vurgular?',
            pair: {
              a: 'I\'ve read the mystery novel you recommended.',
              b: 'I\'ve been reading the mystery novel you recommended.'
            },
            options: [
              'A cümlesi — bitmiş sonuca odaklanır.',
              'B cümlesi — -ing eki eylemin bittiğini gösterir.',
              'Her ikisi de kitabın yarım kaldığını gösterir.'
            ],
            correctAnswer: 'A cümlesi — bitmiş sonuca odaklanır.',
            hint: 'Present Perfect Simple ile Continuous arasındaki "sonuç vs süreç" farkını hatırla.',
            explanation: 'Present Perfect Simple ("I\'ve read") eylemin tamamlandığını ve sonucun hazır olduğunu gösterir. Present Perfect Continuous ("I\'ve been reading") ise okuma sürecinin devam ettiğini, kitabın büyük ihtimalle henüz bitmediğini ima eder.'
          }
        ]
      },

      // -------- TIER 2 (B2): 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ --------
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Türkçe kaynaklı durum fiili tuzaklarını, miktar kısıtlarını ve ince nüansları yakala.',
        cefr: 'B2',
        exercises: [
          {
            id: 'pt-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-traps',
            instructionTr: 'Türkçe düşünmekten doğan zaman hatasını bul ve doğru hâliyle değiştir.',
            segments: [
              'I am knowing',
              'my lab partner Mert',
              'for four years,',
              'and we make a great team.'
            ],
            errorIndex: 0,
            correctionOptions: ['I have known', 'I know', 'I have been knowing'],
            correctFix: 'I have known',
            hint: '"For four years" geçmişten bugüne süreyi verir ve "know" bir durum fiilidir.',
            explanation: '"Know" durum fiili olduğu için -ing alamaz ("am knowing" ve "have been knowing" yanlıştır). "For four years" ifadesi geçmişte başlayıp bugüne uzanan bir süre bildirdiğinden "I know" yetmez; Present Perfect Simple ("I have known") gerekir.'
          },
          {
            id: 'pt-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-contrast',
            instructionTr: 'Present Perfect Simple ve Continuous arasındaki kural ihlalini düzelt.',
            segments: [
              'Since nine o\'clock,',
              'Defne',
              'has been finishing five portraits',
              'for the school art exhibition.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'has finished five portraits',
              'is finishing five portraits',
              'finishes five portraits'
            ],
            correctFix: 'has finished five portraits',
            hint: '"Five portraits" bitmiş kesin bir sayı veriyor ve "finish" anlık sonuç fiilidir.',
            explanation: 'Tamamlanan kesin sayı/miktar ("five portraits") verildiğinde Present Perfect Continuous kullanılmaz; üstelik "finish" süreç değil tamamlanma bildirir. Doğru kullanım Present Perfect Simple ("has finished five portraits") olur.'
          },
          {
            id: 'pt-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_simple',
            ruleRef: 'pt-usage',
            instructionTr: '"Have" fiilinin durum ve eylem kullanımı arasındaki hatayı düzelt.',
            segments: [
              'My cousin Emre',
              'is having',
              'a really powerful telescope',
              'on his balcony.'
            ],
            errorIndex: 1,
            correctionOptions: ['has', 'is owning', 'has been having'],
            correctFix: 'has',
            hint: '"Have" sahiplik bildirirken durum fiilidir; yalnızca yemek yeme/eğlenme gibi eylemlerde -ing alır.',
            explanation: 'Burada "have" bir nesneye sahip olmak (possession) anlamındadır, dolayısıyla durum fiilidir ve -ing almaz ("has"). "Is having" yalnızca "having dinner" veya "having fun" gibi aktif eylemlerde doğru olur.'
          },
          {
            id: 'pt-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pt-usage',
            questionTr: 'İki cümlede de "always" geçiyor. B cümlesi neden Present Continuous kullanıyor?',
            pair: {
              a: 'Our basketball coach always checks our shoelaces before a match.',
              b: 'Our neighbor\'s dog is always barking at 6 a.m. on Sundays!'
            },
            options: [
              'B cümlesi konuşmacıyı rahatsız eden, tekrarlanan sinir bozucu bir durumu vurguluyor.',
              'B cümlesi yalnızca gelecek pazar günü gerçekleşecek bir planı anlatıyor.',
              'B cümlesi köpeğin hayatında ilk kez havladığını gösteriyor.'
            ],
            correctAnswer: 'B cümlesi konuşmacıyı rahatsız eden, tekrarlanan sinir bozucu bir durumu vurguluyor.',
            hint: 'Present Continuous + always yapısının duygusal tonunu hatırla.',
            explanation: 'Present Simple + always (A) nötr ve düzenli bir alışkanlığı bildirir. Present Continuous + always (B) ise konuşmacının şikâyetçi olduğu, gereğinden sık tekrarlanan ve sinir bozucu bulduğu bir davranışı vurgular.'
          },
          {
            id: 'pt-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-usage',
            questionTr: '"Been to" ve "gone to" arasındaki farka göre hangi yorum doğrudur?',
            pair: {
              a: 'Zeynep has been to the science museum.',
              b: 'Zeynep has gone to the science museum.'
            },
            options: [
              'A\'da Zeynep müzeye gidip geri dönmüştür; B\'de ise şu an hâlâ müzededir veya yoldadır.',
              'A\'da Zeynep hâlâ müzededir; B\'de ise çoktan eve dönmüştür.',
              'A geçmiş zamanı, B ise gelecek zamanı ifade eder.'
            ],
            correctAnswer: 'A\'da Zeynep müzeye gidip geri dönmüştür; B\'de ise şu an hâlâ müzededir veya yoldadır.',
            hint: '"Been" deneyim ve dönüş, "gone" ise hâlâ orada bulunma anlamı taşır.',
            explanation: '"Has been to" bir yere gidip geri döndüğünü (deneyim olarak yaşadığını) ifade eder. "Has gone to" ise kişinin oraya gittiğini ve konuşma anında hâlâ orada olduğunu (henüz dönmediğini) anlatır.'
          },
          {
            id: 'pt-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pt-usage',
            context: 'Okul çıkışı sohbeti',
            prompt: 'I can\'t join the board game match at four because I ___ my guitar teacher for an extra lesson.',
            options: ['see', 'am seeing', 'have seen', 'have been seeing'],
            correctAnswer: 'am seeing',
            hint: '"See" burada "görmek" değil, "biriyle buluşmak / görüşmek" anlamında kullanılıyor.',
            explanation: '"See" gözle algılamak anlamında durum fiilidir; ancak "biriyle görüşmek / randevusu olmak" anlamında eylem fiiline dönüşür ve planlanmış yakın buluşma için Present Continuous ("am seeing") alır.'
          },
          {
            id: 'pt-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-contrast',
            prompt: 'Can ___ the hang of 3D modeling since he joined the design club last month.',
            options: [
              'is gradually getting',
              'has gradually been getting',
              'gradually gets',
              'was gradually getting'
            ],
            correctAnswer: 'has gradually been getting',
            hint: '"Since he joined ... last month" ifadesi başlangıçtan bugüne uzanan gelişimi gösterir.',
            explanation: '"Since + geçmiş olay" ifadesi Present Continuous veya Present Simple ile değil Present Perfect ile kullanılır. Zamanla ilerleyen bir süreç anlatıldığı için "has gradually been getting" en doğal ve doğru seçimdir.',
            vocabSpotlight: {
              word: 'get the hang of',
              meaningTr: 'elini alıştırmak, mantığını kavramak',
              example: 'Once you get the hang of shortcuts, video editing gets twice as fast.'
            }
          },
          {
            id: 'pt-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_simple',
            ruleRef: 'pt-usage',
            prompt: 'Our eco-club ___ track of how much paper the school recycles, and the numbers are improving every month.',
            options: ['is keeping', 'keeps', 'has been keeping', 'kept'],
            correctAnswer: 'keeps',
            hint: 'İlk bölüm kulübün düzenli yaptığı kalıcı görevi anlatıyor.',
            explanation: 'Cümlenin ilk kısmı kulübün düzenli, rutin görevini anlattığı için Present Simple ("keeps") kullanılır; ikinci kısımdaki "are improving every month" ise değişen güncel eğilimi Present Continuous ile verir.',
            vocabSpotlight: {
              word: 'keep track of',
              meaningTr: 'takip etmek, kaydını tutmak',
              example: 'I use a small journal to keep track of new English phrasal verbs.'
            }
          },
          {
            id: 'pt-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-contrast',
            prompt: 'How long ___ that vintage camera? The lens still looks brand new!',
            options: [
              'have you been owning',
              'are you owning',
              'have you owned',
              'do you own'
            ],
            correctAnswer: 'have you owned',
            hint: '"How long" geçmişten bugüne süreyi sorar ama "own" bir durum fiilidir!',
            explanation: '"How long" ile başlayan süre sorularında genelde Continuous akla gelir; fakat "own" (sahip olmak) durum fiili olduğu için -ing alamaz. Bu yüzden kesinlikle Present Perfect Simple ("have you owned") seçilmelidir.'
          }
        ]
      },

      // -------- TIER 3 (B2/C1): 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ --------
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Bağlam içi metinlerde ve cümle dönüşümlerinde şimdiki zaman ustalığını kanıtla.',
        cefr: 'B2',
        exercises: [
          {
            id: 'pt-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-contrast',
            titleTr: 'Robotik Kulübünde Uzun Bir Akşam',
            passageParts: [
              'It is almost 6 p.m., and our team ',
              ' the navigation code for our mini-rover since lunch. Usually the ultrasonic sensor ',
              ' smoothly, yet today it keeps misreading walls. Luckily, Deniz ',
              ' three major errors so far, so we might actually test it before the lab closes.'
            ],
            blanks: [
              {
                id: 1,
                options: ['is debugging', 'has been debugging', 'debugs'],
                correctAnswer: 'has been debugging',
                noteTr: '"Since lunch" geçmişten bugüne kesintisiz süren bir çalışma olduğu için Present Perfect Continuous gerekir.'
              },
              {
                id: 2,
                options: ['works', 'is working', 'has worked'],
                correctAnswer: 'works',
                noteTr: '"Usually" genel ve alışılmış çalışma düzenini bildirdiği için Present Simple seçilir.'
              },
              {
                id: 3,
                options: ['has been fixing', 'fixes', 'has fixed'],
                correctAnswer: 'has fixed',
                noteTr: '"Three major errors so far" tamamlanmış kesin bir sayı verdiği için Present Perfect Simple zorunludur.'
              }
            ],
            hint: 'Her boşlukta zaman ipucuna bak: "since lunch" (süreç), "usually" (rutin), "three ... so far" (bitmiş sayı).',
            explanation: 'İlk boşlukta "since lunch" devam eden çabayı vurguladığı için Present Perfect Continuous ("has been debugging") gerekir. İkincide "usually" genel kuralı verir ("works"). Üçüncüde "three major errors so far" sayılabilir tamamlanmış sonuç olduğu için Present Perfect Simple ("has fixed") kullanılır.'
          },
          {
            id: 'pt-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pt-usage',
            titleTr: 'Gökyüzü Gözlem Günlüğü',
            passageParts: [
              'Winter nights ',
              ' to offer the sharpest view of Orion from our roof. This week I ',
              ' a comet that passes near the inner solar system every seventy years. Even though I own four star atlases, I ',
              ' across a sky pattern as bright as tonight\'s!'
            ],
            blanks: [
              {
                id: 1,
                options: ['are tending', 'tend', 'have tended'],
                correctAnswer: 'tend',
                noteTr: '"Tend to" genel bir eğilimi ifade eder ve rutin/gerçek anlamda Present Simple alır.'
              },
              {
                id: 2,
                options: ['track', 'am tracking', 'have been tracking'],
                correctAnswer: 'am tracking',
                noteTr: '"This week" yalnızca bu haftaya özgü geçici bir projeyi anlattığı için Present Continuous uygundur.'
              },
              {
                id: 3,
                options: ['have never come', 'am never coming', 'never come'],
                correctAnswer: 'have never come',
                noteTr: 'Şimdiye kadarki tüm yaşam deneyimini anlattığı için "never" ile Present Perfect Simple gerekir.'
              }
            ],
            hint: 'Genel eğilim ("tend"), bu haftaya özgü geçici takip ("this week") ve yaşam deneyimi ("never") ayrımlarına dikkat et.',
            explanation: 'İlk boşlukta mevsimsel genel eğilim Present Simple ("tend") ile verilir. İkinci boşlukta "this week" geçici bir gözlem etkinliğini gösterdiği için Present Continuous ("am tracking") kullanılır. Son boşlukta tüm geçmiş deneyim özetlendiğinden Present Perfect ("have never come") gerekir.',
            vocabSpotlight: {
              word: 'come across',
              meaningTr: 'tesadüfen karşılaşmak, rastlamak',
              example: 'While tidying the attic, we came across my dad\'s old comic collection.'
            }
          },
          {
            id: 'pt-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-traps',
            sourceSentence: 'I last saw Emre at summer camp.',
            keyword: 'SINCE',
            instructionTr: '"SINCE" kelimesini kullanarak anlamı değiştirmeden cümleyi yeniden kur.',
            targetPrefix: 'I ',
            targetSuffix: ' summer camp.',
            acceptedAnswers: [
              'haven\'t seen Emre since',
              'have not seen Emre since'
            ],
            hint: 'Geçmişteki son görüşmeden bugüne kadar görmediğini Present Perfect olumsuz yapıyla ifade et.',
            explanation: '"En son yaz kampında gördüm" cümlesi, "yaz kampından beri görmedim" anlamına eşittir. Başlangıç noktasından bugüne uzanan olumsuz durum için Present Perfect + since ("haven\'t seen Emre since") kullanılır.'
          },
          {
            id: 'pt-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-usage',
            sourceSentence: 'I have never watched a total lunar eclipse before.',
            keyword: 'TIME',
            instructionTr: '"TIME" kelimesini kullanarak cümleyi "This is the first..." kalıbıyla tamamla.',
            targetPrefix: 'This is the first ',
            targetSuffix: ' a total lunar eclipse.',
            acceptedAnswers: [
              'time I have watched',
              'time I\'ve watched',
              'time that I have watched',
              'time that I\'ve watched'
            ],
            hint: '"This is the first time..." kalıbından sonra İngilizcede Present Simple değil Present Perfect gelir!',
            explanation: 'Türkçede "ilk kez izliyorum" desek de İngilizcede "This is the first/second time..." yapısının ardından Present Perfect ("I have watched / I\'ve watched") kullanılır; Present Simple veya Continuous burada doğal ve doğru sayılmaz.'
          },
          {
            id: 'pt-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-contrast',
            sourceSentence: 'Kerem started learning Japanese two years ago, and he still studies it.',
            keyword: 'FOR',
            instructionTr: '"FOR" kelimesini kullanarak geçmişten bugüne süren öğrenme sürecini yeniden yaz.',
            targetPrefix: 'Kerem ',
            targetSuffix: ' two years.',
            acceptedAnswers: [
              'has been learning Japanese for',
              '\'s been learning Japanese for',
              'has learned Japanese for',
              'has studied Japanese for',
              'has been studying Japanese for'
            ],
            hint: 'İki yıl önce başlayıp hâlâ süren aktif bir öğrenme sürecini Present Perfect Continuous + for ile kur.',
            explanation: 'Geçmişte başlayıp bugün de süren aktif bir eylem "two years" gibi bir süre miktarıyla birleştiğinde Present Perfect Continuous + for ("has been learning Japanese for") en doğal yapıdır; Present Simple ("learns") burada yanlıştır.'
          },
          {
            id: 'pt-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-usage',
            instructionTr: 'B2 seviyesinde sık yapılan "the second time" zaman hatasını bul ve düzelt.',
            segments: [
              'That is the second time',
              'the lab\'s 3D printer',
              'breaks down',
              'during our robotics presentation.'
            ],
            errorIndex: 2,
            correctionOptions: ['has broken down', 'is breaking down', 'broke down'],
            correctFix: 'has broken down',
            hint: '"That is the second time..." kalıbı hangi zamanla tamamlanır?',
            explanation: '"This/That is the first/second/third time..." kalıplarından sonra İngilizcede Present Simple ("breaks down") değil, Present Perfect ("has broken down") kullanılır. Bu kalıp bugüne kadarki deneyimi sayar.',
            vocabSpotlight: {
              word: 'break down',
              meaningTr: 'bozulmak, arızalanmak (makine/sistem)',
              example: 'Our school bus broke down halfway to the science center.'
            }
          },
          {
            id: 'pt-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'pt-traps',
            instructionTr: '"For" ve "since" kullanımındaki ince hatayı yakala ve düzelt.',
            segments: [
              'Our esports squad',
              'has been practicing',
              'new map strategies',
              'since nearly three hours.'
            ],
            errorIndex: 3,
            correctionOptions: [
              'for nearly three hours.',
              'from nearly three hours.',
              'during nearly three hours.'
            ],
            correctFix: 'for nearly three hours.',
            hint: '"Nearly three hours" bir başlangıç noktası mı, yoksa bir süre uzunluğu mu?',
            explanation: '"Since" yalnızca belirli bir başlangıç noktasıyla (since 3 p.m., since Monday) kullanılır. "Nearly three hours" toplam süre uzunluğunu belirttiği için mutlaka "for" ("for nearly three hours") gerekir.'
          },
          {
            id: 'pt-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pt-usage',
            context: 'Sınıf arkadaşları hakkında yorum',
            prompt: 'Mert is normally super talkative, so I wonder why he ___ so quiet and mysterious today.',
            options: ['is', 'is being', 'has been being', 'was being'],
            correctAnswer: 'is being',
            hint: 'Kalıcı kişilik özelliğinden değil, yalnızca bugüne özgü geçici tavırdan bahsediyoruz.',
            explanation: '"Be" normalde durum fiilidir; ancak bir kişinin her zamanki karakterinden farklı olarak o an/bugün bilinçli veya geçici bir tavır sergilediğini anlatırken "am/is/are being + sıfat" ("is being so quiet") kullanılır. Bu ince B2/C1 nüansı geçici davranışı vurgular.'
          },
          {
            id: 'pt-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'present_simple',
            ruleRef: 'pt-usage',
            context: 'Oyun inceleme sohbeti',
            prompt: 'This pixel-art adventure ___ simple on the surface, yet players are discovering hidden endings every week.',
            options: ['is looking', 'looks', 'has been looking', 'is looked'],
            correctAnswer: 'looks',
            hint: 'Burada "look" bir şeye bakmak değil, "dışarıdan ... görünmek" anlamında durum bildiriyor.',
            explanation: '"Look + sıfat" (görünmek) anlamında durum fiilidir ve burada oyunun genel görünüşünü anlattığı için Present Simple ("looks") kullanılır. İkinci cümledeki "are discovering" ise hâlâ süren güncel keşif trendini verir.',
            vocabSpotlight: {
              word: 'on the surface',
              meaningTr: 'ilk bakışta, dış görünüşte',
              example: 'The riddle seems simple on the surface, but it hides a clever trap.'
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 2: Past Tenses & Narrative Flow (Geçmiş Zamanlar ve Hikâye Akışı)
  // =========================================================================
  {
    topic: GrammarTopic.PastTenses,
    track: 'tenses',
    order: 2,
    title: 'Past Tenses & Narrative Flow',
    turkishTitle: 'Geçmiş Zamanlar ve Hikâye Akışı',
    subtitle:
      'Hikâye anlatırken sahneyi kur, kesintiye uğrayan anları yakala, daha önceki geçmişe dön ve eski alışkanlıkların ince farklarını öğren.',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 18,
    iconName: 'History',
    accentColor: '#58a6ff',
    grammarCategory: 'past_perfect',
    summaryPoints: [
      'Past Simple bir hikâyedeki ana olayları sırayla ilerletir; Past Continuous ise arka plan sahnesini çizer veya başka bir olayla kesintiye uğrayan uzun eylemi gösterir.',
      'Past Perfect (had + V3), geçmişteki bir referans anından daha önce gerçekleşmiş eylemleri (geçmişin geçmişini) netleştirir; Past Perfect Continuous ise o ana kadar süren kesintisiz çabayı veya nedeni anlatır.',
      'used to + V1 hem eski alışkanlıkları hem de eski durumları (live, own, be) anlatır; would + V1 yalnızca geçmişte tekrarlanan eylemler için kullanılır, durum fiilleriyle kullanılmaz.',
      'be used to + V-ing/isim ("alışkın olmak") ve get used to + V-ing/isim ("alışmak") tamamen farklı yapılardır; bunlardaki "to" edattır ve ardından V-ing gelir.'
    ],
    keyVocabulary: [
      {
        word: 'turn out',
        meaningTr: 'ortaya çıkmak, sonunda öyle olduğu anlaşılmak',
        partOfSpeech: 'phrasal verb',
        example: 'It turned out that someone had hidden the key inside the library globe.'
      },
      {
        word: 'set off',
        meaningTr: 'yola çıkmak (gezi, yürüyüş veya kamp için)',
        partOfSpeech: 'phrasal verb',
        example: 'We set off at dawn before the mountain fog had cleared.'
      },
      {
        word: 'run out of',
        meaningTr: 'tükenmek, bitmek (pil, su, zaman vb.)',
        partOfSpeech: 'phrasal verb',
        example: 'While we were recording the final scene, the camera ran out of battery.'
      },
      {
        word: 'make up for',
        meaningTr: 'telafi etmek',
        partOfSpeech: 'phrasal verb',
        example: 'Our coach organized an extra scrimmage to make up for the rained-out match.'
      },
      {
        word: 'go off',
        meaningTr: 'çalmak (alarm), kesilmek (elektrik) veya patlamak',
        partOfSpeech: 'phrasal verb',
        example: 'All the camp lanterns went off while we were telling ghost stories.'
      },
      {
        word: 'wander',
        meaningTr: 'amaçsızca dolaşmak, gezinmek',
        partOfSpeech: 'verb',
        example: 'When I was a kid, I used to wander through the old bookshop for hours.'
      },
      {
        word: 'vivid',
        meaningTr: 'canlı, net, gözünün önünde canlanan (anı/rüya)',
        partOfSpeech: 'adjective',
        example: 'She still had a vivid memory of the night the shooting stars lit up the valley.'
      }
    ],
    modules: [
      {
        id: 'pa-timeline',
        kind: 'timeline',
        title: 'Bir Hikâyenin Geçmiş Zaman Katmanları',
        subtitle: 'Film yönetmeni gibi düşün: hangi sahne arka plan, hangisi ana olay, hangisi flashback?',
        items: [
          {
            label: 'Past Perfect Simple',
            badge: 'Geçmişin Geçmişi (Flashback)',
            position: 'past-far',
            description: 'Hikâyedeki ana geçmiş anından daha önce tamamlanmış olaylar.',
            example: 'By the time we reached the observatory, the comet had already disappeared.',
            translationTr: 'Gözlemevine ulaştığımızda kuyruklu yıldız çoktan kaybolmuştu.'
          },
          {
            label: 'Past Perfect Continuous',
            badge: 'Geçmişe Kadar Süreç',
            position: 'past-far',
            description: 'Geçmişteki bir ana kadar kesintisiz süren ve çoğu kez bir yorgunluğun/durumun sebebi olan eylem.',
            example: 'Our legs ached because we had been hiking uphill for four hours.',
            translationTr: 'Dört saattir yokuş yukarı yürüdüğümüz için bacaklarımız ağrıyordu.'
          },
          {
            label: 'used to / would',
            badge: 'Eski Alışkanlık & Durum',
            position: 'past-far',
            description: 'Geçmişte düzenli yapılıp artık bırakılmış alışkanlıklar (used to ayrıca eski durumları da kapsar).',
            example: 'Every summer, we would camp by the lake and roast marshmallows.',
            translationTr: 'Her yaz göl kenarında kamp yapar ve marşmelov kızartırdık.'
          },
          {
            label: 'Past Continuous',
            badge: 'Arka Plan & Kesilen Eylem',
            position: 'past',
            description: 'Geçmişte belirli bir anda sürmekte olan sahne veya başka bir olayla bölünen uzun eylem.',
            example: 'Wind was howling through the pine trees while we were setting up the tent.',
            translationTr: 'Biz çadırı kurarken rüzgâr çam ağaçlarının arasında uğulduyordu.'
          },
          {
            label: 'Past Simple',
            badge: 'Ana Olay & Kesinti',
            position: 'past',
            description: 'Geçmişte peş peşe gerçekleşen ana eylemler ve süren bir eylemi bölen ani olaylar.',
            example: 'Suddenly, the flashlight flickered and went off.',
            translationTr: 'Aniden el feneri titredi ve söndü.'
          }
        ]
      },
      {
        id: 'pa-formulas',
        kind: 'formulas',
        title: 'Geçmiş Zaman ve Alışkanlık Kalıpları',
        subtitle: 'Özellikle "did ... use to" ile "be/get used to + V-ing" arasındaki yapı farkına dikkat et.',
        groups: [
          {
            name: 'Past Simple',
            badge: 'V2 / did',
            positive: 'Subject + V2 (regular -ed / irregular)',
            negative: 'Subject + didn\'t + V1',
            question: 'Did + Subject + V1?',
            note: 'Olumsuz ve soruda "did" geçmiş zamanı taşıdığı için ana fiil yalın (V1) kalır.'
          },
          {
            name: 'Past Continuous',
            badge: 'was/were + V-ing',
            positive: 'Subject + was / were + V-ing',
            negative: 'Subject + wasn\'t / weren\'t + V-ing',
            question: 'Was / Were + Subject + V-ing?',
            note: '"While / As" genellikle uzun arka plan eylemini (Past Continuous), "when" ise kesen kısa olayı (Past Simple) getirir.'
          },
          {
            name: 'Past Perfect Simple & Continuous',
            badge: 'had + V3 / had been + V-ing',
            positive: 'Subject + had + V3  |  Subject + had been + V-ing',
            negative: 'Subject + hadn\'t + V3  |  Subject + hadn\'t been + V-ing',
            question: 'Had + Subject + V3?  |  Had + Subject + been + V-ing?',
            note: 'Tüm öznelerde (I/he/they) yardımcı fiil değişmez: daima "had".'
          },
          {
            name: 'used to vs be/get used to',
            badge: 'V1 ≠ V-ing',
            positive: 'Subject + used to + V1  |  Subject + am/was/got used to + V-ing / noun',
            negative: 'Subject + didn\'t use to + V1  |  Subject + wasn\'t used to + V-ing',
            question: 'Did + Subject + use to + V1?  |  Are you used to + V-ing?',
            note: 'ALTIN KURAL: "used to" geçmiş alışkanlıktır (+ V1). "be/get used to" alışkın olma/alışmadır (+ V-ing veya isim) ve her zamanda çekilebilir!'
          }
        ]
      },
      {
        id: 'pa-usage',
        kind: 'usage-cards',
        title: 'Anlatı Akışı ve Kritik Kullanımlar',
        subtitle: 'Cümleleri sıradan olmaktan çıkarıp akıcı bir hikâyeye dönüştüren dört mekanizma.',
        cards: [
          {
            heading: 'Arka Plan Sahnesi ve Kesintiye Uğrayan Eylem',
            logic: 'Uzun süren eylem Past Continuous ile akarken, onu bölen ani olay Past Simple ile girer. İki uzun eylem aynı anda akıyorsa ikisi de Past Continuous olur.',
            signalWords: ['while', 'as', 'when', 'suddenly', 'just as'],
            examples: [
              {
                en: 'While we were testing the new VR headset, the school Wi-Fi suddenly crashed.',
                highlight: 'were testing',
                tr: 'Yeni VR başlığını test ederken okulun Wi-Fi\'ı aniden çöktü.'
              },
              {
                en: 'Deniz was composing the synth track while Selin was animating the title screen.',
                highlight: 'was animating',
                tr: 'Deniz sentezleyici müziğini bestelerken Selin başlık ekranını canlandırıyordu.',
                note: 'İki paralel uzun eylem → ikisi de Past Continuous.'
              }
            ]
          },
          {
            heading: 'Geçmişin Geçmişi: Past Perfect (Flashback)',
            logic: 'Olayları kronolojik sırada anlatmıyorsan — yani geçmişteki bir andan geriye dönüp daha önce ne olduğunu açıklıyorsan — Past Perfect kullan.',
            signalWords: ['by the time', 'already', 'before', 'after', 'realized that', 'discovered that'],
            examples: [
              {
                en: 'When I opened my backpack at camp, I realized I had left my compass at home.',
                highlight: 'had left',
                tr: 'Kampta sırt çantamı açtığımda pusulamı evde unuttuğumu fark ettim.'
              },
              {
                en: 'It turned out that the previous club members had built a secret drawer in the desk.',
                highlight: 'had built',
                tr: 'Önceki kulüp üyelerinin masaya gizli bir çekmece yaptığı ortaya çıktı.'
              }
            ]
          },
          {
            heading: 'Geçmişteki Sürecin İzi: Past Perfect Continuous',
            logic: 'Geçmişte birinin neden yorgun, ıslak veya sevinçli olduğunu açıklarken o ana kadar kesintisiz süren eylemi verir.',
            signalWords: ['for hours before', 'all morning', 'since dawn', 'exhausted because'],
            examples: [
              {
                en: 'Mert\'s voice was hoarse because he had been cheering for the basketball team all game.',
                highlight: 'had been cheering',
                tr: 'Maç boyunca basketbol takımına tezahürat yaptığı için Mert\'in sesi kısılmıştı.'
              },
              {
                en: 'We had been waiting at the trailhead for forty minutes before the guide finally arrived.',
                highlight: 'had been waiting',
                tr: 'Rehber nihayet gelmeden önce patika başında kırk dakikadır bekliyorduk.'
              }
            ]
          },
          {
            heading: 'Alışkanlık mı, Alışmak mı? (used to vs be/get used to)',
            logic: '"used to + V1" artık yapmadığın eski bir alışkanlıktır. "be used to + V-ing" bir şeye alışkın olmayı, "get used to + V-ing" ise zamanla alışma sürecini anlatır.',
            formula: 'used to + V1  vs  be / get used to + V-ing / noun',
            examples: [
              {
                en: 'I used to be terrified of speaking on stage, but drama club changed that.',
                highlight: 'used to be',
                tr: 'Eskiden sahnede konuşmaktan çok korkardım ama tiyatro kulübü bunu değiştirdi.'
              },
              {
                en: 'At first, waking up at 6 a.m. for swim practice felt brutal, but I quickly got used to waking up early.',
                highlight: 'got used to waking',
                tr: 'Başta yüzme antrenmanı için sabah 6\'da kalkmak zor geldi ama erken kalkmaya çabucak alıştım.'
              }
            ]
          }
        ]
      },
      {
        id: 'pa-contrast',
        kind: 'contrast-table',
        title: 'used to + V1 vs would + V1',
        subtitle: 'İkisi de geçmişteki tekrarlanan eylemleri anlatır ama "would" konusunda çok kritik bir sınır vardır.',
        leftHeader: 'used to + V1 (Eski Alışkanlık & Durum)',
        rightHeader: 'would + V1 (Tekrarlanan Geçmiş Eylem)',
        rows: [
          {
            aspect: 'Tekrarlanan Eylemler',
            leftText: 'Geçmişte sık yapılan eylemlerde kullanılır',
            leftExample: 'We used to ride our bikes down to the harbor every Friday.',
            rightText: 'Nostaljik hikâye anlatımında çok akıcıdır',
            rightExample: 'Every Friday, we would ride our bikes down to the harbor.'
          },
          {
            aspect: 'Durum Fiilleri (be, live, have, love, own)',
            leftText: 'Durum fiilleriyle KULLANILIR',
            leftExample: 'There used to be an old cinema on that corner.',
            rightText: 'Durum fiilleriyle ASLA KULLANILMAZ',
            rightExample: '(Yanlış: There would be an old cinema... → Doğru: used to be)'
          },
          {
            aspect: 'Zaman Bağlamı İhtiyacı',
            leftText: 'Tek başına geçmiş anlamı taşır',
            leftExample: 'I used to collect retro game cartridges.',
            rightText: 'Öncesinde geçmiş zaman çerçevesi ister (When I was ten...)',
            rightExample: 'When we stayed at Grandpa\'s village, we would watch fireflies at dusk.'
          },
          {
            aspect: 'Soru & Olumsuz Biçim',
            leftText: 'did + use to / didn\'t use to ("d" düşer!)',
            leftExample: 'Did you use to play chess in middle school?',
            rightText: 'Geçmiş alışkanlık için soru/olumsuzda pek tercih edilmez',
            rightExample: '(Soru/olumsuzda "used to" çok daha doğaldır.)'
          }
        ],
        takeaway: 'Durum fiili varsa (be, live, have, believe) mutlaka "used to" seç; "would" yalnızca geçmişte tekrarlanan aksiyonlarda çalışır!'
      },
      {
        id: 'pa-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünmekten Doğan 5 Geçmiş Zaman Tuzağı',
        subtitle: 'Bu beş hata sınavlarda ve konuşmada en çok puan kaybettiren noktalar.',
        traps: [
          {
            wrong: 'I would live in Izmir when I was a child.',
            right: 'I used to live in Izmir when I was a child.',
            whyTr: '"Live" burada bir aksiyon değil geçmişteki bir durumdur (state). "Would" geçmiş durum fiilleriyle kullanılmaz; mutlaka "used to live" olmalıdır.'
          },
          {
            wrong: 'I am used to wake up early for basketball practice.',
            right: 'I am used to waking up early for basketball practice.',
            whyTr: '"Be/get used to" yapısındaki "to" mastar eki değil edattır (preposition). Edatlardan sonra fiil yalın değil "-ing" hâlinde gelir.'
          },
          {
            wrong: 'Did you used to play in the school band?',
            right: 'Did you use to play in the school band?',
            whyTr: '"Did" zaten geçmiş zamanı üstlendiği için "used" değil yalın hâl olan "use to" yazılır. Aynı kural "didn\'t use to" için de geçerlidir.'
          },
          {
            wrong: 'When we got to the cinema, the movie already started.',
            right: 'When we got to the cinema, the movie had already started.',
            whyTr: 'Film siz varmadan daha önce başlamıştır. İki geçmiş olaydan daha önce olanı netleştirmek için Past Perfect ("had already started") gerekir.'
          },
          {
            wrong: 'While I walked to the lab, I found a stray kitten.',
            right: 'While I was walking to the lab, I found a stray kitten.',
            whyTr: 'Türkçedeki "yürürken" eki Past Simple gibi algılanabilir; ancak kesintiye uğrayan arka plan eylemi İngilizcede Past Continuous ("was walking") ister.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'pa-qc-1',
        prompt: 'Boşluğu doğru doldur: "While I ___ the podcast audio, my laptop suddenly shut down."',
        options: ['edited', 'was editing', 'had edited'],
        correctIndex: 1,
        explanationTr: 'Kesintiye uğrayan arka plan eylemi ("while" ile verilen uzun süreç) Past Continuous ("was editing") alır; kesen ani olay ise Past Simple ("shut down") olur.'
      },
      {
        id: 'pa-qc-2',
        prompt: 'Hangi cümlede "would" kullanımı DOĞRUDUR?',
        options: [
          'My uncle would own a tiny bookstore near the coast.',
          'When we visited my uncle, we would spend hours reading comics in his shop.',
          'I would be really shy in primary school.'
        ],
        correctIndex: 1,
        explanationTr: '"Own" ve "be" durum fiilleridir, bu yüzden "would" ile kullanılamazlar (used to gerekir). "Spend hours reading" ise tekrarlanan bir geçmiş eylemdir ve geçmiş bağlamı verildiği için "would" harika uyar.'
      },
      {
        id: 'pa-qc-3',
        prompt: 'Doğru seçeneği bul: "After moving to a boarding school, Emre soon got used to ___ his own laundry."',
        options: ['do', 'doing', 'did'],
        correctIndex: 1,
        explanationTr: '"Get used to" bir şeye alışmak demektir ve içindeki "to" edat olduğu için arkasından her zaman fiil-ing ("doing") veya isim gelir.'
      }
    ],
    quizzes: [
      // -------- TIER 1 (B1): 7 MCQ + 2 CONTRAST --------
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Past Simple, Past Continuous, Past Perfect ve used to temellerini sağlamlaştır.',
        cefr: 'B1',
        exercises: [
          {
            id: 'pa-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pa-usage',
            context: 'Kamp gezisi anısı',
            prompt: 'We ___ marshmallows around the campfire when a curious fox stepped out of the bushes.',
            options: ['roasted', 'were roasting', 'had roasted', 'used to roast'],
            correctAnswer: 'were roasting',
            hint: 'Tilkinin ortaya çıkması, o sırada sürmekte olan bir eylemi yarıda böldü.',
            explanation: 'Geçmişte devam eden bir eylem ("were roasting") başka bir ani olayla ("stepped out") kesildiğinde uzun eylem Past Continuous, kesen olay ise Past Simple ile ifade edilir.'
          },
          {
            id: 'pa-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-timeline',
            context: 'Okul sinema kulübü',
            prompt: 'By the time we reached the auditorium, the opening scene of the sci-fi movie ___.',
            options: ['already ended', 'was already ending', 'had already ended', 'has already ended'],
            correctAnswer: 'had already ended',
            hint: '"By the time + Past Simple" ifadesi, o andan daha önce bitmiş bir olayı işaret eder.',
            explanation: '"By the time we reached..." geçmişte bir varış anı koyar. Açılış sahnesinin biz varmadan önce bitmiş olduğunu göstermek için geçmişin geçmişi olan Past Perfect ("had already ended") kullanılır.'
          },
          {
            id: 'pa-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_simple',
            ruleRef: 'pa-formulas',
            prompt: 'When you were in elementary school, did you ___ comic books in the back of your notebook?',
            options: ['used to draw', 'use to draw', 'use to drawing', 'would draw'],
            correctAnswer: 'use to draw',
            hint: 'Soruda "did" zaten geçmiş zamanı taşıyor; "use to" nasıl yazılır?',
            explanation: '"Did" yardımcı fiili geçmiş zamanı karşıladığı için fiil yalın hâle döner: "did you use to draw". "Used to draw" soruda çift geçmiş hatası yaratır; "use to drawing" ise "be used to" ile karıştırılmış yanlış biçimdir.'
          },
          {
            id: 'pa-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-usage',
            context: 'Doğa yürüyüşü',
            prompt: 'Everyone was completely exhausted because we ___ up the rocky trail for three hours.',
            options: ['hiked', 'were hiking', 'had been hiking', 'have been hiking'],
            correctAnswer: 'had been hiking',
            hint: 'Geçmişteki yorgunluğun ("was exhausted") nedenini ve o ana kadar süren "for three hours" çabasını açıkla.',
            explanation: 'Geçmişteki bir durumun (yorgunluk) sebebini, o ana kadar kesintisiz süren bir eylemle ("for three hours") açıklarken Past Perfect Continuous ("had been hiking") kullanılır.'
          },
          {
            id: 'pa-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_simple',
            ruleRef: 'pa-usage',
            context: 'Kısa film çekimi',
            prompt: 'Just as Maya was filming the sunset from the pier, her camera ___ of battery.',
            options: ['was running out', 'ran out', 'had run out', 'runs out'],
            correctAnswer: 'ran out',
            hint: 'Çekim devam ederken aniden gerçekleşen kesici olayı seç.',
            explanation: '"Just as Maya was filming..." devam eden arka plan eylemidir. Bu eylemi aniden bölen olay (pilin bitmesi) Past Simple ("ran out") ile anlatılır.',
            vocabSpotlight: {
              word: 'run out of',
              meaningTr: 'tükenmek, bitmek (pil, su, zaman vb.)',
              example: 'We ran out of blue filament halfway through printing the robot arm.'
            }
          },
          {
            id: 'pa-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_simple',
            ruleRef: 'pa-contrast',
            prompt: 'There ___ a small skatepark behind the library, but the city turned it into a botanical garden.',
            options: ['would be', 'was used to being', 'used to be', 'is used to be'],
            correctAnswer: 'used to be',
            hint: '"Be" bir durum fiilidir ve artık var olmayan eski bir yeri anlatıyoruz.',
            explanation: 'Geçmişteki var olma durumu için durum fiili "be" kullanılır. "Would" durum fiilleriyle kullanılamadığı için tek doğru seçenek "used to be" olur.'
          },
          {
            id: 'pa-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_simple',
            ruleRef: 'pa-timeline',
            context: 'Sabah yürüyüşü',
            prompt: 'We packed our backpacks, checked the trail map, and ___ just as the sun came up.',
            options: ['were setting off', 'had set off', 'set off', 'would set off'],
            correctAnswer: 'set off',
            hint: 'Peş peşe gerçekleşen üç ana hikâye eylemi var: packed, checked, and ...',
            explanation: 'Bir hikâyede kronolojik sırayla peş peşe gerçekleşen tamamlanmış eylemlerin tamamı Past Simple ile anlatılır ("packed ... checked ... set off"). "Set" düzensiz bir fiildir ve V2 hâli de "set"tir.',
            vocabSpotlight: {
              word: 'set off',
              meaningTr: 'yola çıkmak (gezi/yürüyüş için)',
              example: 'The hikers set off early to avoid the afternoon heat.'
            }
          },
          {
            id: 'pa-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-timeline',
            questionTr: 'Aşağıdaki iki cümle arasındaki zaman sırası farkı nedir?',
            pair: {
              a: 'When we arrived at the observatory, the guide started the laser tour.',
              b: 'When we arrived at the observatory, the guide had started the laser tour.'
            },
            options: [
              'A\'da biz vardıktan sonra tur başladı; B\'de ise biz varmadan önce tur çoktan başlamıştı.',
              'A\'da tur biz varmadan bitmişti; B\'de ise biz vardıktan sonra başladı.',
              'İki cümle de aynı zaman sırasını anlatır.'
            ],
            correctAnswer: 'A\'da biz vardıktan sonra tur başladı; B\'de ise biz varmadan önce tur çoktan başlamıştı.',
            hint: 'Past Simple + Past Simple sıralı olayları, Past Simple + Past Perfect ise daha önceki geçmişi verir.',
            explanation: 'A cümlesindeki iki Past Simple fiili ("arrived" → "started") olayların arka arkaya gerçekleştiğini gösterir: önce vardık, sonra tur başladı. B cümlesindeki Past Perfect ("had started") ise turun bizim varışımızdan önce başladığını, yani biraz geç kaldığımızı anlatır.'
          },
          {
            id: 'pa-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'pa-usage',
            questionTr: '"Used to" ve "am used to" arasındaki temel anlam farkı hangisidir?',
            pair: {
              a: 'I used to train at 6 a.m. every winter.',
              b: 'I am used to training at 6 a.m. every winter.'
            },
            options: [
              'A eskiden yaptığım (artık yapmadığım) bir alışkanlıktır; B ise şu an sabah 6\'da antrenman yapmaya alışkın olduğumu anlatır.',
              'A şu anki bir alışkanlığı, B ise geçmişte kalmış bir alışkanlığı anlatır.',
              'İki cümle de gelecek kış planlanan antrenmanları anlatır.'
            ],
            correctAnswer: 'A eskiden yaptığım (artık yapmadığım) bir alışkanlıktır; B ise şu an sabah 6\'da antrenman yapmaya alışkın olduğumu anlatır.',
            hint: '"used to + V1" geçmiş zaman alışkanlığıdır; "be used to + V-ing" ise mevcut alışkınlık durumudur.',
            explanation: 'A cümlesindeki "used to + V1" geçmişte düzenli yapılan ancak artık sona ermiş bir alışkanlığı anlatır. B cümlesindeki "am used to + V-ing" ise şimdiki zamanda o duruma alışkın olmayı, artık zorlanmamayı ifade eder.'
          }
        ]
      },

      // -------- TIER 2 (B2): 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ --------
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: '"Would" durum fiili tuzağını, "be/get used to" yapısını ve geçmiş zaman nüanslarını çöz.',
        cefr: 'B2',
        exercises: [
          {
            id: 'pa-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_simple',
            ruleRef: 'pa-contrast',
            instructionTr: 'Geçmiş alışkanlık ifadesindeki durum fiili hatasını bul ve düzelt.',
            segments: [
              'Before we moved to Ankara,',
              'my grandparents',
              'would own',
              'a small wooden boat by the bay.'
            ],
            errorIndex: 2,
            correctionOptions: ['used to own', 'were owning', 'got used to owning'],
            correctFix: 'used to own',
            hint: '"Own" (sahip olmak) tekrarlanan bir aksiyon mu, yoksa bir durum fiili mi?',
            explanation: '"Own" sahiplik bildiren bir durum fiilidir. "Would" yalnızca geçmişte tekrarlanan aksiyonlarla (would sail, would fish) kullanılabilir; geçmişteki sahiplik ve durumlar için "used to own" gerekir.'
          },
          {
            id: 'pa-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'pa-traps',
            instructionTr: '"Be used to" kalıbındaki fiil biçimi hatasını bul ve düzelt.',
            segments: [
              'Because Deniz grew up',
              'in a snowy mountain town,',
              'she was used to walk',
              'to school in freezing weather.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'she was used to walking',
              'she used to walking',
              'she was use to walk'
            ],
            correctFix: 'she was used to walking',
            hint: '"Was used to" yapısındaki "to" bir edattır; edatlardan sonra fiil nasıl çekilir?',
            explanation: '"Be used to" (alışkın olmak) kalıbında "to" edat olduğu için arkasından mutlaka "-ing" gelir: "she was used to walking". Yalın fiil ("walk") yalnızca eski alışkanlık anlatan "she used to walk" kalıbında kullanılır.'
          },
          {
            id: 'pa-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_simple',
            ruleRef: 'pa-traps',
            instructionTr: 'Olumsuz "used to" cümlesindeki yapı hatasını düzelt.',
            segments: [
              'Honestly,',
              'I didn\'t used to enjoy',
              'coding at all',
              'until I built my first playable game.'
            ],
            errorIndex: 1,
            correctionOptions: [
              'I didn\'t use to enjoy',
              'I wasn\'t used to enjoy',
              'I didn\'t use to enjoying'
            ],
            correctFix: 'I didn\'t use to enjoy',
            hint: '"Didn\'t" zaten geçmiş zamanı gösterdiğine göre "used" sözcüğünde "-d" kalır mı?',
            explanation: 'Olumsuz geçmiş zamanda "didn\'t" yardımcı fiili geçmiş zamanı taşır; bu nedenle ana fiil yalın hâlde kalır ve "didn\'t use to enjoy" şeklinde yazılır. "Didn\'t used to" sık yapılan bir yazım ve gramer hatasıdır.'
          },
          {
            id: 'pa-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-usage',
            questionTr: 'Past Perfect Simple (A) ile Past Perfect Continuous (B) arasındaki odak farkı nedir?',
            pair: {
              a: 'By 5 p.m., Kerem had repaired three skateboards.',
              b: 'By 5 p.m., Kerem had been repairing skateboards for four hours.'
            },
            options: [
              'A tamamlanan kesin sonuca ve sayıya odaklanır; B ise saat 5\'e kadar kesintisiz süren çabaya odaklanır.',
              'A olayın saat 5\'ten sonra başladığını, B ise saat 5\'te bittiğini anlatır.',
              'A tek seferlik bir hatayı, B ise gelecekteki bir planı anlatır.'
            ],
            correctAnswer: 'A tamamlanan kesin sonuca ve sayıya odaklanır; B ise saat 5\'e kadar kesintisiz süren çabaya odaklanır.',
            hint: '"Three skateboards" (adet/sonuç) ile "for four hours" (süreç) arasındaki farka bak.',
            explanation: 'A cümlesi "three skateboards" gibi bitmiş bir çıktı verdiği için Past Perfect Simple ("had repaired") kullanır. B cümlesi ise kaç tane bittiğinden ziyade saat 5\'e kadar süren dört saatlik yorucu süreci Past Perfect Continuous ("had been repairing") ile vurgular.'
          },
          {
            id: 'pa-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pa-usage',
            questionTr: 'Aşağıdaki iki cümle olayların zamanlamasını nasıl farklılaştırıyor?',
            pair: {
              a: 'While Ece was sketching the comic cover, Arda was recording the sound effects.',
              b: 'When Ece finished the comic cover, Arda recorded the sound effects.'
            },
            options: [
              'A\'da iki uzun iş aynı anda paralel ilerliyordu; B\'de önce biri bitti, ardından diğeri yapıldı.',
              'A\'da Arda işini Ece\'den önce bitirdi; B\'de ikisi aynı anda çalıştı.',
              'Her iki cümle de işlerin yarım kaldığını ifade eder.'
            ],
            correctAnswer: 'A\'da iki uzun iş aynı anda paralel ilerliyordu; B\'de önce biri bitti, ardından diğeri yapıldı.',
            hint: 'İki Past Continuous fiilinin yan yana gelişiyle iki Past Simple fiilinin yan yana gelişini kıyasla.',
            explanation: 'İki Past Continuous fiili ("was sketching" / "was recording") aynı zaman diliminde eş zamanlı süren iki paralel sahneyi verir. İki Past Simple fiili ("finished" → "recorded") ise olayların ardışık sırayla gerçekleştiğini anlatır.'
          },
          {
            id: 'pa-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-usage',
            context: 'Dedektif kulübü gizemi',
            prompt: 'After checking the security log, it turned out that nobody ___ the trophy cabinet all week.',
            options: ['opened', 'was opening', 'had opened', 'has opened'],
            correctAnswer: 'had opened',
            hint: '"Turned out" geçmişte anlaşılan bir gerçek; dolabın açılıp açılmadığı ise ondan önceki hafta içinde gerçekleşti.',
            explanation: 'Geçmişteki bir keşif/fark ediş fiilinden ("turned out", "realized", "discovered") sonra, o andan daha önce olmuş ya da olmamış bir olayı anlatmak için Past Perfect ("had opened") kullanılır.',
            vocabSpotlight: {
              word: 'turn out',
              meaningTr: 'ortaya çıkmak, sonunda öyle olduğu anlaşılmak',
              example: 'The strange noise in the attic turned out to be just a loose shutter.'
            }
          },
          {
            id: 'pa-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'pa-usage',
            context: 'Lise geçiş deneyimi',
            prompt: 'Switching from middle school to a science high school felt overwhelming at first, but I slowly got used to ___ longer lab reports.',
            options: ['write', 'writing', 'wrote', 'have written'],
            correctAnswer: 'writing',
            hint: '"Get used to" bir duruma alışma sürecini verir ve arkasından isim ya da V-ing alır.',
            explanation: '"Got used to" kalıbındaki "to" edat olduğu için arkasından fiilin "-ing" hâli gelir ("got used to writing"). "Used to write" ise "eskiden yazardım" anlamına gelir ve cümlenin "yavaş yavaş alıştım" anlamına uymaz.'
          },
          {
            id: 'pa-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-timeline',
            context: 'Okul voleybol takımı',
            prompt: 'To make up for the practice we ___ the day before, our coach ran a lively shooting drill.',
            options: ['missed', 'were missing', 'had missed', 'have missed'],
            correctAnswer: 'had missed',
            hint: '"The day before" ifadesi, koçun ekstra antrenman yaptığı günden bir gün öncesine (geçmişin geçmişine) gidiyor.',
            explanation: 'Koçun ekstra çalışma yaptırması Past Simple ("ran") ile veriliyor. Kaçırılan antrenman bundan bir gün önce ("the day before") gerçekleştiği için daha önceki geçmişi gösteren Past Perfect ("had missed") en net ve doğru seçimdir.',
            vocabSpotlight: {
              word: 'make up for',
              meaningTr: 'telafi etmek',
              example: 'She studied twice as hard over the weekend to make up for being sick.'
            }
          },
          {
            id: 'pa-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'continuous_tenses',
            ruleRef: 'pa-usage',
            context: 'Yatılı kamp gecesi',
            prompt: 'All the cabin lights suddenly ___ off while we were trying to solve the riddle on the map.',
            options: ['were going', 'had gone', 'went', 'used to go'],
            correctAnswer: 'went',
            hint: '"Suddenly" ile arka plan eylemini ("were trying") kesen ani olayı arıyoruz.',
            explanation: 'Haritadaki bilmeceyi çözmeye çalışmak devam eden arka plan sahnesidir (Past Continuous). Işıkların aniden kesilmesi ise bu sahneyi bölen tekil ve ani olay olduğu için Past Simple ("went off") kullanılır.',
            vocabSpotlight: {
              word: 'go off',
              meaningTr: 'kesilmek (elektrik/ışık), çalmak (alarm)',
              example: 'My alarm didn\'t go off, so I nearly missed the science bus.'
            }
          }
        ]
      },

      // -------- TIER 3 (B2/C1): 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ --------
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Bağlı hikâyelerde anlatı zamanlarını kusursuz yönet ve ileri düzey dönüşümleri tamamla.',
        cefr: 'B2',
        exercises: [
          {
            id: 'pa-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-timeline',
            titleTr: 'Fırtınalı Kamp Gecesi',
            passageParts: [
              'By dusk, dark clouds were rolling over the ridge, and our group ',
              ' along the misty forest path for nearly five hours. Just as we ',
              ' the last tent near the stream, a sharp flash of lightning lit up the sky. Fortunately, our team leader ',
              ' the emergency weather shelter on the map earlier that afternoon, so we reached safety in ten minutes.'
            ],
            blanks: [
              {
                id: 1,
                options: ['hiked', 'had been hiking', 'were hiking'],
                correctAnswer: 'had been hiking',
                noteTr: '"By dusk ... for nearly five hours" geçmişteki o ana kadar süren kesintisiz yürüyüşü anlattığı için Past Perfect Continuous gerekir.'
              },
              {
                id: 2,
                options: ['were pitching', 'had pitched', 'pitched'],
                correctAnswer: 'were pitching',
                noteTr: '"Just as" ile şimşeğin çakması sırasında devam eden eylemi (çadır kurma) anlatmak için Past Continuous seçilir.'
              },
              {
                id: 3,
                options: ['marked', 'was marking', 'had marked'],
                correctAnswer: 'had marked',
                noteTr: '"Earlier that afternoon" fırtınadan daha önce yapılmış bir hazırlığı gösterdiği için Past Perfect Simple gerekir.'
              }
            ],
            hint: 'Hikâyedeki üç zaman katmanını ayır: o ana kadar süren yürüyüş, şimşekle kesilen çadır kurma ve daha önce yapılmış hazırlık.',
            explanation: 'İlk boşlukta akşam karanlığına kadar süren beş saatlik yürüyüş Past Perfect Continuous ("had been hiking") ile verilir. İkincide "just as" şimşeğin böldüğü süregelen eylemi Past Continuous ("were pitching") ister. Üçüncüde ise öğleden sonra daha önce yapılan işaretleme Past Perfect ("had marked") alır.'
          },
          {
            id: 'pa-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'past_simple',
            ruleRef: 'pa-contrast',
            titleTr: 'Eski Atölyedeki Kayıp Defter',
            passageParts: [
              'When I was ten, I ',
              ' through my grandfather\'s dusty workshop whenever it rained, admiring his brass telescopes. One afternoon, while I ',
              ' behind a stack of star charts, a leather notebook slipped onto the floor. Inside, I found vivid sketches of constellations that he ',
              ' during his teenage years in the 1970s.'
            ],
            blanks: [
              {
                id: 1,
                options: ['would wander', 'was wandering', 'had wandered'],
                correctAnswer: 'would wander',
                noteTr: '"When I was ten ... whenever it rained" geçmiş bağlamıyla tekrarlanan nostaljik bir eylem olduğu için "would wander" mükemmel uyar.'
              },
              {
                id: 2,
                options: ['peeked', 'was peeking', 'had peeked'],
                correctAnswer: 'was peeking',
                noteTr: 'Defterin düşmesi ("slipped") sırasında devam eden eylem Past Continuous ("was peeking") ile verilir.'
              },
              {
                id: 3,
                options: ['had drawn', 'was drawing', 'would draw'],
                correctAnswer: 'had drawn',
                noteTr: 'Çizimler defteri bulduğumuz günden onlarca yıl önce yapıldığı için Past Perfect ("had drawn") gerekir.'
              }
            ],
            hint: 'Tekrarlanan çocukluk eylemi, defterin düşmesiyle kesilen an ve 1970\'lerdeki geçmişin geçmişini sırayla eşleştir.',
            explanation: 'İlk boşlukta "when I was ten" çerçevesi içinde tekrarlanan eylem ("wander") nostaljik biçimde "would wander" alır. İkinci boşlukta "while" ile kesintiye uğrayan an Past Continuous ("was peeking") olur. Üçüncü boşlukta ise dedenin çok daha önce yaptığı çizimler Past Perfect ("had drawn") ile anlatılır.',
            vocabSpotlight: {
              word: 'wander',
              meaningTr: 'amaçsızca dolaşmak, gezinmek',
              example: 'We wandered through the science museum until closing time.'
            }
          },
          {
            id: 'pa-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-timeline',
            sourceSentence: 'First, the band finished their soundcheck. Then we entered the hall.',
            keyword: 'BY',
            instructionTr: '"BY" kelimesini kullanarak iki olayı tek cümlede birleştir.',
            targetPrefix: '',
            targetSuffix: ' the hall, the band had already finished their soundcheck.',
            acceptedAnswers: [
              'By the time we entered',
              'By the time we got into'
            ],
            hint: '"-dığı zamana kadar" anlamına gelen ve Past Simple ile birleşen "By the time..." kalıbını kullan.',
            explanation: '"By the time + Past Simple, ... Past Perfect" yapısı, ikinci olay gerçekleştiğinde ilk olayın çoktan tamamlanmış olduğunu net biçimde ifade eder: "By the time we entered the hall...".'
          },
          {
            id: 'pa-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'pa-usage',
            sourceSentence: 'At first, coding in Python felt strange to Selin, but soon it became completely normal for her.',
            keyword: 'USED',
            instructionTr: '"USED" kelimesini kullanarak Selin\'in zamanla alışmasını anlatan cümleyi tamamla.',
            targetPrefix: 'Selin soon ',
            targetSuffix: ' in Python.',
            acceptedAnswers: [
              'got used to coding',
              'became used to coding'
            ],
            hint: 'Bir şeye zamanla alışma sürecini "get used to + V-ing" kalıbıyla geçmiş zamanda kur.',
            explanation: 'Başta garip gelip zamanla normalleşen bir durum "get used to + V-ing" ile anlatılır. Geçmiş zaman bağlamında "Selin soon got used to coding in Python." doğru ve doğal dönüşümdür.'
          },
          {
            id: 'pa-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-usage',
            sourceSentence: 'They started rehearsing at 1 p.m., and at 4 p.m. the power went out.',
            keyword: 'BEEN',
            instructionTr: '"BEEN" kelimesini kullanarak elektrik kesildiğinde üç saattir prova yaptıklarını ifade et.',
            targetPrefix: 'When the power went out, they ',
            targetSuffix: ' for three hours.',
            acceptedAnswers: [
              'had been rehearsing',
              '\'d been rehearsing'
            ],
            hint: 'Elektrik kesildiği ana kadar üç saat kesintisiz süren eylem için Past Perfect Continuous kur.',
            explanation: 'Geçmişteki bir ana ("when the power went out") kadar belirli bir süre ("for three hours") kesintisiz devam eden eylem Past Perfect Continuous ("had been rehearsing") ile ifade edilir.'
          },
          {
            id: 'pa-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-timeline',
            instructionTr: 'Kronolojik sırayı bozan yanlış Past Perfect kullanımını bul ve düzelt.',
            segments: [
              'Once we had repaired',
              'the broken bicycle chain,',
              'we had ridden',
              'all the way back to the campsite.'
            ],
            errorIndex: 2,
            correctionOptions: ['we rode', 'we were riding', 'we have ridden'],
            correctFix: 'we rode',
            hint: 'İki olaydan hangisi önce, hangisi SONRA oldu? İki fiil birden Past Perfect olur mu?',
            explanation: 'Önce zincir tamir edildi ("had repaired"), SONRA kampa geri sürüldü. Daha sonra gerçekleşen ana eylem Past Perfect değil, Past Simple ("we rode") olmalıdır; gereksiz çift Past Perfect zaman akışını bozar.'
          },
          {
            id: 'pa-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'past_simple',
            ruleRef: 'pa-contrast',
            instructionTr: 'Nostaljik anlatımdaki ince "would" hatasını yakala ve düzelt.',
            segments: [
              'During our childhood summers,',
              'we would spend hours',
              'at the harbor, and the water',
              'would be crystal clear.'
            ],
            errorIndex: 3,
            correctionOptions: [
              'used to be crystal clear.',
              'was being crystal clear.',
              'had been crystal clear.'
            ],
            correctFix: 'used to be crystal clear.',
            hint: '"Spend hours" bir eylemdir (would olur), peki "be crystal clear" bir eylem mi yoksa durum mu?',
            explanation: 'İlk bölümdeki "would spend" tekrarlanan bir eylem olduğu için doğrudur; ancak "be crystal clear" kalıcı bir geçmiş durumunu (state) tanımlar. Durum fiilleriyle "would" kullanılamayacağı için "used to be crystal clear." gerekir.'
          },
          {
            id: 'pa-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-usage',
            context: 'Resim atölyesi',
            prompt: 'Even though Yusuf\'s sketchbook looked spotless, I knew he ___ with charcoal because his sleeves were smudged.',
            options: ['sketched', 'had sketched', 'had been sketching', 'was sketching'],
            correctAnswer: 'had been sketching',
            hint: 'Geçmişteki fiziksel kanıt ("sleeves were smudged") o ana kadar süren eylemin yan etkisidir.',
            explanation: 'Geçmişteki bir anda gözlenen fiziksel iz veya yan etkiyi (lekeli kollar) açıklamak için eylemin tamamlanmasından çok sürmüş olmasına odaklanan Past Perfect Continuous ("had been sketching") kullanılır.'
          },
          {
            id: 'pa-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'past_perfect',
            ruleRef: 'pa-timeline',
            context: 'Anı anlatımı',
            prompt: 'She still had a vivid memory of the aurora, even though she ___ it more than six years earlier.',
            options: ['was seeing', 'saw', 'had seen', 'has seen'],
            correctAnswer: 'had seen',
            hint: '"Had a vivid memory" zaten geçmişte; kutup ışıklarını görmesi ise ondan altı yıl daha önce ("earlier")!',
            explanation: 'Ana fiil "had" geçmiş zamandadır; "more than six years earlier" ifadesi bizi bu geçmiş andan altı yıl daha geriye götürür. Bu nedenle geçmişin geçmişi olan Past Perfect ("had seen") tek doğru seçimdir.',
            vocabSpotlight: {
              word: 'vivid',
              meaningTr: 'canlı, net, gözünün önünde canlanan (anı/rüya)',
              example: 'He gave a vivid description of the underwater cave.'
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 3: Future Forms & Predictions (Gelecek Zaman Yapıları)
  // =========================================================================
  {
    topic: GrammarTopic.FutureForms,
    track: 'tenses',
    order: 3,
    title: 'Future Forms & Predictions',
    turkishTitle: 'Gelecek Zaman Yapıları',
    subtitle:
      'İngilizcede gelecek tek bir "will" değildir: anlık kararlar, kanıtlı tahminler, kesin randevular, zaman bağlaçlarının altın kuralı ve geleceğin ileri zamanları.',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 16,
    iconName: 'Compass',
    accentColor: '#58a6ff',
    grammarCategory: 'future_tenses',
    summaryPoints: [
      'will anlık kararlar, sözler, teklifler ve kişisel tahmine dayalı öngörüler (I think, probably) için kullanılır; be going to ise önceden verilmiş niyetleri ve şu anki somut kanıta dayalı tahminleri anlatır.',
      'Present Continuous zamanı ve yeri belirlenmiş kişisel randevularda (I\'m meeting Arda at 5); Present Simple ise tren, uçuş, festival ve ders programı gibi kamusal tarifelerde kullanılır.',
      'when, as soon as, until, before ve after gibi zaman bağlaçlarının içinde gelecekten bahsetsen bile ASLA will gelmez — her zaman Present Simple (veya tamamlama vurgusunda Present Perfect) kullanılır!',
      'Future Continuous (will be + V-ing) gelecekte belirli bir anda sürmekte olacak eylemi, Future Perfect (will have + V3) ise gelecekteki bir sınırdan önce (by Friday) tamamlanmış olacak işi verir.'
    ],
    keyVocabulary: [
      {
        word: 'launch',
        meaningTr: 'fırlatmak (roket/uydu), başlatmak (uygulama/proje)',
        partOfSpeech: 'verb',
        example: 'Our coding club is going to launch its new quiz app next Friday.'
      },
      {
        word: 'show up',
        meaningTr: 'ortaya çıkmak, buluşmaya veya etkinliğe gelmek',
        partOfSpeech: 'phrasal verb',
        example: 'Don\'t worry — I\'m sure everyone from the drama club will show up on time.'
      },
      {
        word: 'pull off',
        meaningTr: 'zor bir işi başarıyla altından kalkıp gerçekleştirmek',
        partOfSpeech: 'phrasal verb',
        example: 'With this much practice, our robotics team is going to pull off a huge surprise.'
      },
      {
        word: 'put off',
        meaningTr: 'ertelemek',
        partOfSpeech: 'phrasal verb',
        example: 'Look at those storm clouds — they\'re going to put off the outdoor archery tournament.'
      },
      {
        word: 'ahead of schedule',
        meaningTr: 'planlanandan önce, erken',
        partOfSpeech: 'collocation',
        example: 'By Thursday evening, we will have finished our solar car ahead of schedule.'
      },
      {
        word: 'take place',
        meaningTr: 'gerçekleşmek, yapılmak (etkinlik/yarışma)',
        partOfSpeech: 'collocation',
        example: 'The regional robotics competition takes place at the science center on Saturday.'
      },
      {
        word: 'count on',
        meaningTr: 'güvenmek, sırtını dayamak',
        partOfSpeech: 'phrasal verb',
        example: 'You can count on me — I\'ll bring the spare guitar cables tonight.'
      }
    ],
    modules: [
      {
        id: 'fu-timeline',
        kind: 'timeline',
        title: 'Gelecek Zaman Haritası',
        subtitle: 'Her gelecek yapısının taşıdığı kesinlik derecesini ve zaman odağını gör.',
        items: [
          {
            label: 'Present Simple (Tarife)',
            badge: 'Resmî Program',
            position: 'future',
            description: 'Bireysel karar değil, sabit saatlere bağlı tren, maç, sinema ve okul etkinlik çizelgeleri.',
            example: 'The overnight train to Kars departs at 18:45 tomorrow.',
            translationTr: 'Kars\'a giden gece treni yarın 18.45\'te kalkıyor.'
          },
          {
            label: 'Present Continuous & be going to',
            badge: 'Plan & Somut Kanıt',
            position: 'future',
            description: 'Takvime yazılmış kişisel buluşmalar (Present Continuous) ile önceden kurulmuş niyetler ve görünür kanıtlar (be going to).',
            example: 'We are meeting at the skatepark at four, and we\'re going to film a trick montage.',
            translationTr: 'Saat dörtte kaykay parkında buluşuyoruz ve bir hareket montajı çekeceğiz.'
          },
          {
            label: 'will + V1',
            badge: 'Anlık Karar & Söz',
            position: 'future',
            description: 'Tam konuşurken alınan kararlar, yardım teklifleri, sözler ve kişisel görüşe dayalı tahminler.',
            example: 'Your backpack looks heavy — I\'ll carry the tripod for you!',
            translationTr: 'Sırt çantan ağır görünüyor — tripodu senin yerine ben taşıyayım!'
          },
          {
            label: 'Future Continuous',
            badge: 'Gelecekte O Anda Süren',
            position: 'future',
            description: 'Gelecekte belirli bir saatte veya anda devam ediyor olacak eylem ("this time tomorrow").',
            example: 'This time next Saturday, we\'ll be kayaking across the turquoise cove.',
            translationTr: 'Gelecek cumartesi bu saatlerde turkuaz koyda kano yapıyor olacağız.'
          },
          {
            label: 'Future Perfect',
            badge: 'Gelecekteki Sınırdan Önce',
            position: 'future-before',
            description: 'Gelecekteki belirli bir tarihten/saatten ÖNCE tamamlanmış olacak eylem ("by Friday", "by 2030").',
            example: 'By midnight, I will have edited all three scenes of our short film.',
            translationTr: 'Gece yarısına kadar kısa filmimizin üç sahnesini de kurgulamış olacağım.'
          }
        ]
      },
      {
        id: 'fu-formulas',
        kind: 'formulas',
        title: 'Gelecek Yapıları ve Zaman Bağlacı Formülleri',
        subtitle: 'Yardımcı fiilleri ve özellikle zaman bağlacı kuralını netleştir.',
        groups: [
          {
            name: 'will (Future Simple)',
            badge: 'will + V1',
            positive: 'Subject + will (\'ll) + V1',
            negative: 'Subject + won\'t (will not) + V1',
            question: 'Will + Subject + V1?',
            note: 'I think / I\'m sure / probably / I promise ifadeleriyle doğal bir ikili oluşturur.'
          },
          {
            name: 'be going to & Present Continuous',
            badge: 'Plan & Randevu',
            positive: 'Subject + am/is/are going to + V1  |  Subject + am/is/are + V-ing',
            negative: 'Subject + am/is/are not going to + V1  |  Subject + am/is/are not + V-ing',
            question: 'Am/Is/Are + Subject + going to + V1?  |  Am/Is/Are + Subject + V-ing?',
            note: 'Present Continuous gelecek için kullanıldığında genellikle zaman/yer ipucu (tonight, at 6, on Sunday) taşır.'
          },
          {
            name: 'Future Continuous',
            badge: 'will be + V-ing',
            positive: 'Subject + will be + V-ing',
            negative: 'Subject + won\'t be + V-ing',
            question: 'Will + Subject + be + V-ing?',
            note: 'Nazikçe birinin planını sormak için de harikadır: "Will you be using your tablet tonight?"'
          },
          {
            name: 'Future Perfect & Time Clauses',
            badge: 'will have + V3 | NO will!',
            positive: 'Subject + will have + V3 (by + future time)',
            negative: 'Subject + won\'t have + V3',
            question: 'Will + Subject + have + V3?',
            note: 'ZAMAN BAĞLACI KURALI: when / as soon as / until / before / after + Present Simple (ASLA will değil!).'
          }
        ]
      },
      {
        id: 'fu-usage',
        kind: 'usage-cards',
        title: 'Doğru Gelecek Yapısını Seçme Rehberi',
        subtitle: 'Aynı gelecek olayı niyetine, kanıtına ve cümle yapısına göre bambaşka biçim alır.',
        cards: [
          {
            heading: 'will — Anlık Karar, Söz, Teklif ve Kişisel Tahmin',
            logic: 'Konuşmadan önce planlanmamış tepkilerde, verilen sözlerde ve somut fiziksel kanıt olmadan yapılan tahminlerde will kullanılır.',
            signalWords: ['I promise', 'probably', 'I bet', 'I\'m sure', 'don\'t worry'],
            examples: [
              {
                en: 'Oh, we\'re out of guitar picks! Wait here, I\'ll run to the music shop.',
                highlight: 'I\'ll run',
                tr: 'Aa, gitar penamız bitmiş! Burada bekle, müzik dükkânına koşup alayım.',
                note: 'Tam o anda verilen anlık karar.'
              },
              {
                en: 'Don\'t worry, you can count on me — I won\'t tell anyone your surprise plot twist.',
                highlight: 'won\'t tell',
                tr: 'Merak etme, bana güvenebilirsin — sürpriz sonunu kimseye söylemeyeceğim.',
                note: 'Söz verme.'
              }
            ]
          },
          {
            heading: 'be going to vs Present Continuous — Niyet, Kanıt ve Randevu',
            logic: 'be going to önceden düşünülmüş niyetleri veya şu an gözünle gördüğün kaçınılmaz sonuçları anlatır. Present Continuous ise başkasıyla sözleşilmiş, saati/yeri ayarlanmış randevularda öne çıkar.',
            signalWords: ['Look at...!', 'Watch out!', 'tonight at 7', 'booked', 'arranged'],
            examples: [
              {
                en: 'Watch out! That stack of science textbooks is going to tip over!',
                highlight: 'is going to tip over',
                tr: 'Dikkat et! O fen kitapları yığını devrilmek üzere!',
                note: 'Gözle görülür fiziksel kanıt → be going to.'
              },
              {
                en: 'We\'re playing a friendly basketball match against Grade 10 at four o\'clock.',
                highlight: 'We\'re playing',
                tr: 'Saat dörtte 10. sınıflarla dostluk basketbol maçı yapıyoruz.',
                note: 'Saat ve rakip kesinleşmiş randevu → Present Continuous.'
              }
            ]
          },
          {
            heading: 'Zaman Bağlaçları (Time Clauses) ve Tarifeler',
            logic: 'when, as soon as, until, before, after bağlaçlarının hemen ardından gelecekten söz etsek de Present Simple kullanılır. Aynı şekilde sabit etkinlik programları da Present Simple alır.',
            formula: 'Main Clause (will / imperative) + when / as soon as / until / before + Present Simple',
            signalWords: ['when', 'as soon as', 'until', 'before', 'after', 'once'],
            examples: [
              {
                en: 'I\'ll send you the telescope photos as soon as I get home.',
                highlight: 'as soon as I get',
                tr: 'Eve varır varmaz sana teleskop fotoğraflarını göndereceğim.',
                note: 'Yanlış: as soon as I will get → Doğru: as soon as I get.'
              },
              {
                en: 'The regional robotics festival takes place on May 14 and opens at 9:30 a.m.',
                highlight: 'takes place',
                tr: 'Bölge robotik festivali 14 Mayıs\'ta gerçekleşiyor ve sabah 9.30\'da açılıyor.',
                note: 'Kamusal program / tarife → Present Simple.'
              }
            ]
          },
          {
            heading: 'Future Continuous vs Future Perfect ("At 8" vs "By 8")',
            logic: 'Gelecekte belirli bir anın ORTASINDA süren iş için Future Continuous; gelecekteki o sınırdan ÖNCE bitmiş olacak iş için Future Perfect seçilir.',
            signalWords: ['this time tomorrow', 'at 8 p.m. tonight', 'by Friday', 'by the time + Present Simple'],
            examples: [
              {
                en: 'Don\'t call me at 7 p.m. — I\'ll be rehearsing with the school band.',
                highlight: 'I\'ll be rehearsing',
                tr: 'Saat 7\'de beni arama — okul grubuyla prova yapıyor olacağım.'
              },
              {
                en: 'By Friday afternoon, our team will have finished the Mars rover prototype ahead of schedule.',
                highlight: 'will have finished',
                tr: 'Cuma öğleden sonraya kadar ekibimiz Mars aracı prototipini planlanandan önce bitirmiş olacak.'
              }
            ]
          }
        ]
      },
      {
        id: 'fu-contrast',
        kind: 'contrast-table',
        title: 'will vs be going to: Karar, Kanıt ve Niyet Farkı',
        subtitle: 'Türkçede ikisi de "-ecek/-acak" diye çevrildiği için ayrımı bağlamdan okumak şarttır.',
        leftHeader: 'will + V1',
        rightHeader: 'be going to + V1',
        rows: [
          {
            aspect: 'Kararın Verildiği An',
            leftText: 'Tam konuşma anında (spontane)',
            leftExample: 'Forgot your hoodie? I\'ll lend you my spare jacket.',
            rightText: 'Konuşmadan ÖNCE verilmiş niyet/plan',
            rightExample: 'I\'ve saved enough allowance, so I\'m going to buy a better microphone.'
          },
          {
            aspect: 'Tahminin Dayanağı',
            leftText: 'Kişisel fikir, inanç veya sezgi',
            leftExample: 'I think humans will visit Mars within thirty years.',
            rightText: 'Şu an gözle görülen somut fiziksel kanıt',
            rightExample: 'Look at that wobbling drone — it\'s going to crash into the bush!'
          },
          {
            aspect: 'Söz, Teklif ve Rica',
            leftText: 'Her zaman will kullanılır',
            leftExample: 'I promise I won\'t spoil the anime finale for you.',
            rightText: 'Söz ve anlık tekliflerde doğal değildir',
            rightExample: '(Anlık yardım teklifinde "I\'m going to help you" tuhaf durur.)'
          },
          {
            aspect: 'Gelecek Zaman Kanıtı',
            leftText: 'Kesinlik değil tahmin/niyet anı verir',
            leftExample: 'Our quiz team will probably win the first round.',
            rightText: 'Olayın neredeyse kaçınılmaz olduğunu gösterir',
            rightExample: 'We\'re leading 85–40 with two minutes left — we\'re going to win!'
          }
        ],
        takeaway: 'Önceden planladıysan veya gözünün önünde kanıt varsa "be going to"; tam şimdi karar verdiysen, söz veriyorsan ya da sadece tahmin yürütüyorsan "will" seç!'
      },
      {
        id: 'fu-traps',
        kind: 'turkish-traps',
        title: 'Türkçe Düşünmekten Doğan 5 Gelecek Zaman Tuzağı',
        subtitle: 'Özellikle zaman bağlaçlarındaki "will" tuzağı sınavlarda en çok sorulan noktadır.',
        traps: [
          {
            wrong: 'I will text you as soon as I will arrive at the station.',
            right: 'I will text you as soon as I arrive at the station.',
            whyTr: '"As soon as", "when", "until", "before" gibi zaman bağlaçlarının bulunduğu yan cümlede gelecek anlamı olsa bile ASLA "will" kullanılmaz; Present Simple ("arrive") gelir.'
          },
          {
            wrong: 'Look at those black storm clouds! It will definitely rain in five minutes.',
            right: 'Look at those black storm clouds! It\'s definitely going to rain in five minutes.',
            whyTr: 'Kara fırtına bulutları gözle görülür somut bir kanıttır. Şu anki fiziksel kanıta dayalı tahminlerde "will" yerine "be going to" kullanılır.'
          },
          {
            wrong: 'By next summer, I will finish writing my fantasy novel.',
            right: 'By next summer, I will have finished writing my fantasy novel.',
            whyTr: '"By + gelecek zaman" (gelecek yaza kadar) o noktadan ÖNCE tamamlanmış olma vurgusu taşır ve Future Perfect ("will have finished") gerektirir.'
          },
          {
            wrong: 'Don\'t ring the doorbell at 8 p.m. because my baby brother will sleep.',
            right: 'Don\'t ring the doorbell at 8 p.m. because my baby brother will be sleeping.',
            whyTr: 'Saat 8\'de uyumaya yeni başlamayacak, o anda zaten uyuyor olacak. Gelecekte belirli bir anda sürmekte olan durum için Future Continuous ("will be sleeping") gerekir.'
          },
          {
            wrong: 'Oh, you dropped your sketchbooks! Wait, I am going to pick them up.',
            right: 'Oh, you dropped your sketchbooks! Wait, I\'ll pick them up.',
            whyTr: 'Kitapların düşmesine tam o anda tepki verip yardım teklif ediyorsun. Spontane kararlar ve anlık yardım teklifleri "be going to" değil "will" ile yapılır.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'fu-qc-1',
        prompt: 'Arkadaşın "Kalemim bitti" dedi; tam o anda tepki veriyorsun. Hangisi doğru?',
        options: [
          'Don\'t worry, I\'ll lend you my spare pen.',
          'Don\'t worry, I\'m going to lend you my spare pen.',
          'Don\'t worry, I lend you my spare pen.'
        ],
        correctIndex: 0,
        explanationTr: 'Konuşma anında doğan anlık karar ve yardım teklifleri her zaman "will" ("I\'ll lend") ile ifade edilir.'
      },
      {
        id: 'fu-qc-2',
        prompt: 'Boşluğu doğru doldur: "Let\'s start recording the podcast as soon as Kerem ___ his microphone."',
        options: ['will connect', 'connects', 'is going to connect'],
        correctIndex: 1,
        explanationTr: '"As soon as" bir zaman bağlacıdır; gelecekten bahsetsek bile zaman bağlacı yan cümlesinde "will" veya "going to" değil Present Simple ("connects") kullanılır.'
      },
      {
        id: 'fu-qc-3',
        prompt: 'Hangisi "Cuma gününe kadar projeyi bitirmiş olacağız" anlamını doğru verir?',
        options: [
          'By Friday, we will be finishing the project.',
          'By Friday, we will have finished the project.'
        ],
        correctIndex: 1,
        explanationTr: '"By Friday" (Cuma\'ya kadar) belirli bir son tarihten önce tamamlanmayı vurgular; bu yüzden Future Perfect ("will have finished") gerekir.'
      }
    ],
    quizzes: [
      // -------- TIER 1 (B1): 7 MCQ + 2 CONTRAST --------
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'will, be going to, Present Continuous, Present Simple ve zaman bağlaçlarını ayırt et.',
        cefr: 'B1',
        exercises: [
          {
            id: 'fu-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            context: 'Müzik odası',
            prompt: 'Wait — you forgot the sheet music in the classroom? Stay here, I ___ upstairs and grab it for you.',
            options: ['am going to run', 'will run', 'am running', 'run'],
            correctAnswer: 'will run',
            hint: 'Arkadaşının unuttuğunu tam şimdi öğrendin ve anında yardım teklif ediyorsun.',
            explanation: 'Konuşma anında alınan spontane kararlar ve anlık yardım teklifleri "will" ("will run") ile ifade edilir. "Am going to run" veya "am running" bunu önceden planlamışsın gibi tuhaf bir anlam yaratırdı.'
          },
          {
            id: 'fu-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-contrast',
            context: 'Basketbol sahası',
            prompt: 'Look how fast those storm clouds are moving in! The referee ___ the outdoor match any minute now.',
            options: ['will stop', 'is going to stop', 'stops', 'will have stopped'],
            correctAnswer: 'is going to stop',
            hint: '"Look how fast..." ifadesi şu an gözümüzle gördüğümüz somut bir kanıt sunuyor.',
            explanation: 'Şu anki somut ve görünür fiziksel kanıta (hızla yaklaşan fırtına bulutları) dayanarak yapılan tahminlerde "be going to" ("is going to stop") kullanılır.'
          },
          {
            id: 'fu-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-timeline',
            context: 'Hafta sonu planı',
            prompt: 'I can\'t join the online raid on Saturday afternoon because I ___ my cousin at the planetarium at three.',
            options: ['will meet', 'meet', 'am meeting', 'will have met'],
            correctAnswer: 'am meeting',
            hint: 'Kişi, yer ve saat ("at three") önceden kararlaştırılmış kesin bir kişisel randevu var.',
            explanation: 'Başkasıyla önceden ayarlanmış, zamanı ve yeri belli kişisel buluşmalarda Present Continuous ("am meeting") en doğal gelecek zaman yapısıdır.'
          },
          {
            id: 'fu-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_simple',
            ruleRef: 'fu-usage',
            context: 'Okul gezisi programı',
            prompt: 'According to the official brochure, the first rocket demonstration ___ at 10:15 a.m. sharp.',
            options: ['is starting', 'will have started', 'starts', 'is going to be starting'],
            correctAnswer: 'starts',
            hint: 'Resmî broşürde yazan sabit bir etkinlik saatinden (tarife) söz ediyoruz.',
            explanation: 'Etkinlik çizelgeleri, uçuş, tren ve gösteri saatleri gibi sabit kamusal tarifeler gelecekte olsa bile Present Simple ("starts") ile ifade edilir.'
          },
          {
            id: 'fu-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'conjunctions',
            ruleRef: 'fu-formulas',
            prompt: 'Please message our study group as soon as the teacher ___ the quiz results.',
            options: ['will post', 'posts', 'is going to post', 'will have posted'],
            correctAnswer: 'posts',
            hint: '"As soon as" bir zaman bağlacıdır; bu yan cümlede "will" kullanılabilir mi?',
            explanation: '"As soon as" zaman bağlacı olduğu için gelecekten bahsetsek bile ardından "will" veya "going to" gelmez; her zaman Present Simple ("posts") kullanılır.'
          },
          {
            id: 'fu-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            context: 'Yaz kampı hayali',
            prompt: 'This time next Sunday, we ___ through the canyon and taking photos of the waterfall.',
            options: ['will hike', 'will be hiking', 'hike', 'will have hiked'],
            correctAnswer: 'will be hiking',
            hint: '"This time next Sunday" gelecekte belirli bir anın tam ortasında süren eylemi gösterir.',
            explanation: '"This time next Sunday" (gelecek pazar bu saatlerde) kalıbı, gelecekteki o anda devam ediyor olacak bir eylemi işaret eder ve Future Continuous ("will be hiking") ister.'
          },
          {
            id: 'fu-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            context: 'Kodlama kulübü duyurusu',
            prompt: 'Our club has been coding for months, and we ___ our student-made trivia app next Friday.',
            options: [
              'are going to launch',
              'will have launched',
              'launch',
              'will be launch'
            ],
            correctAnswer: 'are going to launch',
            hint: 'Aylardır hazırlanılan önceden verilmiş güçlü bir plan ve niyet var.',
            explanation: 'Aylardır üzerinde çalışılan, konuşma anından çok önce kararlaştırılmış plan ve niyetler için "be going to" ("are going to launch") kullanılır. "Will be launch" yapısal olarak yanlıştır.',
            vocabSpotlight: {
              word: 'launch',
              meaningTr: 'başlatmak, piyasaya sürmek, fırlatmak',
              example: 'The astronomy club plans to launch a tiny weather balloon in spring.'
            }
          },
          {
            id: 'fu-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-contrast',
            questionTr: 'İki cümle arasındaki karar zamanlaması farkı nedir?',
            pair: {
              a: 'I\'m going to watch the new sci-fi documentary tonight.',
              b: 'That sounds awesome — I\'ll watch it tonight too!'
            },
            options: [
              'A önceden verilmiş bir plandır; B ise konuşma anında verilen anlık bir karardır.',
              'A kesin değildir; B ise haftalar önce alınmış bir karardır.',
              'İkisi de yalnızca resmî bir televizyon yayın saatini bildirir.'
            ],
            correctAnswer: 'A önceden verilmiş bir plandır; B ise konuşma anında verilen anlık bir karardır.',
            hint: '"be going to" ile "will" arasındaki planlanmış niyet ve spontane karar farkını düşün.',
            explanation: 'A cümlesi "be going to" ile konuşmacının bunu zaten önceden planladığını gösterir. B cümlesinde ise kişi arkadaşının sözü üzerine tam o anda heveslenip karar verdiği için "will" ("I\'ll watch") kullanır.'
          },
          {
            id: 'fu-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-contrast',
            questionTr: 'Aşağıdaki iki tahminden hangisi şu anki somut fiziksel kanıta dayanmaktadır?',
            pair: {
              a: 'I bet our coding club will win a medal one day.',
              b: 'Look at the smoke coming out of that motor — the rover is going to overheat!'
            },
            options: [
              'B cümlesi — duman gözle görülür kanıt olduğu için "is going to" kullanır.',
              'A cümlesi — "I bet" somut bilimsel kanıt anlamına gelir.',
              'Her ikisi de sadece kişisel tahmindir; kanıt içermez.'
            ],
            correctAnswer: 'B cümlesi — duman gözle görülür kanıt olduğu için "is going to" kullanır.',
            hint: 'Duman çıkması şu an gözümüzün önündeki bir belirti midir, yoksa uzak bir hayal mi?',
            explanation: 'A cümlesi "I bet" ile geleceğe dönük kişisel bir inanç ve tahmin sunduğu için "will" kullanır. B cümlesinde ise motordan çıkan duman şu anki somut kanıttır; bu yüzden "is going to overheat" gerekir.'
          }
        ]
      },

      // -------- TIER 2 (B2): 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ --------
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Zaman bağlacı tuzaklarını, Future Continuous vs Perfect ayrımını ve ince gelecek nüanslarını çöz.',
        cefr: 'B2',
        exercises: [
          {
            id: 'fu-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'fu-traps',
            instructionTr: 'Zaman bağlacı yan cümlesindeki klasik gelecek zaman hatasını bul ve düzelt.',
            segments: [
              'Do not unplug',
              'the 3D printer',
              'until the cooling fan will stop',
              'spinning completely.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'until the cooling fan stops',
              'until the cooling fan is going to stop',
              'until the cooling fan stopped'
            ],
            correctFix: 'until the cooling fan stops',
            hint: '"Until" bir zaman bağlacıdır; ondan hemen sonra "will" gelebilir mi?',
            explanation: '"Until" (-e kadar) zaman bağlacı olduğu için yan cümlede gelecek anlamı taşısa da "will" kullanılmaz. Doğru yapı Present Simple olan "until the cooling fan stops" biçimidir.'
          },
          {
            id: 'fu-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-traps',
            instructionTr: '"By + gelecek zaman" yapısındaki zaman hatasını bul ve düzelt.',
            segments: [
              'By the end of June,',
              'our astronomy club',
              'will map',
              'every crater visible through our school telescope.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'will have mapped',
              'will be mapping',
              'is mapping'
            ],
            correctFix: 'will have mapped',
            hint: '"By the end of June" (Haziran sonuna kadar) o tarihten önce tamamlanmış olmayı vurgular.',
            explanation: '"By + gelecekteki son tarih" ifadesi, eylemin o noktadan önce tamamlanmış olacağını gösterdiği için Future Simple ("will map") değil Future Perfect ("will have mapped") gerektirir.'
          },
          {
            id: 'fu-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-traps',
            instructionTr: 'Somut fiziksel kanıta dayalı tahmindeki yanlış gelecek yapısını düzelt.',
            segments: [
              'We are behind by twenty points',
              'with only thirty seconds left —',
              'we will definitely lose',
              'this semifinal match.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'we are definitely going to lose',
              'we definitely lose',
              'we will have definitely lost'
            ],
            correctFix: 'we are definitely going to lose',
            hint: 'Skor tabelası ve kalan 30 saniye göz önünde duran somut bir kanıt oluşturuyor.',
            explanation: 'Otuz saniye kala yirmi sayı geride olmak sonucu neredeyse kesinleştiren şimdiki bir kanıttır. Şu anki somut kanıta dayalı yakın tahminlerde "will" yerine "be going to" ("we are definitely going to lose") çok daha doğru ve doğaldır.'
          },
          {
            id: 'fu-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            questionTr: 'Saat 20.00 itibarıyla videonun durumu iki cümlede nasıl farklılaşır?',
            pair: {
              a: 'At 8 p.m. tonight, I\'ll be editing the band\'s concert video.',
              b: 'By 8 p.m. tonight, I\'ll have edited the band\'s concert video.'
            },
            options: [
              'A\'da saat 8\'de kurgu hâlâ devam ediyor olacak; B\'de ise saat 8\'e gelmeden kurgu bitmiş olacak.',
              'A\'da kurgu saat 8\'de bitecek; B\'de ise saat 8\'de yeni başlayacak.',
              'İki cümle de kurgunun yarın sabah yapılacağını söyler.'
            ],
            correctAnswer: 'A\'da saat 8\'de kurgu hâlâ devam ediyor olacak; B\'de ise saat 8\'e gelmeden kurgu bitmiş olacak.',
            hint: '"At 8 p.m. + will be -ing" ile "By 8 p.m. + will have + V3" farkını incele.',
            explanation: 'A cümlesi Future Continuous ile saat 8\'de eylemin tam ortasında olacağını söyler. B cümlesi ise "by 8 p.m." ve Future Perfect ("will have edited") ile saat 8 olmadan işin tamamlanmış olacağını bildirir.'
          },
          {
            id: 'fu-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-timeline',
            questionTr: 'A ve B cümlelerinin hangisi daha önce kesinleştirilmiş bir buluşmayı ifade eder?',
            pair: {
              a: 'Okay, I\'ll meet you outside the library after fifth period.',
              b: 'I\'m meeting Deniz outside the library after fifth period.'
            },
            options: [
              'B cümlesi — Present Continuous zaten sözleşilmiş sabit bir randevuyu gösterir.',
              'A cümlesi — "will" her zaman en kesin planı anlatır.',
              'Hiçbiri; ikisi de rastgele bir olasılıktır.'
            ],
            correctAnswer: 'B cümlesi — Present Continuous zaten sözleşilmiş sabit bir randevuyu gösterir.',
            hint: 'A\'daki "Okay" kelimesi kararın tam şimdi verildiğini ele veriyor.',
            explanation: 'A cümlesinde konuşmacı karşısındakine tam o anda "Tamam, buluşalım" diye karar veriyor ("will"). B cümlesinde ise Present Continuous ("am meeting") buluşmanın daha önceden Deniz\'le netleştirildiğini anlatır.'
          },
          {
            id: 'fu-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'fu-usage',
            context: 'Kamp hazırlığı',
            prompt: 'We should pitch all the tents before it ___ dark, or we won\'t see the tent pegs.',
            options: ['will get', 'gets', 'is going to get', 'will have got'],
            correctAnswer: 'gets',
            hint: '"Before" bir zaman bağlacıdır; hava kararmadan önce derken hangi zaman gelir?',
            explanation: '"Before" zaman bağlacı olduğu için gelecekte olacak bir olaydan bahsetsek de yan cümlede "will" kullanılmaz; Present Simple ("gets") zorunludur.'
          },
          {
            id: 'fu-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-formulas',
            context: 'Uzay yarışı simülasyonu',
            prompt: 'By the time the crowd arrives at the courtyard, our science club ___ the weather balloon.',
            options: [
              'will launch',
              'is launching',
              'will have launched',
              'launches'
            ],
            correctAnswer: 'will have launched',
            hint: '"By the time + Present Simple" gelecekte bir varış anı koyuyor; ondan ÖNCE tamamlanmış olacak eylemi seç.',
            explanation: '"By the time + Present Simple" gelecek referans noktası oluşturduğunda ana cümlede o andan önce tamamlanacak eylem için Future Perfect ("will have launched") kullanılır.'
          },
          {
            id: 'fu-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            context: 'Okul turnuvası',
            prompt: 'The forecast predicts heavy hail tomorrow, so the organizers ___ the outdoor archery match until next week.',
            options: [
              'are going to put off',
              'put off',
              'will have put off',
              'will be putting off'
            ],
            correctAnswer: 'are going to put off',
            hint: 'Dolu tahmini somut bir sebep/kanıt oluşturuyor; maçı erteleyecekler.',
            explanation: 'Hava tahminindeki somut uyarıya dayanarak alınması beklenen/planlanan erteleme kararı "be going to" ("are going to put off") ile çok doğal ifade edilir. Present Simple sadece sabit tarifelerde kullanılır.',
            vocabSpotlight: {
              word: 'put off',
              meaningTr: 'ertelemek',
              example: 'Never put off studying for a biology quiz until midnight.'
            }
          },
          {
            id: 'fu-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            context: 'Tiyatro provası',
            prompt: 'You can count on me for the lighting cues tomorrow — I promise I ___ up at least half an hour early.',
            options: ['am showing', 'will show', 'show', 'will have shown'],
            correctAnswer: 'will show',
            hint: '"I promise" ile verilen bir sözde hangi gelecek yapısı kullanılır?',
            explanation: 'Söz verme ("I promise", "you can count on me") işlevinde her zaman Future Simple ("will show") kullanılır; Present Simple veya Future Perfect bu söz tonunu vermez.',
            vocabSpotlight: {
              word: 'show up',
              meaningTr: 'ortaya çıkmak, etkinliğe/buluşmaya gelmek',
              example: 'Over sixty students showed up for the stargazing night.'
            }
          }
        ]
      },

      // -------- TIER 3 (B2/C1): 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ --------
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Gerçek etkinlik senaryolarında gelecek zamanları uyumlu kullan ve dönüşümleri hatasız yaz.',
        cefr: 'B2',
        exercises: [
          {
            id: 'fu-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-timeline',
            titleTr: 'Okul Kısa Film Festivali Hazırlığı',
            passageParts: [
              'Our annual student film festival ',
              ' in the main auditorium this Friday at 6 p.m. By Thursday night, our editing crew ',
              ' the subtitles for all eight entries ahead of schedule. As soon as the doors ',
              ' on Friday, we\'ll hand out glow-in-the-dark programs to everyone.'
            ],
            blanks: [
              {
                id: 1,
                options: ['takes place', 'will have taken place', 'will be taking place'],
                correctAnswer: 'takes place',
                noteTr: 'Resmî ve sabit bir etkinlik takvimi olduğu için Present Simple ("takes place") en doğal seçimdir.'
              },
              {
                id: 2,
                options: ['will finish', 'will have finished', 'finishes'],
                correctAnswer: 'will have finished',
                noteTr: '"By Thursday night" perşembe gecesinden önce tamamlanacak bir işi gösterdiği için Future Perfect gerekir.'
              },
              {
                id: 3,
                options: ['will open', 'open', 'are going to open'],
                correctAnswer: 'open',
                noteTr: '"As soon as" zaman bağlacı olduğu için ardından "will" gelmez; Present Simple ("open") kullanılır.'
              }
            ],
            hint: 'Sırasıyla resmî etkinlik saati, "by Thursday night" bitiş sınırı ve "as soon as" zaman bağlacı kurallarını uygula.',
            explanation: 'İlk boşlukta sabit okul festivali takvimi Present Simple ("takes place") alır. İkincide "by Thursday night" gelecekteki bir sınırdan önce tamamlanmayı gösterdiği için Future Perfect ("will have finished") gerekir. Üçüncüde "as soon as" yan cümlesi "will" alamayacağı için Present Simple ("open") seçilir.',
            vocabSpotlight: {
              word: 'take place',
              meaningTr: 'gerçekleşmek, yapılmak (etkinlik)',
              example: 'The chess championship takes place in the library every spring.'
            }
          },
          {
            id: 'fu-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            titleTr: 'Mars Simülasyonu Bilim Kampı',
            passageParts: [
              'Our school bus ',
              ' for the space camp at 7:30 a.m. tomorrow, so don\'t be late! This time tomorrow afternoon, we ',
              ' solar-powered rovers inside a giant red-sand dome. With all the coding prep we\'ve done, I\'m sure our team ',
              ' an unforgettable mission.'
            ],
            blanks: [
              {
                id: 1,
                options: ['leaves', 'will have left', 'will be leaving'],
                correctAnswer: 'leaves',
                noteTr: 'Sabit hareket saati (tarife) olduğu için Present Simple ("leaves") kullanılır.'
              },
              {
                id: 2,
                options: ['will test', 'will be testing', 'test'],
                correctAnswer: 'will be testing',
                noteTr: '"This time tomorrow afternoon" yarın o saatte devam ediyor olacak eylemi gösterdiği için Future Continuous gerekir.'
              },
              {
                id: 3,
                options: ['is pulling off', 'will pull off', 'pulls off'],
                correctAnswer: 'will pull off',
                noteTr: '"I\'m sure" ile geleceğe yönelik güçlü inanç ve tahmin belirtilirken "will pull off" kullanılır.'
              }
            ],
            hint: 'Sabit kalkış saati, "this time tomorrow" anında süren eylem ve "I\'m sure" tahminini eşleştir.',
            explanation: 'İlk boşlukta kesin otobüs hareket saati Present Simple ("leaves") ile verilir. İkinci boşlukta yarın öğleden sonra o saatte sürmekte olacak etkinlik Future Continuous ("will be testing") ister. Son boşlukta "I\'m sure" kişisel inanca dayalı tahmin sunduğu için "will pull off" seçilir.',
            vocabSpotlight: {
              word: 'pull off',
              meaningTr: 'zor bir işi başarıyla gerçekleştirmek',
              example: 'Nobody expected the rookies to pull off such a clever robotics design.'
            }
          },
          {
            id: 'fu-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'fu-formulas',
            sourceSentence: 'Text me immediately when you reach the campsite.',
            keyword: 'SOON',
            instructionTr: '"SOON" kelimesini kullanarak zaman bağlacı kuralına uygun şekilde cümleyi yeniden yaz.',
            targetPrefix: 'Text me ',
            targetSuffix: ' the campsite.',
            acceptedAnswers: [
              'as soon as you reach',
              'as soon as you get to',
              'as soon as you arrive at'
            ],
            hint: '"Hemen ... yapar yapmaz" anlamına gelen "as soon as" bağlacından sonra Present Simple kullan, "will" ekleme!',
            explanation: '"Immediately when" ifadesi "as soon as" ile eş anlamlıdır. Zaman bağlacından sonra "will" gelmediği için "as soon as you reach" (veya get to / arrive at) doğru ve doğal dönüşümdür.'
          },
          {
            id: 'fu-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-timeline',
            sourceSentence: 'We will finish uploading all the game files before midnight.',
            keyword: 'HAVE',
            instructionTr: '"HAVE" kelimesini kullanarak gece yarısına kadar yüklemenin bitmiş olacağını Future Perfect ile yaz.',
            targetPrefix: 'By midnight, we ',
            targetSuffix: ' all the game files.',
            acceptedAnswers: [
              'will have uploaded',
              '\'ll have uploaded',
              'will have finished uploading',
              '\'ll have finished uploading'
            ],
            hint: '"By midnight" (gece yarısına kadar) ile Future Perfect (will have + V3) kur.',
            explanation: '"Before midnight" ifadesi "By midnight" yapısına dönüştürüldüğünde, o ana kadar tamamlanmış olma vurgusu Future Perfect ("will have uploaded" veya "will have finished uploading") ile verilir.'
          },
          {
            id: 'fu-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'fu-traps',
            sourceSentence: 'Wait for the 3D-printed model to cool down before you touch it.',
            keyword: 'UNTIL',
            instructionTr: '"UNTIL" kelimesini kullanarak "Dokunma..." cümlesini zaman bağlacı kuralıyla tamamla.',
            targetPrefix: 'Don\'t touch the 3D-printed model ',
            targetSuffix: ' down.',
            acceptedAnswers: [
              'until it cools',
              'until it has cooled'
            ],
            hint: '"Until" bağlacının ardından "will" kullanmadan Present Simple (veya Present Perfect) yaz.',
            explanation: '"Until" zaman bağlacı olduğu için gelecekteki bir olaydan bahsedilse bile "will" almaz; "until it cools down" (veya tamamlanma vurgusuyla "until it has cooled down") tam doğru biçimdir.'
          },
          {
            id: 'fu-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'conjunctions',
            ruleRef: 'fu-traps',
            instructionTr: 'Gelecek zamanlı "when" yan cümlesindeki hatayı yakala ve düzelt.',
            segments: [
              'When the outdoor concert',
              'will finally end,',
              'we will meet',
              'near the main fountain.'
            ],
            errorIndex: 1,
            correctionOptions: ['finally ends,', 'is finally going to end,', 'finally ended,'],
            correctFix: 'finally ends,',
            hint: '"When" ile başlayan zaman yan cümlesinde "will" yer alabilir mi?',
            explanation: 'Ana cümlede "we will meet" doğru kullanılır; ancak "When" zaman bağlacı yan cümlesinde "will" kullanılamaz. Doğru biçim Present Simple olan "finally ends," şeklindedir.'
          },
          {
            id: 'fu-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            instructionTr: '"This time next week" ile uyuşmayan gelecek zaman biçimini düzelt.',
            segments: [
              'Imagine that —',
              'this time next week,',
              'our robotics squad will fly',
              'above the clouds on our way to Izmir!'
            ],
            errorIndex: 2,
            correctionOptions: [
              'our robotics squad will be flying',
              'our robotics squad flies',
              'our robotics squad has flown'
            ],
            correctFix: 'our robotics squad will be flying',
            hint: 'Gelecek hafta tam bu saatte uçuşun ORTASINDA olacaksınız; hangi zaman gerekir?',
            explanation: '"This time next week" gelecekte belirli bir anda devam etmekte olan eylemi anlatır. "Will fly" anlık/genel gelecek verir; o anda bulutların üzerinde süzülüyor olma sahnesi için Future Continuous ("will be flying") gerekir.'
          },
          {
            id: 'fu-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-formulas',
            context: 'Arkadaştan ekipman rica etme',
            prompt: 'Hey Selin, ___ your tripod tonight? If not, could I borrow it to photograph the crescent moon?',
            options: [
              'will you use',
              'do you use',
              'will you be using',
              'will you have used'
            ],
            correctAnswer: 'will you be using',
            hint: 'Birinin bu akşamki planını kibar ve baskısız biçimde sormak için hangi gelecek yapısı tercih edilir?',
            explanation: 'Future Continuous soru biçimi ("Will you be using...?") birinin normal akışındaki planlarını nazikçe ve baskı kurmadan sormak için kullanılır ("Bu akşam kullanacak mısın?"). "Will you use...?" daha doğrudan bir talep/istek gibi tınlar.'
          },
          {
            id: 'fu-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'future_tenses',
            ruleRef: 'fu-usage',
            context: 'Okul bilim fuarı',
            prompt: 'If we keep coding at this pace, we ___ the entire interactive exhibit ahead of schedule by Thursday.',
            options: [
              'will be completing',
              'will have completed',
              'complete',
              'are completing'
            ],
            correctAnswer: 'will have completed',
            hint: '"Ahead of schedule by Thursday" Perşembe\'den önce tamamen bitmiş olmayı vurguluyor.',
            explanation: '"By Thursday" gelecekteki kesin bir son tarih koyar ve "ahead of schedule" (planlanandan erken) ifadesi işin o sınırdan önce tamamlanacağını vurgular. Bu nedenle Future Perfect ("will have completed") tek doğru seçimdir.',
            vocabSpotlight: {
              word: 'ahead of schedule',
              meaningTr: 'planlanandan önce, erken',
              example: 'The stage crew finished setting up the sound system ahead of schedule.'
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 4: Tense Contrast Mastery (Zaman Karşılaştırma Ustalığı)
  // =========================================================================
  {
    topic: GrammarTopic.TenseContrast,
    track: 'tenses',
    order: 4,
    title: 'Tense Contrast Mastery',
    turkishTitle: 'Zaman Karşılaştırma Ustalığı',
    subtitle:
      'Türkçe düşünen öğrencilerin en çok karıştırdığı dört büyük zaman ayrımını gerçek hikâyeler, haber-detay geçişleri ve ince anlam nüanslarıyla ustalaş.',
    cefrRange: 'B2',
    estimatedMinutes: 20,
    iconName: 'GitCompareArrows',
    accentColor: '#58a6ff',
    grammarCategory: 'present_perfect',
    summaryPoints: [
      'Past Simple geçmişte tamamen kapanmış olayları ve belirli zamanları (last night, in 2022) verir; Present Perfect ise geçmişi bugüne bağlar, haber manşeti açar ve hâlâ devam eden durumları taşır.',
      'Olayları sırayla anlatıyorsan Past Simple yeterlidir; ancak geçmişteki bir andan geriye dönüp "ondan da önce" ne olduğunu açıklıyorsan Past Perfect (had + V3) kullan.',
      'Present Perfect Simple "kaç tane / bitti mi?" sorusuna (sonuç), Present Perfect Continuous ise "ne kadar süredir / izi ne?" sorusuna (süreç) yanıt verir.',
      'Gelecekte anlık karar ve tekliflerde will, niyet ve görünür kanıtta be going to, saati/yeri ayarlanmış randevularda Present Continuous seçilir.'
    ],
    keyVocabulary: [
      {
        word: 'catch up on',
        meaningTr: 'eksikleri kapatmak, biriken bölümleri/işleri tamamlamak',
        partOfSpeech: 'phrasal verb',
        example: 'Have you caught up on the new season of that space mystery series yet?'
      },
      {
        word: 'end up',
        meaningTr: 'sonunda kendini bir yerde veya durumda bulmak',
        partOfSpeech: 'phrasal verb',
        example: 'We missed the trail turn and ended up discovering a hidden waterfall.'
      },
      {
        word: 'point out',
        meaningTr: 'dikkat çekmek, işaret etmek, göstermek',
        partOfSpeech: 'phrasal verb',
        example: 'Our physics teacher pointed out a clever shortcut we had missed.'
      },
      {
        word: 'carry out',
        meaningTr: 'yürütmek, gerçekleştirmek (deney, araştırma, görev)',
        partOfSpeech: 'phrasal verb',
        example: 'Our science club has carried out four solar-energy experiments this term.'
      },
      {
        word: 'settle down',
        meaningTr: 'yerleşmek, sakinleşip düzene girmek',
        partOfSpeech: 'phrasal verb',
        example: 'After moving twice, her family finally settled down in Bursa in 2021.'
      },
      {
        word: 'breakthrough',
        meaningTr: 'çığır açan gelişme, büyük atılım',
        partOfSpeech: 'noun',
        example: 'Young researchers have made an exciting breakthrough in biodegradable plastics.'
      },
      {
        word: 'make sense of',
        meaningTr: 'anlamlandırmak, mantığını çözmek',
        partOfSpeech: 'collocation',
        example: 'I had been trying to make sense of the coded note for an hour before the clue clicked.'
      }
    ],
    modules: [
      {
        id: 'tc-timeline',
        kind: 'timeline',
        title: 'Büyük Zaman Köprüsü: Geçmişten Geleceğe 5 Durak',
        subtitle: 'Bağlı bir hikâyede zamanlar birbiriyle nasıl paslaşır?',
        items: [
          {
            label: 'Past Perfect',
            badge: '1. Daha Önceki Geçmiş',
            position: 'past-far',
            description: 'Geçmişteki ana olaydan daha önce tamamlanmış hazırlık veya sebep.',
            example: 'Before the science fair opened, we had already calibrated every sensor.',
            translationTr: 'Bilim fuarı açılmadan önce her sensörü çoktan kalibre etmiştik.'
          },
          {
            label: 'Past Simple',
            badge: '2. Kapalı Geçmiş',
            position: 'past',
            description: 'Geçmişte belirli bir zamanda yaşanıp kapanmış olay ve hikâye detayları.',
            example: 'Yesterday, our team won first place and celebrated with homemade waffles.',
            translationTr: 'Dün takımımız birincilik kazandı ve ev yapımı waffle ile kutladı.'
          },
          {
            label: 'Present Perfect (Simple & Cont.)',
            badge: '3. Bugüne Açık Köprü',
            position: 'past-to-now',
            description: 'Güncel haberler, süren durumlar ve bugünü doğrudan etkileyen sonuç/süreçler.',
            example: 'Our club has built three rovers so far, and we have been testing a fourth one all week.',
            translationTr: 'Kulübümüz şimdiye kadar üç araç üretti ve bütün haftadır dördüncüsünü test ediyoruz.'
          },
          {
            label: 'Present Continuous & be going to',
            badge: '4. Planlı & Kanıtlı Gelecek',
            position: 'future',
            description: 'Takvime girmiş randevular ve somut niyet/kanıt içeren gelecek planları.',
            example: 'We are presenting our rover on Friday, and the judges are going to love the night-vision lens.',
            translationTr: 'Cuma günü aracımızı sunuyoruz ve jüri gece görüş merceğine bayılacak.'
          },
          {
            label: 'will & Future Perfect',
            badge: '5. Anlık Karar & Gelecek Sınırı',
            position: 'future-before',
            description: 'Anlık teklif/sözler ve gelecekteki bir sınırdan önce bitecek hedefler.',
            example: 'I\'ll bring the spare batteries — by noon, we\'ll have run every single test.',
            translationTr: 'Yedek pilleri ben getireceğim — öğlene kadar her bir testi çalıştırmış olacağız.'
          }
        ]
      },
      {
        id: 'tc-formulas',
        kind: 'formulas',
        title: 'Dört Büyük Karşılaştırma Çiftinin Formülleri',
        subtitle: 'Aynı fiilin zaman değiştirdiğinde nasıl anlam değiştirdiğini tek tabloda gör.',
        groups: [
          {
            name: '1. Past Simple vs Present Perfect',
            badge: 'V2 ≠ have/has + V3',
            positive: 'lived (artık orada değil)  |  have lived (hâlâ orada)',
            negative: 'didn\'t see (dün/geçen hafta)  |  haven\'t seen (şimdiye kadar)',
            question: 'When did you visit?  |  Have you ever visited?',
            note: 'Haber verirken Present Perfect ile başla ("We\'ve won!"), detaylara geçince Past Simple\'a dön ("We scored in the last minute!").'
          },
          {
            name: '2. Past Simple vs Past Perfect',
            badge: 'Sıralı ≠ Geriye Dönüş',
            positive: 'When I arrived, it started.  |  When I arrived, it had started.',
            negative: 'didn\'t know (o an)  |  hadn\'t known (o andan önce)',
            question: 'Did they leave after you?  |  Had they left before you?',
            note: 'İki olayın ikisini de Past Perfect yapma! Sadece DAHA ÖNCE olan olay "had + V3" alır.'
          },
          {
            name: '3. Present Perfect Simple vs Continuous',
            badge: 'Sonuç/Sayı ≠ Süreç/İz',
            positive: 'has written 4 songs  |  has been writing songs all week',
            negative: 'haven\'t finished yet  |  haven\'t been sleeping well lately',
            question: 'How many have you read?  |  How long have you been reading?',
            note: 'Durum fiilleri (know, own, believe) süre bildirse bile yalnızca Simple biçimini alır.'
          },
          {
            name: '4. will vs be going to vs Present Continuous',
            badge: 'Anlık ≠ Niyet/Kanıt ≠ Randevu',
            positive: 'I\'ll help (şimdi karar)  |  I\'m going to learn (niyet)  |  I\'m meeting Ali at 5 (randevu)',
            negative: 'won\'t forget (söz)  |  isn\'t going to rain (kanıt)  |  aren\'t playing tomorrow (iptal)',
            question: 'Will you help me?  |  Are you going to join?  |  Are you coming at 6?',
            note: 'Tek bir cümlede bile bağlam değişebilir: "We\'re meeting at 4, so I\'ll grab the tickets now!"'
          }
        ]
      },
      {
        id: 'tc-usage',
        kind: 'usage-cards',
        title: 'Dört Ustalık Karşılaştırması',
        subtitle: 'B2 seviyesinde akıcılık ve yüksek doğruluk kazandıran 4 ince mekanizma.',
        cards: [
          {
            heading: '1. Haber Manşeti → Detay Geçişi (Present Perfect → Past Simple)',
            logic: 'Güncel bir haberi ilk duyururken Present Perfect kullanırız; ama "ne zaman, nerede, nasıl oldu?" detaylarına geçtiğimiz an Past Simple\'a geçeriz.',
            signalWords: ['Guess what!', 'just', 'yesterday', 'when', 'last night'],
            examples: [
              {
                en: 'Guess what — our school robotics team has made a huge breakthrough! They solved the balance issue last night.',
                highlight: 'has made',
                tr: 'Tahmin et ne oldu — okul robotik takımımız büyük bir atılım yaptı! Denge sorununu dün gece çözdüler.',
                note: '1. cümle: güncel haber (Present Perfect). 2. cümle: "last night" detayı (Past Simple).'
              },
              {
                en: 'I have caught up on all the chapters! I finished the final two right before dinner.',
                highlight: 'finished',
                tr: 'Tüm bölümlerde eksiklerimi kapattım! Son ikisini akşam yemeğinden hemen önce bitirdim.'
              }
            ]
          },
          {
            heading: '2. Bitmemiş vs Bitmiş Zaman Dilimleri ("this morning", "for 3 years")',
            logic: 'Aynı ifade zaman dilimi hâlâ devam ediyorsa Present Perfect, zaman dilimi kapandıysa Past Simple alır.',
            signalWords: ['this morning', 'today', 'this week', 'for three years'],
            examples: [
              {
                en: 'Have you seen Emre this morning? (Saat henüz 10.30 — sabah bitmedi.)',
                highlight: 'Have you seen',
                tr: 'Bu sabah Emre\'yi gördün mü? (Hâlâ sabah saatlerindeyiz.)'
              },
              {
                en: 'Did you see Emre this morning? (Saat 17.00 — sabah artık bitti.)',
                highlight: 'Did you see',
                tr: 'Bu sabah Emre\'yi gördün mü? (Sabah sona erdi, artık öğleden sonra/akşam.)'
              }
            ]
          },
          {
            heading: '3. Past Simple vs Past Perfect: Neden-Sonuç ve Flashback',
            logic: 'Olayları zaten kronolojik veriyorsan ve "before/after" sırayı açıkça gösteriyorsa Past Simple yeterli olabilir; ama geçmişteki bir keşif veya kesintiden geriye bakarken Past Perfect anlamı kurtarır.',
            signalWords: ['realized', 'pointed out', 'by the time', 'already', 'never ... before'],
            examples: [
              {
                en: 'When our teacher pointed out the clue, we realized we had misread the coordinates.',
                highlight: 'had misread',
                tr: 'Öğretmenimiz ipucuna dikkat çekince koordinatları yanlış okuduğumuzu fark ettik.'
              },
              {
                en: 'I had been trying to make sense of the riddle for hours before Selin spotted the hidden acronym.',
                highlight: 'had been trying',
                tr: 'Selin gizli kısaltmayı fark etmeden önce saatlerdir bilmeceyi anlamlandırmaya çalışıyordum.'
              }
            ]
          },
          {
            heading: '4. Gerçek Diyalogda Gelecek Seçimi (will vs going to vs Present Cont.)',
            logic: 'Doğal İngilizcede tek bir konuşmada bile bu üç gelecek yapısı farklı roller üstlenir: sabit randevu, önceden kurulan niyet/kanıt ve anlık tepki.',
            examples: [
              {
                en: 'We\'re camping near Abant this weekend, and I\'m going to photograph the Milky Way.',
                highlight: 'We\'re camping',
                tr: 'Bu hafta sonu Abant yakınlarında kamp yapıyoruz ve Samanyolu\'nu fotoğraflayacağım.',
                note: 'Randevu/organizasyon (Present Cont.) + kişisel niyet (be going to).'
              },
              {
                en: 'Oh, it gets freezing there at night! I\'ll lend you my thermal gloves.',
                highlight: 'I\'ll lend',
                tr: 'Aa, orası gece buz gibi olur! Sana termal eldivenlerimi ödünç vereyim.',
                note: 'Konuşma anında doğan yardım teklifi (will).'
              }
            ]
          }
        ]
      },
      {
        id: 'tc-contrast',
        kind: 'contrast-table',
        title: 'Past Simple vs Present Perfect: Kesin Karar Tablosu',
        subtitle: 'Türkçede ikisi de çoğu kez "-di" diye çevrilir; İngilizcede ise çizgi bıçak gibi nettir.',
        leftHeader: 'Past Simple (Geçmişte Kapandı)',
        rightHeader: 'Present Perfect (Bugünle Bağlı)',
        rows: [
          {
            aspect: 'Zaman Belirteci',
            leftText: 'Kapalı ve belirli zaman (yesterday, last week, in 2021, ago)',
            leftExample: 'Her family settled down in Bursa in 2021.',
            rightText: 'Belirsiz zaman veya bugüne açık süre (ever, yet, since, so far)',
            rightExample: 'Her family has lived in Bursa since 2021.'
          },
          {
            aspect: '"for + süre" Farkı',
            leftText: 'Eylem artık BİTMİŞTİR',
            leftExample: 'Yusuf played violin for four years. (Artık çalmıyor.)',
            rightText: 'Eylem HÂLÂ SÜRÜYORDUR',
            rightExample: 'Yusuf has played violin for four years. (Hâlâ çalıyor.)'
          },
          {
            aspect: 'Haber vs Detay',
            leftText: 'Ne zaman / nasıl oldu detayları',
            leftExample: 'They tested the wing design on Tuesday afternoon.',
            rightText: 'Taze haber ve güncel sonuç',
            rightExample: 'Our club has carried out five successful drone flights!'
          },
          {
            aspect: 'Bitmiş vs Süren Yaşam/Dönem',
            leftText: 'Kapanmış dönem veya geçmişte yaşamış kişi',
            leftExample: 'The author wrote twelve adventure books before retiring.',
            rightText: 'Hâlâ aktif dönem veya devam eden kariyer',
            rightExample: 'The author has written twelve adventure books so far.'
          },
          {
            aspect: '"When...?" Sorusu',
            leftText: 'Belirli geçmiş anı sorduğu için her zaman Past Simple',
            leftExample: 'When did you figure out the final boss pattern?',
            rightText: '"When" ile Present Perfect KULLANILMAZ',
            rightExample: 'Have you figured out the final boss pattern yet?'
          }
        ],
        takeaway: 'Kendine tek bir soru sor: "Bu zaman penceresi kapandı mı, yoksa bugüne hâlâ açık mı?" Kapandıysa Past Simple, açıksa Present Perfect!'
      },
      {
        id: 'tc-traps',
        kind: 'turkish-traps',
        title: 'Zamanlar Arası 5 İleri Düzey Türkçe Tuzağı',
        subtitle: 'B2 sınavlarında ve yazılı anlatımda öğrencileri en çok düşüren çapraz zaman hataları.',
        traps: [
          {
            wrong: 'I lived in Izmir for five years, so I know all the best bike paths.',
            right: 'I have lived in Izmir for five years, so I know all the best bike paths.',
            whyTr: 'Eğer hâlâ İzmir\'de yaşıyorsan "lived" kullanmak artık oradan taşındığın izlenimini verir. Bugüne dek süren durum için Present Perfect ("have lived") gerekir.'
          },
          {
            wrong: 'When have you bought that mechanical keyboard?',
            right: 'When did you buy that mechanical keyboard?',
            whyTr: '"When" sorusu geçmişte belirli ve kapalı bir zaman noktasını sorar; bu yüzden Present Perfect değil her zaman Past Simple ("When did you buy...?") ile kurulur.'
          },
          {
            wrong: 'After the rain had stopped, we had packed up the telescope.',
            right: 'After the rain had stopped, we packed up the telescope.',
            whyTr: 'İki ardışık olayın ikisini de Past Perfect yapmak zaman sırasını bozar. Yalnızca DAHA ÖNCE gerçekleşen olay "had stopped", ardından olan ana olay ise Past Simple ("packed up") olur.'
          },
          {
            wrong: 'Our team has won the trophy! We have scored the winning goal in the final second yesterday.',
            right: 'Our team has won the trophy! We scored the winning goal in the final second yesterday.',
            whyTr: 'İlk cümlede taze haber için Present Perfect harikadır; ancak "yesterday" gibi kapalı bir geçmiş detaya geçildiği an Past Simple ("scored") zorunludur.'
          },
          {
            wrong: 'Wait, you forgot your sketchbook? No problem, I am going to run back and get it!',
            right: 'Wait, you forgot your sketchbook? No problem, I\'ll run back and get it!',
            whyTr: 'Konuşma anında oluşan ani tepki ve yardım teklifi önceden planlanmadığı için "be going to" yerine "will" ("I\'ll run") kullanılmalıdır.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'tc-qc-1',
        prompt: 'Haber + detay geçişinde hangisi doğrudur?',
        options: [
          'Our coding club has won first prize! We built the game in 48 hours last weekend.',
          'Our coding club has won first prize! We have built the game in 48 hours last weekend.',
          'Our coding club won first prize so far! We built it last weekend.'
        ],
        correctIndex: 0,
        explanationTr: 'Güncel haberi duyururken Present Perfect ("has won"), "last weekend" gibi belirli geçmiş detayına geçince Past Simple ("built") kullanılır.'
      },
      {
        id: 'tc-qc-2',
        prompt: 'Hangi cümle Arda\'nın artık piyano ÇALMADIĞINI gösterir?',
        options: [
          'Arda has played the piano for six years.',
          'Arda played the piano for six years.'
        ],
        correctIndex: 1,
        explanationTr: '"Played ... for six years" (Past Simple) bu 6 yıllık dönemin geçmişte kapandığını, yani artık çalmadığını gösterir. "Has played" ise bugün hâlâ çaldığını bildirir.'
      },
      {
        id: 'tc-qc-3',
        prompt: 'Boşluğu doğru doldur: "When we reached the mountain cabin, someone ___ a warm fire in the stove."',
        options: ['already lit', 'had already lit', 'has already lit'],
        correctIndex: 1,
        explanationTr: 'Kulübeye ulaştığımız anda ("reached" — Past Simple) ateş bizden daha önce yakılmış durumdaydı; bu yüzden geçmişin geçmişi olan Past Perfect ("had already lit") gerekir.'
      }
    ],
    quizzes: [
      // -------- TIER 1 (B1): 7 MCQ + 2 CONTRAST --------
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Dört temel zaman çiftini net bağlam ipuçlarıyla doğru eşleştir.',
        cefr: 'B1',
        exercises: [
          {
            id: 'tc-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_simple',
            ruleRef: 'tc-contrast',
            context: 'Arkadaşlar arası sohbet',
            prompt: 'Our astronomy club ___ a meteor shower from the hill behind our school last Saturday night.',
            options: ['has watched', 'watched', 'has been watching', 'had watched'],
            correctAnswer: 'watched',
            hint: '"Last Saturday night" tamamen bitmiş, belirli bir geçmiş zaman ifadesidir.',
            explanation: '"Last Saturday night" gibi kapalı ve kesin bir geçmiş zaman zarfı bulunduğunda Present Perfect kullanılmaz; mutlaka Past Simple ("watched") seçilir.'
          },
          {
            id: 'tc-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-contrast',
            context: 'Bilim kulübü raporu',
            prompt: 'So far this semester, our lab group ___ four water-filtration experiments.',
            options: ['carried out', 'has carried out', 'had carried out', 'has been carrying out'],
            correctAnswer: 'has carried out',
            hint: '"So far this semester" dönem bitmediğini, "four experiments" ise tamamlanmış sayıyı gösterir.',
            explanation: '"So far this semester" bugüne kadar açık olan bir zaman dilimidir; ayrıca "four experiments" kesin tamamlanmış bir miktar verdiği için Present Perfect Simple ("has carried out") doğru seçimdir.',
            vocabSpotlight: {
              word: 'carry out',
              meaningTr: 'yürütmek, gerçekleştirmek (deney/araştırma)',
              example: 'The students carried out a quick survey about school recycling.'
            }
          },
          {
            id: 'tc-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_perfect',
            ruleRef: 'tc-formulas',
            context: 'Okul müzik konseri',
            prompt: 'When we got to the backstage area, the drummer ___ all the microphones.',
            options: ['already set up', 'has already set up', 'had already set up', 'was already setting up'],
            correctAnswer: 'had already set up',
            hint: 'Biz sahne arkasına vardığımızda ("got" — Past Simple) mikrofonlar bizden önce hazırdı.',
            explanation: 'Geçmişteki varış anımızdan ("got") daha önce tamamlanmış bir hazırlığı ("already") anlatmak için geçmişin geçmişi olan Past Perfect ("had already set up") kullanılır.'
          },
          {
            id: 'tc-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-formulas',
            context: 'Hafta sonu bahçe çalışması',
            prompt: 'Your jeans are covered in sawdust! ___ a new bookshelf in the garage all morning?',
            options: [
              'Did you build',
              'Have you built',
              'Have you been building',
              'Had you built'
            ],
            correctAnswer: 'Have you been building',
            hint: 'Şu anki fiziksel kanıt (talaşlı pantolon) ve "all morning" süreci birlikte verilmiş.',
            explanation: 'Şu an gözle görülen bir yan etki (talaş izleri) ve "all morning" gibi kesintisiz süre vurgusu bir aradayken Present Perfect Continuous ("Have you been building") kullanılır.'
          },
          {
            id: 'tc-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-contrast',
            context: 'Dizi sohbeti',
            prompt: 'I can\'t talk about the plot twist yet — I ___ on the last two episodes!',
            options: [
              'didn\'t catch up',
              'haven\'t caught up',
              'haven\'t been catching up',
              'hadn\'t caught up'
            ],
            correctAnswer: 'haven\'t caught up',
            hint: '"Yet" ve "can\'t talk" şu anki durumu etkileyen tamamlanmamış bir eylemi gösteriyor.',
            explanation: 'Henüz gerçekleşmemiş ama şimdiki sohbeti doğrudan etkileyen bir durumu ("yet") anlatırken Present Perfect Simple olumsuz ("haven\'t caught up") kullanılır.',
            vocabSpotlight: {
              word: 'catch up on',
              meaningTr: 'eksikleri kapatmak, biriken bölümleri/işleri tamamlamak',
              example: 'Over the weekend, I finally caught up on my sleep and reading.'
            }
          },
          {
            id: 'tc-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'tc-usage',
            context: 'Sınıf çıkışı',
            prompt: 'Oh no, my bike tire is completely flat! — Don\'t panic, I ___ you my mini-pump right now.',
            options: ['am lending', 'am going to lend', 'will lend', 'lend'],
            correctAnswer: 'will lend',
            hint: 'Lastiğin patladığını tam şu an öğrenip anında yardım teklif ediyorsun.',
            explanation: 'Konuşma anında doğan anlık yardım teklifleri ve spontane kararlar "will" ("will lend") ile kurulur. "Am going to lend" önceden hazırlanmış bir plan gibi duyulurdu.'
          },
          {
            id: 'tc-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'future_tenses',
            ruleRef: 'tc-formulas',
            context: 'Hafta sonu spor planı',
            prompt: 'We booked the indoor court yesterday, so we ___ badminton with the Grade 9 team at 5 p.m. tomorrow.',
            options: ['will play', 'are playing', 'play', 'will have played'],
            correctAnswer: 'are playing',
            hint: 'Saha önceden ayırtılmış ve saat 5 için net randevu oluşturulmuş.',
            explanation: 'Sahası ayırtılmış, rakibi ve saati belli ("at 5 p.m. tomorrow") kesin kişisel düzenlemelerde Present Continuous ("are playing") en doğru ve doğal gelecek yapısıdır.'
          },
          {
            id: 'tc-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-contrast',
            questionTr: 'Aşağıdaki iki cümle Yusuf\'un keman çalma durumu hakkında ne söyler?',
            pair: {
              a: 'Yusuf played the violin for four years.',
              b: 'Yusuf has played the violin for four years.'
            },
            options: [
              'A\'da Yusuf artık keman çalmıyor; B\'de ise dört yıldır çalıyor ve hâlâ devam ediyor.',
              'A\'da Yusuf hâlâ keman çalıyor; B\'de ise dört yıl önce bıraktı.',
              'İki cümle de aynı anlamı taşır; sadece B daha kibardır.'
            ],
            correctAnswer: 'A\'da Yusuf artık keman çalmıyor; B\'de ise dört yıldır çalıyor ve hâlâ devam ediyor.',
            hint: '"For four years" ifadesinin Past Simple ile Present Perfect\'te yarattığı açık/kapalı farkını hatırla.',
            explanation: 'Past Simple ("played") geçmişte tamamlanıp kapanmış bir 4 yıllık süreyi anlatır; yani Yusuf artık keman çalmıyor. Present Perfect ("has played") ise o 4 yıllık süreyi bugüne bağlar; Yusuf hâlâ keman çalmaktadır.'
          },
          {
            id: 'tc-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'past_perfect',
            ruleRef: 'tc-formulas',
            questionTr: 'İki cümlede çadırın toplanma zamanı yağmura göre nasıl değişir?',
            pair: {
              a: 'When the rain stopped, we packed up our tent.',
              b: 'When the rain stopped, we had already packed up our tent.'
            },
            options: [
              'A\'da yağmur durduktan SONRA çadırı topladık; B\'de yağmur durmadan ÖNCE çadırı çoktan toplamıştık.',
              'A\'da yağmur altında çadırı topladık; B\'de hiç çadır toplamadık.',
              'Her iki cümlede de çadır yağmur başlamadan önce toplandı.'
            ],
            correctAnswer: 'A\'da yağmur durduktan SONRA çadırı topladık; B\'de yağmur durmadan ÖNCE çadırı çoktan toplamıştık.',
            hint: 'Past Simple + Past Simple sırasıyla ilerler; Past Perfect ise zaman çizgisinde bir adım geriye gider.',
            explanation: 'A cümlesinde iki Past Simple fiili ("stopped" → "packed up") olayların art arda gelişini verir: önce yağmur durdu, sonra topladık. B cümlesindeki Past Perfect ("had already packed up") ise yağmur durduğunda toplama işinin zaten bitmiş olduğunu gösterir.'
          }
        ]
      },

      // -------- TIER 2 (B2): 3 SPOT-ERROR + 2 CONTRAST + 4 MCQ --------
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Haber-detay geçişlerindeki, bitmemiş zamanlardaki ve gelecek planlarındaki ince hataları yakala.',
        cefr: 'B2',
        exercises: [
          {
            id: 'tc-t2-q1',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_simple',
            ruleRef: 'tc-traps',
            instructionTr: 'Haber-detay geçişindeki zaman hatasını bul ve düzelt.',
            segments: [
              'Our school coding team',
              'has won the regional hackathon!',
              'They have coded the whole prototype',
              'in just twenty-four hours last weekend.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'They coded the whole prototype',
              'They have been coding the whole prototype',
              'They had coded the whole prototype'
            ],
            correctFix: 'They coded the whole prototype',
            hint: 'İlk cümle taze haber (Present Perfect); ama ikinci cümlenin sonunda "last weekend" var!',
            explanation: 'Taze haberi verirken "has won" (Present Perfect) doğrudur; ancak ikinci cümlede "last weekend" gibi kapalı bir geçmiş zaman detayı verildiği için Past Simple ("They coded the whole prototype") kullanılmalıdır.'
          },
          {
            id: 'tc-t2-q2',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-formulas',
            instructionTr: 'Present Perfect Simple ve Continuous arasındaki kural ihlalini düzelt.',
            segments: [
              'Since the start of the camp,',
              'Mert',
              'has been solving six cipher puzzles',
              'without asking for a single hint.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'has solved six cipher puzzles',
              'solved six cipher puzzles',
              'is solving six cipher puzzles'
            ],
            correctFix: 'has solved six cipher puzzles',
            hint: '"Since the start of the camp" Present Perfect ister ama "six cipher puzzles" bitmiş kesin bir sayıdır!',
            explanation: '"Since" ile bugüne bağlı bir süreç vardır; ancak "six cipher puzzles" tamamlanmış kesin bir adet verdiği için Present Perfect Continuous ("has been solving") değil, Present Perfect Simple ("has solved six cipher puzzles") gerekir.'
          },
          {
            id: 'tc-t2-q3',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'tc-traps',
            instructionTr: 'Anlık teklif cümlesindeki yanlış gelecek zaman yapısını düzelt.',
            segments: [
              'Wait — you left your lab goggles',
              'in your locker?',
              'Don\'t worry, I am going to lend',
              'you my spare pair right now.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'Don\'t worry, I\'ll lend',
              'Don\'t worry, I lend',
              'Don\'t worry, I will have lent'
            ],
            correctFix: 'Don\'t worry, I\'ll lend',
            hint: 'Konuşmacı arkadaşının gözlüğünü unuttuğunu tam o anda öğrendi ve anlık yardım öneriyor.',
            explanation: 'Önceden planlanmamış, konuşma anında doğan yardım teklifleri "be going to" ile değil "will" ("I\'ll lend") ile ifade edilir. "Am going to lend" bunu önceden planlamışsın gibi yapay bir anlam verir.'
          },
          {
            id: 'tc-t2-q4',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-usage',
            questionTr: 'İki soru da "this morning" içeriyor. Zaman farkı konuşmanın hangi saatte geçtiğini nasıl ele veriyor?',
            pair: {
              a: 'Have you seen our biology teacher this morning?',
              b: 'Did you see our biology teacher this morning?'
            },
            options: [
              'A sorulduğunda hâlâ sabah saatlerindeyiz; B sorulduğunda ise sabah artık bitmiştir (öğleden sonra veya akşam).',
              'A sorulduğunda sabah bitmiştir; B sorulduğunda ise hâlâ sabahtır.',
              'A geleceği, B ise geçen haftayı sormaktadır.'
            ],
            correctAnswer: 'A sorulduğunda hâlâ sabah saatlerindeyiz; B sorulduğunda ise sabah artık bitmiştir (öğleden sonra veya akşam).',
            hint: 'Zaman penceresi ("this morning") hâlâ açık mı yoksa kapandı mı?',
            explanation: 'A cümlesinde Present Perfect kullanıldığı için "this morning" zaman dilimi henüz kapanmamıştır (örneğin saat 10.00). B cümlesinde Past Simple kullanıldığı için sabah sona ermiştir (örneğin saat 16.00) ve kapalı bir geçmiş olarak anılmaktadır.'
          },
          {
            id: 'tc-t2-q5',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'future_tenses',
            ruleRef: 'tc-usage',
            questionTr: 'A ve B cümleleri arasındaki plan kesinliği farkı nedir?',
            pair: {
              a: 'I\'m meeting Arda at the climbing wall at 4:30 today.',
              b: 'I\'m going to take up indoor climbing this summer.'
            },
            options: [
              'A başkasıyla saati ve yeri kesinleştirilmiş somut bir randevudur; B ise genel bir kişisel niyet/hedeftir.',
              'A henüz kesinleşmemiş bir tahmindir; B ise anlık bir karardır.',
              'İki cümle de resmî bir salon çalışma saatini bildirir.'
            ],
            correctAnswer: 'A başkasıyla saati ve yeri kesinleştirilmiş somut bir randevudur; B ise genel bir kişisel niyet/hedeftir.',
            hint: 'Present Continuous ile "be going to" arasındaki randevu ve niyet ayrımını karşılaştır.',
            explanation: 'A cümlesi Present Continuous ile Arda\'yla saat 4.30\'da tırmanış duvarında buluşma düzenlemesinin kesinleştiğini gösterir. B cümlesi ise henüz gün/saat ayarlanmamış genel bir yaz niyetini "be going to" ile verir.'
          },
          {
            id: 'tc-t2-q6',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_simple',
            ruleRef: 'tc-usage',
            context: 'Bilim haberleri',
            prompt: 'Teen inventors at our sister school have achieved a major breakthrough in solar cells — they ___ the new design at last month\'s fair.',
            options: ['have unveiled', 'unveiled', 'had unveiled', 'were unveiling'],
            correctAnswer: 'unveiled',
            hint: 'İlk cümle güncel haber (Present Perfect); ikinci cümlede "last month\'s fair" kapalı bir geçmiş zaman!',
            explanation: 'İlk bölüm güncel gelişmeyi Present Perfect ("have achieved") ile duyuruyor. Ancak ikinci bölümde "last month\'s fair" gibi kesin geçmiş zaman detayı verildiği için Past Simple ("unveiled") kullanılmalıdır.',
            vocabSpotlight: {
              word: 'breakthrough',
              meaningTr: 'çığır açan gelişme, büyük atılım',
              example: 'Finding the shortcut in the algorithm was a real breakthrough for our project.'
            }
          },
          {
            id: 'tc-t2-q7',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'tc-usage',
            context: 'Kaçış odası oyunu',
            prompt: 'We ___ to make sense of the Morse code for twenty minutes when Deniz suddenly pointed out a mirror on the ceiling.',
            options: [
              'tried',
              'have been trying',
              'had been trying',
              'were going to try'
            ],
            correctAnswer: 'had been trying',
            hint: 'Geçmişte bir keşif anına ("pointed out") kadar yirmi dakikadır ("for twenty minutes") süren çaba!',
            explanation: 'Deniz\'in aynayı göstermesi ("pointed out") geçmişteki bir andır. O ana kadar yirmi dakika boyunca kesintisiz süren uğraş Past Perfect Continuous ("had been trying") ile ifade edilir.',
            vocabSpotlight: {
              word: 'make sense of',
              meaningTr: 'anlamlandırmak, mantığını çözmek',
              example: 'It took us ten minutes to make sense of the old subway map.'
            }
          },
          {
            id: 'tc-t2-q8',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_simple',
            ruleRef: 'tc-contrast',
            context: 'Aile taşınma hikâyesi',
            prompt: 'Before her family finally settled down in Bursa, Defne ___ in three different coastal towns.',
            options: ['has lived', 'lives', 'had lived', 'has been living'],
            correctAnswer: 'had lived',
            hint: '"Before her family settled down" geçmişte bir dönüm noktası; üç sahil kasabasında yaşaması ondan daha önceydi.',
            explanation: 'Bursa\'ya yerleşmeleri geçmişte kalmış ("settled down" — Past Simple). Ondan önce üç farklı kasabada yaşamış olması geçmişin geçmişi olduğu için Past Perfect ("had lived") doğru seçimdir.',
            vocabSpotlight: {
              word: 'settle down',
              meaningTr: 'yerleşmek, sakinleşip düzene girmek',
              example: 'Once the camp settled down after midnight, we could hear owls in the pines.'
            }
          },
          {
            id: 'tc-t2-q9',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'past_simple',
            ruleRef: 'tc-traps',
            context: 'Okul koridorunda sohbet',
            prompt: 'Whoa, your backpack looks awesome! When ___ that retro space-patch design?',
            options: [
              'have you bought',
              'did you buy',
              'have you been buying',
              'had you bought'
            ],
            correctAnswer: 'did you buy',
            hint: '"When...?" sorusu geçmişte belirli bir zaman anını sorduğu için Present Perfect ile kurulabilir mi?',
            explanation: '"When" soru kelimesi geçmişteki kesin bir noktayı sorgular; bu nedenle Present Perfect ("When have you bought") dilbilgisel olarak yanlıştır. Doğru soru her zaman Past Simple ("When did you buy...?") ile kurulur.'
          }
        ]
      },

      // -------- TIER 3 (B2/C1): 2 CONTEXT-CLOZE + 3 TRANSFORM + 2 SPOT-ERROR + 2 MCQ --------
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Çok zamanlı hikâyelerde tüm zamanları kusursuz dengele ve B2/C1 dönüşümlerini çöz.',
        cefr: 'C1',
        exercises: [
          {
            id: 'tc-t3-q1',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-timeline',
            titleTr: 'Bilim Fuarı Sabahı',
            passageParts: [
              'Our robotics booth opens in twenty minutes, and we ',
              ' the solar arm since seven this morning. Thankfully, Ece ',
              ' every single wire before she went home last night, so there are no glitches. Wait — the main table looks a bit cramped; I ',
              ' a spare folding stand from the lab right now.'
            ],
            blanks: [
              {
                id: 1,
                options: ['tested', 'have been testing', 'had tested'],
                correctAnswer: 'have been testing',
                noteTr: '"Since seven this morning" geçmişten şu ana kadar kesintisiz süren testi anlattığı için Present Perfect Continuous gerekir.'
              },
              {
                id: 2,
                options: ['has labeled', 'had labeled', 'labels'],
                correctAnswer: 'had labeled',
                noteTr: '"Before she went home last night" dün gece eve gitmeden önce tamamlanan hazırlığı verdiği için Past Perfect ("had labeled") seçilir.'
              },
              {
                id: 3,
                options: ['am going to grab', 'will grab', 'grab'],
                correctAnswer: 'will grab',
                noteTr: '"Wait — ..." ile masanın dar olduğunu tam şu an fark edip anında karar verdiği için "will grab" gerekir.'
              }
            ],
            hint: 'Sırasıyla: "since seven" (bugüne uzanan süreç), "before she went home" (daha önceki geçmiş) ve "Wait —" (anlık karar).',
            explanation: 'İlk boşlukta sabahtan beri süren test Present Perfect Continuous ("have been testing") alır. İkincide dün gece eve gitmeden önceki hazırlık Past Perfect ("had labeled") ister. Üçüncüde masanın darlığını tam şimdi fark edip anında harekete geçildiği için "will grab" kullanılır.'
          },
          {
            id: 'tc-t3-q2',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'past_perfect',
            ruleRef: 'tc-timeline',
            titleTr: 'Kayıp Kasetin Sırrı',
            passageParts: [
              'Last Saturday, while cleaning the school music room, we ',
              ' up finding a dusty cassette labeled "1998 Finals." Nobody knew who ',
              ' the acoustic guitar solo on side A until our music teacher recognized her own teenage voice! Since then, over two hundred students ',
              ' to the digitized track on our school radio page.'
            ],
            blanks: [
              {
                id: 1,
                options: ['have ended', 'ended', 'had ended'],
                correctAnswer: 'ended',
                noteTr: '"Last Saturday" kapalı bir geçmiş zaman olduğu için Past Simple ("ended") zorunludur.'
              },
              {
                id: 2,
                options: ['had recorded', 'has recorded', 'was recording'],
                correctAnswer: 'had recorded',
                noteTr: 'Kayıt 1998\'de, yani kaseti bulduğumuz cumartesiden çok daha önce yapıldığı için Past Perfect ("had recorded") gerekir.'
              },
              {
                id: 3,
                options: ['listened', 'have listened', 'had listened'],
                correctAnswer: 'have listened',
                noteTr: '"Since then" o günden bugüne kadar geçen açık süreyi ve toplam sayıyı verdiği için Present Perfect Simple ("have listened") kullanılır.'
              }
            ],
            hint: '"Last Saturday" (kapalı geçmiş), 1998\'deki kayıt (geçmişin geçmişi) ve "Since then" (bugüne açık köprü) üçlüsünü ayır.',
            explanation: 'İlk boşlukta "Last Saturday" kapalı geçmiş olduğundan Past Simple ("ended") gelir. İkinci boşlukta kasetin 1998\'de kaydedilmesi bulma anından yıllar önce gerçekleştiği için Past Perfect ("had recorded") gerekir. Üçüncü boşlukta "Since then" bugüne uzanan toplam sonucu verdiğinden Present Perfect Simple ("have listened") kullanılır.',
            vocabSpotlight: {
              word: 'end up',
              meaningTr: 'sonunda kendini bir yerde/durumda bulmak',
              example: 'We got lost looking for the bookshop and ended up finding a great waffle cafe.'
            }
          },
          {
            id: 'tc-t3-q3',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-contrast',
            sourceSentence: 'Ece moved to Izmir in 2020, and she still lives there.',
            keyword: 'LIVED',
            instructionTr: '"LIVED" kelimesini kullanarak Ece\'nin hâlâ İzmir\'de yaşadığını Present Perfect ile ifade et.',
            targetPrefix: 'Ece ',
            targetSuffix: ' 2020.',
            acceptedAnswers: [
              'has lived in Izmir since',
              '\'s lived in Izmir since'
            ],
            hint: 'Hâlâ orada yaşadığı için Past Simple ("lived") yetmez; Present Perfect + since kullan!',
            explanation: '2020\'de taşınıp hâlâ orada yaşamaya devam etmek geçmişten bugüne açık bir durumdur. Başlangıç yılı (2020) verildiği için Present Perfect + since ("has lived in Izmir since") kullanılır.'
          },
          {
            id: 'tc-t3-q4',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'past_perfect',
            ruleRef: 'tc-formulas',
            sourceSentence: 'First, the stage crew checked every spotlight. Then the audience walked in.',
            keyword: 'ALREADY',
            instructionTr: '"ALREADY" kelimesini kullanarak seyirci girdiğinde ışıkların çoktan kontrol edilmiş olduğunu yaz.',
            targetPrefix: 'When the audience walked in, the stage crew ',
            targetSuffix: ' every spotlight.',
            acceptedAnswers: [
              'had already checked',
              '\'d already checked'
            ],
            hint: 'Seyirci içeri girmeden ÖNCE tamamlanmış eylemi Past Perfect + already ile kur.',
            explanation: 'Seyircinin girmesi Past Simple ("walked in") ile verilmiştir. Işık kontrolü bundan daha önce bittiği için geçmişin geçmişi olan Past Perfect ("had already checked") gerekir.'
          },
          {
            id: 'tc-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-formulas',
            sourceSentence: 'Can started trying to repair the drone at 2 p.m., and he is still trying now.',
            keyword: 'BEEN',
            instructionTr: '"BEEN" kelimesini kullanarak Can\'ın saat 2\'den beri kesintisiz uğraştığını yaz.',
            targetPrefix: 'Can ',
            targetSuffix: ' the drone since 2 p.m.',
            acceptedAnswers: [
              'has been trying to repair',
              '\'s been trying to repair',
              'has been trying to fix',
              '\'s been trying to fix'
            ],
            hint: 'Saat 2\'den şimdiye kadar süren kesintisiz çaba için Present Perfect Continuous kur.',
            explanation: 'Geçmişte ("at 2 p.m.") başlayıp şu anda da devam eden aktif çaba, "since 2 p.m." ile birlikte Present Perfect Continuous ("has been trying to repair") gerektirir.'
          },
          {
            id: 'tc-t3-q6',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'present_perfect',
            ruleRef: 'tc-contrast',
            instructionTr: '"Since + geçmiş olay" içeren cümledeki ana fiil zamanı hatasını bul ve düzelt.',
            segments: [
              'Since the new library opened',
              'last autumn,',
              'over five hundred students visited',
              'the weekend coding corner.'
            ],
            errorIndex: 2,
            correctionOptions: [
              'over five hundred students have visited',
              'over five hundred students had visited',
              'over five hundred students are visiting'
            ],
            correctFix: 'over five hundred students have visited',
            hint: '"Since" yan cümlesi Past Simple ("opened") alır; peki ana cümle bugüne dek olan sonucu hangi zamanla verir?',
            explanation: '"Since + Past Simple" yapısında başlangıç noktası Past Simple ("opened") ile verilir; ancak o günden bugüne uzanan ana cümle mutlaka Present Perfect ("have visited") olmalıdır.'
          },
          {
            id: 'tc-t3-q7',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'past_perfect',
            ruleRef: 'tc-traps',
            instructionTr: 'Çift Past Perfect kullanımının yarattığı zaman sırası hatasını düzelt.',
            segments: [
              'After the hailstorm had passed',
              'over the valley,',
              'we had inspected',
              'the solar panels on the cabin roof.'
            ],
            errorIndex: 2,
            correctionOptions: ['we inspected', 'we have inspected', 'we were inspecting'],
            correctFix: 'we inspected',
            hint: 'Önce fırtına geçti, SONRA panelleri kontrol ettik; daha sonraki olay Past Perfect olur mu?',
            explanation: 'Fırtınanın geçmesi ilk olaydır ("had passed"). Panelleri kontrol etmek ise bundan SONRA gerçekleşen ana hikâye olayıdır; dolayısıyla Past Perfect değil Past Simple ("we inspected") olmalıdır.'
          },
          {
            id: 'tc-t3-q8',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'past_simple',
            ruleRef: 'tc-contrast',
            context: 'Sinema tarihi sohbeti',
            prompt: 'Although his first animated film became a cult classic, the director ___ a sequel before he retired in 2008.',
            options: [
              'has never released',
              'never released',
              'was never releasing',
              'never releases'
            ],
            correctAnswer: 'never released',
            hint: '"Never" görünce hemen Present Perfect\'e atlama! Yönetmenin kariyeri 2008\'de kapandı.',
            explanation: 'Öğrenciler "never" kelimesini görünce refleksle Present Perfect seçer; ancak "before he retired in 2008" kariyer penceresinin geçmişte kapandığını gösterir. Kapalı geçmiş dönemlerde "never" ile Past Simple ("never released") kullanılır.'
          },
          {
            id: 'tc-t3-q9',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'conjunctions',
            ruleRef: 'tc-timeline',
            context: 'Kitap kulübü tartışması',
            prompt: 'Our literature teacher pointed out that you won\'t truly appreciate the opening clues until you ___ the very last chapter.',
            options: [
              'will finish',
              'will have finished',
              'have finished',
              'finished'
            ],
            correctAnswer: 'have finished',
            hint: '"Until" zaman bağlacından sonra "will" gelemez; bir işin tamamen bitmesini vurgularken Present Simple veya Present Perfect kullanılır.',
            explanation: 'Zaman bağlaçları ("until", "after", "once") "will" veya "will have" alamaz. Gelecekteki bir eylemin tamamen bitmiş olmasını vurgulamak için yan cümlede Present Perfect ("have finished") kullanmak ileri düzey ve çok doğal bir B2/C1 yapısıdır.',
            vocabSpotlight: {
              word: 'point out',
              meaningTr: 'dikkat çekmek, işaret etmek, göstermek',
              example: 'She pointed out a clever hint hidden in the very first paragraph.'
            }
          }
        ]
      }
    ]
  }
];
