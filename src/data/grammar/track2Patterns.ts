import { GrammarLesson, GrammarTopic } from '../../types/grammarLesson';

export const track2PatternsLessons: GrammarLesson[] = [
  // =========================================================================
  // LESSON 5: Articles & Determiners
  // =========================================================================
  {
    topic: GrammarTopic.Articles,
    track: 'patterns',
    order: 5,
    title: 'Articles & Determiners',
    turkishTitle: 'a, an, the ve Sıfır Tanımlık',
    subtitle: 'Ses kuralı, belirli-belirsiz ayrımı, sıfır tanımlık ve coğrafi isimlerin mantığı',
    cefrRange: 'B1',
    estimatedMinutes: 15,
    iconName: 'Tag',
    accentColor: '#2dd4bf',
    grammarCategory: 'articles',
    summaryPoints: [
      'a ve an seçimi kelimenin yazılışına değil, okunuşundaki ilk sese göre yapılır (an hour, a university).',
      'the; hem konuşanın hem dinleyenin bildiği belirli varlıklarda, tekil evrensel isimlerde (the moon) ve ikinci kez bahsedilen şeylerde kullanılır.',
      'Genel yargılarda çoğul ve sayılamayan isimlerle, sporlar, öğünler, okul dersleri ve dillerle tanımlık kullanılmaz (Ø).',
      'Kurum isimleri (school, hospital, bed) asıl amaçlarıyla kullanıldığında tanımlık almaz; belirli bir binadan söz ederken the alır.'
    ],
    keyVocabulary: [
      {
        word: 'observatory',
        meaningTr: 'gözlemevi',
        partOfSpeech: 'noun',
        example: 'Our astronomy club visited an observatory on top of the hill.'
      },
      {
        word: 'expedition',
        meaningTr: 'keşif gezisi',
        partOfSpeech: 'noun',
        example: 'The expedition across the Sahara lasted nearly three weeks.'
      },
      {
        word: 'unique',
        meaningTr: 'eşsiz, benzersiz',
        partOfSpeech: 'adjective',
        example: 'This indie puzzle game has a unique soundtrack made with retro synths.'
      },
      {
        word: 'documentary',
        meaningTr: 'belgesel',
        partOfSpeech: 'noun',
        example: 'The documentary we watched in biology class showed deep-sea jellyfish.'
      },
      {
        word: 'soundtrack',
        meaningTr: 'film veya oyun müziği',
        partOfSpeech: 'noun',
        example: 'I always listen to a calm soundtrack while revising for exams.'
      },
      {
        word: 'wilderness',
        meaningTr: 'el değmemiş doğa, yaban',
        partOfSpeech: 'noun',
        example: 'Camping in the wilderness teaches you how to pack only essentials.'
      },
      {
        word: 'glacier',
        meaningTr: 'buzul',
        partOfSpeech: 'noun',
        example: 'Satellite images revealed how fast glaciers in the Alps are shrinking.'
      }
    ],
    modules: [
      {
        id: 'ar-m1',
        kind: 'usage-cards',
        title: 'a / an Ses Kuralı ve the Kullanım Mantığı',
        subtitle: 'Harfe değil telaffuza odaklan; dinleyicinin neyi tanıdığını düşün',
        cards: [
          {
            heading: 'a vs an — Yazılışa Değil İlk Sese Bak!',
            logic:
              'Tekil ve sayılabilir belirsiz isimlerin önüne a veya an gelir. Kelime ünlü harfle yazılsa bile "y" veya "w" sesiyle okunuyorsa a; ünsüz harfle yazılsa bile ünlü sesiyle okunuyorsa an kullanılır.',
            formula: 'a + ünsüz SES  |  an + ünlü SES',
            signalWords: ['an hour', 'an honest friend', 'an MP3 file', 'a university', 'a unique idea', 'a European team', 'a one-way ticket'],
            examples: [
              {
                en: 'We waited for an hour outside the planetarium before the show started.',
                highlight: 'an hour',
                tr: 'Gösteri başlamadan önce planetaryumun önünde bir saat bekledik.',
                note: '"hour" kelimesindeki "h" okunmadığı için ilk ses ünlüdür (/aʊər/).'
              },
              {
                en: 'My cousin hopes to study astrophysics at a university in Canada.',
                highlight: 'a university',
                tr: 'Kuzenim Kanada\'da bir üniversitede astrofizik okumayı umuyor.',
                note: '"university" /juː/ (y) sesiyle başladığı için "a" alır.'
              },
              {
                en: 'Kerem uploaded an MP3 recording of his guitar solo to our club page.',
                highlight: 'an MP3',
                tr: 'Kerem gitar solosunun bir MP3 kaydını kulüp sayfamıza yükledi.',
                note: '"M" harfi /em/ diye ünlü sesiyle okunur.'
              }
            ]
          },
          {
            heading: 'the — Belirli, Tek ve İkinci Kez Bahsedilen',
            logic:
              'Hem konuşan hem dinleyen tam olarak hangi nesneden bahsedildiğini biliyorsa, evrende tek olan bir şeyden söz ediliyorsa veya bir isim metinde ikinci kez geçiyorsa the kullanılır.',
            formula: 'the + belirli isim / sıra sayısı / superlative / tekil doğa varlığı',
            signalWords: ['the sun', 'the internet', 'the first', 'the fastest', 'the environment'],
            examples: [
              {
                en: 'We spotted a stray fox near our tent, and ten minutes later the fox came back.',
                highlight: 'the fox',
                tr: 'Çadırımızın yanında başıboş bir tilki gördük ve on dakika sonra o tilki geri döndü.',
                note: 'İlk bahsedişte "a fox", artık tanıdığımız için ikinci bahsedişte "the fox".'
              },
              {
                en: 'Mars is not the closest planet to the sun, yet it fascinates space fans most.',
                highlight: 'the closest planet to the sun',
                tr: 'Mars güneşe en yakın gezegen değildir ama uzay meraklılarını en çok o büyüler.',
                note: 'Superlative (the closest) ve tekil varlık (the sun) her zaman "the" alır.'
              }
            ]
          },
          {
            heading: 'Müzik Aletleri, Sosyal Gruplar ve Özel Kalıplar',
            logic:
              'Bir müzik aletini çalmaktan bahsederken (play the...), belirli bir grubu sıfatla adlandırırken (the young, the elderly) ve günün bölümlerinde (in the morning) the kullanılır.',
            formula: 'play the + enstrüman  |  the + sıfat (grup anlamında)',
            signalWords: ['play the guitar', 'the young', 'the 1990s', 'in the evening', 'at the cinema'],
            examples: [
              {
                en: 'Defne has been learning to play the cello since sixth grade.',
                highlight: 'play the cello',
                tr: 'Defne altıncı sınıftan beri çello çalmayı öğreniyor.'
              },
              {
                en: 'Our school coding club runs free weekend workshops for the young.',
                highlight: 'the young',
                tr: 'Okulumuzun kodlama kulübü gençler için ücretsiz hafta sonu atölyeleri düzenliyor.',
                note: '"the + sıfat" çoğul bir insan grubunu ifade eder (gençler).'
              }
            ]
          }
        ]
      },
      {
        id: 'ar-m2',
        kind: 'pattern-grid',
        title: 'Sıfır Tanımlık (Ø) ve Coğrafi İsimler Haritası',
        subtitle: 'Ne zaman hiçbir tanımlık koymamalı, coğrafyada nereye the gelmeli?',
        groups: [
          {
            badge: 'Ø Sıfır Tanımlık',
            title: 'Genellemeler & Günlük Hayat',
            logic: 'Genel kavramlardan, sporlardan, oyunlardan, öğünlerden, okul derslerinden ve dillerden bahsederken tanımlık kullanılmaz.',
            items: [
              {
                pattern: 'Çoğul / Sayılamayan Genelleme',
                meaningTr: 'Tüm türden veya genel kavramdan söz ederken',
                example: 'Dolphins communicate using clicks, and music helps me focus.'
              },
              {
                pattern: 'Sporlar & Oyunlar (play Ø)',
                meaningTr: 'Futbol, satranç, basketbol gibi aktiviteler',
                example: 'After school, we love playing basketball or chess.'
              },
              {
                pattern: 'Öğünler, Dersler & Diller',
                meaningTr: 'have breakfast, study physics, speak Japanese',
                example: 'She studies biology in English and learns Japanese online.'
              }
            ]
          },
          {
            badge: 'the + Coğrafya',
            title: 'Su Yolları, Sıradağlar & Çoğul Ülkeler',
            logic: 'Nehirler, denizler, okyanuslar, sıradağlar, takımadalar, çöller ve çoğul/birleşik ülke adları the alır.',
            items: [
              {
                pattern: 'Nehir, Deniz, Okyanus',
                meaningTr: 'the Nile, the Black Sea, the Pacific Ocean',
                example: 'The expedition sailed across the Pacific Ocean to film whales.'
              },
              {
                pattern: 'Sıradağlar, Çöller, Takımadalar',
                meaningTr: 'the Alps, the Sahara, the Maldives',
                example: 'Glaciers in the Alps are monitored by climate satellites.'
              },
              {
                pattern: 'Çoğul / Birleşik Ülkeler',
                meaningTr: 'the United States, the UK, the Netherlands',
                example: 'Our robotics team competed against schools from the Netherlands.'
              }
            ]
          },
          {
            badge: 'Ø + Coğrafya',
            title: 'Tek Dağlar, Tek Göller & Şehirler',
            logic: 'Tek bir dağ zirvesi, tek bir göl, kıtalar, şehirler, sokaklar ve tekil ülke adları tanımlık almaz.',
            items: [
              {
                pattern: 'Tek Dağ & Tek Göl',
                meaningTr: 'Mount Everest, Mount Uludağ, Lake Van, Lake Baikal',
                example: 'Last summer we hiked near Lake Van and saw Mount Süphan.'
              },
              {
                pattern: 'Kıta, Şehir & Tekil Ülke',
                meaningTr: 'Asia, Europe, Istanbul, Japan, Turkey',
                example: 'Anime studios in Japan inspire young artists across Europe.'
              },
              {
                pattern: 'Tekil Adalar',
                meaningTr: 'Iceland, Sicily, Cyprus (takımada değilse)',
                example: 'Iceland produces almost all its electricity from geothermal energy.'
              }
            ]
          }
        ]
      },
      {
        id: 'ar-m3',
        kind: 'contrast-table',
        title: 'the vs Sıfır Tanımlık (Ø) — Anlamı Değiştiren Kritik Farklar',
        subtitle: 'Aynı isim tanımlıksız ve "the" ile tamamen farklı anlam taşıyabilir',
        leftHeader: 'Sıfır Tanımlık (Ø) — Genel / Asıl Amaç',
        rightHeader: 'the — Belirli Nesne / Bina',
        rows: [
          {
            aspect: 'Okul (school)',
            leftText: 'Öğrenci olarak ders görmek için gitmek',
            leftExample: 'Selin goes to school by tram at 7:30.',
            rightText: 'Okul binasına başka bir amaçla (ziyaret, eşya alma) gitmek',
            rightExample: 'Selin\'s dad went to the school to talk to her coach.'
          },
          {
            aspect: 'Hastane (hospital)',
            leftText: 'Hasta olarak yatmak / tedavi görmek',
            leftExample: 'After breaking his wrist, Mert stayed in hospital for a night.',
            rightText: 'Ziyaretçi veya çalışan olarak binada bulunmak',
            rightExample: 'We met Mert\'s aunt at the hospital to bring him comic books.'
          },
          {
            aspect: 'Yatak (bed)',
            leftText: 'Uyumak amacıyla yatağa girmek',
            leftExample: 'I was exhausted after the tournament, so I went to bed early.',
            rightText: 'Mobilya olan belirli bir yataktan söz etmek',
            rightExample: 'My cat loves sleeping on the bed next to the window.'
          },
          {
            aspect: 'Genel vs Belirli İsim',
            leftText: 'Genel olarak tüm tür / soyut kavram',
            leftExample: 'Patience matters when you debug complex code.',
            rightText: 'Belli bir duruma ait özel kavram / grup',
            rightExample: 'The patience you showed during the chess final impressed everyone.'
          },
          {
            aspect: 'Spor vs Müzik Aleti',
            leftText: 'Spor ve masa oyunları tanımlık almaz',
            leftExample: 'Our class loves playing chess during rainy breaks.',
            rightText: 'Müzik aletleri "play the..." kalıbıyla kullanılır',
            rightExample: 'Arda plays the drums in our school indie band.'
          }
        ],
        takeaway:
          'Kurum isimlerinde (school, hospital, university, bed) "içindeki asıl amaç mı, yoksa binanın/nesnenin kendisi mi?" diye sor; asıl amaçta Ø, binada the kullanılır.'
      },
      {
        id: 'ar-m4',
        kind: 'turkish-traps',
        title: 'Türk Öğrencilerin En Sık Yaptığı Tanımlık Hataları',
        subtitle: 'Türkçede "the" karşılığı olmadığı için en çok karışan 5 nokta',
        traps: [
          {
            wrong: 'My sister wants to attend an university in Germany.',
            right: 'My sister wants to attend a university in Germany.',
            whyTr: '"university" harf olarak "u" ile başlasa da /juː/ (y) ünsüz sesiyle okunur. Bu yüzden "an" değil "a" kullanılır.'
          },
          {
            wrong: 'The friendship is more valuable than winning every match.',
            right: 'Friendship is more valuable than winning every match.',
            whyTr: 'Genel anlamdaki soyut isimler (friendship, music, freedom, nature) İngilizcede "the" almaz.'
          },
          {
            wrong: 'We climbed the Mount Erciyes during winter break.',
            right: 'We climbed Mount Erciyes during winter break.',
            whyTr: 'Sıradağlar "the" alır (the Alps, the Taurus Mountains), ancak tek dağ zirveleri (Mount Erciyes, Mount Everest) asla "the" almaz.'
          },
          {
            wrong: 'Can you play the basketball with us after science club?',
            right: 'Can you play basketball with us after science club?',
            whyTr: 'Müzik aletlerinde "play the piano" denir ama spor ve oyunlarda tanımlık konmaz: "play basketball / volleyball / chess".'
          },
          {
            wrong: 'It took us a hour to assemble the drone prototype.',
            right: 'It took us an hour to assemble the drone prototype.',
            whyTr: '"hour" ve "honest" sözcüklerinde baştaki "h" sessizdir; kelime ünlü sesiyle başladığı için "an" gerektirir.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'ar-qc1',
        prompt: 'Ege is ___ honest teammate who dreams of studying at ___ European university.',
        options: ['an ... a', 'a ... an', 'an ... an'],
        correctIndex: 0,
        explanationTr: '"honest" sessiz h ile başlar (ünlü sesi → an), "European" ise /j/ sesiyle okunur (ünsüz sesi → a).'
      },
      {
        id: 'ar-qc2',
        prompt: 'Hangi coğrafi eşleştirme tamamen doğrudur?',
        options: ['the Mount Fuji & Lake Van', 'Mount Fuji & the Himalayas', 'the Lake Van & Himalayas'],
        correctIndex: 1,
        explanationTr: 'Tekil dağlar (Mount Fuji) ve tekil göller (Lake Van) tanımlık almaz; sıradağlar (the Himalayas) ise "the" alır.'
      },
      {
        id: 'ar-qc3',
        prompt: 'After spraining his ankle during football practice, Kaan spent one night in ___ hospital.',
        options: ['the', 'Ø (tanımlık yok)', 'a'],
        correctIndex: 1,
        explanationTr: 'Kaan hastanede hasta olarak (asıl amaçla) kaldığı için tanımlık kullanılmaz: "in hospital".'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'a / an ses kuralı, the temelleri ve sıfır tanımlık farkındalığı',
        cefr: 'B1',
        exercises: [
          {
            id: 'ar-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            prompt: 'We waited for ___ hour outside the observatory before the clouds finally cleared.',
            options: ['a', 'an', 'the', 'Ø (tanımlık yok)'],
            correctAnswer: 'an',
            hint: '"hour" kelimesinin yazılışına değil, ağzımızdan çıkan ilk sese dikkat et.',
            explanation: '"hour" kelimesindeki "h" harfi okunmaz ve kelime /aʊ/ ünlü sesiyle başlar. Bu yüzden belirsiz tekil anlamda "a" yerine mutlaka "an hour" kullanılır.',
            vocabSpotlight: {
              word: 'observatory',
              meaningTr: 'gözlemevi',
              example: 'The observatory opens its main dome to students on clear Fridays.'
            }
          },
          {
            id: 'ar-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            prompt: 'My older brother won a scholarship to ___ university famous for its aerospace engineering lab.',
            options: ['an', 'a', 'the', 'Ø (tanımlık yok)'],
            correctAnswer: 'a',
            hint: '"university" harf olarak "u" ile başlasa da telaffuzu hangi sesle başlıyor?',
            explanation: '"university" kelimesi /juː/ (y) ünsüz sesiyle telaffuz edildiği için "an" değil "a" alır. Henüz hangi üniversite olduğu dinleyici tarafından bilinmediğinden "a university" doğrudur.'
          },
          {
            id: 'ar-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            prompt: 'While hiking in the pine forest, we found a wooden cabin, and ___ cabin turned out to be an old ranger station.',
            options: ['a', 'an', 'the', 'Ø (tanımlık yok)'],
            correctAnswer: 'the',
            hint: 'Aynı kulübeden cümlenin başında zaten bahsedildi; şimdi ikinci kez geçiyor.',
            explanation: 'Bir varlıktan ilk kez söz ederken "a wooden cabin" deriz; ikinci kez bahsettiğimizde artık hangi kulübe olduğu belli olduğu için "the cabin" kullanılır.'
          },
          {
            id: 'ar-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m2',
            prompt: 'On Friday afternoons, our whole class enjoys playing ___ volleyball in the school courtyard.',
            options: ['the', 'a', 'an', 'Ø (tanımlık yok)'],
            correctAnswer: 'Ø (tanımlık yok)',
            hint: 'Spor isimlerinin önünde İngilizcede tanımlık kullanılır mı? Müzik aletleriyle karıştırma!',
            explanation: 'Sporlar ve oyunlar (volleyball, basketball, chess, tennis) "play" fiiliyle birlikte tanımlıksız kullanılır. "play the..." kuralı yalnızca müzik aletleri için geçerlidir.'
          },
          {
            id: 'ar-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            prompt: 'Kerem taught himself to play ___ electric guitar by slowing down concert videos online.',
            options: ['a', 'an', 'the', 'Ø (tanımlık yok)'],
            correctAnswer: 'the',
            hint: 'Bir müzik aletini çalmaktan bahsederken "play" fiilinden sonra hangi tanımlık gelir?',
            explanation: 'Müzik aletlerini çalmak anlamında "play the guitar / play the piano / play the violin" kalıbı kullanılır. Sporların aksine enstrümanlarda "the" tercih edilir.'
          },
          {
            id: 'ar-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m2',
            prompt: 'For our geography presentation, we traced how ___ Nile winds across northeastern Africa.',
            options: ['Ø (tanımlık yok)', 'a', 'an', 'the'],
            correctAnswer: 'the',
            hint: 'Nehir, deniz ve okyanus isimlerinin başında coğrafya kuralına göre ne kullanılır?',
            explanation: 'Nehirler, denizler ve okyanuslar her zaman "the" alır (the Nile, the Amazon, the Mediterranean Sea). Tek göllerin aksine akarsularda "the" zorunludur.'
          },
          {
            id: 'ar-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            prompt: 'This pixel-art adventure game has ___ unique soundtrack that shifts whenever you enter a new biome.',
            options: ['an', 'a', 'the', 'Ø (tanımlık yok)'],
            correctAnswer: 'a',
            hint: '"unique" kelimesinin ilk sesini içinden yüksek sesle oku: /u/ mu, /juː/ mu?',
            explanation: '"unique" tıpkı "university" gibi /juː/ (y) ünsüz sesiyle okunur. Bu nedenle "an unique" yaygın bir hatadır; doğru kullanım "a unique soundtrack" şeklindedir.',
            vocabSpotlight: {
              word: 'soundtrack',
              meaningTr: 'film veya oyun müziği',
              example: 'The soundtrack builds tension right before the final boss battle.'
            }
          },
          {
            id: 'ar-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m3',
            questionTr: 'Aşağıdaki iki cümle arasındaki anlam farkını en doğru açıklayan seçenek hangisidir?',
            pair: {
              a: 'Selin goes to school by tram every morning.',
              b: 'Selin\'s dad went to the school to pick up her forgotten sketchbook.'
            },
            options: [
              'A cümlesi öğrenci olarak eğitim görmeyi, B cümlesi ise okul binasına belirli bir iş için gitmeyi anlatır.',
              'A cümlesi tek bir özel okulu, B cümlesi ise dünyadaki tüm okulları ifade eder.',
              'İki cümle tamamen aynı anlamdadır; "the" yalnızca vurgulu konuşmada eklenir.'
            ],
            correctAnswer: 'A cümlesi öğrenci olarak eğitim görmeyi, B cümlesi ise okul binasına belirli bir iş için gitmeyi anlatır.',
            hint: 'Kurum adlarında (school, hospital, prison) "the" koymak ile koymamak arasındaki amaç farkını hatırla.',
            explanation: '"go to school" bir kurumun asıl amacı olan eğitim görmeyi anlatır. "go to the school" ise öğrenci olmayan birinin belirli bir okul binasına başka bir sebeple (örneğin unutulan defteri almaya) gitmesini gösterir.'
          },
          {
            id: 'ar-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'articles',
            ruleRef: 'ar-m3',
            questionTr: 'Hangi cümle genel olarak tüm kurtlardan değil, belirli bir kurt sürüsünden söz etmektedir?',
            pair: {
              a: 'Wolves rely on teamwork to survive harsh mountain winters.',
              b: 'The wolves in that wildlife documentary crossed a frozen river together.'
            },
            options: [
              'Sadece A cümlesi belirli bir sürüden bahseder.',
              'Sadece B cümlesi belirli bir sürüden bahseder.',
              'Her iki cümle de aynı belgeseldeki kurtları anlatır.'
            ],
            correctAnswer: 'Sadece B cümlesi belirli bir sürüden bahseder.',
            hint: 'Genel yargılar çoğul isimle tanımlıksız mı, yoksa "the" ile mi yapılır?',
            explanation: 'A cümlesinde "Wolves" tanımlıksız olduğu için doğadaki tüm kurtlar hakkında genel bir bilgi verir. B cümlesinde ise "The wolves in that wildlife documentary" diyerek belirli bir grup sınırlandırılmıştır.',
            vocabSpotlight: {
              word: 'documentary',
              meaningTr: 'belgesel',
              example: 'We stayed up late watching a documentary about Arctic wolves.'
            }
          }
        ]
      },

      // TIER 2: 4 MCQ + 3 SPOT-ERROR + 2 CONTRAST = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Kısaltmalar, coğrafi istisnalar ve Türkçeden kaynaklanan gizli hatalar',
        cefr: 'B2',
        exercises: [
          {
            id: 'ar-t2-q1',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            prompt: 'Before publishing our school podcast, Deniz converted the raw audio into ___ MP3 file.',
            options: ['a', 'an', 'the', 'Ø (tanımlık yok)'],
            correctAnswer: 'an',
            hint: '"MP3" kısaltmasının ilk harfi olan "M" İngilizcede nasıl telaffuz edilir?',
            explanation: 'Kısaltmalarda ilk harfin okunuşuna bakılır. "M" harfi /em/ şeklinde ünlü sesiyle başladığı için "a MP3" değil "an MP3 file" kullanılır (benzer şekilde: an FPS game, an X-ray).'
          },
          {
            id: 'ar-t2-q2',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m2',
            prompt: 'Last August, my cousins camped along the shore of ___ Lake Van and sketched the ancient island church.',
            options: ['the', 'a', 'an', 'Ø (tanımlık yok)'],
            correctAnswer: 'Ø (tanımlık yok)',
            hint: 'Nehir ve denizlerin aksine tekil göl isimlerinin (Lake ...) önüne "the" gelir mi?',
            explanation: 'Tekil göl isimleri (Lake Van, Lake Baikal, Lake Como) tanımlık almaz. Yalnızca çoğul göl grupları (the Great Lakes) "the" ile kullanılır.'
          },
          {
            id: 'ar-t2-q3',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m3',
            prompt: '___ patience required to debug a 500-line Python script at midnight is honestly impressive.',
            options: ['Ø (tanımlık yok)', 'A', 'An', 'The'],
            correctAnswer: 'The',
            hint: 'Burada genel olarak "sabır"dan mı, yoksa 500 satırlık kodu ayıklamak için gereken "o belirli sabır"dan mı bahsediliyor?',
            explanation: 'Soyut isimler genel anlamda tanımlık almaz ("Patience is a superpower"), ancak arkasından bir tanımlayıcı geldiğinde ("required to debug...") belirli hale gelir ve "The patience" olur.'
          },
          {
            id: 'ar-t2-q4',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m2',
            prompt: 'In earth science class, we compared satellite photos of shrinking glaciers across ___ Alps.',
            options: ['Ø (tanımlık yok)', 'a', 'an', 'the'],
            correctAnswer: 'the',
            hint: 'Alpler tek bir dağ zirvesi mi, yoksa birden fazla dağdan oluşan bir sıradağ mı?',
            explanation: 'Tek dağlar tanımlık almaz (Mount Blanc), ancak sıradağlar çoğul coğrafi yapılar olarak mutlaka "the" ile kullanılır: the Alps, the Himalayas, the Andes.',
            vocabSpotlight: {
              word: 'glacier',
              meaningTr: 'buzul',
              example: 'Climate scientists measure each glacier to track rising temperatures.'
            }
          },
          {
            id: 'ar-t2-q5',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m4',
            instructionTr: 'Genel yargı kuralını bozan hatalı bölümü bul ve düzelt.',
            segments: [
              'The music',
              'really helps',
              'me stay focused',
              'while sketching',
              'comic book panels.'
            ],
            errorIndex: 0,
            correctionOptions: ['Music', 'A music', 'An music'],
            correctFix: 'Music',
            hint: 'Belirli bir şarkıdan değil, genel olarak müzikten söz ediliyor; sayılamayan genel isimler "the" alır mı?',
            explanation: 'Belirli bir albüm veya film müziğinden bahsetmiyorsak, genel anlamdaki sayılamayan isimler (music, art, science, nature) tanımlık almaz: "Music really helps me..."'
          },
          {
            id: 'ar-t2-q6',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m4',
            instructionTr: 'Coğrafi isim kuralına uymayan hatalı parçayı seçip düzelt.',
            segments: [
              'Our trekking group',
              'hiked halfway up',
              'the Mount Erciyes',
              'before thick fog',
              'rolled over the trail.'
            ],
            errorIndex: 2,
            correctionOptions: ['Mount Erciyes', 'a Mount Erciyes', 'an Mount Erciyes'],
            correctFix: 'Mount Erciyes',
            hint: 'Sıradağlar ile tek dağ zirveleri arasındaki "the" kuralını kontrol et.',
            explanation: '"Mount + dağ adı" yapısındaki tekil zirveler İngilizcede asla "the" almaz (Mount Erciyes, Mount Everest). "the" yalnızca sıradağlarda (the Alps) kullanılır.'
          },
          {
            id: 'ar-t2-q7',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            instructionTr: 'Ses kuralına aykırı olan hatalı bölümü tespit et.',
            segments: [
              'Mert bought',
              'an one-way ticket',
              'to Eskişehir',
              'for the national',
              'robotics finals.'
            ],
            errorIndex: 1,
            correctionOptions: ['a one-way ticket', 'the one-way ticket', 'one-way ticket'],
            correctFix: 'a one-way ticket',
            hint: '"one" kelimesi "o" harfiyle yazılır ama telaffuzu hangi sesle başlar?',
            explanation: '"one" kelimesi /wʌn/ (w ünsüz sesi) ile okunur. Yazılışta "o" olsa bile telaffuz ünsüzle başladığından "an one-way" değil "a one-way ticket" doğrudur.'
          },
          {
            id: 'ar-t2-q8',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m3',
            questionTr: 'Hangi cümle Kaan\'ın hastanede tedavi gören hasta olduğunu gösterir?',
            pair: {
              a: 'After crashing his mountain bike, Kaan had to stay in hospital overnight.',
              b: 'After school, we stopped by the hospital to bring Kaan his physics notes.'
            },
            options: [
              'A cümlesi Kaan\'ın hasta olduğunu, B cümlesi ise arkadaşlarının binaya ziyarete gittiğini anlatır.',
              'B cümlesi Kaan\'ın hasta olduğunu, A cümlesi ise hastanede çalıştığını anlatır.',
              'Her iki cümlede de "the" kullanımı isteğe bağlıdır ve anlamı değiştirmez.'
            ],
            correctAnswer: 'A cümlesi Kaan\'ın hasta olduğunu, B cümlesi ise arkadaşlarının binaya ziyarete gittiğini anlatır.',
            hint: 'İngiliz İngilizcesinde kurumun asıl amacı (tedavi görmek) ile ziyaretçi olmak arasındaki tanımlık farkını hatırla.',
            explanation: '"stay in hospital" kişinin hasta olarak tedavi gördüğünü anlatır. "stopped by the hospital" ise belirli bir hastane binasına ziyaret veya başka bir iş için uğramayı belirtir.'
          },
          {
            id: 'ar-t2-q9',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m2',
            questionTr: 'Öğün isimlerinde "the" neden sadece ikinci cümlede kullanılmıştır?',
            pair: {
              a: 'We rarely skip breakfast before a tough chemistry test.',
              b: 'The breakfast we cooked over the campfire tasted unforgettable.'
            },
            options: [
              'Çünkü A genel bir alışkanlıktan, B ise kamp ateşinde yapılan belirli bir kahvaltıdan söz eder.',
              'Çünkü "breakfast" yalnızca geçmiş zamanda "the" alır.',
              'Çünkü A cümlesinde "breakfast" sayılamayan, B cümlesinde çoğul isimdir.'
            ],
            correctAnswer: 'Çünkü A genel bir alışkanlıktan, B ise kamp ateşinde yapılan belirli bir kahvaltıdan söz eder.',
            hint: 'Günlük öğünler normalde tanımlıksızdır; peki ne zaman belirli hale gelir?',
            explanation: 'Öğün adları (breakfast, lunch, dinner) genel alışkanlık olarak tanımlık almaz. Ancak "we cooked over the campfire" gibi bir detayla özel bir öğüne dönüştürüldüğünde "The breakfast" olur.'
          }
        ]
      },

      // TIER 3: 2 MCQ + 2 SPOT-ERROR + 3 TRANSFORM + 2 CONTEXT-CLOZE = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Üst düzey tanımlık nüansları, cümle dönüştürme ve bağlamsal metin tamamlama',
        cefr: 'B2',
        exercises: [
          {
            id: 'ar-t3-q1',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            prompt: 'The community makerspace launched a free 3D-printing program designed specifically for ___ young.',
            options: ['a', 'an', 'the', 'Ø (tanımlık yok)'],
            correctAnswer: 'the',
            hint: 'Sıfatı bir insan grubunun tamamını (gençler) ifade edecek şekilde nasıl isimleştiririz?',
            explanation: '"the + sıfat" yapısı (the young, the elderly, the visually impaired) o özelliğe sahip tüm grubu çoğul anlamda ifade eder. Bu yüzden "for the young" (gençler için) doğrudur.'
          },
          {
            id: 'ar-t3-q2',
            type: 'mcq',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m2',
            prompt: 'The marine biology team launched an expedition to film bioluminescent plankton around ___ Maldives.',
            options: ['Ø (tanımlık yok)', 'a', 'the', 'an'],
            correctAnswer: 'the',
            hint: 'Maldivler tek bir ada mı, yoksa yüzlerce adadan oluşan bir takımada mı?',
            explanation: 'Tekil adalar tanımlık almaz (Iceland, Cyprus), ancak takımadalar ve çoğul ada grupları mutlaka "the" alır: the Maldives, the Canary Islands, the Bahamas.',
            vocabSpotlight: {
              word: 'expedition',
              meaningTr: 'keşif gezisi',
              example: 'The diving expedition recorded three previously unseen reef species.'
            }
          },
          {
            id: 'ar-t3-q3',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m4',
            instructionTr: 'Telaffuz kuralına takılan gizli tanımlık hatasını bul ve düzelt.',
            segments: [
              'Before boarding',
              'the train,',
              'we double-checked',
              'an European plug adapter',
              'inside our robotics kit.'
            ],
            errorIndex: 3,
            correctionOptions: ['a European plug adapter', 'European plug adapter', 'the European plug adapters'],
            correctFix: 'a European plug adapter',
            hint: '"European" kelimesi "E" harfiyle başlar ama ağzımızdan ilk hangi ses çıkar?',
            explanation: '"European" /jʊəˈrəʊpiən/ şeklinde "y" ünsüz sesiyle okunur. Bu yüzden "an European" yanlıştır; doğru biçim "a European plug adapter" olmalıdır.'
          },
          {
            id: 'ar-t3-q4',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m3',
            instructionTr: 'Kurum ve rutin kalıplarıyla ilgili hatayı bulup düzelt.',
            segments: [
              'As soon as',
              'the sci-fi marathon ended,',
              'everyone went to',
              'the bed',
              'because our hike began at dawn.'
            ],
            errorIndex: 3,
            correctionOptions: ['bed', 'a bed', 'an bed'],
            correctFix: 'bed',
            hint: 'Uyumak amacıyla yatağa gitmek İngilizcede "the" ile mi, yoksa tanımlıksız mı söylenir?',
            explanation: 'Uyumak için yatmak anlamında "go to bed" kalıbı tanımlıksız kullanılır. "the bed" yalnızca mobilya olan belirli bir yataktan bahsederken ("sit on the bed") kullanılır.'
          },
          {
            id: 'ar-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            sourceSentence: 'Nobody in our school robotics club builds faster drones than Deniz.',
            keyword: 'THE',
            instructionTr: 'Verilen anahtar kelimeyi kullanarak cümleyi superlative + tanımlık yapısıyla yeniden yaz.',
            targetPrefix: 'Deniz builds ',
            targetSuffix: ' in our school robotics club.',
            acceptedAnswers: ['the fastest drones'],
            hint: 'En üstünlük derecesinde (superlative) sıfatın önüne mutlaka hangi tanımlık gelir?',
            explanation: 'Superlative ifadeler (fastest, tallest, most creative) eşsiz bir zirveyi gösterdiği için daima "the" ile kurulur: "Deniz builds the fastest drones in our school robotics club."'
          },
          {
            id: 'ar-t3-q6',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m3',
            sourceSentence: 'Ece\'s brother is staying at the local hospital as a patient after his skateboard fall.',
            keyword: 'IN',
            instructionTr: 'Kurumun asıl amacını vurgulayan kısa ve doğal İngilizce kalıpla cümleyi tamamla.',
            targetPrefix: 'Ece\'s brother is ',
            targetSuffix: ' after his skateboard fall.',
            acceptedAnswers: ['in hospital', 'staying in hospital'],
            hint: 'Hasta olarak hastanede bulunmak için "the" kullanmadan hangi kalıbı kurarız?',
            explanation: 'Tedavi gören bir hasta için tanımlıksız "in hospital" (veya "staying in hospital") kullanılır. "in the hospital" kullanıldığında ziyaretçi ya da bina vurgusu öne çıkar.'
          },
          {
            id: 'ar-t3-q7',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m1',
            sourceSentence: 'Waiting for sixty minutes in the freezing drizzle really tested our patience.',
            keyword: 'HOUR',
            instructionTr: '"sixty minutes" yerine "HOUR" kelimesini uygun tanımlıkla kullanarak cümleyi tamamla.',
            targetPrefix: 'Waiting for ',
            targetSuffix: ' in the freezing drizzle really tested our patience.',
            acceptedAnswers: ['an hour'],
            hint: '"hour" kelimesinin sessiz "h" ile başladığını unutma!',
            explanation: '"sixty minutes" ifadesinin doğal karşılığı "an hour"dır. "h" harfi okunmadığı için ilk ses ünlüdür ve mutlaka "an" gerektirir.'
          },
          {
            id: 'ar-t3-q8',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m2',
            titleTr: 'Gökyüzü Gözlem Kampı',
            passageParts: [
              'Last weekend, our astronomy club spent two nights near ',
              ' to escape city light pollution. On Saturday evening, a friendly researcher invited us inside ',
              ' where graduate students track distant asteroids. Through the giant lens, we saw ',
              ' stretching like a glowing silver ribbon across the sky.'
            ],
            blanks: [
              {
                id: 1,
                options: ['Mount Uludağ', 'the Mount Uludağ', 'a Mount Uludağ'],
                correctAnswer: 'Mount Uludağ',
                noteTr: 'Tekil dağ zirveleri (Mount ...) tanımlık almaz.'
              },
              {
                id: 2,
                options: ['a observatory', 'an observatory', 'observatory'],
                correctAnswer: 'an observatory',
                noteTr: 'İlk kez bahsedilen tekil ve ünlü sesiyle başlayan isim "an" alır.'
              },
              {
                id: 3,
                options: ['Milky Way', 'a Milky Way', 'the Milky Way'],
                correctAnswer: 'the Milky Way',
                noteTr: 'Evrende benzersiz olan gök cisimleri ve galaksimiz "the" ile kullanılır.'
              }
            ],
            hint: 'Sırasıyla tekil dağ kuralını, ilk kez bahsedilen ünlü sesli ismi ve tekil evrensel varlık kuralını düşün.',
            explanation: 'Tek dağ isimleri tanımlıksızdır (Mount Uludağ); ilk kez sözü edilen "observatory" ünlü sesiyle başladığı için "an observatory" olur; gökyüzündeki tekil galaksimiz ise "the Milky Way" şeklinde yazılır.',
            vocabSpotlight: {
              word: 'wilderness',
              meaningTr: 'el değmemiş doğa, yaban',
              example: 'Stargazing in the wilderness is far brighter than in the city.'
            }
          },
          {
            id: 'ar-t3-q9',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'articles',
            ruleRef: 'ar-m3',
            titleTr: 'Okul Müzik Kulübünde Bir Gün',
            passageParts: [
              'During rainy lunch breaks, most ninth graders prefer playing ',
              ' in the library, whereas Ada practices ',
              ' in the auditorium. Yesterday, a sound technician visited ',
              ' to upgrade the stage microphones before our spring concert.'
            ],
            blanks: [
              {
                id: 1,
                options: ['the chess', 'chess', 'a chess'],
                correctAnswer: 'chess',
                noteTr: 'Oyunlar ve sporlar tanımlık olmadan kullanılır (play chess).'
              },
              {
                id: 2,
                options: ['the violin', 'violin', 'a violin'],
                correctAnswer: 'the violin',
                noteTr: 'Müzik aletleri "the" ile kullanılır (practice/play the violin).'
              },
              {
                id: 3,
                options: ['school', 'the school', 'a school'],
                correctAnswer: 'the school',
                noteTr: 'Teknisyen eğitim için değil, belirli okul binasındaki mikrofonları tamir için geldiği için "the school" doğrudur.'
              }
            ],
            hint: 'Oyunlarda tanımlık yok, enstrümanlarda "the" var; binaya teknik bir iş için gelen kişi için kurum kuralını uygula.',
            explanation: 'Masa oyunları tanımlıksızdır ("playing chess"), müzik aletleri "the" alır ("the violin") ve öğrenci olmayan birinin okul binasını ziyaret etmesi "visited the school" ile anlatılır.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 6: Quantifiers & Agreement
  // =========================================================================
  {
    topic: GrammarTopic.QuantifiersSva,
    track: 'patterns',
    order: 6,
    title: 'Quantifiers & Agreement',
    turkishTitle: 'Miktar İfadeleri ve Özne-Yüklem Uyumu',
    subtitle: 'Sayılamayan tuzak isimler, few/little farkı ve özne-yüklem uyumu tuzakları',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 17,
    iconName: 'Scale',
    accentColor: '#2dd4bf',
    grammarCategory: 'quantifiers',
    summaryPoints: [
      'advice, information, luggage, furniture, news, equipment, research ve homework İngilizcede sayılamaz; çoğul -s veya a/an almazlar.',
      'a few ve a little olumlu bir yeterlilik ("biraz var") bildirirken, başlarında "a" olmadan kullanılan few ve little yetersizlik ("neredeyse hiç yok") vurgular.',
      'everyone, nobody, each ve every her zaman tekil fiil alır; neither... nor... yapısında ise fiil kendisine en yakın özneye uyar.',
      '"A number of + çoğul isim" her zaman çoğul fiil (birçok), "The number of + çoğul isim" ise her zaman tekil fiil (...nın sayısı) gerektirir.'
    ],
    keyVocabulary: [
      {
        word: 'equipment',
        meaningTr: 'ekipman, donanım (sayılamaz)',
        partOfSpeech: 'noun (uncountable)',
        example: 'All the camping equipment fits cleanly into the trunk.'
      },
      {
        word: 'luggage',
        meaningTr: 'bagaj, valizler (sayılamaz)',
        partOfSpeech: 'noun (uncountable)',
        example: 'We only brought two pieces of luggage for the train trip.'
      },
      {
        word: 'research',
        meaningTr: 'araştırma (sayılamaz)',
        partOfSpeech: 'noun (uncountable)',
        example: 'Her biology research focuses on how octopuses camouflage themselves.'
      },
      {
        word: 'progress',
        meaningTr: 'ilerleme, gelişme (sayılamaz)',
        partOfSpeech: 'noun (uncountable)',
        example: 'With a little daily practice, you can make huge progress in sketching.'
      },
      {
        word: 'fossil',
        meaningTr: 'fosil',
        partOfSpeech: 'noun',
        example: 'A number of rare sea fossils were discovered along the cliff.'
      },
      {
        word: 'participant',
        meaningTr: 'katılımcı',
        partOfSpeech: 'noun',
        example: 'Each participant in the robotics contest gets a workbench.'
      },
      {
        word: 'camouflage',
        meaningTr: 'kamuflaj, gizlenme',
        partOfSpeech: 'noun / verb',
        example: 'Few predators notice the insect because of its leaf-like camouflage.'
      }
    ],
    modules: [
      {
        id: 'qa-m1',
        kind: 'pattern-grid',
        title: 'Sayılamayan Tuzak İsimler ve Miktar Belirleyiciler',
        subtitle: 'Türkçede çoğul sayılan ama İngilizcede asla -s almayan isimler',
        groups: [
          {
            badge: 'Sayılamaz!',
            title: 'Kırmızı Alarm: Çoğul Yapılamayan İsimler',
            logic: 'Bu isimler asla a/an veya -s almaz ve daima tekil fiille kullanılır. Saymak gerekirse "a piece of / an item of" eklenir.',
            items: [
              {
                pattern: 'advice / information / news',
                meaningTr: 'tavsiye / bilgi / haber (daima tekil!)',
                example: 'That news is exciting, and she gave me a great piece of advice.'
              },
              {
                pattern: 'luggage / furniture / equipment',
                meaningTr: 'bagaj / mobilya / ekipman',
                example: 'How much camera equipment did you pack in your luggage?'
              },
              {
                pattern: 'research / homework / progress',
                meaningTr: 'araştırma / ödev / ilerleme',
                example: 'We did a lot of research and made impressive progress on the rover.'
              }
            ]
          },
          {
            badge: 'Sayılabilir vs Sayılamaz',
            title: 'Miktar İfadelerini Doğru Eşleştir',
            logic: 'İsmin sayılabilir çoğul mu, yoksa sayılamayan mı olduğuna göre miktar sözcüğü seçilir.',
            items: [
              {
                pattern: 'many / several / a few / few',
                meaningTr: 'Sadece sayılabilir ÇOĞUL isimlerle',
                example: 'Several students brought spare batteries for the drone race.'
              },
              {
                pattern: 'much / a little / little / a great deal of',
                meaningTr: 'Sadece SAYILAMAYAN isimlerle',
                example: 'We don\'t have much time left before the quiz timer buzzes.'
              },
              {
                pattern: 'a lot of / plenty of / some / any',
                meaningTr: 'HEM sayılabilir çoğul HEM sayılamayan isimlerle',
                example: 'There are plenty of comics on the shelf and plenty of space to read.'
              }
            ]
          }
        ]
      },
      {
        id: 'qa-m2',
        kind: 'usage-cards',
        title: 'each, every, both, either, neither ve Özne-Yüklem Uyumu',
        subtitle: 'Özneyi doğru analiz ederek fiilin tekil mi çoğul mu olacağını kusursuz belirle',
        cards: [
          {
            heading: 'each / every / both / either / neither',
            logic:
              'both iki öğeyi birlikte kapsar (çoğul). each ve every grubun her bir üyesine tek tek bakar (tekil). either (ikisinden biri) ve neither (ikisi de değil) tekil isimle kullanılır.',
            formula: 'both + çoğul isim  |  each / every / either / neither + tekil isim',
            signalWords: ['each of + çoğul + tekil fiil', 'both of + çoğul + çoğul fiil', 'neither of + çoğul'],
            examples: [
              {
                en: 'Each member of the film crew brings a different strength to the project.',
                highlight: 'Each member ... brings',
                tr: 'Film ekibinin her bir üyesi projeye farklı bir güç katar.'
              },
              {
                en: 'Both headphones work fine, so you can borrow either pair for the bus ride.',
                highlight: 'Both headphones ... either pair',
                tr: 'İki kulaklık da sorunsuz çalışıyor, o yüzden otobüs yolculuğu için ikisinden birini ödünç alabilirsin.'
              }
            ]
          },
          {
            heading: 'Belgisiz Zamirler & Yakınlık Kuralı',
            logic:
              'everyone, everybody, someone, nobody, everything gibi belgisiz zamirler anlamca birden fazla kişiyi düşündürse de daima tekil fiil alır. neither... nor... ve either... or... kalıplarında ise fiil kendisine en yakın özneye uyar.',
            formula: 'Everyone / Nobody + tekil fiil  |  Neither A nor B + [B\'ye uygun fiil]',
            signalWords: ['everyone is', 'nobody knows', 'neither A nor B', 'either A or B'],
            examples: [
              {
                en: 'Everyone in the astronomy club knows how to focus the refractor telescope.',
                highlight: 'Everyone ... knows',
                tr: 'Astronomi kulübündeki herkes mercekli teleskobu nasıl odaklayacağını bilir.'
              },
              {
                en: 'Neither the lead singer nor the guitarists were nervous before the festival.',
                highlight: 'nor the guitarists were',
                tr: 'Ne solist ne de gitaristler festivalden önce gergindi.',
                note: 'Fiile en yakın özne "the guitarists" (çoğul) olduğu için "were" gelir.'
              }
            ]
          },
          {
            heading: 'Ara Sözleri Görmezden Gel (along with / as well as)',
            logic:
              'Özne ile fiil arasına "along with, together with, as well as" gibi ek ifadeler girdiğinde ana özne değişmez. Fiil yalnızca baştaki gerçek özneye göre çekimlenir.',
            formula: 'Tekil Özne, along with / as well as + ... + TEKİL fiil',
            signalWords: ['along with', 'as well as', 'together with', 'including'],
            examples: [
              {
                en: 'The chess captain, along with three younger teammates, is traveling to Ankara.',
                highlight: 'The chess captain ... is traveling',
                tr: 'Satranç kaptanı, daha küçük üç takım arkadaşıyla birlikte Ankara\'ya gidiyor.',
                note: 'Gerçek özne "The chess captain" (tekil) olduğundan fiil "is" olur.'
              }
            ]
          }
        ]
      },
      {
        id: 'qa-m3',
        kind: 'contrast-table',
        title: 'Anlamı ve Fiili Değiştiren 5 Kritik Karşılaştırma',
        subtitle: 'Tek bir "a" veya "the" harfinin tüm cümleyi nasıl değiştirdiğini gör',
        leftHeader: '1. Yapı',
        rightHeader: '2. Yapı',
        rows: [
          {
            aspect: 'few vs a few (Sayılabilir)',
            leftText: 'few = neredeyse hiç yok (olumsuz, yetersiz)',
            leftExample: 'Few players understood the hidden rule, so everyone got confused.',
            rightText: 'a few = birkaç tane var (olumlu, yeterli)',
            rightExample: 'A few players discovered the secret shortcut and shared it.'
          },
          {
            aspect: 'little vs a little (Sayılamaz)',
            leftText: 'little = neredeyse hiç yok (yetersiz)',
            leftExample: 'We had little patience left after the third Wi-Fi crash.',
            rightText: 'a little = biraz var (idare eder / olumlu)',
            rightExample: 'With a little patience, you can solve this logic puzzle.'
          },
          {
            aspect: 'a number of vs the number of',
            leftText: 'a number of = birçok (+ ÇOĞUL fiil)',
            leftExample: 'A number of ninth graders are designing an eco-friendly app.',
            rightText: 'the number of = ...nın sayısı (+ TEKİL fiil)',
            rightExample: 'The number of ninth graders in the coding club is growing fast.'
          },
          {
            aspect: 'each vs every',
            leftText: 'each = gruptaki tek tek bireylere vurgu (2+ öğe)',
            leftExample: 'Each of the two robots has its own ultrasonic sensor.',
            rightText: 'every = tüm grubu bütün olarak görür (3+ öğe)',
            rightExample: 'Every student in our school gets a library card.'
          },
          {
            aspect: 'either vs neither',
            leftText: 'either = ikisinden biri (olumlu seçim)',
            leftExample: 'You can pick either sci-fi novel for the book club.',
            rightText: 'neither = ikisi de değil (olumsuz anlam, olumlu fiil)',
            rightExample: 'Neither sci-fi novel was boring; I finished both!'
          }
        ],
        takeaway:
          '"a few / a little" olumlu bir bardak yarısı doludur; "few / little" ise bardağın neredeyse boş olduğunu anlatır. "The number of" tek bir sayıdan bahsettiği için her zaman TEKİL fiil alır!'
      },
      {
        id: 'qa-m4',
        kind: 'turkish-traps',
        title: 'Türkçeden Kaynaklanan Sayılabilirlik ve Uyum Tuzakları',
        subtitle: 'Türkçede "tavsiyeler, bilgiler, haberler" çoğul olduğu için düşülen 5 tuzak',
        traps: [
          {
            wrong: 'My coach gave me two very helpful advices before the swim meet.',
            right: 'My coach gave me two very helpful pieces of advice before the swim meet.',
            whyTr: '"advice" İngilizcede sayılamaz; asla "an advice" veya "advices" olmaz. Saymak için "a piece of advice" kullanılır.'
          },
          {
            wrong: 'The news about the school trip are making everyone excited.',
            right: 'The news about the school trip is making everyone excited.',
            whyTr: '"news" sonundaki -s harfine rağmen çoğul değildir; tıpkı "physics" ve "mathematics" gibi tekil fiil alır.'
          },
          {
            wrong: 'The number of teens reading manga have exploded recently.',
            right: 'The number of teens reading manga has exploded recently.',
            whyTr: 'Özne "teens" değil, "The number" (sayı) kelimesidir. Sayı tekil olduğu için fiil "has" olmalıdır.'
          },
          {
            wrong: 'Nobody in our debate team have forgotten the opening speech.',
            right: 'Nobody in our debate team has forgotten the opening speech.',
            whyTr: '"nobody, everyone, someone" gibi belgisiz zamirler her zaman tekil yüklem (has / is / knows) ister.'
          },
          {
            wrong: 'We carried three heavy luggages down the train platform.',
            right: 'We carried three heavy pieces of luggage down the train platform.',
            whyTr: '"luggage" ve "baggage" sayılamaz isimlerdir. Sayılabilir karşılık olarak "suitcases" veya "pieces of luggage" kullanabilirsin.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'qa-qc1',
        prompt: 'The number of students signing up for the astronomy night ___ already reached fifty.',
        options: ['have', 'has', 'are'],
        correctIndex: 1,
        explanationTr: '"The number of + çoğul isim" yapısında özne "the number" (sayı) olduğu için fiil tekil olur: "has".'
      },
      {
        id: 'qa-qc2',
        prompt: 'We only have ___ daylight left, so we\'d better set up the tent before it gets completely dark.',
        options: ['a few', 'little', 'many'],
        correctIndex: 1,
        explanationTr: '"daylight" sayılamaz bir isimdir ve bağlam yetersizlik (neredeyse hiç gün ışığı kalmadı) anlattığı için "little" doğrudur.'
      },
      {
        id: 'qa-qc3',
        prompt: 'Neither the sound engineer nor the backup singers ___ heard the cue yet.',
        options: ['has', 'have', 'is'],
        correctIndex: 1,
        explanationTr: '"Neither... nor..." yapısında fiil kendisine en yakın özne olan "the backup singers" (çoğul) ile uyuşur → "have".'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Sayılamayan temel isimler, miktar belirleyiciler ve basit özne-yüklem uyumu',
        cefr: 'B1',
        exercises: [
          {
            id: 'qa-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m1',
            prompt: 'Our basketball coach gave us ___ genuinely helpful advice before the regional semifinals.',
            options: ['a', 'an', 'some', 'many'],
            correctAnswer: 'some',
            hint: '"advice" İngilizcede sayılabilir mi, yoksa sayılamayan bir isim mi?',
            explanation: '"advice" sayılamayan bir isim olduğu için "a/an" veya "many" alamaz. Belirsiz bir miktar belirtmek için "some advice" (veya tekil birim için "a piece of advice") kullanılır.'
          },
          {
            id: 'qa-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m1',
            prompt: 'Before the winter break, I borrowed ___ graphic novels from the neighborhood library.',
            options: ['much', 'several', 'a little', 'a great deal of'],
            correctAnswer: 'several',
            hint: '"graphic novels" çoğul sayılabilir bir isim; hangi seçenek sadece çoğul sayılabilir isimlerle kullanılır?',
            explanation: '"several" (birkaç) yalnızca sayılabilir çoğul isimlerle kullanılır. "much", "a little" ve "a great deal of" ise yalnızca sayılamayan isimlerle eşleşir.'
          },
          {
            id: 'qa-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m1',
            prompt: 'Relax — we still have ___ time before the indie film screening starts at seven.',
            options: ['many', 'several', 'a few', 'plenty of'],
            correctAnswer: 'plenty of',
            hint: '"time" sayılamayan bir isim; diğer üç şık sadece sayılabilir çoğul isimlerle kullanılabilir.',
            explanation: '"plenty of" (bolca) hem sayılamayan hem sayılabilir çoğul isimlerle rahatça kullanılır. "many", "several" ve "a few" sayılamayan "time" ile kullanılamaz.'
          },
          {
            id: 'qa-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m2',
            prompt: 'Almost everyone in our robotics workshop ___ thrilled about testing the underwater rover tomorrow.',
            options: ['is', 'are', 'were', 'have'],
            correctAnswer: 'is',
            hint: '"everyone" anlamca kalabalık görünse de dilbilgisinde tekil mi, çoğul mu kabul edilir?',
            explanation: '"everyone, everybody, someone, nobody" gibi belgisiz zamirler İngilizcede daima tekil özne sayılır ve tekil yüklem ("is") alır.'
          },
          {
            id: 'qa-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m2',
            prompt: '___ goalies made incredible diving saves during the penalty shootout.',
            options: ['Each', 'Every', 'Both', 'Either'],
            correctAnswer: 'Both',
            hint: 'Boşluktan hemen sonra gelen "goalies" kelimesinin çoğul olduğuna dikkat et.',
            explanation: '"Both" çoğul isimle ("both goalies") kullanılır. "Each, every, either" ise doğrudan bir ismin önüne geldiklerinde daima tekil isim ister ("each goalie").'
          },
          {
            id: 'qa-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m1',
            prompt: 'The news about the newly discovered icy exoplanet ___ spreading quickly across astronomy blogs.',
            options: ['are', 'is', 'were', 'have been'],
            correctAnswer: 'is',
            hint: '"news" kelimesinin sonundaki "-s" harfi seni yanıltmasın; bu kelime sayılabilir çoğul mu?',
            explanation: '"news" sonundaki "-s" ekine rağmen sayılamayan tekil bir isimdir. Bu yüzden "are / were" yerine mutlaka tekil fiil olan "is" kullanılır.'
          },
          {
            id: 'qa-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m2',
            prompt: '___ participant in the weekend coding jam receives a notebook and a team badge.',
            options: ['Both', 'Many', 'Several', 'Each'],
            correctAnswer: 'Each',
            hint: '"participant" tekil bir isim ve fiil "receives" tekil çekimlenmiş.',
            explanation: '"Each" tekil isim ("participant") ve tekil fiil ("receives") ile kullanılır. "Both, many, several" ise yalnızca çoğul isimlerle birlikte gelebilir.',
            vocabSpotlight: {
              word: 'participant',
              meaningTr: 'katılımcı',
              example: 'Each participant had three minutes to demo their game prototype.'
            }
          },
          {
            id: 'qa-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m3',
            questionTr: 'Aşağıdaki iki cümle arasındaki ton ve anlam farkı nedir?',
            pair: {
              a: 'Few students cracked the bonus cipher before the bell rang.',
              b: 'A few students cracked the bonus cipher before the bell rang.'
            },
            options: [
              'A cümlesi neredeyse kimsenin çözemediğini (olumsuz vurgu), B cümlesi ise birkaç kişinin başardığını (olumlu vurgu) anlatır.',
              'A cümlesi daha fazla öğrenciyi, B cümlesi ise sadece tek bir öğrenciyi anlatır.',
              'A cümlesi sayılamayan, B cümlesi sayılabilir isimlerle kullanılır.'
            ],
            correctAnswer: 'A cümlesi neredeyse kimsenin çözemediğini (olumsuz vurgu), B cümlesi ise birkaç kişinin başardığını (olumlu vurgu) anlatır.',
            hint: '"few" ve "a few" arasındaki küçük "a" harfinin cümlenin duygu tonunu nasıl değiştirdiğini düşün.',
            explanation: '"few" başındaki "a" olmadan "çok az, neredeyse hiç yok" şeklinde olumsuz ve yetersiz bir anlam taşır. "a few" ise "birkaç tane var, az da olsa başaranlar çıktı" şeklinde olumlu bir tona sahiptir.'
          },
          {
            id: 'qa-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m3',
            questionTr: 'Hangi cümle kamera pilinin son bir sahne çekmeye yeteceğini gösterir?',
            pair: {
              a: 'We have little battery left, so we cannot film the final scene.',
              b: 'We have a little battery left, so we can film one more quick take.'
            },
            options: [
              'Sadece A cümlesi pilin yeteceğini gösterir.',
              'Sadece B cümlesi pilin yeteceğini gösterir.',
              'İki cümle de pilin tamamen bittiğini söyler.'
            ],
            correctAnswer: 'Sadece B cümlesi pilin yeteceğini gösterir.',
            hint: 'Sayılamayan isimlerde "little" yetersizliği, "a little" ise az da olsa yeterliliği anlatır.',
            explanation: 'B cümlesindeki "a little battery" az da olsa işe yarayacak kadar pil kaldığını belirtir. A cümlesindeki "little battery" ise pilin neredeyse tükendiğini ve çekime yetmeyeceğini vurgular.'
          }
        ]
      },

      // TIER 2: 4 MCQ + 3 SPOT-ERROR + 2 CONTRAST = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'a number of / the number of, yakınlık kuralı ve sayılamayan tuzak hataları',
        cefr: 'B2',
        exercises: [
          {
            id: 'qa-t2-q1',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m3',
            prompt: 'The number of high schoolers joining indie game jams ___ doubled since last year.',
            options: ['have', 'has', 'are', 'were'],
            correctAnswer: 'has',
            hint: 'Burada özne "high schoolers" değil, cümlenin başındaki "The number" ifadesidir.',
            explanation: '"The number of + çoğul isim" yapısında asıl özne "sayı" (the number) olduğu için fiil mutlaka tekil olur: "has doubled". "A number of" olsaydı çoğul fiil gerekirdi.'
          },
          {
            id: 'qa-t2-q2',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m3',
            prompt: 'A number of remarkably well-preserved sea fossils ___ been found along the limestone ridge.',
            options: ['has', 'have', 'was', 'is'],
            correctAnswer: 'have',
            hint: '"A number of" ifadesi "birçok / epeyce" anlamında bir miktar belirleyici gibi çalışır.',
            explanation: '"A number of + çoğul isim" anlamca "several / many" gibidir ve her zaman çoğul yüklem alır: "have been found".',
            vocabSpotlight: {
              word: 'fossil',
              meaningTr: 'fosil',
              example: 'The geology museum displays a giant ammonite fossil near the entrance.'
            }
          },
          {
            id: 'qa-t2-q3',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m2',
            prompt: 'Neither the lead violinist nor the drummers ___ expecting the audience to ask for a third encore.',
            options: ['was', 'were', 'is', 'has been'],
            correctAnswer: 'were',
            hint: '"Neither A nor B" yapısında fiil hangi özneye göre belirlenir? En yakın olana bak!',
            explanation: '"Neither... nor..." ve "Either... or..." kalıplarında yakınlık kuralı işler. Boşluğa en yakın özne "the drummers" (çoğul) olduğu için çoğul fiil olan "were" seçilir.'
          },
          {
            id: 'qa-t2-q4',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m1',
            prompt: 'How ___ camera equipment do we really need to hike up to the waterfall overlook?',
            options: ['many', 'few', 'much', 'several'],
            correctAnswer: 'much',
            hint: '"equipment" İngilizcede sayılabilir mi, yoksa sayılamayan bir isim mi?',
            explanation: '"equipment" (ekipman/donanım) sayılamayan bir isimdir; bu yüzden soru sorarken "How many" değil mutlaka "How much camera equipment" kullanılır.',
            vocabSpotlight: {
              word: 'equipment',
              meaningTr: 'ekipman, donanım (sayılamaz)',
              example: 'Our robotics club stored all its soldering equipment in labeled bins.'
            }
          },
          {
            id: 'qa-t2-q5',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m4',
            instructionTr: 'Sayılamayan isim kuralını ihlal eden hatalı bölümü bul ve düzelt.',
            segments: [
              'Our astrophysics mentor',
              'shared',
              'many useful informations',
              'about how',
              'solar sails accelerate in space.'
            ],
            errorIndex: 2,
            correctionOptions: ['a lot of useful information', 'a useful information', 'several useful informations'],
            correctFix: 'a lot of useful information',
            hint: '"information" kelimesi İngilizcede "-s" takısı ya da "many" alabilir mi?',
            explanation: '"information" sayılamayan bir isimdir; bu yüzden ne "many" ile kullanılır ne de sonuna "-s" alır. Doğru kullanım "a lot of useful information" veya "much useful information" şeklindedir.'
          },
          {
            id: 'qa-t2-q6',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m4',
            instructionTr: 'Özne-yüklem uyumunu bozan parçayı seçip düzelt.',
            segments: [
              'Nobody in',
              'our school string orchestra',
              'have practiced',
              'that rapid cello passage',
              'more than Defne.'
            ],
            errorIndex: 2,
            correctionOptions: ['has practiced', 'are practicing', 'were practicing'],
            correctFix: 'has practiced',
            hint: 'Cümlenin öznesi olan "Nobody" tekil mi, çoğul mu fiil ister?',
            explanation: '"Nobody, no one, everyone, somebody" gibi belgisiz zamirler daima tekil fiille kullanılır. Bu nedenle "have practiced" yerine "has practiced" olmalıdır.'
          },
          {
            id: 'qa-t2-q7',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m4',
            instructionTr: 'Türkçeden çeviri kaynaklı sayılabilirlik hatasını bul.',
            segments: [
              'We managed',
              'to fit',
              'only two luggages',
              'onto the overhead rack',
              'of the night train.'
            ],
            errorIndex: 2,
            correctionOptions: ['only two pieces of luggage', 'only two luggage', 'only few luggages'],
            correctFix: 'only two pieces of luggage',
            hint: '"luggage" tıpkı "furniture" gibi sayılamazdır; iki adet bagaj demek için araya hangi ölçü ifadesi girer?',
            explanation: '"luggage" sayılamaz olduğu için "two luggages" yanlıştır. Sayısını belirtmek için "two pieces of luggage" (veya sayılabilir "two suitcases") kullanılır.',
            vocabSpotlight: {
              word: 'luggage',
              meaningTr: 'bagaj, valizler (sayılamaz)',
              example: 'Label your luggage clearly before boarding the school ferry.'
            }
          },
          {
            id: 'qa-t2-q8',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m3',
            questionTr: 'Aşağıdaki iki cümlede fiillerin biri çoğul ("are") diğeri tekil ("is") olmasının nedeni nedir?',
            pair: {
              a: 'A number of volunteers are cleaning plastic off the rocky cove today.',
              b: 'The number of volunteers helping at the cove is higher than last spring.'
            },
            options: [
              'A cümlesi "birçok gönüllü" anlamıyla çoğul kişileri, B cümlesi ise tekil bir istatistiği ("gönüllülerin sayısı") özne yapar.',
              'A cümlesi şimdiki zaman, B cümlesi geniş zaman olduğu için fiil değişmiştir.',
              'İki cümlede de "is" kullanmak doğrudur; "are" yalnızca konuşma dilindedir.'
            ],
            correctAnswer: 'A cümlesi "birçok gönüllü" anlamıyla çoğul kişileri, B cümlesi ise tekil bir istatistiği ("gönüllülerin sayısı") özne yapar.',
            hint: '"A number of" ile "The number of" arasındaki özne farkını karşılaştır.',
            explanation: '"A number of volunteers" = "birçok gönüllü" (çoğul özne → are). "The number of volunteers" = "gönüllülerin sayısı" (tekil özne → is). Bu ayrım B2 sınavlarının en klasik tuzağıdır.'
          },
          {
            id: 'qa-t2-q9',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m3',
            questionTr: 'İki cümledeki "either" ve "neither" seçimi anlamı nasıl değiştirir?',
            pair: {
              a: 'You can borrow either hoodie — both are warm enough for the ferry deck.',
              b: 'Neither hoodie fits into my tiny daypack, so I\'ll wear my windbreaker.'
            },
            options: [
              'A "ikisinden herhangi birini seçebilirsin", B ise "ikisi de çantama sığmıyor" anlamını verir.',
              'A ikisinin de uymadığını, B ise ikisinin birden çantaya sığdığını söyler.',
              'A üç veya daha fazla seçenek için, B sadece iki seçenek için kullanılır.'
            ],
            correctAnswer: 'A "ikisinden herhangi birini seçebilirsin", B ise "ikisi de çantama sığmıyor" anlamını verir.',
            hint: 'İkisi de 2 seçenekten söz eder; biri olumlu seçim, diğeri "ikisi de değil" anlamı taşır.',
            explanation: 'Hem "either" hem "neither" iki öğe arasından söz eder. "either hoodie" = ikisinden biri (seçim serbest); "neither hoodie" = ikisi de değil (olumsuz anlamı kendi içinde taşır, fiil olumlu kalır).'
          }
        ]
      },

      // TIER 3: 2 MCQ + 2 SPOT-ERROR + 3 TRANSFORM + 2 CONTEXT-CLOZE = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'Karmaşık özne-yüklem tuzakları, cümle dönüştürme ve paragraf bütünlüğü',
        cefr: 'C1',
        exercises: [
          {
            id: 'qa-t3-q1',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m2',
            prompt: 'The volleyball captain, along with two reserve setters, ___ analyzing slow-motion match footage right now.',
            options: ['are', 'is', 'were', 'have been'],
            correctAnswer: 'is',
            hint: 'Virgüller arasındaki "along with two reserve setters" ifadesini geçici olarak kapat ve gerçek özneye bak.',
            explanation: '"along with, together with, as well as" yapıları özneyi çoğul yapmaz. Cümlenin gerçek öznesi "The volleyball captain" (tekil) olduğundan fiil "is" olur.'
          },
          {
            id: 'qa-t3-q2',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m2',
            prompt: 'Neither the older USB cables nor this brand-new microphone ___ picking up clear audio on the laptop.',
            options: ['are', 'were', 'is', 'have been'],
            correctAnswer: 'is',
            hint: '"Neither A nor B" yapısında boşluğa hemen bitişik olan özne tekil mi, çoğul mu?',
            explanation: 'Yakınlık kuralına göre fiil "nor" bağlacından sonraki özneye uyar. "this brand-new microphone" tekil olduğu için tekil yüklem olan "is" seçilmelidir.'
          },
          {
            id: 'qa-t3-q3',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m4',
            instructionTr: 'İstatistik bildiren öznedeki uyum hatasını bulup düzelt.',
            segments: [
              'The number of',
              'ninth graders entering',
              'the national coding olympiad',
              'have risen sharply',
              'since September.'
            ],
            errorIndex: 3,
            correctionOptions: ['has risen sharply', 'are rising sharply', 'were rising sharply'],
            correctFix: 'has risen sharply',
            hint: '"The number of + çoğul isim" yapısında fiil tekil mi olmalı, çoğul mu?',
            explanation: 'Burada artan şey öğrenciler değil, öğrencilerin "sayısı"dır ("The number"). Tekil özne olduğu için "have risen" yerine "has risen sharply" kullanılmalıdır.'
          },
          {
            id: 'qa-t3-q4',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m1',
            instructionTr: 'Akademik kelimelerde sık yapılan sayılabilirlik hatasını yakala.',
            segments: [
              'Even after',
              'weeks of',
              'careful researches,',
              'our marine biology club',
              'still had unanswered questions.'
            ],
            errorIndex: 2,
            correctionOptions: ['careful research,', 'a careful research,', 'many careful research,'],
            correctFix: 'careful research,',
            hint: '"research" kelimesi İngilizcede çoğul "-es" takısı alabilir mi?',
            explanation: '"research" (araştırma) İngilizcede sayılamayan bir isimdir; asla "a research" veya "researches" olmaz. Doğru ifade "careful research" (veya "a piece of research / research studies") şeklindedir.',
            vocabSpotlight: {
              word: 'research',
              meaningTr: 'araştırma (sayılamaz)',
              example: 'Good science starts with careful research and honest experiments.'
            }
          },
          {
            id: 'qa-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m3',
            sourceSentence: 'Almost no spectators stayed in the stands after the sudden hailstorm began.',
            keyword: 'FEW',
            instructionTr: '"Almost no" anlamını koruyarak cümleyi "FEW" kelimesiyle yeniden başlat.',
            targetPrefix: '',
            targetSuffix: ' in the stands after the sudden hailstorm began.',
            acceptedAnswers: [
              'Few spectators stayed',
              'Very few spectators stayed'
            ],
            hint: 'Sayılabilir çoğul "spectators" önünde "neredeyse hiç" anlamını başa "a" koymadan nasıl veririz?',
            explanation: '"Almost no + çoğul isim" anlamını doğal İngilizcede "Few..." veya "Very few..." verir ("A few" kullanırsak anlam olumluya dönerdi).'
          },
          {
            id: 'qa-t3-q6',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m2',
            sourceSentence: 'Both Tuna and his cousins didn\'t expect the mystery novel to end with a cliffhanger.',
            keyword: 'NEITHER',
            instructionTr: '"NEITHER" yapısını kullanarak iki özneyi tek bir doğal olumsuz cümlede birleştir.',
            targetPrefix: '',
            targetSuffix: ' the mystery novel to end with a cliffhanger.',
            acceptedAnswers: [
              'Neither Tuna nor his cousins expected'
            ],
            hint: '"Neither ... nor ..." zaten olumsuz olduğu için fiili olumlu geçmiş zamanda ("expected") kullan!',
            explanation: '"Both... didn\'t" yerine İngilizcede her zaman "Neither A nor B + olumlu fiil" kullanılır. Çift olumsuzluk yapılmaz: "Neither Tuna nor his cousins expected..."'
          },
          {
            id: 'qa-t3-q7',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m1',
            sourceSentence: 'My art teacher gave me two genuinely useful tips for shading charcoal portraits.',
            keyword: 'ADVICE',
            instructionTr: '"tips" yerine sayılamayan "ADVICE" kelimesini uygun ölçü ifadesiyle kullanarak cümleyi tamamla.',
            targetPrefix: 'My art teacher gave me ',
            targetSuffix: ' for shading charcoal portraits.',
            acceptedAnswers: [
              'two pieces of genuinely useful advice',
              'two genuinely useful pieces of advice',
              'two pieces of useful advice'
            ],
            hint: '"advice" sayılamadığı için "two advices" diyemeyiz; hangi ölçü kalıbını araya koymalıyız?',
            explanation: '"advice" sayılamayan bir isim olduğundan adet belirtmek için "two pieces of ... advice" kalıbı kullanılır. Bu sayede anlam birebir korunur.'
          },
          {
            id: 'qa-t3-q8',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'quantifiers',
            ruleRef: 'qa-m1',
            titleTr: 'Bilim Fuarı Gecesi',
            passageParts: [
              'Two nights before the school science fair, our team realized we didn\'t have ',
              ' time left to redesign the robot arm. Fortunately, we still made ',
              ' creative tweaks to the sensor code, and by midnight all the lab ',
              ' was neatly packed in foam crates.'
            ],
            blanks: [
              {
                id: 1,
                options: ['many', 'much', 'several', 'a few'],
                correctAnswer: 'much',
                noteTr: 'Olumsuz cümlede sayılamayan "time" ile "much" kullanılır.'
              },
              {
                id: 2,
                options: ['a few', 'few', 'a little', 'much'],
                correctAnswer: 'a few',
                noteTr: '"tweaks" sayılabilir çoğuldur ve "Fortunately" olumlu bir sonuç anlattığı için "a few" doğrudur.'
              },
              {
                id: 3,
                options: ['equipments', 'equipment', 'an equipment'],
                correctAnswer: 'equipment',
                noteTr: '"equipment" sayılamaz olduğu için "-s" almaz ve ardından "was" tekil fiili gelir.'
              }
            ],
            hint: 'Sırasıyla sayılamayan isim + olumsuz yapı, olumlu tonda sayılabilir çoğul isim ve sayılamayan tekil isim kurallarını uygula.',
            explanation: 'Sayılamayan "time" olumsuz cümlede "much" alır; olumlu bağlamda çoğul "tweaks" ile "a few" kullanılır; "equipment" ise asla çoğul -s almaz ve tekil fiille ("was") uyuşur.',
            vocabSpotlight: {
              word: 'progress',
              meaningTr: 'ilerleme, gelişme (sayılamaz)',
              example: 'Even small tweaks led to remarkable progress on our sensor robot.'
            }
          },
          {
            id: 'qa-t3-q9',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'subject_verb_agreement',
            ruleRef: 'qa-m3',
            titleTr: 'Doğa Yürüyüşü Kulübünde Rekor Katılım',
            passageParts: [
              'This semester, the number of ninth graders signing up for weekend forest hikes ',
              ' climbed to an all-time high. Luckily, a number of experienced senior students ',
              ' running map-reading sessions after school so that every single hiker ',
              ' how to use a compass safely.'
            ],
            blanks: [
              {
                id: 1,
                options: ['have', 'has', 'are'],
                correctAnswer: 'has',
                noteTr: '"the number of + çoğul isim" tekil özne (sayı) olduğu için "has" alır.'
              },
              {
                id: 2,
                options: ['is', 'was', 'are'],
                correctAnswer: 'are',
                noteTr: '"a number of + çoğul isim" (birçok) anlamıyla çoğul fiil ("are") gerektirir.'
              },
              {
                id: 3,
                options: ['know', 'knows', 'are knowing'],
                correctAnswer: 'knows',
                noteTr: '"every single hiker" daima tekil fiil ("knows") ile kullanılır.'
              }
            ],
            hint: '"the number of" (tekil), "a number of" (çoğul) ve "every + tekil isim" (tekil) kural üçlüsünü sırayla uygula.',
            explanation: 'İlk boşlukta "the number of" tekil olduğu için "has", ikinci boşlukta "a number of" çoğul anlam taşıdığı için "are", üçüncü boşlukta ise "every single hiker" tekil olduğu için "knows" gelir.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 7: Prepositions & Collocations
  // =========================================================================
  {
    topic: GrammarTopic.Prepositions,
    track: 'patterns',
    order: 7,
    title: 'Prepositions & Collocations',
    turkishTitle: 'Edatlar ve Sabit Eşleşmeler',
    subtitle: 'in/on/at sistemi, hareket edatları, by/until/during farkı ve yüksek frekanslı sabit eşleşmeler',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 18,
    iconName: 'MapPin',
    accentColor: '#2dd4bf',
    grammarCategory: 'prepositions',
    summaryPoints: [
      'Zaman ve yer için "in" geniş alan/dönem, "on" gün/yüzey, "at" ise kesin saat/nokta belirtir (in July, on Friday evening, at the entrance).',
      'Hareket edatlarında "across" düz yüzeyin bir ucundan ötekine, "through" kapalı/üç boyutlu bir ortamın içinden, "along" bir hat boyunca ilerlemeyi anlatır.',
      '"by" son teslim tarihini ("en geç şu zamana kadar"), "until" ise o ana kadar kesintisiz süren durumu; "during" isimle, "while" ise cümleyle kullanılır.',
      'B2 seviyesinde fark yaratan asıl güç sabit eşleşmelerdir (keen on, capable of, succeed in, insist on, prevent from, apologize for, accuse of).'
    ],
    keyVocabulary: [
      {
        word: 'keen on',
        meaningTr: 'bir şeye hevesli / meraklı olmak',
        partOfSpeech: 'adjective + prep',
        example: 'Bora is really keen on building custom mechanical keyboards.'
      },
      {
        word: 'capable of',
        meaningTr: 'bir şeyi yapabilecek kapasitede olmak',
        partOfSpeech: 'adjective + prep',
        example: 'Our tiny weather balloon proved capable of climbing twenty kilometers.'
      },
      {
        word: 'insist on',
        meaningTr: 'bir konuda ısrar etmek',
        partOfSpeech: 'verb + prep',
        example: 'Our coach always insists on warming up properly before sprints.'
      },
      {
        word: 'succeed in',
        meaningTr: 'bir şeyde başarılı olmak',
        partOfSpeech: 'verb + prep',
        example: 'After six attempts, we succeeded in syncing the Bluetooth sensor.'
      },
      {
        word: 'prevent ... from',
        meaningTr: 'birinin/bir şeyin ... yapmasını engellemek',
        partOfSpeech: 'verb + prep',
        example: 'Dense fog prevented the ferry from leaving the harbor on time.'
      },
      {
        word: 'accuse ... of',
        meaningTr: 'birini bir şeyle suçlamak',
        partOfSpeech: 'verb + prep',
        example: 'In the mystery story, the detective accused the curator of forging the map.'
      },
      {
        word: 'fond of',
        meaningTr: 'bir şeyi çok sevmek, düşkün olmak',
        partOfSpeech: 'adjective + prep',
        example: 'Emre is genuinely fond of classic stop-motion animation films.'
      },
      {
        word: 'apologize for',
        meaningTr: 'bir şey için özür dilemek',
        partOfSpeech: 'verb + prep',
        example: 'Cem apologized to his teammates for missing the final pass.'
      }
    ],
    modules: [
      {
        id: 'pr-m1',
        kind: 'usage-cards',
        title: 'in / on / at (Zaman & Yer) ve Hareket Edatları',
        subtitle: 'Zihninde 3 boyutlu bir harita kur: alan (in), yüzey (on), nokta (at) ve yön',
        cards: [
          {
            heading: 'Zaman Piramidi: in → on → at',
            logic:
              'Geniş zaman dilimlerinden kesin anlara doğru in → on → at şeklinde daralırız. Dikkat: Gün adı + günün bölümü (on Friday afternoon) "on" alır!',
            formula: 'in (ay/yıl/mevsim/sabah)  |  on (gün/tarih/gün+bölüm)  |  at (saat/gece/hafta sonu)',
            signalWords: ['in October', 'in the morning', 'on Monday', 'on June 5th', 'on Friday evening', 'at 7:30', 'at midnight'],
            examples: [
              {
                en: 'Our anime drawing club meets on Friday afternoons at 4:15 in the art studio.',
                highlight: 'on Friday afternoons at 4:15',
                tr: 'Anime çizim kulübümüz cuma öğleden sonraları saat 4:15\'te resim atölyesinde buluşuyor.'
              },
              {
                en: 'In winter, the meteor shower is easiest to spot at midnight.',
                highlight: 'In winter ... at midnight',
                tr: 'Kışın meteor yağmurunu en kolay gece yarısında görebilirsin.'
              }
            ]
          },
          {
            heading: 'Yer & Konum: in / on / at',
            logic:
              'Kapalı veya sınırları çevrili bir alan içindeysen "in", bir yüzey veya toplu taşıma aracındaysan "on", haritada tek bir nokta/etkinlikteysen "at" kullan.',
            formula: 'in (oda/şehir/orman)  |  on (yüzey/ekran/otobüs/2. kat)  |  at (giriş/durak/konser)',
            signalWords: ['in the backpack', 'on the bus', 'on the screen', 'on the second floor', 'at the entrance', 'at a concert'],
            examples: [
              {
                en: 'Wait for me at the planetarium entrance; I\'m still on the tram.',
                highlight: 'at the planetarium entrance ... on the tram',
                tr: 'Beni planetaryum girişinde bekle; hâlâ tramvaydayım.'
              }
            ]
          },
          {
            heading: 'Hareket Edatları: across / through / along / towards',
            logic:
              'Hareketin geometrisine bak: düz yüzeyden karşıya geçiş "across", tünel/orman gibi bir ortamın içinden geçiş "through", bir hat/nehir boyunca yürüyüş "along", bir hedefe doğru yönelim "towards".',
            formula: 'across (yüzey)  |  through (3B içinden)  |  along (hat boyunca)  |  towards (...e doğru)',
            signalWords: ['walk across the bridge', 'hike through the forest', 'cycle along the coast', 'run towards the finish line'],
            examples: [
              {
                en: 'We cycled along the coastline, cut through a pine grove, and walked across the wooden footbridge.',
                highlight: 'along ... through ... across',
                tr: 'Kıyı şeridi boyunca bisiklet sürdük, bir çam korusunun içinden geçtik ve ahşap yaya köprüsünden karşıya yürüdük.'
              },
              {
                en: 'The golden retriever trotted happily towards the picnic blanket.',
                highlight: 'towards',
                tr: 'Golden retriever neşeyle piknik örtüsüne doğru koşturdu.'
              }
            ]
          }
        ]
      },
      {
        id: 'pr-m2',
        kind: 'pattern-grid',
        title: 'Yüksek Frekanslı Sabit Eşleşmeler (Dependent Prepositions)',
        subtitle: 'Bu sıfatları, fiilleri ve isimleri edatlarıyla birlikte tek bir blok olarak öğren',
        groups: [
          {
            badge: 'Sıfat + Edat',
            title: 'B1–B2\'nin En Sık Çıkan Sıfat Eşleşmeleri',
            logic: 'Sıfatın arkasından gelen edat değişmez ve ardından fiil gelirse daima V-ing olur.',
            items: [
              {
                pattern: 'keen on / obsessed with',
                meaningTr: '...e meraklı / ...e takıntılı',
                example: 'She is keen on robotics and obsessed with origami geometry.'
              },
              {
                pattern: 'fond of / proud of / capable of / aware of',
                meaningTr: '...i seven / ...le gurur duyan / ...e muktedir / ...in farkında',
                example: 'We are proud of our rover and confident it is capable of climbing steep gravel.'
              },
              {
                pattern: 'good at / brilliant at / interested in / famous for',
                meaningTr: '...de iyi / ...de harika / ...ile ilgili / ...ile ünlü',
                example: 'Zeynep is brilliant at coding and interested in quantum physics.'
              }
            ]
          },
          {
            badge: 'Fiil + Edat',
            title: 'Sınavların Favori Fiil + Edat Kalıpları',
            logic: 'Türkçedeki ekleri birebir çevirmek yerine İngilizcedeki sabit fiil + edat ikilisini kullan.',
            items: [
              {
                pattern: 'depend on / rely on / insist on',
                meaningTr: '...e bağlı olmak / ...e güvenmek / ...de ısrar etmek',
                example: 'Our telescope night depends on clear skies, and our teacher insists on warm jackets.'
              },
              {
                pattern: 'succeed in / specialize in / apologize (to sb) for',
                meaningTr: '...de başarmak / ...de uzmanlaşmak / ...için özür dilemek',
                example: 'He apologized for being late and later succeeded in fixing the amplifier.'
              },
              {
                pattern: 'accuse sb of / prevent sb from / recover from',
                meaningTr: '...ile suçlamak / ...den engellemek / ...den iyileşmek',
                example: 'Heavy rain prevented us from hiking, though it couldn\'t ruin camp.'
              }
            ]
          },
          {
            badge: 'İsim + Edat',
            title: 'Akademik & Günlük İsim + Edat Kalıpları',
            logic: 'Özellikle yazma (writing) ve boşluk doldurmada puan kazandıran isim kalıpları.',
            items: [
              {
                pattern: 'reason for / solution to / impact on',
                meaningTr: '...nın sebebi / ...e çözüm / ...üzerindeki etki',
                example: 'We found a clever solution to the overheating problem.'
              },
              {
                pattern: 'interest in / attitude towards / increase in',
                meaningTr: '...e ilgi / ...e karşı tutum / ...deki artış',
                example: 'There has been a sharp increase in teen chess clubs this year.'
              }
            ]
          }
        ]
      },
      {
        id: 'pr-m3',
        kind: 'contrast-table',
        title: 'En Çok Karıştırılan 5 Edat Çifti',
        subtitle: 'by / until, during / while / for ve arrive at / in farklarını netleştir',
        leftHeader: '1. Edat / Yapı',
        rightHeader: '2. Edat / Yapı',
        rows: [
          {
            aspect: 'by vs until',
            leftText: 'by = en geç o ana kadar (son teslim / tek olay)',
            leftExample: 'Submit your short story draft by Friday at 6 p.m.',
            rightText: 'until = o ana kadar kesintisiz devam eden durum',
            rightExample: 'The makerspace stays open until Friday at 6 p.m.'
          },
          {
            aspect: 'during vs while',
            leftText: 'during + İSİM (bir olay/süreç boyunca)',
            leftExample: 'My laptop froze during the live coding demo.',
            rightText: 'while + ÖZNE + FİİL (veya V-ing)',
            rightExample: 'My laptop froze while I was running the live demo.'
          },
          {
            aspect: 'during vs for',
            leftText: 'during = "ne zaman?" (etkinlik/dönem adı)',
            leftExample: 'We learned three new chords during the summer camp.',
            rightText: 'for = "ne kadar süre?" (süre uzunluğu)',
            rightExample: 'We practiced guitar chords for three hours.'
          },
          {
            aspect: 'across vs through',
            leftText: 'across = düz yüzeyin bir yakasından ötekine',
            leftExample: 'The squirrel sprinted across the empty basketball court.',
            rightText: 'through = üç boyutlu bir ortamın içinden geçerek',
            rightExample: 'The train roared through the dark mountain tunnel.'
          },
          {
            aspect: 'arrive at vs arrive in',
            leftText: 'arrive at = bina, istasyon, etkinlik, kamp (nokta)',
            leftExample: 'We arrived at the science museum ten minutes early.',
            rightText: 'arrive in = şehir veya ülke (geniş alan)',
            rightExample: 'Our debate team arrived in Izmir on Thursday morning.'
          }
        ],
        takeaway:
          'Bir bitiş zamanı veriyorsan: eylem o ana kadar SÜRÜYORSA "until", o andan ÖNCE BİTMELİYSE "by" seç. "during" mutlaka bir isim ister; arkasında cümle varsa "while" kullan!'
      },
      {
        id: 'pr-m4',
        kind: 'turkish-traps',
        title: 'Türkçedeki "-e / -de / -den" Eklerinin Yarattığı 5 Edat Tuzağı',
        subtitle: 'Türkçeden birebir çeviri yaptığında tuzağa düşüren en yaygın 5 hata',
        traps: [
          {
            wrong: 'I am really interested with space photography.',
            right: 'I am really interested in space photography.',
            whyTr: 'Türkçede "...ile ilgili" dediğimiz için "with" çekici gelir, ancak İngilizcede sabit eşleşme her zaman "interested in"dir.'
          },
          {
            wrong: 'Success in esports depends to team communication.',
            right: 'Success in esports depends on team communication.',
            whyTr: 'Türkçede "...e bağlı" dendiği için "to" yazmak sık yapılan bir hatadır; doğru eşleşme daima "depend on / rely on"dır.'
          },
          {
            wrong: 'Ela is surprisingly good in mental math.',
            right: 'Ela is surprisingly good at mental math.',
            whyTr: 'Türkçede "matematikte iyi" dediğimiz için "in" kullanılır gibi görünür, fakat İngilizcede yeteneklerde daima "good / bad / brilliant at" kullanılır.'
          },
          {
            wrong: 'In book club, we discussed about the surprise ending.',
            right: 'In book club, we discussed the surprise ending.',
            whyTr: '"discuss, enter, marry, reach, answer" fiilleri doğrudan nesne alır; "discuss about" veya "enter into a room" yanlıştır.'
          },
          {
            wrong: 'Our bus arrived to the observatory just before sunset.',
            right: 'Our bus arrived at the observatory just before sunset.',
            whyTr: '"arrive" fiili asla "to" almaz! Nokta/bina için "arrive at", şehir/ülke için "arrive in" kullanılır (sadece "get to" ifadesi "to" alır).'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'pr-qc1',
        prompt: 'We need to finish editing the video ___ Sunday night so we can screen it on Monday morning.',
        options: ['until', 'by', 'during'],
        correctIndex: 1,
        explanationTr: 'Burada bir son teslim tarihi ("en geç pazar gecesine kadar") verildiği için "by" kullanılır.'
      },
      {
        id: 'pr-qc2',
        prompt: 'Hangi sabit eşleşme grubu tamamen doğrudur?',
        options: ['keen on / capable of / succeed in', 'keen at / capable to / succeed on', 'keen in / capable of / succeed at'],
        correctIndex: 0,
        explanationTr: 'Doğru sabit eşleşmeler: "keen on" (meraklı), "capable of" (yapabilecek güçte) ve "succeed in" (başarılı olmak).'
      },
      {
        id: 'pr-qc3',
        prompt: 'I accidentally dropped my sketchbook ___ I was climbing over the wooden fence.',
        options: ['during', 'while', 'for'],
        correctIndex: 1,
        explanationTr: 'Boşluktan sonra "I was climbing" şeklinde özneli bir cümlecik geldiği için "during" değil "while" kullanılır.'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'in/on/at sistemi, temel hareket edatları ve en sık kullanılan eşleşmeler',
        cefr: 'B1',
        exercises: [
          {
            id: 'pr-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m1',
            prompt: 'Our school filmmaking club meets ___ Friday afternoons in the auditorium.',
            options: ['in', 'on', 'at', 'by'],
            correctAnswer: 'on',
            hint: '"in the afternoon" deriz ama başına bir gün adı ("Friday") eklendiğinde edat nasıl değişir?',
            explanation: 'Tek başına "in the afternoon" kullanılır, ancak önüne gün adı geldiğinde ("Friday afternoons", "Sunday morning") daima "on" kullanılır.'
          },
          {
            id: 'pr-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m1',
            prompt: 'The forest trail winds ___ a cool canyon full of towering pine trees before opening onto the meadow.',
            options: ['across', 'onto', 'through', 'at'],
            correctAnswer: 'through',
            hint: 'Kanyon ve yüksek çam ağaçlarının oluşturduğu üç boyutlu bir ortamın "içinden" geçiyoruz.',
            explanation: 'Orman, tünel, kalabalık veya kanyon gibi çevresi sarılı üç boyutlu bir alanın içinden ilerlerken "through" kullanılır. "across" ise düz bir yüzey içindir.'
          },
          {
            id: 'pr-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'Bora is really keen ___ designing custom keycaps and coding tiny synth apps.',
            options: ['at', 'in', 'on', 'with'],
            correctAnswer: 'on',
            hint: '"hevesli / meraklı olmak" anlamındaki "keen" sıfatının sabit edatını hatırla.',
            explanation: '"keen on" sabit bir sıfat+edat eşleşmesidir ve ardından isim veya V-ing alır ("keen on designing"). "interested in" ile karıştırılmamalıdır.',
            vocabSpotlight: {
              word: 'keen on',
              meaningTr: 'bir şeye hevesli / meraklı olmak',
              example: 'My little brother is keen on learning pixel animation.'
            }
          },
          {
            id: 'pr-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'Although Zeynep only started archery last autumn, she is already remarkably good ___ judging wind speed.',
            options: ['in', 'on', 'for', 'at'],
            correctAnswer: 'at',
            hint: 'Bir beceri ya da alanda iyi/kötü olmak İngilizcede hangi edatla kurulur?',
            explanation: 'Beceri ve yeteneklerden bahsederken "good / bad / clever / brilliant at" kullanılır. Türkçedeki "-de" eki yüzünden "good in" yazmak klasik bir hatadır.'
          },
          {
            id: 'pr-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'Our entire robotics squad felt enormously proud ___ the cardboard-and-solar prototype we built.',
            options: ['with', 'for', 'of', 'about'],
            correctAnswer: 'of',
            hint: 'Türkçede "...ile gurur duymak" desek de İngilizcede "proud" hangi edatı ister?',
            explanation: '"proud of" değişmez bir eşleşmedir ("proud of our team / proud of winning"). Türkçedeki "ile" yüzünden "proud with" yazmamaya dikkat et.'
          },
          {
            id: 'pr-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'Whether we can launch our model rocket tomorrow will depend ___ the wind forecast.',
            options: ['to', 'on', 'from', 'in'],
            correctAnswer: 'on',
            hint: '"depend" ve "rely" fiilleri her zaman aynı edatla kullanılır; "to" tuzağına düşme!',
            explanation: 'İngilizcede "depend on" ve "rely on" sabit eşleşmelerdir. Türkçedeki "...e bağlı olmak" yüzünden "depend to" kullanmak yanlıştır.'
          },
          {
            id: 'pr-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'Cappadocia is famous ___ its volcanic valleys, underground cities, and dawn hot-air balloons.',
            options: ['with', 'about', 'of', 'for'],
            correctAnswer: 'for',
            hint: 'Bir yerin ya da kişinin bir özellikle ünlü olduğunu söylemek için "famous ___" kalıbında ne gelir?',
            explanation: '"famous for" (ve "known for") bir yerin veya kişinin ne ile tanındığını ifade eder. "famous with" bu anlamda kullanılmaz.'
          },
          {
            id: 'pr-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m3',
            questionTr: 'Aşağıdaki iki cümlede "by" ve "until" arasındaki farkı en iyi hangi seçenek açıklar?',
            pair: {
              a: 'Please upload your comic strip storyboard by Sunday evening.',
              b: 'The school art exhibition stays open until Sunday evening.'
            },
            options: [
              'A en geç pazar akşamına kadar tamamlanması gereken bir son teslim anını, B ise pazar akşamına dek kesintisiz süren bir durumu anlatır.',
              'A pazar akşamından sonra başlamayı, B ise pazar akşamından önce bitmeyi anlatır.',
              'İki edat eş anlamlıdır; yalnızca "by" daha resmi metinlerde kullanılır.'
            ],
            correctAnswer: 'A en geç pazar akşamına kadar tamamlanması gereken bir son teslim anını, B ise pazar akşamına dek kesintisiz süren bir durumu anlatır.',
            hint: 'Tek seferlik bir teslim eylemi ile saatlerce açık kalmaya devam eden bir durumu karşılaştır.',
            explanation: '"by + zaman" bir eylemin o ana kadar (veya daha önce) bitmesi gerektiğini (deadline) gösterir. "until + zaman" ise bir durumun o ana kadar aralıksız sürdüğünü anlatır.'
          },
          {
            id: 'pr-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m3',
            questionTr: 'A ve B cümlelerindeki kedinin hareketi geometrik olarak nasıl farklılaşır?',
            pair: {
              a: 'The orange cat sprinted across the sunny school courtyard.',
              b: 'The orange cat squeezed through the narrow gap under the hedge.'
            },
            options: [
              'A açık ve düz bir yüzeyin bir ucundan diğerine geçişi, B ise etrafı çevrili dar bir açıklığın içinden geçişi anlatır.',
              'A dikey yukarı tırmanışı, B ise düz bir çizgi boyunca yürüyüşü anlatır.',
              'A hedefe yaklaşmayı, B ise hedeften uzaklaşmayı gösterir.'
            ],
            correctAnswer: 'A açık ve düz bir yüzeyin bir ucundan diğerine geçişi, B ise etrafı çevrili dar bir açıklığın içinden geçişi anlatır.',
            hint: 'Avlu (açık yüzey) ile çalı altındaki boşluk (çevrili 3B açıklık) farkını gözünde canlandır.',
            explanation: '"across" iki boyutlu açık bir yüzeyin bir kenarından ötekine geçmeyi anlatır; "through" ise tünel, orman veya dar bir boşluk gibi etrafı çevrili bir yerin içinden geçmeyi ifade eder.'
          }
        ]
      },

      // TIER 2: 4 MCQ + 3 SPOT-ERROR + 2 CONTRAST = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'B2 sabit eşleşmeler, during/while/for farkı ve Türkçeden çeviri tuzakları',
        cefr: 'B2',
        exercises: [
          {
            id: 'pr-t2-q1',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'Nobody expected our homemade weather balloon to be capable ___ reaching the stratosphere.',
            options: ['to', 'for', 'of', 'in'],
            correctAnswer: 'of',
            hint: '"able to do" deriz ama "capable" sıfatı "to" yerine hangi edatı ve ardından V-ing alır?',
            explanation: '"able to + V1" ile karıştırılan "capable", daima "capable of + V-ing / isim" yapısıyla kullanılır: "capable of reaching".',
            vocabSpotlight: {
              word: 'capable of',
              meaningTr: 'bir şeyi yapabilecek kapasitede olmak',
              example: 'This lightweight battery is capable of powering the rover for six hours.'
            }
          },
          {
            id: 'pr-t2-q2',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'After testing six different wheel designs, our club finally succeeded ___ climbing the steep gravel ramp.',
            options: ['at', 'on', 'to', 'in'],
            correctAnswer: 'in',
            hint: '"manage to V1" yerine "succeed ___ V-ing" kullandığımızda boşluğa hangi edat gelir?',
            explanation: '"succeed" fiili her zaman "succeed in + V-ing / isim" kalıbıyla kurulur. "succeed to" veya "succeed at" yaygın hatalardır.',
            vocabSpotlight: {
              word: 'succeed in',
              meaningTr: 'bir şeyde başarılı olmak',
              example: 'She succeeded in composing the entire game soundtrack before the deadline.'
            }
          },
          {
            id: 'pr-t2-q3',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'Thick morning fog prevented the island ferry ___ departing on schedule.',
            options: ['of', 'to', 'from', 'out'],
            correctAnswer: 'from',
            hint: 'Engellemek anlamındaki "prevent / stop / keep someone ___ doing something" kalıbında hangi edat kullanılır?',
            explanation: '"prevent someone/something from + V-ing" bir eylemin gerçekleşmesine engel olmayı anlatır. "prevent to" İngilizcede dilbilgisi açısından yanlıştır.',
            vocabSpotlight: {
              word: 'prevent ... from',
              meaningTr: 'birinin/bir şeyin ... yapmasını engellemek',
              example: 'A loose cable prevented the projector from displaying our slides.'
            }
          },
          {
            id: 'pr-t2-q4',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m3',
            prompt: 'My wireless headset completely ran out of charge right ___ the dramatic final cutscene.',
            options: ['while', 'during', 'for', 'until'],
            correctAnswer: 'during',
            hint: 'Boşluktan sonra "the dramatic final cutscene" bir cümle mi, yoksa bir isim öbeği mi?',
            explanation: '"during" bir olay veya süreç bildiren İSİM öbeğinin önüne gelir ("during the final cutscene"). "while" ise arkasından özne+fiil veya V-ing ister.'
          },
          {
            id: 'pr-t2-q5',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m4',
            instructionTr: 'Türkçeden doğrudan çeviri sonucu oluşan hatalı edatı bulup düzelt.',
            segments: [
              'My cousin',
              'has always been',
              'very interested with',
              'deep-sea ecosystems',
              'and glowing jellyfish.'
            ],
            errorIndex: 2,
            correctionOptions: ['very interested in', 'very interested on', 'very interested at'],
            correctFix: 'very interested in',
            hint: '"interested" sıfatı Türkçedeki "...ile ilgili" yüzünden sıkça "with" ile karıştırılır; doğrusu hangisi?',
            explanation: 'İngilizcede "interested" sıfatı yalnızca "in" edatıyla eşleşir: "interested in deep-sea ecosystems". "interested with" her bağlamda yanlıştır.'
          },
          {
            id: 'pr-t2-q6',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            instructionTr: '"insist" fiilinin yanlış edat kullanımını tespit edip düzelt.',
            segments: [
              'Before every sprint session,',
              'our track coach insists',
              'to stretching',
              'for at least',
              'fifteen minutes.'
            ],
            errorIndex: 2,
            correctionOptions: ['on stretching', 'in stretching', 'for stretching'],
            correctFix: 'on stretching',
            hint: '"insist" fiili sabit olarak hangi edatla ve ardından V-ing ile kullanılır?',
            explanation: '"insist" fiili her zaman "insist on + V-ing / isim" kalıbıyla kurulur ("insists on stretching"). "insist to" kullanımı yanlıştır.',
            vocabSpotlight: {
              word: 'insist on',
              meaningTr: 'bir konuda ısrar etmek',
              example: 'My hiking partner insisted on carrying an extra flashlight.'
            }
          },
          {
            id: 'pr-t2-q7',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m4',
            instructionTr: '"arrive" fiiliyle ilgili klasik edat hatasını yakala ve düzelt.',
            segments: [
              'We arrived to',
              'the lakeside campsite',
              'just as the',
              'first fireflies started',
              'glowing near the reeds.'
            ],
            errorIndex: 0,
            correctionOptions: ['We arrived at', 'We arrived in', 'We arrived on'],
            correctFix: 'We arrived at',
            hint: '"arrive" fiili asla "to" almaz; kamp alanı gibi belirli bir noktaya ulaştığımızda hangi edat gelir?',
            explanation: '"arrive" fiili asla "to" ile kullanılmaz. Şehir ve ülkelerde "arrive in", kamp alanı, müze, istasyon gibi belirli noktalarda ise "arrive at" kullanılır.'
          },
          {
            id: 'pr-t2-q8',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m3',
            questionTr: 'Aşağıdaki iki cümlede "during" ve "while" tercihlerinin gramer sebebi nedir?',
            pair: {
              a: 'Someone\'s watch alarm beeped loudly during the acoustic guitar solo.',
              b: 'Someone\'s watch alarm beeped loudly while Maya was playing the acoustic guitar solo.'
            },
            options: [
              'A\'da edattan sonra bir isim öbeği (the acoustic guitar solo), B\'de ise özne+fiil içeren bir yan cümle (Maya was playing) vardır.',
              'A geçmişteki kısa olaylar için, B gelecekteki uzun olaylar için kullanılır.',
              'Her iki cümlede de "during" ve "while" yer değiştirilebilir.'
            ],
            correctAnswer: 'A\'da edattan sonra bir isim öbeği (the acoustic guitar solo), B\'de ise özne+fiil içeren bir yan cümle (Maya was playing) vardır.',
            hint: 'Boşluktan hemen sonraki dilbilgisi yapısına bak: isim öbeği mi, yoksa özne + yüklem mi?',
            explanation: '"during" bir edattır ve arkasından yalnızca isim alır ("during the solo"). "while" ise bir bağlaçtır ve arkasından tam cümle ("while Maya was playing") ya da kısaltılmış V-ing alır.'
          },
          {
            id: 'pr-t2-q9',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m3',
            questionTr: 'A ve B cümlelerindeki "for" ve "during" farklı hangi sorulara yanıt verir?',
            pair: {
              a: 'Our scout group camped in the pine valley for five days.',
              b: 'Our scout group spotted wild mountain goats twice during the five-day camp.'
            },
            options: [
              '"for" eylemin ne kadar sürdüğünü (süre uzunluğu), "during" ise bir olayın hangi zaman dilimi içinde yaşandığını gösterir.',
              '"for" yalnızca geçmiş zamanda, "during" yalnızca şimdiki zamanda kullanılır.',
              '"for" kesin bir saati, "during" ise son teslim tarihini belirtir.'
            ],
            correctAnswer: '"for" eylemin ne kadar sürdüğünü (süre uzunluğu), "during" ise bir olayın hangi zaman dilimi içinde yaşandığını gösterir.',
            hint: '"Ne kadar süre boyunca?" sorusu ile "Ne zaman / hangi etkinlik sırasında?" sorusunu eşleştir.',
            explanation: '"for + süre" ("for five days") bir aktivitenin uzunluğunu belirtir. "during + etkinlik/dönem" ("during the five-day camp") ise başka bir olayın o süreç içinde meydana geldiğini anlatır.'
          }
        ]
      },

      // TIER 3: 2 MCQ + 2 SPOT-ERROR + 3 TRANSFORM + 2 CONTEXT-CLOZE = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'C1 eşleşme hassasiyeti, edatsız fiiller, dönüştürme ve paragraf tamamlama',
        cefr: 'C1',
        exercises: [
          {
            id: 'pr-t3-q1',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'In the mystery novel our book club just finished, the young detective accused the curator ___ hiding the original star chart.',
            options: ['for', 'with', 'of', 'about'],
            correctAnswer: 'of',
            hint: '"blame someone FOR" deriz, peki "accuse someone ___" kalıbında hangi edat kullanılır?',
            explanation: '"blame someone for" ile sık karıştırılan "accuse", her zaman "accuse someone of + V-ing / isim" kalıbıyla kullanılır: "accused the curator of hiding".',
            vocabSpotlight: {
              word: 'accuse ... of',
              meaningTr: 'birini bir şeyle suçlamak',
              example: 'In the debate simulation, neither side accused the other of faking data.'
            }
          },
          {
            id: 'pr-t3-q2',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            prompt: 'Even though Emre rarely watches superhero blockbusters, he is genuinely fond ___ handmade stop-motion films.',
            options: ['with', 'of', 'at', 'for'],
            correctAnswer: 'of',
            hint: '"bir şeyi sevmek / düşkün olmak" anlamındaki "fond" sıfatı sabit olarak hangi edatı alır?',
            explanation: '"fond of" ("keen on" gibi sevgi ve ilgi bildiren ama daha sıcak/samimi bir B2-C1 ifadesidir) her zaman "of" edatıyla eşleşir: "fond of handmade stop-motion films".',
            vocabSpotlight: {
              word: 'fond of',
              meaningTr: 'bir şeyi çok sevmek, düşkün olmak',
              example: 'Our physics teacher is surprisingly fond of vintage board games.'
            }
          },
          {
            id: 'pr-t3-q3',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m4',
            instructionTr: 'Gereksiz edat eklenerek bozulmuş fiil yapısını bul ve düzelt.',
            segments: [
              'During biology club,',
              'we discussed about',
              'how tiny tardigrades survive',
              'extreme cold',
              'in outer space.'
            ],
            errorIndex: 1,
            correctionOptions: ['we discussed', 'we discussed on', 'we discussed for'],
            correctFix: 'we discussed',
            hint: '"talk about" diyebiliriz ama "discuss" fiilinden sonra "about" kullanılır mı?',
            explanation: '"discuss" kelimesi zaten "hakkında konuşmak" anlamını içinde taşır; bu yüzden doğrudan nesne alır. "we discussed about" yanlıştır, doğrusu "we discussed how..." olmalıdır.'
          },
          {
            id: 'pr-t3-q4',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            instructionTr: 'Özür dileme kalıbındaki hatalı edatı yakalayıp düzelt.',
            segments: [
              'Cem immediately apologized',
              'to his teammates',
              'about missing',
              'the open three-pointer',
              'in the final seconds.'
            ],
            errorIndex: 2,
            correctionOptions: ['for missing', 'of missing', 'from missing'],
            correctFix: 'for missing',
            hint: '"sorry about" denebilir ama "apologize (to someone) ___ doing something" kalıbında hangi edat kullanılır?',
            explanation: 'Doğru sabit eşleşme "apologize to someone FOR something / doing something" şeklindedir. "sorry about" kalıbıyla karıştırıp "apologize about" kullanmamaya dikkat et.',
            vocabSpotlight: {
              word: 'apologize for',
              meaningTr: 'bir şey için özür dilemek',
              example: 'She apologized for accidentally muting the podcast mic.'
            }
          },
          {
            id: 'pr-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            sourceSentence: 'Defne really loves designing retro pixel-art characters in her sketchbook.',
            keyword: 'KEEN',
            instructionTr: '"KEEN" sıfatını uygun sabit edat ve fiil biçimiyle kullanarak cümleyi yeniden yaz.',
            targetPrefix: 'Defne is really ',
            targetSuffix: ' retro pixel-art characters in her sketchbook.',
            acceptedAnswers: ['keen on designing'],
            hint: '"keen" sıfatından sonra hangi edat gelir ve edattan sonraki fiil hangi biçimi alır?',
            explanation: '"keen on" sabit eşleşmesini kurduktan sonra edatın arkasından gelen fiil mutlaka V-ing olur: "Defne is really keen on designing..."'
          },
          {
            id: 'pr-t3-q6',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            sourceSentence: 'The sudden downpour stopped our science group from launching the water rocket.',
            keyword: 'PREVENTED',
            instructionTr: '"PREVENTED" fiilini doğru edat kalıbıyla kullanarak cümleyi tamamla.',
            targetPrefix: 'The sudden downpour ',
            targetSuffix: ' the water rocket.',
            acceptedAnswers: ['prevented our science group from launching'],
            hint: '"prevent + nesne + ___ + V-ing" kalıbını eksiksiz kur.',
            explanation: '"stop someone from doing something" yapısının birebir güçlü eş anlamlısı "prevent someone from doing something"dir: "prevented our science group from launching".'
          },
          {
            id: 'pr-t3-q7',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            sourceSentence: 'After months of swim training, Yiğit managed to beat his personal freestyle record.',
            keyword: 'SUCCEEDED',
            instructionTr: '"managed to beat" yerine "SUCCEEDED" fiilini doğru edatla kullanarak cümleyi yeniden yaz.',
            targetPrefix: 'After months of swim training, Yiğit ',
            targetSuffix: ' his personal freestyle record.',
            acceptedAnswers: ['succeeded in beating'],
            hint: '"manage to V1" yerine "succeed + edat + V-ing" kalıbını kullan!',
            explanation: '"manage to + V1" yapısını "succeed" ile yeniden yazarken "to" düşer, yerine "in + V-ing" gelir: "Yiğit succeeded in beating his personal freestyle record."'
          },
          {
            id: 'pr-t3-q8',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'prepositions',
            ruleRef: 'pr-m1',
            titleTr: 'Gizli Şelale Rotası',
            passageParts: [
              'On Saturday morning, our hiking club followed a narrow dirt path ',
              ' the turquoise stream until the canyon widened. Then we hiked ',
              ' a shadowy tunnel of ivy-covered boulders to reach the hidden waterfall. Our guide reminded everyone to be back at the bus ',
              ' five o\'clock sharp so we wouldn\'t miss the sunset ferry.'
            ],
            blanks: [
              {
                id: 1,
                options: ['along', 'across', 'at', 'in'],
                correctAnswer: 'along',
                noteTr: 'Bir dere veya yol hattını izleyerek yürümek "along" ile anlatılır.'
              },
              {
                id: 2,
                options: ['across', 'onto', 'through', 'until'],
                correctAnswer: 'through',
                noteTr: 'Tünel gibi 3 boyutlu bir geçidin içinden ilerlemek "through" gerektirir.'
              },
              {
                id: 3,
                options: ['until', 'by', 'during', 'for'],
                correctAnswer: 'by',
                noteTr: '"En geç saat beşte otobüste olmak" bir son teslim/varış sınırı olduğu için "by" doğrudur.'
              }
            ],
            hint: 'Dere hattı boyunca (along), tünelin içinden (through) ve en geç saat 5\'e kadar (by) mantığını uygula.',
            explanation: 'Dere boyunca yürümek "along the stream", tünelin içinden geçmek "through a tunnel", en geç saat 5\'te orada olmak ise son sınır bildirdiği için "by five o\'clock" ile ifade edilir.'
          },
          {
            id: 'pr-t3-q9',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'collocations',
            ruleRef: 'pr-m2',
            titleTr: 'Okul Podcast Stüdyosu',
            passageParts: [
              'Everyone in our school radio club is genuinely keen ',
              ' telling quirky science stories that students actually want to listen to. Last week, our sound editor proved she was capable ',
              ' cleaning up background hallway noise in minutes, though she still apologized ',
              ' accidentally cutting out our funniest blooper at the end.'
            ],
            blanks: [
              {
                id: 1,
                options: ['in', 'on', 'at', 'with'],
                correctAnswer: 'on',
                noteTr: '"keen on + V-ing" (bir şeye hevesli/meraklı olmak) sabit eşleşmedir.'
              },
              {
                id: 2,
                options: ['to', 'for', 'of', 'in'],
                correctAnswer: 'of',
                noteTr: '"capable of + V-ing" (yapabilecek kapasitede olmak) her zaman "of" alır.'
              },
              {
                id: 3,
                options: ['about', 'of', 'from', 'for'],
                correctAnswer: 'for',
                noteTr: '"apologize for + V-ing" (bir şey için özür dilemek) daima "for" ile kullanılır.'
              }
            ],
            hint: 'Üç boşlukta da "keen ___", "capable ___" ve "apologize ___" sabit eşleşmelerini hatırla.',
            explanation: 'Sırasıyla "keen on" (hevesli), "capable of" (yapabilecek güçte) ve "apologize for" (özür dilemek) İngilizcenin en sık kullanılan B2 sabit eşleşmeleridir ve hepsinden sonra V-ing gelir.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 8: Gerunds & Infinitives
  // =========================================================================
  {
    topic: GrammarTopic.GerundsInfinitives,
    track: 'patterns',
    order: 8,
    title: 'Gerunds & Infinitives',
    turkishTitle: 'V-ing ve to V1 Fiil Kalıpları',
    subtitle: 'V-ing ve to V1 alan fiiller, anlam değiştiren 6 kritik fiil, yalın mastar ve too/enough',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 18,
    iconName: 'Workflow',
    accentColor: '#2dd4bf',
    grammarCategory: 'gerunds_infinitives',
    summaryPoints: [
      'Bazı fiiller doğrudan V-ing (enjoy, avoid, suggest, mind, finish, admit, can\'t help), bazıları ise to + V1 (decide, afford, manage, refuse, promise, expect) alır.',
      'stop, remember, forget, try, regret ve go on fiilleri arkasından V-ing veya to V1 gelmesine göre cümlenin anlamını tamamen değiştirir.',
      'Tüm edatlardan sonra (without, instead of, good at, look forward to) gelen fiil daima V-ing olur; buradaki "to" mastar eki değil edattır!',
      'make ve let fiilleri nesneden sonra yalın mastar (bare infinitive: V1) alır; too + sıfat + to V1 ve sıfat + enough + to V1 ise yeterlilik bildirir.'
    ],
    keyVocabulary: [
      {
        word: 'can\'t help + V-ing',
        meaningTr: 'kendini ... yapmaktan alamamak',
        partOfSpeech: 'verb phrase',
        example: 'Whenever that retro synth track plays, I can\'t help humming along.'
      },
      {
        word: 'look forward to + V-ing',
        meaningTr: '... yapmayı dört gözle beklemek',
        partOfSpeech: 'phrasal verb',
        example: 'We are looking forward to testing our solar rover at the science expo.'
      },
      {
        word: 'afford + to V1',
        meaningTr: 'maddi gücü yetmek, karşılayabilmek',
        partOfSpeech: 'verb',
        example: 'Can couldn\'t afford to upgrade his graphics card before summer.'
      },
      {
        word: 'manage + to V1',
        meaningTr: 'zor da olsa başarmak',
        partOfSpeech: 'verb',
        example: 'Despite the gusty wind, Ela managed to capture crisp photos of the eclipse.'
      },
      {
        word: 'admit + V-ing',
        meaningTr: 'itiraf etmek, kabul etmek',
        partOfSpeech: 'verb',
        example: 'He admitted skipping the tutorial and getting stuck on level two.'
      },
      {
        word: 'persuade sb + to V1',
        meaningTr: 'birini ... yapmaya ikna etmek',
        partOfSpeech: 'verb pattern',
        example: 'We persuaded our librarian to start a graphic novel corner.'
      },
      {
        word: 'regret + V-ing',
        meaningTr: 'geçmişte yaptığı bir şeyden pişman olmak',
        partOfSpeech: 'verb',
        example: 'I really regret staying up late before our chemistry lab.'
      }
    ],
    modules: [
      {
        id: 'gi-m1',
        kind: 'pattern-grid',
        title: 'V-ing Alanlar, to V1 Alanlar ve Fiil + Nesne + to V1 Grupları',
        subtitle: 'Fiilleri tek tek ezberlemek yerine üç net kalıp kümesinde zihnine yerleştir',
        groups: [
          {
            badge: 'Gerund (V-ing)',
            title: 'Arkasından V-ing İsteyen Fiiller ve Kalıplar',
            logic: 'Zevk, kaçınma, öneri, bitirme ve zihinsel deneyim bildiren birçok fiil gerund (V-ing) ile devam eder.',
            items: [
              {
                pattern: 'enjoy / avoid / mind / finish',
                meaningTr: 'keyif almak / kaçınmak / umursamak / bitirmek',
                example: 'Do you mind turning down the amp while I finish editing?'
              },
              {
                pattern: 'suggest / recommend / admit / deny',
                meaningTr: 'önermek / tavsiye etmek / itiraf etmek / inkâr etmek',
                example: 'Kerem suggested filming the sci-fi short in the school gym.'
              },
              {
                pattern: 'can\'t help / it\'s worth / look forward to',
                meaningTr: 'elinde olmamak / değmek / dört gözle beklemek',
                example: 'I can\'t help smiling when I look forward to camping with friends.'
              }
            ]
          },
          {
            badge: 'Infinitive (to V1)',
            title: 'Arkasından to + V1 İsteyen Fiiller',
            logic: 'Geleceğe dönük plan, karar, söz, çaba veya beklenti ifade eden fiiller genellikle to + V1 alır.',
            items: [
              {
                pattern: 'decide / plan / promise / refuse',
                meaningTr: 'karar vermek / planlamak / söz vermek / reddetmek',
                example: 'She decided to enter the robotics contest and refused to give up.'
              },
              {
                pattern: 'afford / manage / expect / pretend',
                meaningTr: 'gücü yetmek / başarmak / beklemek / ... gibi yapmak',
                example: 'We managed to fix the glitch earlier than we expected to finish.'
              }
            ]
          },
          {
            badge: 'Verb + Object + to V1',
            title: 'Nesne + to V1 Alan Yönlendirme Fiilleri',
            logic: 'Bir başkasına tavsiyede bulunma, izin verme, ikna etme veya hatırlatma yaparken nesne araya girer.',
            items: [
              {
                pattern: 'advise / allow / encourage / persuade + sb + to V1',
                meaningTr: 'tavsiye etmek / izin vermek / teşvik etmek / ikna etmek',
                example: 'Our coding mentor encourages beginners to build tiny playable games.'
              },
              {
                pattern: 'remind / warn / teach / expect + sb + to V1',
                meaningTr: 'hatırlatmak / uyarmak / öğretmek / beklemek',
                example: 'Remind me to pack the extra lens before the sunrise hike.'
              }
            ]
          }
        ]
      },
      {
        id: 'gi-m2',
        kind: 'contrast-table',
        title: 'Anlam Değiştiren 6 Kritik Fiil (V-ing vs to V1)',
        subtitle: 'Bu fiillerin arkasından hangisini seçtiğin cümlenin hikâyesini bambaşka kılar',
        leftHeader: 'Fiil + V-ing (Geçmiş Anı / Bırakma / Deney)',
        rightHeader: 'Fiil + to V1 (Görev / Amaç / Çaba / Yeni Aşama)',
        rows: [
          {
            aspect: 'stop',
            leftText: 'Bir eylemi/alışkanlığı tamamen kesmek, bırakmak',
            leftExample: 'Arda stopped drinking energy drinks before matches.',
            rightText: 'Başka bir şey yapmak AMACIYLA duraklamak',
            rightExample: 'Halfway up the trail, we stopped to drink some water.'
          },
          {
            aspect: 'remember',
            leftText: 'Geçmişte yaşanmış bir anıyı zihninde hatırlamak',
            leftExample: 'I clearly remember charging the drone on my desk.',
            rightText: 'Yapılması gereken bir görevi unutmamak',
            rightExample: 'Please remember to charge the drone before camp.'
          },
          {
            aspect: 'forget',
            leftText: 'Geçmişteki unutulmaz bir anıyı aklından çıkarmak',
            leftExample: 'I\'ll never forget watching the meteor shower from the roof.',
            rightText: 'Yapması gereken bir işi ihmal etmek / unutmak',
            rightExample: 'Oops — I forgot to pack the spare tripod screw!'
          },
          {
            aspect: 'try',
            leftText: 'Çözüm olarak bir yöntemi denemek / test etmek',
            leftExample: 'If the mic buzzes, try switching to another USB port.',
            rightText: 'Zor bir şeyi başarmak için fiziksel/zihinsel çaba harcamak',
            rightExample: 'I tried to lift the heavy bass amplifier, but it wouldn\'t move.'
          },
          {
            aspect: 'regret & go on',
            leftText: 'regret V-ing: geçmişe pişmanlık | go on V-ing: aynı işe devam',
            leftExample: 'I regret staying up late. / He went on talking about rockets.',
            rightText: 'regret to V1: üzgünüm ama... (duyuru) | go on to V1: sonraki aşamaya geçmek',
            rightExample: 'We regret to inform you it\'s raining. / She went on to explain black holes.'
          }
        ],
        takeaway:
          'Altın ipucu: V-ing genellikle eylemin ÖNCEDEN yaşanmış olmasına veya devam eden bir sürece; to V1 ise SONRADAN yapılacak bir görev, amaç veya yeni aşamaya bakar!'
      },
      {
        id: 'gi-m3',
        kind: 'usage-cards',
        title: 'Edat + V-ing, Yalın Mastar (make/let/help) ve too / enough',
        subtitle: 'Sınavlarda ve günlük akıcı konuşmada en çok puan kazandıran 3 yapı',
        cards: [
          {
            heading: 'Tüm Edatlardan Sonra V-ing Gelir!',
            logic:
              'instead of, without, before, after, by, good at, interested in gibi tüm edatlardan sonra fiil daima V-ing alır. Dikkat: "look forward to" ve "be used to" ifadelerindeki "to" bir edattır, bu yüzden V-ing ister!',
            formula: 'Preposition + V-ing  |  look forward to + V-ing',
            signalWords: ['without looking', 'instead of waiting', 'by practicing', 'look forward to seeing', 'be used to waking up'],
            examples: [
              {
                en: 'He solved the 4x4 puzzle without checking any tutorial video.',
                highlight: 'without checking',
                tr: 'Hiçbir eğitim videosuna bakmadan 4x4 küpü çözdü.'
              },
              {
                en: 'We are looking forward to unveiling our game demo on Friday.',
                highlight: 'looking forward to unveiling',
                tr: 'Cuma günü oyun demomuzu sergilemeyi dört gözle bekliyoruz.'
              }
            ]
          },
          {
            heading: 'Yalın Mastar (Bare Infinitive): make / let / help',
            logic:
              'make (zorlamak / sebep olmak) ve let (izin vermek) etken cümlede nesneden sonra asla "to" almaz, doğrudan yalın fiil (V1) alır. help fiili ise hem yalın V1 hem de to V1 kabul eder.',
            formula: 'make / let + nesne + V1 (to YOK!)  |  help + nesne + (to) V1',
            signalWords: ['make someone laugh', 'let someone try', 'help someone build', 'would rather V1', 'had better V1'],
            examples: [
              {
                en: 'Our drama coach never lets students read directly from their scripts during rehearsal.',
                highlight: 'lets students read',
                tr: 'Tiyatro hocamız provalarda öğrencilerin doğrudan metinden okumasına asla izin vermez.'
              },
              {
                en: 'That plot twist in the mystery novel made everyone gasp aloud.',
                highlight: 'made everyone gasp',
                tr: 'Polisiye romandaki o sürpriz dönemeç herkesi şaşkınlıkla nefesini tutmaya zorladı.'
              }
            ]
          },
          {
            heading: 'too ... to ve enough ... to Kalıpları',
            logic:
              '"too" sıfatın/zarfın ÖNÜNE gelir ve olumsuz bir aşırılık ("fazla ... olduğu için yapamaz") bildirir. "enough" ise sıfatın/zarfın ARKASINA (isimlerin ise önüne) gelir ve yeterlilik anlatır.',
            formula: 'too + adj + (for sb) + to V1  |  adj + enough + (for sb) + to V1',
            signalWords: ['too steep to climb', 'compact enough to fit', 'enough time to finish'],
            examples: [
              {
                en: 'The ridge was too icy for us to climb without proper crampons.',
                highlight: 'too icy for us to climb',
                tr: 'Sırt, uygun kramponlar olmadan tırmanmamız için fazla buzulluydu.'
              },
              {
                en: 'This folding drone is light enough to fit inside a coat pocket.',
                highlight: 'light enough to fit',
                tr: 'Bu katlanabilir drone bir mont cebine sığacak kadar hafif.'
              }
            ]
          }
        ]
      },
      {
        id: 'gi-m4',
        kind: 'turkish-traps',
        title: 'Türk Öğrencilerin En Çok Düştüğü 5 V-ing / to V1 Tuzağı',
        subtitle: 'Türkçedeki "-meyi / -meye" ekleri her fiilde "to V1" gibi duyulduğu için oluşan 5 hata',
        traps: [
          {
            wrong: 'Kerem suggested to build a solar oven for the science fair.',
            right: 'Kerem suggested building a solar oven for the science fair.',
            whyTr: '"suggest" ve "recommend" fiilleri asla "to V1" almaz! Arkalarından doğrudan V-ing (veya "that + cümle") gelir.'
          },
          {
            wrong: 'I am looking forward to see your robotics presentation.',
            right: 'I am looking forward to seeing your robotics presentation.',
            whyTr: '"look forward to" kalıbındaki "to" mastar değil edattır; bu yüzden ardından daima V-ing ("seeing") gelir.'
          },
          {
            wrong: 'That comic strip made me to laugh out loud on the bus.',
            right: 'That comic strip made me laugh out loud on the bus.',
            whyTr: 'Etken "make" ve "let" fiillerinden sonra "to" konmaz: "make someone laugh", "let someone join".'
          },
          {
            wrong: 'Instead of to wait for the bus, we walked through the park.',
            right: 'Instead of waiting for the bus, we walked through the park.',
            whyTr: '"instead of" ve "without" edat içerdiği için arkalarından gelen fiil mutlaka V-ing olmak zorundadır.'
          },
          {
            wrong: 'The tent is enough light to carry on a three-day trek.',
            right: 'The tent is light enough to carry on a three-day trek.',
            whyTr: '"enough" isimden önce ("enough water"), ama sıfat ve zarflardan HER ZAMAN sonra gelir ("light enough", "fast enough").'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'gi-qc1',
        prompt: 'Our coach suggested ___ our warm-up drills ten minutes earlier before the track meet.',
        options: ['to start', 'starting', 'start'],
        correctIndex: 1,
        explanationTr: '"suggest" fiili hiçbir zaman "to V1" almaz; her zaman V-ing ile kullanılır ("suggested starting").'
      },
      {
        id: 'gi-qc2',
        prompt: 'Halfway through the forest hike, we stopped ___ some photos of a rare woodpecker.',
        options: ['taking', 'to take', 'take'],
        correctIndex: 1,
        explanationTr: 'Yürüyüşü duraklatıp "fotoğraf çekmek amacıyla" durduğumuz için "stopped to take" doğrudur ("stopped taking" fotoğraf çekmeyi bırakmak olurdu).'
      },
      {
        id: 'gi-qc3',
        prompt: 'Our physics teacher never lets anyone ___ the laser pointer without protective glasses.',
        options: ['to touch', 'touching', 'touch'],
        correctIndex: 2,
        explanationTr: '"let + nesne + V1" kuralı gereği "to" kullanılmaz: "lets anyone touch".'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Gerund ve infinitive alan çekirdek fiiller, edat + V-ing ve make/let kalıbı',
        cefr: 'B1',
        exercises: [
          {
            id: 'gi-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m1',
            prompt: 'To protect our eyesight during evening coding sessions, we avoid ___ at the screen for hours without breaks.',
            options: ['to stare', 'staring', 'stare', 'stared'],
            correctAnswer: 'staring',
            hint: '"avoid" (kaçınmak) fiili arkasından gerund (V-ing) mi, yoksa to + V1 mi ister?',
            explanation: '"avoid" fiili her zaman V-ing alır ("avoid staring"). "enjoy, finish, mind, suggest" gibi aynı gruptaki fiiller de yalnızca gerund ile kullanılır.'
          },
          {
            id: 'gi-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m1',
            prompt: 'Because the high-refresh monitor was quite expensive, Can couldn\'t afford ___ it before his birthday.',
            options: ['buying', 'buy', 'to buy', 'bought'],
            correctAnswer: 'to buy',
            hint: '"afford" (maddi gücü yetmek) fiili hangi mastar yapısıyla tamamlanır?',
            explanation: '"afford" fiili her zaman "afford + to V1" kalıbıyla kullanılır: "couldn\'t afford to buy".',
            vocabSpotlight: {
              word: 'afford + to V1',
              meaningTr: 'maddi gücü yetmek, karşılayabilmek',
              example: 'Our film club could finally afford to buy a directional microphone.'
            }
          },
          {
            id: 'gi-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m1',
            prompt: 'Our filmmaking club president suggested ___ a three-minute sci-fi short inside the empty school gym.',
            options: ['to shoot', 'shoot', 'shooting', 'shot'],
            correctAnswer: 'shooting',
            hint: 'Türkçede "çekmeyi önerdi" desek de "suggest" fiili asla "to V1" almaz!',
            explanation: '"suggest" doğrudan V-ing alır ("suggested shooting"). "suggest to shoot" İngilizcedeki en sık yapılan B1-B2 hatalarından biridir.'
          },
          {
            id: 'gi-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m1',
            prompt: 'Even with a wobbly borrowed tripod, Ela managed ___ crystal-clear footage of the lunar eclipse.',
            options: ['capturing', 'to capture', 'capture', 'captured'],
            correctAnswer: 'to capture',
            hint: 'Zor bir işi başarmak anlamındaki "manage" fiili "to V1" mi, "V-ing" mi alır?',
            explanation: '"manage" (zor da olsa başarmak) her zaman "manage to + V1" kalıbıyla kurulur: "managed to capture". (Eş anlamlısı olan "succeed in" ise V-ing alır!)',
            vocabSpotlight: {
              word: 'manage + to V1',
              meaningTr: 'zor da olsa başarmak',
              example: 'We managed to finish the circuit board ten minutes before judging.'
            }
          },
          {
            id: 'gi-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m3',
            prompt: 'Emre solved the entire speed-cube in under thirty seconds without ___ at any algorithm sheet.',
            options: ['look', 'to look', 'looking', 'looked'],
            correctAnswer: 'looking',
            hint: '"without" bir edattır; İngilizcede tüm edatlardan sonra gelen fiil hangi eki alır?',
            explanation: 'İngilizcede "without, instead of, before, after, by" gibi tüm edatlardan sonra fiil mutlaka V-ing biçiminde kullanılır: "without looking".'
          },
          {
            id: 'gi-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m3',
            prompt: 'That spontaneous improv sketch in drama club made the entire ninth-grade audience ___ out loud.',
            options: ['to laugh', 'laughing', 'laugh', 'laughed'],
            correctAnswer: 'laugh',
            hint: '"make + nesne + ___" kalıbında araya "to" girer mi, yoksa yalın fiil (V1) mi gelir?',
            explanation: 'Etken cümlede "make" ve "let" fiilleri nesneden sonra yalın mastar (bare infinitive) alır: "made the audience laugh".'
          },
          {
            id: 'gi-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m1',
            prompt: 'Would you mind ___ the guitar amplifier down slightly while I record the podcast intro?',
            options: ['to turn', 'turn', 'turning', 'turned'],
            correctAnswer: 'turning',
            hint: 'Kibar rica kalıbı olan "Would you mind ___?" arkasından daima hangi fiil biçimini ister?',
            explanation: '"mind" (sakıncası olmak / umursamak) her zaman gerund (V-ing) alır: "Would you mind turning...?"'
          },
          {
            id: 'gi-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m2',
            questionTr: '"stop" fiilinden sonra gelen "to drink" ile "drinking" arasındaki anlam farkı nedir?',
            pair: {
              a: 'Halfway up the mountain trail, we stopped to drink some spring water.',
              b: 'After talking to his track coach, Arda stopped drinking sugary energy drinks.'
            },
            options: [
              'A yürüyüşe su içmek amacıyla kısa bir ara vermeyi, B ise enerji içeceği içme alışkanlığını tamamen bırakmayı anlatır.',
              'A su içmeyi bıraktıklarını, B ise enerji içeceği içmek için durduğunu anlatır.',
              'İki cümlede de eylem tamamen bırakılmıştır; yalnızca zaman farkı vardır.'
            ],
            correctAnswer: 'A yürüyüşe su içmek amacıyla kısa bir ara vermeyi, B ise enerji içeceği içme alışkanlığını tamamen bırakmayı anlatır.',
            hint: '"stop to V1" = ... yapmak için durmak; "stop V-ing" = ... yapmayı bırakmak!',
            explanation: '"stop + to V1" bir amaç için duraklamayı ("su içmek için durduk"), "stop + V-ing" ise o ana kadar yapılan eylemi ya da alışkanlığı sonlandırmayı ("içmeyi bıraktı") ifade eder.'
          },
          {
            id: 'gi-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m2',
            questionTr: 'Aşağıdaki iki cümleden hangisi geçmişte yapılmış bir anıyı hatırlamaktan bahseder?',
            pair: {
              a: 'Did you remember to charge the drone battery before we left home?',
              b: 'I clearly remember charging the drone battery on my desk last night!'
            },
            options: [
              'Sadece A cümlesi geçmişteki bir anıyı hatırlamaktan bahseder.',
              'Sadece B cümlesi geçmişteki bir anıyı hatırlamaktan bahseder.',
              'Her iki cümle de gelecekte yapılacak bir görevi hatırlatır.'
            ],
            correctAnswer: 'Sadece B cümlesi geçmişteki bir anıyı hatırlamaktan bahseder.',
            hint: 'Görev/sorumluluk için "remember to V1", zihindeki geçmiş anı için "remember V-ing" kullanılır.',
            explanation: 'A cümlesi "evden çıkmadan önce şarj etme görevini unutmadın mı?" diye sorar ("remember to V1"). B cümlesi ise "dün gece masamda şarj ettiğim anı net biçimde gözümde canlanıyor" der ("remember V-ing").'
          }
        ]
      },

      // TIER 2: 4 MCQ + 3 SPOT-ERROR + 2 CONTRAST = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'look forward to + V-ing, try/regret farkı ve too/enough dizilim tuzakları',
        cefr: 'B2',
        exercises: [
          {
            id: 'gi-t2-q1',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m3',
            prompt: 'Everyone on our robotics team is looking forward to ___ our prototype at the regional science expo.',
            options: ['demonstrate', 'demonstrating', 'demonstrated', 'be demonstrate'],
            correctAnswer: 'demonstrating',
            hint: '"look forward to" kalıbındaki "to" mastar eki mi, yoksa bir edat mı?',
            explanation: '"look forward to" ifadesindeki "to" bir edat olduğu için arkasından her zaman isim veya V-ing gelir: "looking forward to demonstrating".',
            vocabSpotlight: {
              word: 'look forward to + V-ing',
              meaningTr: '... yapmayı dört gözle beklemek',
              example: 'I am really looking forward to reading the sequel this weekend.'
            }
          },
          {
            id: 'gi-t2-q2',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m1',
            prompt: 'Whenever that nostalgic anime opening starts playing, I can\'t help ___ along to the melody.',
            options: ['to hum', 'hum', 'humming', 'hummed'],
            correctAnswer: 'humming',
            hint: '"kendini ... yapmaktan alamamak" anlamındaki "can\'t help" kalıbı arkasından ne alır?',
            explanation: '"can\'t help + V-ing" ("can\'t help laughing / humming / wondering") kontrol edemediğimiz refleksleri anlatır ve her zaman V-ing ile kurulur.',
            vocabSpotlight: {
              word: 'can\'t help + V-ing',
              meaningTr: 'kendini ... yapmaktan alamamak',
              example: 'We couldn\'t help cheering when our rover crossed the finish line.'
            }
          },
          {
            id: 'gi-t2-q3',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m2',
            prompt: 'If the school Wi-Fi keeps freezing on your tablet, try ___ airplane mode on and off for five seconds.',
            options: ['to switch', 'switching', 'switch', 'switched'],
            correctAnswer: 'switching',
            hint: 'Burada zor bir fiziksel çaba mı var, yoksa sorunu çözmek için bir yöntem "deneme / test etme" önerisi mi?',
            explanation: 'Bir problemi çözmek için farklı bir yöntemi denemek/test etmek önerilirken "try + V-ing" kullanılır: "try switching airplane mode on and off".'
          },
          {
            id: 'gi-t2-q4',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m3',
            prompt: 'This ultralight folding tent is compact ___ inside the side pocket of a regular hiking backpack.',
            options: ['enough fitting', 'to enough fit', 'enough to fit', 'too enough fit'],
            correctAnswer: 'enough to fit',
            hint: '"enough" sıfattan sonra gelir ve ardından "to + V1" ile bağlanır.',
            explanation: 'Doğru sıfat yeterlilik dizilimi "sıfat + enough + to V1" şeklindedir: "compact enough to fit" (sığacak kadar kompakt).'
          },
          {
            id: 'gi-t2-q5',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m4',
            instructionTr: '"let" fiilinin yalın mastar kuralını bozan bölümü bul ve düzelt.',
            segments: [
              'Our chemistry teacher',
              'never lets',
              'ninth graders',
              'to handle',
              'strong acids without safety goggles.'
            ],
            errorIndex: 3,
            correctionOptions: ['handle', 'handling', 'handled'],
            correctFix: 'handle',
            hint: '"allow someone to do" diyebiliriz ama "let someone ___" kalıbında "to" kullanılır mı?',
            explanation: '"allow" fiili "to V1" alırken, eş anlamlısı olan "let" daima yalın mastar (bare infinitive) ister: "lets ninth graders handle".'
          },
          {
            id: 'gi-t2-q6',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m4',
            instructionTr: 'Edat sonrası fiil kuralını ihlal eden parçayı tespit et.',
            segments: [
              'Instead of',
              'to waste',
              'our sunny Saturday indoors,',
              'we cycled along',
              'the coastal bike trail.'
            ],
            errorIndex: 1,
            correctionOptions: ['wasting', 'waste', 'wasted'],
            correctFix: 'wasting',
            hint: '"Instead of" bir edatla ("of") bitiyor; ardından gelen fiil hangi biçimde olmalı?',
            explanation: '"of" bir edat olduğu için arkasından asla "to V1" gelemez; mutlaka gerund (V-ing) kullanılmalıdır: "Instead of wasting..."'
          },
          {
            id: 'gi-t2-q7',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m4',
            instructionTr: '"suggest" fiiliyle sık yapılan klasik hatayı yakala ve düzelt.',
            segments: [
              'During our club brainstorming,',
              'Kerem suggested',
              'to build',
              'a cardboard planetarium dome',
              'for the astronomy fair.'
            ],
            errorIndex: 2,
            correctionOptions: ['building', 'build', 'built'],
            correctFix: 'building',
            hint: '"suggest" fiilinin arkasından hangi yapı gelir: "to V1" mi, "V-ing" mi?',
            explanation: '"suggest" ve "recommend" fiilleri doğrudan nesne olarak fiil aldıklarında daima V-ing gerektirir: "Kerem suggested building..."'
          },
          {
            id: 'gi-t2-q8',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m2',
            questionTr: 'Aşağıdaki iki cümlede "try" fiilinin taşıdığı anlam farkı nedir?',
            pair: {
              a: 'I tried to lift the heavy bass amplifier by myself, but it wouldn\'t budge.',
              b: 'Why don\'t you try loosening the side bolts before sliding the panel out?'
            },
            options: [
              'A zor bir şeyi yapmak için çaba harcamayı, B ise çözüm olarak yeni bir yöntemi test etmeyi önerir.',
              'A bir yöntemi denemeyi, B ise o işi yapmayı tamamen bırakmayı anlatır.',
              'İki cümlede de "to lift" ve "loosening" birbirinin yerine geçebilir.'
            ],
            correctAnswer: 'A zor bir şeyi yapmak için çaba harcamayı, B ise çözüm olarak yeni bir yöntemi test etmeyi önerir.',
            hint: 'Ağır amfiyi kaldırmak için güç harcamak (çaba) ile vidaları gevşetmeyi denemek (yöntem/deney) farkını karşılaştır.',
            explanation: '"try + to V1" zor bir eylemi başarmaya çalışmayı (effort) vurgular. "try + V-ing" ise bir soruna çözüm bulmak için bir alternatifi denemeyi (experiment) ifade eder.'
          },
          {
            id: 'gi-t2-q9',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m2',
            questionTr: 'Hangi cümle geçmişte yapılan bir hatadan duyulan pişmanlığı anlatır?',
            pair: {
              a: 'I really regret staying up until 2 a.m. playing ranked matches before biology class.',
              b: 'We regret to inform club members that tonight\'s stargazing trip is cancelled due to fog.'
            },
            options: [
              'A cümlesi geçmişteki bir davranıştan pişmanlığı, B cümlesi ise resmi ve nazik bir kötü haber duyurusunu anlatır.',
              'B cümlesi geçmişteki bir pişmanlığı, A cümlesi ise gelecekteki bir planı anlatır.',
              'İki cümle de geçmişe dönük pişmanlık bildirir.'
            ],
            correctAnswer: 'A cümlesi geçmişteki bir davranıştan pişmanlığı, B cümlesi ise resmi ve nazik bir kötü haber duyurusunu anlatır.',
            hint: '"regret + V-ing" ile "regret + to inform/tell/say" arasındaki zaman ve üslup farkını hatırla.',
            explanation: '"regret + V-ing" geçmişte yaptığımız bir şey için pişmanlık duymaktır ("regret staying up"). "regret + to V1" ise yalnızca "inform, tell, announce, say" gibi fiillerle "üzülerek bildiririz ki..." şeklinde resmi duyurularda kullanılır.',
            vocabSpotlight: {
              word: 'regret + V-ing',
              meaningTr: 'geçmişte yaptığı bir şeyden pişman olmak',
              example: 'Do you regret lending your favorite sci-fi trilogy to him?'
            }
          }
        ]
      },

      // TIER 3: 2 MCQ + 2 SPOT-ERROR + 3 TRANSFORM + 2 CONTEXT-CLOZE = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'go on farkı, nesne+to V1, too/enough dönüştürmeleri ve bağlam tamamlama',
        cefr: 'C1',
        exercises: [
          {
            id: 'gi-t3-q1',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m2',
            prompt: 'After explaining how coral reefs form, the marine biologist went on ___ how warming oceans bleach them.',
            options: ['describing', 'to describe', 'describe', 'described'],
            correctAnswer: 'to describe',
            hint: 'Biyolog aynı konuyu tekrar etmeye mi devam etti, yoksa bir sonraki yeni alt konuya mı geçti?',
            explanation: '"go on + V-ing" aynı eylemi kesmeden sürdürmek demektir. "go on + to V1" ise bir konuyu veya aşamayı bitirip bir sonraki aşamaya/konuya geçmeyi anlatır: "went on to describe".'
          },
          {
            id: 'gi-t3-q2',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m1',
            prompt: 'Our coding mentor constantly encourages beginners ___ tiny playable mini-games before attempting huge projects.',
            options: ['building', 'build', 'to build', 'built'],
            correctAnswer: 'to build',
            hint: '"encourage + nesne + ___" kalıbında (advise, persuade, remind gibi) araya hangi mastar gelir?',
            explanation: '"encourage, advise, persuade, warn, allow" fiilleri arkasından bir kişi (nesne) aldığında mutlaka "to + V1" ile devam eder: "encourages beginners to build".',
            vocabSpotlight: {
              word: 'persuade sb + to V1',
              meaningTr: 'birini ... yapmaya ikna etmek',
              example: 'Our mentor persuaded the whole group to enter the national game jam.'
            }
          },
          {
            id: 'gi-t3-q3',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m4',
            instructionTr: '"enough" kelimesinin cümle içindeki yanlış konumunu bul ve düzelt.',
            segments: [
              'The muddy slope',
              'was enough steep',
              'to slow down',
              'even the fastest',
              'trail runners in our camp.'
            ],
            errorIndex: 1,
            correctionOptions: ['was steep enough', 'was too much steep', 'was steeply enough'],
            correctFix: 'was steep enough',
            hint: '"enough" kelimesi sıfatların önüne mi, yoksa her zaman arkasına mı konur?',
            explanation: '"enough" isimlerin önüne ("enough energy"), ancak sıfat ve zarfların her zaman ARKASINA gelir: "was steep enough to slow down".'
          },
          {
            id: 'gi-t3-q4',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m4',
            instructionTr: 'Gizli "edat olan to" tuzağını yakalayıp düzelt.',
            segments: [
              'Our robotics club',
              'is really looking forward',
              'to meet',
              'the exchange students',
              'visiting from Kyoto next week.'
            ],
            errorIndex: 2,
            correctionOptions: ['to meeting', 'meeting', 'for meeting'],
            correctFix: 'to meeting',
            hint: '"look forward to" kalıbındaki "to" bir edat olduğu için arkasından "meet" değil ne gelmeli?',
            explanation: '"look forward to" deyimindeki "to" edattır; bu yüzden arkasından gelen fiil mutlaka -ing almalıdır: "looking forward to meeting".'
          },
          {
            id: 'gi-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m3',
            sourceSentence: 'The mountain ridge was so icy that we couldn\'t climb any higher without crampons.',
            keyword: 'TOO',
            instructionTr: '"so ... that ... couldn\'t" yapısını "TOO ... to" kalıbına dönüştür.',
            targetPrefix: 'The mountain ridge was ',
            targetSuffix: ' any higher without crampons.',
            acceptedAnswers: [
              'too icy for us to climb',
              'too icy to climb'
            ],
            hint: '"too + sıfat + (for us) + to V1" yapısını kullanarak olumsuz aşırılık anlamını kur.',
            explanation: '"so icy that we couldn\'t climb" ifadesi, "too icy for us to climb" (veya genel "too icy to climb") yapısıyla hem daha kısa hem de doğal B2 İngilizcesiyle ifade edilir.'
          },
          {
            id: 'gi-t3-q6',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m1',
            sourceSentence: 'Mert couldn\'t stop laughing when his tabby cat walked across the livestream keyboard.',
            keyword: 'HELP',
            instructionTr: '"HELP" kelimesini uygun gerund kalıbıyla kullanarak cümleyi yeniden yaz.',
            targetPrefix: 'Mert ',
            targetSuffix: ' when his tabby cat walked across the livestream keyboard.',
            acceptedAnswers: [
              'couldn\'t help laughing',
              'could not help laughing'
            ],
            hint: '"kendini gülmekten alamadı" demek için "couldn\'t help + ___" yapısını kur.',
            explanation: '"couldn\'t stop + V-ing" ifadesinin doğal ve yüksek seviye karşılığı "couldn\'t help + V-ing"tir: "Mert couldn\'t help laughing..."'
          },
          {
            id: 'gi-t3-q7',
            type: 'transform',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m2',
            sourceSentence: 'I will always have a vivid memory of watching the Perseid meteor shower from our rooftop.',
            keyword: 'FORGET',
            instructionTr: 'Geçmişteki unutulmaz bir anıyı "FORGET" fiiliyle doğru biçimde yeniden yaz.',
            targetPrefix: 'I will never ',
            targetSuffix: ' the Perseid meteor shower from our rooftop.',
            acceptedAnswers: ['forget watching'],
            hint: 'Geçmişte yaşanan unutulmaz bir anı için "never forget + V-ing" mi, "to V1" mi kullanılır?',
            explanation: '"forget + to V1" bir görevi yapmayı unutmaktır; geçmişte yaşadığımız unutulmaz bir deneyimi asla unutmayacağımızı söylerken "I will never forget + V-ing" ("forget watching") kullanılır.'
          },
          {
            id: 'gi-t3-q8',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m2',
            titleTr: 'Unutulmaz Kısa Film Çekimi',
            passageParts: [
              'When our film club reached the botanical garden at sunrise, we panicked because I had forgotten ',
              ' the tripod mounting screw! Instead of giving up, Deniz suggested we try ',
              ' a stack of hardcover notebooks to keep the camera steady. Two hours later, once the final scene wrapped, we happily stopped ',
              ' with steaming mugs of hot cocoa at the park kiosk.'
            ],
            blanks: [
              {
                id: 1,
                options: ['packing', 'to pack', 'pack'],
                correctAnswer: 'to pack',
                noteTr: 'Yapılması gereken bir görevi ihmal edip unutmak: "forgotten to pack".'
              },
              {
                id: 2,
                options: ['using', 'to use', 'use'],
                correctAnswer: 'using',
                noteTr: 'Sorunu çözmek için yaratıcı bir yöntemi test etmek: "try using".'
              },
              {
                id: 3,
                options: ['celebrating', 'to celebrate', 'celebrate'],
                correctAnswer: 'to celebrate',
                noteTr: 'Kutlama yapmak AMACIYLA duraklamak: "stopped to celebrate".'
              }
            ],
            hint: 'Üç boşluk da anlam değiştiren fiillerden: (1) unutulan görev, (2) çözüm denemesi, (3) bir amaç için durmak.',
            explanation: 'Sırasıyla görev unutma ("forgotten to pack"), alternatif yöntem deneme ("try using") ve bir amaç uğruna durma ("stopped to celebrate") anlam değiştiren fiillerin en net bağlamsal örnekleridir.'
          },
          {
            id: 'gi-t3-q9',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'gerunds_infinitives',
            ruleRef: 'gi-m3',
            titleTr: 'Satranç Turnuvası Kampı',
            passageParts: [
              'Before Saturday\'s inter-school chess tournament, our coach warned us to avoid ',
              ' impulsive moves during the opening five minutes. Every afternoon, she makes us ',
              ' timed endgame puzzles until our instincts sharpen. After a month of drills, even the newest ninth grader feels confident enough ',
              ' at least three tough rounds.'
            ],
            blanks: [
              {
                id: 1,
                options: ['to play', 'playing', 'play'],
                correctAnswer: 'playing',
                noteTr: '"avoid" fiili her zaman gerund (V-ing) alır: "avoid playing".'
              },
              {
                id: 2,
                options: ['to practice', 'practicing', 'practice'],
                correctAnswer: 'practice',
                noteTr: '"make + nesne + V1" kuralı gereği "to" kullanılmaz: "makes us practice".'
              },
              {
                id: 3,
                options: ['winning', 'to win', 'win'],
                correctAnswer: 'to win',
                noteTr: '"sıfat + enough + to V1" kalıbı: "confident enough to win".'
              }
            ],
            hint: 'Sırasıyla "avoid + V-ing", "make sb + V1 (yalın)" ve "adj + enough + to V1" kurallarını uygula.',
            explanation: '"avoid" her zaman gerund ("playing"), "make someone" daima yalın mastar ("practice"), "confident enough" ise "to + V1" ("to win") gerektirir.',
            vocabSpotlight: {
              word: 'admit + V-ing',
              meaningTr: 'itiraf etmek, kabul etmek',
              example: 'Even our top board player admitted rushing his knight move under time pressure.'
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // LESSON 9: Comparatives, Superlatives & Modifiers
  // =========================================================================
  {
    topic: GrammarTopic.Comparatives,
    track: 'patterns',
    order: 9,
    title: 'Comparatives, Superlatives & Modifiers',
    turkishTitle: 'Karşılaştırma ve Derecelendirme',
    subtitle: 'Karşılaştırma kuralları, çift karşılaştırma, güçlendiriciler, so/such ve like/as',
    cefrRange: 'B1 → B2',
    estimatedMinutes: 15,
    iconName: 'SlidersHorizontal',
    accentColor: '#2dd4bf',
    grammarCategory: 'comparatives_superlatives',
    summaryPoints: [
      'Comparative önünde "very" ASLA kullanılmaz; büyük fark için much / far / a lot, küçük fark için slightly / a bit, superlative için ise by far / easily seçilir.',
      'Orantılı değişim "The + comparative..., the + comparative..." (Ne kadar..., o kadar...), kademeli artış ise "faster and faster / more and more + adj" ile kurulur.',
      '"so + sıfat/zarf + that" ile "such + (a/an) + sıfat + isim + that" arasındaki kilit fark, arkasında bir İSİM olup olmamasıdır.',
      '"like" benzerlik ("gibi") bildirirken, "as" gerçek bir görev/işlev ("olarak") belirtir veya arkasından tam bir yan cümle alır.'
    ],
    keyVocabulary: [
      {
        word: 'by far',
        meaningTr: 'açık ara, tartışmasız (superlative önünde)',
        partOfSpeech: 'adverb phrase',
        example: 'This indie puzzle game is by far the cleverest one I have played.'
      },
      {
        word: 'nowhere near as ... as',
        meaningTr: '... kadar olmaktan çok uzak',
        partOfSpeech: 'comparative modifier',
        example: 'The sequel is nowhere near as suspenseful as the original book.'
      },
      {
        word: 'slightly',
        meaningTr: 'hafifçe, birazcık (comparative önünde)',
        partOfSpeech: 'adverb',
        example: 'Today\'s archery target is slightly farther than yesterday\'s.'
      },
      {
        word: 'gripping',
        meaningTr: 'sürükleyici, nefes kesici',
        partOfSpeech: 'adjective',
        example: 'It was such a gripping mystery that I read until midnight.'
      },
      {
        word: 'further',
        meaningTr: 'daha ileri / ek, ilave (bilgi, detay)',
        partOfSpeech: 'adjective / adverb',
        example: 'Ask the club advisor if you need further details about the trek.'
      },
      {
        word: 'agile',
        meaningTr: 'çevik, kıvrak',
        partOfSpeech: 'adjective',
        example: 'The carbon-frame drone proved far more agile through narrow gates.'
      },
      {
        word: 'mesmerizing',
        meaningTr: 'büyüleyici, hipnotize edici',
        partOfSpeech: 'adjective',
        example: 'The deep-sea documentary was so mesmerizing that nobody blinked.'
      }
    ],
    modules: [
      {
        id: 'cm-m1',
        kind: 'formulas',
        title: 'Karşılaştırma, Üstünlük, as ... as ve Çift Karşılaştırma Formülleri',
        subtitle: 'Temel karşılaştırmadan B2-C1 seviyesinde orantılı yapılara kadar tam kalıp seti',
        groups: [
          {
            name: 'Comparative & Superlative',
            badge: 'Temel',
            positive: 'adj-er / more + adj + than  |  the + adj-est / the most + adj',
            negative: 'less + adj + than  |  the least + adj',
            question: 'Which prototype is faster / more reliable than the others?',
            note: 'Düzensizler: good → better → best | bad → worse → worst | far → farther/further → farthest/furthest | little → less → least.'
          },
          {
            name: 'Eşitlik & Eşitsizlik (as ... as)',
            badge: 'Denge',
            positive: '(just / almost / twice) as + adj/adv + as',
            negative: 'not (nearly / quite) as + adj/adv + as  |  nowhere near as + adj + as',
            question: 'Is this folding bike as lightweight as your old mountain bike?',
            note: '"as ... as" arasına her zaman sıfatın veya zarfın YALIN hali (er/more olmadan) konur.'
          },
          {
            name: 'Kademeli & Orantılı Çift Karşılaştırma',
            badge: 'B2-C1',
            positive: 'adj-er and adj-er  |  The + comparative ..., the + comparative ...',
            negative: 'less and less + adj  |  The less ..., the less ...',
            question: 'Did the climbing route get steeper and steeper near the ridge?',
            note: 'Örnek: "The more carefully you code, the fewer bugs you chase later."'
          }
        ]
      },
      {
        id: 'cm-m2',
        kind: 'pattern-grid',
        title: 'Derecelendirme Güçlendiricileri (Intensifiers & Modifiers)',
        subtitle: 'Farkın ne kadar büyük ya da küçük olduğunu tek kelimeyle netleştir',
        groups: [
          {
            badge: 'Büyük Fark (+ Comparative)',
            title: 'Çok Daha Fazla / Çok Daha Az',
            logic: 'Comparative önünde asla "very" kullanılmaz; büyük farkı vurgulamak için bu güçlendiriciler gelir.',
            items: [
              {
                pattern: 'much / far / a lot + comparative',
                meaningTr: 'çok daha ...',
                example: 'Uploading raw video is far faster on the school fiber line.'
              },
              {
                pattern: 'significantly / way + comparative',
                meaningTr: 'belirgin biçimde / kat kat daha ...',
                example: 'The carbon frame makes the glider significantly lighter.'
              }
            ]
          },
          {
            badge: 'Küçük Fark (+ Comparative)',
            title: 'Birazcık / Hafifçe Daha ...',
            logic: 'İki şey neredeyse yakınsa ama ufak bir fark varsa küçük fark belirleyicileri seçilir.',
            items: [
              {
                pattern: 'slightly / a bit / a little + comparative',
                meaningTr: 'biraz / hafifçe daha ...',
                example: 'Today\'s math puzzle was slightly trickier than Monday\'s.'
              },
              {
                pattern: 'no + comparative + than',
                meaningTr: '...den hiç daha ... değil',
                example: 'The shortcut took no longer than the main trail.'
              }
            ]
          },
          {
            badge: 'Superlative & Eşitlik Güçlendiricileri',
            title: 'Açık Ara En İyi & Hiç Yakın Bile Değil',
            logic: 'Superlative yapıları "by far / easily", eşitsizlikleri ise "nowhere near / not nearly" ile güçlendir.',
            items: [
              {
                pattern: 'by far / easily + the + superlative',
                meaningTr: 'açık ara / rahatlıkla en ...',
                example: 'Hollow Knight is by far the most atmospheric indie game I\'ve played.'
              },
              {
                pattern: 'nowhere near as / not nearly as ... as',
                meaningTr: '... kadar olmaktan çok uzak',
                example: 'The movie adaptation is nowhere near as clever as the novel.'
              }
            ]
          }
        ]
      },
      {
        id: 'cm-m3',
        kind: 'contrast-table',
        title: 'En Çok Karıştırılan 5 Derecelendirme & Benzetme Çifti',
        subtitle: 'so/such, like/as, farther/further ve less/fewer farklarını tek bakışta kavra',
        leftHeader: '1. Yapı',
        rightHeader: '2. Yapı',
        rows: [
          {
            aspect: 'so ... that vs such ... that',
            leftText: 'so + sıfat / zarf (+ that) — tek başına sıfat varsa',
            leftExample: 'The plot twist was so clever that nobody guessed it.',
            rightText: 'such + (a/an) + sıfat + İSİM (+ that) — isim öbeği varsa',
            rightExample: 'It was such a clever plot twist that nobody guessed it.'
          },
          {
            aspect: 'so many/much vs such + isim',
            leftText: 'many / much / few / little önünde daima "so" gelir!',
            leftExample: 'The game hid so many secret rooms that we played for weeks.',
            rightText: 'Çoğul veya sayılamayan isimde "such" "a/an" ALMAZ!',
            rightExample: 'We had such clear skies that Saturn\'s rings looked sharp.'
          },
          {
            aspect: 'like vs as (Rol & Benzerlik)',
            leftText: 'like + isim = "... gibi" (benzetme, gerçekte o değil)',
            leftExample: 'Maya swims like a dolphin. (Gerçekte yunus değil!)',
            rightText: 'as + isim = "... olarak" (gerçek görev, rol veya işlev)',
            rightExample: 'Maya volunteers as a junior lifeguard. / Use this hoodie as a pillow.'
          },
          {
            aspect: 'like vs as (+ Yan Cümle)',
            leftText: 'like arkasından isim / zamir alır',
            leftExample: 'Planets like Jupiter and Saturn have dozens of moons.',
            rightText: 'as arkasından ÖZNE + FİİL (tam cümle) alır',
            rightExample: 'Just as our teacher predicted, the crystal grew overnight.'
          },
          {
            aspect: 'farther vs further',
            leftText: 'farther = fiziksel mesafe olarak daha uzak',
            leftExample: 'Our second paper glider flew much farther across the gym.',
            rightText: 'further = hem mesafe hem de "ek / ilave" (detay, bilgi)',
            rightExample: 'Check the club poster for further information about camp.'
          }
        ],
        takeaway:
          'İsim öbeği görüyorsan "such" (ama many/much varsa "so"!), sadece sıfat/zarf görüyorsan "so" seç. Gerçek bir görev/işlev anlatıyorsan "as", yalnızca benzetme yapıyorsan "like" kullan!'
      },
      {
        id: 'cm-m4',
        kind: 'turkish-traps',
        title: 'Türk Öğrencilerin Karşılaştırma ve Derecelendirme Tuzakları',
        subtitle: 'B1\'den B2\'ye geçerken puan kaybettiren en klasik 5 hata',
        traps: [
          {
            wrong: 'Coding on a dual monitor is very faster than using one tiny screen.',
            right: 'Coding on a dual monitor is much faster than using one tiny screen.',
            whyTr: '"very" sadece yalın sıfatla kullanılır ("very fast"). Comparative önünde daima "much, far, a lot" kullanılmalıdır.'
          },
          {
            wrong: 'This second-hand lens is more cheaper than the brand-new model.',
            right: 'This second-hand lens is cheaper than the brand-new model.',
            whyTr: 'Kısa sıfatlarda hem "more" hem "-er" birlikte asla kullanılmaz (çift karşılaştırma hatası).'
          },
          {
            wrong: 'In my opinion, Portal 2 is one of the smartest puzzle game ever made.',
            right: 'In my opinion, Portal 2 is one of the smartest puzzle games ever made.',
            whyTr: '"one of the + superlative + ÇOĞUL isim" kuralını unutma! Birden fazla oyun arasından biri olduğu için "games" çoğul olmalıdır.'
          },
          {
            wrong: 'We had such a terrible weather during our camp near Lake Abant.',
            right: 'We had such terrible weather during our camp near Lake Abant.',
            whyTr: '"weather" sayılamayan bir isimdir; bu yüzden "such a terrible weather" yanlıştır, "a" olmadan "such terrible weather" denir.'
          },
          {
            wrong: 'During the overnight train ride, I used my backpack like a pillow.',
            right: 'During the overnight train ride, I used my backpack as a pillow.',
            whyTr: 'Bir nesneyi başka bir işlevle ("yastık olarak") kullandığımızda "like" değil "as" kullanılır.'
          }
        ]
      }
    ],
    quickChecks: [
      {
        id: 'cm-qc1',
        prompt: 'The new physics simulator runs ___ smoother than the version we used last term.',
        options: ['very', 'far', 'most'],
        correctIndex: 1,
        explanationTr: 'Comparative ("smoother") önünde "very" kullanılmaz; büyük fark için "far / much / a lot" seçilir.'
      },
      {
        id: 'cm-qc2',
        prompt: 'It was ___ intriguing astronomy lecture that half the students stayed after class to ask questions.',
        options: ['so an', 'such an', 'so'],
        correctIndex: 1,
        explanationTr: '"intriguing astronomy lecture" tekil sayılabilir bir isim öbeği olduğu için "such an ... that" kullanılır.'
      },
      {
        id: 'cm-qc3',
        prompt: 'During our camping trip, we used an empty tin mug ___ a makeshift lantern holder.',
        options: ['like', 'as', 'so'],
        correctIndex: 1,
        explanationTr: 'Bir nesnenin belirli bir işlevle ("fener tutucu olarak") kullanılması "as" ile ifade edilir.'
      }
    ],
    quizzes: [
      // TIER 1: 7 MCQ + 2 CONTRAST = 9
      {
        tier: 1,
        title: 'Kademe 1: Temel Kavrama',
        subtitle: 'Güçlendiriciler, as...as eşitliği, kademeli artış ve so/such temelleri',
        cefr: 'B1',
        exercises: [
          {
            id: 'cm-t1-q1',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m2',
            prompt: 'The upgraded school fiber line makes uploading our science podcast ___ faster than last semester.',
            options: ['very', 'much', 'more', 'most'],
            correctAnswer: 'much',
            hint: 'Comparative ("faster") önünde asla "very" veya "more" gelmez; hangi güçlendirici uygundur?',
            explanation: '"faster" zaten comparative olduğu için önüne "more" veya "very" gelemez. Büyük bir farkı vurgulamak için "much / far / a lot faster" kullanılır.'
          },
          {
            id: 'cm-t1-q2',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m1',
            prompt: 'Our cardboard-wing glider stayed in the air almost ___ long as the expensive carbon-fiber model.',
            options: ['so', 'as', 'than', 'like'],
            correctAnswer: 'as',
            hint: 'Olumlu eşitlik karşılaştırmasında ("neredeyse onun kadar uzun") kullanılan ikili kalıbı hatırla.',
            explanation: 'Olumlu eşitlik ve yaklaşık eşitlik cümlelerinde "almost as + sıfat/zarf + as" kalıbı kullanılır: "almost as long as".'
          },
          {
            id: 'cm-t1-q3',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m2',
            prompt: 'Out of all the graphic novels in our library, this time-travel mystery is ___ the most gripping.',
            options: ['by far', 'very', 'much more', 'slightly'],
            correctAnswer: 'by far',
            hint: 'Superlative ("the most gripping") yapısını "açık ara" anlamıyla güçlendiren ifade hangisidir?',
            explanation: 'Superlative önünde açık ara üstünlük bildirmek için "by far" (veya "easily") kullanılır: "by far the most gripping".',
            vocabSpotlight: {
              word: 'by far',
              meaningTr: 'açık ara, tartışmasız (superlative önünde)',
              example: 'That boss level was by far the hardest part of the whole campaign.'
            }
          },
          {
            id: 'cm-t1-q4',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m1',
            prompt: 'With acoustic foam panels on the walls, our band rehearsal room sounds noticeably ___ echoey than before.',
            options: ['least', 'fewer', 'less', 'little'],
            correctAnswer: 'less',
            hint: 'Cümlede "than before" olduğuna göre iki durumu karşılaştıran "daha az" ifadesi hangisidir?',
            explanation: '"than" ile kurulan eksiltme karşılaştırmasında "less + sıfat + than" kullanılır: "less echoey than before". "least" ise superlative içindir.'
          },
          {
            id: 'cm-t1-q5',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m1',
            prompt: 'As our homemade weather balloon climbed into the twilight sky, its blinking LED looked ___.',
            options: ['smaller and smaller', 'more and more small', 'the smallest and smallest', 'small and smaller'],
            correctAnswer: 'smaller and smaller',
            hint: '"giderek daha küçük" anlamındaki kademeli artış tek heceli sıfatta nasıl kurulur?',
            explanation: 'Tek heceli sıfatlarda kademeli değişim "comparative + and + comparative" ile kurulur: "smaller and smaller" (giderek daha küçük).'
          },
          {
            id: 'cm-t1-q6',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            prompt: 'The escape-room cipher was ___ clever that our whole group burst into applause when the chest clicked open.',
            options: ['such', 'so', 'such a', 'too'],
            correctAnswer: 'so',
            hint: 'Boşluktan hemen sonra yalnızca bir sıfat ("clever") var; arkasında tekil bir isim yok!',
            explanation: 'Tek başına bir sıfatı "that" sonuç cümlesine bağlarken daima "so + sıfat + that" kullanılır: "so clever that...".'
          },
          {
            id: 'cm-t1-q7',
            type: 'mcq',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            prompt: 'Our coastal kayaking camp turned out to be ___ unforgettable adventure that we already signed up for next summer.',
            options: ['so', 'so an', 'such', 'such an'],
            correctAnswer: 'such an',
            hint: '"unforgettable adventure" tekil sayılabilir bir isim öbeği; "such" ile birlikte hangi tanımlık gelir?',
            explanation: 'Sayılabilir tekil bir isim öbeğiyle sonuç bildirirken "such + a/an + sıfat + isim + that" kullanılır. "unforgettable" ünlü sesiyle başladığı için "such an unforgettable adventure" doğrudur.'
          },
          {
            id: 'cm-t1-q8',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            questionTr: 'Aşağıdaki iki cümlede "as" ve "like" arasındaki anlam farkı nedir?',
            pair: {
              a: 'Maya volunteers as a junior lifeguard at the community pool every July.',
              b: 'Maya swims like a dolphin whenever she races across the deep lane.'
            },
            options: [
              'A Maya\'nın gerçek görev/rolünü ("cankurtaran olarak"), B ise bir benzetmeyi ("yunus gibi") anlatır.',
              'A bir benzetmeyi, B ise Maya\'nın gerçek mesleğini anlatır.',
              'Her iki cümlede de "like" ve "as" hiçbir anlam farkı olmadan yer değiştirebilir.'
            ],
            correctAnswer: 'A Maya\'nın gerçek görev/rolünü ("cankurtaran olarak"), B ise bir benzetmeyi ("yunus gibi") anlatır.',
            hint: 'Maya gerçekten gönüllü cankurtaran mı, yoksa gerçekten bir yunus mu?',
            explanation: '"as" gerçek bir rol, görev veya işlevi ("as a junior lifeguard") ifade eder. "like" ise yalnızca benzerlik/benzetme ("like a dolphin") kurar.'
          },
          {
            id: 'cm-t1-q9',
            type: 'contrast',
            tier: 1,
            cefr: 'B1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m2',
            questionTr: 'A ve B cümlelerindeki "slightly" ve "far" sözcükleri iki çalışma kâğıdı arasındaki farkı nasıl değiştirir?',
            pair: {
              a: 'Today\'s physics problem set is slightly trickier than yesterday\'s warm-up.',
              b: 'Today\'s physics problem set is far trickier than yesterday\'s warm-up.'
            },
            options: [
              'A zorluk farkının çok küçük olduğunu, B ise bugünkü soruların dünkinden çok daha zor olduğunu vurgular.',
              'A bugünkü soruların daha kolay olduğunu, B ise ikisinin eşit zorlukta olduğunu anlatır.',
              'A yalnızca sayısal derslerde, B ise yalnızca sözel derslerde kullanılır.'
            ],
            correctAnswer: 'A zorluk farkının çok küçük olduğunu, B ise bugünkü soruların dünkinden çok daha zor olduğunu vurgular.',
            hint: '"slightly / a bit" küçük fark, "far / much / a lot" ise büyük fark güçlendiricisidir.',
            explanation: '"slightly" ("birazcık / hafifçe") ufak bir fark bildirirken, "far" ("kat kat / çok daha") iki şey arasında büyük bir uçurum olduğunu vurgular.',
            vocabSpotlight: {
              word: 'slightly',
              meaningTr: 'hafifçe, birazcık (comparative önünde)',
              example: 'The northern trail is slightly steeper, yet it offers a better view.'
            }
          }
        ]
      },

      // TIER 2: 4 MCQ + 3 SPOT-ERROR + 2 CONTRAST = 9
      {
        tier: 2,
        title: 'Kademe 2: Tuzaklar & Karşılaştırma',
        subtitle: 'Orantılı karşılaştırma, nowhere near as, further ve klasik karşılaştırma hataları',
        cefr: 'B2',
        exercises: [
          {
            id: 'cm-t2-q1',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m1',
            prompt: 'The closer our school basketball team got to the final buzzer, ___ the cheering in the bleachers became.',
            options: ['louder', 'the louder', 'the loudest', 'more loud'],
            correctAnswer: 'the louder',
            hint: '"The + comparative..., ___" orantılı karşılaştırma kalıbının ikinci yarısı mutlaka nasıl başlar?',
            explanation: 'Orantılı sebep-sonuç yapısında her iki yarım da "the + comparative" ile başlar: "The closer..., the louder..." ("Ne kadar yaklaştıysa, o kadar yükseldi").'
          },
          {
            id: 'cm-t2-q2',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m2',
            prompt: 'Although the sequel looks flashy, its story is ___ compelling as the original sci-fi novel.',
            options: ['nowhere near as', 'by far as', 'slightly as', 'far more as'],
            correctAnswer: 'nowhere near as',
            hint: 'Eşitsizliği güçlü biçimde ("... kadar olmaktan çok uzak") vurgulayan "___ + adj + as" kalıbı hangisidir?',
            explanation: '"nowhere near as + sıfat + as" (ve "not nearly as... as") bir şeyin diğeriyle kıyaslanamayacak kadar geride kaldığını vurgular.',
            vocabSpotlight: {
              word: 'nowhere near as ... as',
              meaningTr: '... kadar olmaktan çok uzak',
              example: 'My first sketch was nowhere near as detailed as my final painting.'
            }
          },
          {
            id: 'cm-t2-q3',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            prompt: 'If anyone needs ___ details about the weekend telescope camp, check the biology corridor noticeboard.',
            options: ['farther', 'further', 'farthest', 'most far'],
            correctAnswer: 'further',
            hint: 'Fiziksel mesafe değil, "ek / ilave bilgi" anlamı arıyoruz; "farther" mı yoksa "further" mı?',
            explanation: 'Fiziksel uzaklık için hem "farther" hem "further" kullanılabilir; ancak "ek, ilave" (further details / further research / further questions) anlamında yalnızca "further" doğrudur.',
            vocabSpotlight: {
              word: 'further',
              meaningTr: 'ek, ilave / daha ileri',
              example: 'Let us run one more test before jumping to further conclusions.'
            }
          },
          {
            id: 'cm-t2-q4',
            type: 'mcq',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            prompt: 'We enjoyed ___ crystal-clear skies at the mountain observatory that Saturn\'s rings looked razor-sharp.',
            options: ['so', 'such', 'such a', 'very'],
            correctAnswer: 'such',
            hint: '"crystal-clear skies" çoğul bir isim öbeği! "such" yanına çoğul isimle "a/an" alır mı?',
            explanation: 'Çoğul isimlerle ("crystal-clear skies") ve sayılamayan isimlerle "such" kullanılır ama araya "a/an" konmaz: "such crystal-clear skies that..."'
          },
          {
            id: 'cm-t2-q5',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m4',
            instructionTr: 'Comparative önünde yanlış güçlendirici kullanan parçayı bul ve düzelt.',
            segments: [
              'Testing our drone code',
              'in a virtual simulator',
              'is very easier',
              'than repairing',
              'a crashed carbon frame.'
            ],
            errorIndex: 2,
            correctionOptions: ['is much easier', 'is more easier', 'is very easyer'],
            correctFix: 'is much easier',
            hint: '"very" sadece yalın sıfatla ("very easy") kullanılır; "easier" önüne ne getirmelisin?',
            explanation: 'Comparative sıfatların önünde "very" kullanmak en yaygın Türk öğrenci tuzaklarından biridir. Büyük fark için "is much easier" (veya "far easier") doğrudur.'
          },
          {
            id: 'cm-t2-q6',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m4',
            instructionTr: '"one of the + superlative" kalıbındaki sayı uyumsuzluğunu tespit et.',
            segments: [
              'Among everyone in',
              'our gaming club,',
              'Hollow Knight is considered',
              'one of the best indie game',
              'ever crafted.'
            ],
            errorIndex: 3,
            correctionOptions: ['one of the best indie games', 'one of best indie game', 'one of the better indie games'],
            correctFix: 'one of the best indie games',
            hint: '"en iyi bağımsız oyunlardan biri" dediğimizde "oyunlar" tekil mi olmalı, çoğul mu?',
            explanation: '"one of the + superlative + ÇOĞUL isim" kalıbında birden fazla öğeden biri seçildiği için isim her zaman çoğul olur: "one of the best indie games".'
          },
          {
            id: 'cm-t2-q7',
            type: 'spot-error',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m4',
            instructionTr: '"like" ve "as" ayrımını bozan hatalı bölümü bulup düzelt.',
            segments: [
              'During our overnight',
              'train ride to Kars,',
              'I folded my fleece hoodie',
              'and used it',
              'like a pillow.'
            ],
            errorIndex: 4,
            correctionOptions: ['as a pillow.', 'so a pillow.', 'than a pillow.'],
            correctFix: 'as a pillow.',
            hint: 'Kazağı "yastık işleviyle / yastık olarak" kullandık; bu anlamda "like" mı, "as" mı gerekir?',
            explanation: 'Bir nesneyi belirli bir işlev veya görevle kullanmak "use something AS something" kalıbıyla kurulur ("used it as a pillow").'
          },
          {
            id: 'cm-t2-q8',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            questionTr: 'Aşağıdaki iki cümle aynı anlamı verirken neden biri "so", diğeri "such a" kullanmıştır?',
            pair: {
              a: 'The deep-sea documentary was so mesmerizing that nobody glanced at their phones.',
              b: 'It was such a mesmerizing documentary that nobody glanced at their phones.'
            },
            options: [
              'A\'da "so" yalnızca tek başına bir sıfatı (mesmerizing), B\'de ise "such a" tekil bir isim öbeğini (mesmerizing documentary) niteler.',
              'A daha zayıf bir duyguyu, B ise çok daha güçlü bir abartıyı ifade eder.',
              'A yalnızca geçmiş zamanda, B ise yalnızca geniş zamanda kullanılır.'
            ],
            correctAnswer: 'A\'da "so" yalnızca tek başına bir sıfatı (mesmerizing), B\'de ise "such a" tekil bir isim öbeğini (mesmerizing documentary) niteler.',
            hint: '"so" ve "such a" sözcüklerinin hemen arkasındaki sözcük türlerini (sıfat vs sıfat+isim) karşılaştır.',
            explanation: 'Anlam ve vurgu gücü aynıdır; fark tamamen dilbilgisel yapıdadır: "so + sıfat" ("so mesmerizing") karşısında "such + a/an + sıfat + tekil isim" ("such a mesmerizing documentary").',
            vocabSpotlight: {
              word: 'mesmerizing',
              meaningTr: 'büyüleyici, hipnotize edici',
              example: 'The northern lights put on a mesmerizing green show over the fjord.'
            }
          },
          {
            id: 'cm-t2-q9',
            type: 'contrast',
            tier: 2,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            questionTr: 'A ve B cümlelerindeki "farther" ve "further" kullanımları arasında hangi nüans vardır?',
            pair: {
              a: 'Our second balsa-wood glider flew much farther down the school track than the first.',
              b: 'Let\'s wait before drawing conclusions until we collect further readings from the altitude sensor.'
            },
            options: [
              'A fiziksel mesafeyi ölçer, B ise soyut olarak "ek / ilave" anlamı taşır ve bu anlamda "farther" kullanılmaz.',
              'A soyut bir ek bilgiyi, B ise metreyle ölçülen bir uzaklığı anlatır.',
              'B cümlesinde "farther" kullanmak "further" kullanmaktan daha doğrudur.'
            ],
            correctAnswer: 'A fiziksel mesafeyi ölçer, B ise soyut olarak "ek / ilave" anlamı taşır ve bu anlamda "farther" kullanılmaz.',
            hint: 'Pist boyunca ölçülebilen mesafe ile "ilave sensör verileri" arasındaki farka bak.',
            explanation: 'Fiziksel uzaklıkta "farther" (veya "further") kullanılabilir, fakat "ilave / daha fazla" (further readings, further info, further notice) anlamında yalnızca "further" kullanılır.'
          }
        ]
      },

      // TIER 3: 2 MCQ + 2 SPOT-ERROR + 3 TRANSFORM + 2 CONTEXT-CLOZE = 9
      {
        tier: 3,
        title: 'Kademe 3: Bağlam & Üretim',
        subtitle: 'so many/such ayrımı, as + yan cümle, dönüşüm pratiği ve bağlam tamamlama',
        cefr: 'C1',
        exercises: [
          {
            id: 'cm-t3-q1',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            prompt: 'The pixel-art RPG packed ___ hidden side quests into its tiny island map that fans are still uncovering secrets years later.',
            options: ['such many', 'so many', 'so much', 'such a lot'],
            correctAnswer: 'so many',
            hint: 'Arkasında isim ("side quests") olsa bile "many, much, few, little" kelimelerinin önünde "such" değil ne gelir?',
            explanation: 'Önemli kural: İsim öbeği normalde "such" ister, ancak arada "many, much, few, little" miktar sözcükleri varsa daima "so" kullanılır: "so many hidden side quests that..."'
          },
          {
            id: 'cm-t3-q2',
            type: 'mcq',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            prompt: 'Just ___ our chemistry teacher had predicted, the copper sulfate solution shifted to a vivid cobalt blue.',
            options: ['like', 'as', 'so', 'than'],
            correctAnswer: 'as',
            hint: 'Boşluktan sonra "our chemistry teacher had predicted" şeklinde tam bir özne + yüklem cümleciği geliyor.',
            explanation: 'Standart ve akademik İngilizcede arkasından özne + fiil içeren bir yan cümle ("our chemistry teacher had predicted") geldiğinde "like" yerine "as" kullanılır: "Just as ... had predicted".'
          },
          {
            id: 'cm-t3-q3',
            type: 'spot-error',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m4',
            instructionTr: 'Sayılamayan isimle kurulan "such" kalıbındaki gizli hatayı yakala.',
            segments: [
              'Our trekking club',
              'ran into',
              'such a terrible weather',
              'on the mountain pass',
              'that we turned back early.'
            ],
            errorIndex: 2,
            correctionOptions: ['such terrible weather', 'so terrible weather', 'such terribly weather'],
            correctFix: 'such terrible weather',
            hint: '"weather" İngilizcede sayılabilir mi, yoksa sayılamayan bir isim mi? Başına "a" alabilir mi?',
            explanation: '"weather" sayılamayan bir isimdir; bu yüzden "such a terrible weather" yanlıştır. Sayılamayan ve çoğul isimlerle "such" tek başına kullanılır: "such terrible weather".'
          },
          {
            id: 'cm-t3-q4',
            type: 'spot-error',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m1',
            instructionTr: 'Orantılı çift karşılaştırma yapısındaki bozuk ikinci yarıyı düzelt.',
            segments: [
              'The more patiently',
              'you sand',
              'the wooden guitar body,',
              'smoothly the gloss coat',
              'will settle onto it.'
            ],
            errorIndex: 3,
            correctionOptions: ['the more smoothly the gloss coat', 'more smoothly the gloss coat', 'the most smoothly the gloss coat'],
            correctFix: 'the more smoothly the gloss coat',
            hint: '"The more patiently..., ___" yapısında ikinci cümlecik de mutlaka "the + comparative" ile başlamalıdır.',
            explanation: 'Orantılı karşılaştırmada iki taraf simetrik olmalıdır: "The more patiently you sand..., the more smoothly the gloss coat will settle..." (hem "the" hem comparative zarf zorunludur).'
          },
          {
            id: 'cm-t3-q5',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m1',
            sourceSentence: 'If you practice guitar chord transitions more often, your rhythm becomes much steadier.',
            keyword: 'MORE',
            instructionTr: 'Cümleyi "The more ..., the ..." orantılı karşılaştırma kalıbıyla yeniden yaz.',
            targetPrefix: '',
            targetSuffix: ' your rhythm becomes.',
            acceptedAnswers: [
              'The more often you practice guitar chord transitions, the steadier',
              'The more you practice guitar chord transitions, the steadier'
            ],
            hint: 'İki tarafı da "The + comparative" ile kur ve virgülle ayır.',
            explanation: '"If you ... more often" şart cümlesi, "The more often you practice guitar chord transitions, the steadier your rhythm becomes." şeklinde daha akıcı ve etkili bir B2-C1 yapısına dönüşür.'
          },
          {
            id: 'cm-t3-q6',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m2',
            sourceSentence: 'The new wooden skate ramp isn\'t even close to being as steep as the concrete one downtown.',
            keyword: 'NOWHERE',
            instructionTr: '"NOWHERE" anahtar kelimesiyle güçlü eşitsizlik karşılaştırmasını kur.',
            targetPrefix: 'The new wooden skate ramp is ',
            targetSuffix: ' the concrete one downtown.',
            acceptedAnswers: ['nowhere near as steep as'],
            hint: '"yakınından bile geçmiyor" anlamındaki "nowhere near as + sıfat + as" kalıbını yerleştir.',
            explanation: '"isn\'t even close to being as steep as" ifadesinin en doğal ve etkili B2-C1 karşılığı "is nowhere near as steep as" kalıbıdır.'
          },
          {
            id: 'cm-t3-q7',
            type: 'transform',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            sourceSentence: 'The sci-fi trilogy was so gripping that I read all three books over spring break.',
            keyword: 'SUCH',
            instructionTr: '"so + sıfat + that" cümlesini "SUCH" kullanarak tekil isim öbeği yapısına dönüştür.',
            targetPrefix: 'It was ',
            targetSuffix: ' I read all three books over spring break.',
            acceptedAnswers: ['such a gripping sci-fi trilogy that'],
            hint: '"trilogy" tekil sayılabilir bir isim olduğuna göre "such + a + sıfat + isim + that" dizilimini kur.',
            explanation: '"The sci-fi trilogy was so gripping that..." cümlesi isim öbeğiyle yeniden yazıldığında "It was such a gripping sci-fi trilogy that..." olur.',
            vocabSpotlight: {
              word: 'gripping',
              meaningTr: 'sürükleyici, nefes kesici',
              example: 'The detective story had such a gripping climax that I couldn\'t put it down.'
            }
          },
          {
            id: 'cm-t3-q8',
            type: 'context-cloze',
            tier: 3,
            cefr: 'B2',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m2',
            titleTr: 'Okullar Arası Drone Yarışı',
            passageParts: [
              'At this year\'s indoor drone competition, the lightweight carbon quadcopters flew ',
              ' faster than the bulky models we had seen two years ago. Our school\'s custom blue drone proved to be ',
              ' the most agile flyer in the gym, banking through glowing neon gates ',
              ' a tiny peregrine falcon.'
            ],
            blanks: [
              {
                id: 1,
                options: ['very', 'far', 'most', 'by far'],
                correctAnswer: 'far',
                noteTr: 'Comparative ("faster") önünde büyük fark vurgusu için "far / much" kullanılır.'
              },
              {
                id: 2,
                options: ['very', 'much', 'by far', 'slightly'],
                correctAnswer: 'by far',
                noteTr: 'Superlative ("the most agile") önünde açık ara fark için "by far" seçilir.'
              },
              {
                id: 3,
                options: ['as', 'like', 'so', 'than'],
                correctAnswer: 'like',
                noteTr: 'Drone gerçekte şahin değildir; benzetme ("bir şahin gibi") için "like" kullanılır.'
              }
            ],
            hint: 'Sırasıyla comparative güçlendiricisi, superlative güçlendiricisi ve benzetme ("gibi") edatını seç.',
            explanation: 'Comparative "faster" önünde "far", superlative "the most agile" önünde "by far" kullanılır; drone\'u hızından dolayı küçük bir doğana benzettiğimiz için de "like a tiny peregrine falcon" doğrudur.',
            vocabSpotlight: {
              word: 'agile',
              meaningTr: 'çevik, kıvrak',
              example: 'Regular balance drills helped the goalkeeper become noticeably more agile.'
            }
          },
          {
            id: 'cm-t3-q9',
            type: 'context-cloze',
            tier: 3,
            cefr: 'C1',
            grammarCategory: 'comparatives_superlatives',
            ruleRef: 'cm-m3',
            titleTr: 'Kış Doğa Gözlem Kampı',
            passageParts: [
              '',
              ' we climbed along the snowy pine ridge, the crisper the mountain air became. Once we reached the lookout deck, we enjoyed ',
              ' astonishing visibility that we could count four snow-capped peaks on the horizon. Later that night, we wrapped warm water bottles in wool socks and used them ',
              ' cozy foot warmers inside our sleeping bags.'
            ],
            blanks: [
              {
                id: 1,
                options: ['Higher', 'The higher', 'The highest', 'More high'],
                correctAnswer: 'The higher',
                noteTr: 'İkinci yarıdaki "the crisper..." ile simetrik "The + comparative" yapısı gerekir.'
              },
              {
                id: 2,
                options: ['so', 'such', 'such an', 'very'],
                correctAnswer: 'such',
                noteTr: '"visibility" sayılamayan bir isim olduğu için "such a/an" değil yalın "such" kullanılır.'
              },
              {
                id: 3,
                options: ['like', 'as', 'so', 'than'],
                correctAnswer: 'as',
                noteTr: 'Su şişelerini "ayak ısıtıcısı olarak" (işlev) kullandığımız için "as" doğrudur.'
              }
            ],
            hint: 'Sırasıyla "The + comparative..., the + comparative...", sayılamayan isimle "such" ve işlev bildiren "use ... as" kurallarını uygula.',
            explanation: 'Orantılı karşılaştırmada "The higher..., the crisper...", sayılamayan "visibility" önünde tanımlıksız "such astonishing visibility", bir nesneyi belirli bir işlevle kullanırken ise "used them as..." kuralı işler.'
          }
        ]
      }
    ]
  }
];
