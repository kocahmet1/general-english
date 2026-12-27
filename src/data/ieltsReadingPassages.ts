import { ReadingPassage } from '../types';

// IELTS Academic-style passages with the exam's task types. Pitched at roughly
// band 5.5–6.5: shorter than a real exam passage (~650 words instead of ~850),
// with clear paraphrases, so a band 4.5–5 student can build up to the real thing.
// Every `evidence` string must appear word for word in its passage (see tests/reading-content.test.mjs).

const paragraphLetters = (count: number) =>
  Array.from({ length: count }, (_, i) => {
    const letter = String.fromCharCode(65 + i);
    return { letter, text: `Paragraph ${letter}` };
  });

const TFNG_INSTRUCTIONS =
  'Do the following statements agree with the information given in the passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.';

const TFNG_TIP =
  'TRUE: metin aynı bilgiyi başka kelimelerle veriyor. FALSE: metin bunun tersini söylüyor. NOT GIVEN: metin bu konuda hiçbir şey söylemiyor. Kendi genel bilginizi kullanmayın, sadece metne bakın. Bu sorular metindeki sırayı takip eder.';

export const ieltsReadingPassages: ReadingPassage[] = [
  {
    id: 'ielts_1',
    title: 'From Glass Jar to Tin Can',
    topic: 'History & Technology',
    difficulty: 'Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 629,
    estimatedTime: 20,
    passage: `Today, canned food is so ordinary that most people never think about it. A tin of beans or tomatoes can sit in a kitchen cupboard for months, and nobody wonders how it stays safe to eat. Yet for most of human history, keeping food for a long time was a serious problem. People dried, salted or smoked meat and fish, but these methods changed the taste of the food and did not work for everything. Soldiers and sailors suffered most, because they often spent months far away from any fresh food.

At the end of the eighteenth century, the French government decided to look for a solution. It offered a prize of 12,000 francs to anyone who could find a better way to keep food fresh for its army. A Paris confectioner, or sweet-maker, called Nicolas Appert took up the challenge and spent more than ten years experimenting. His method was simple: he put food into thick glass bottles, closed them tightly with cork and wax, and then heated the bottles in boiling water. Food prepared in this way stayed fresh for months. In 1810, Appert finally received the prize, but only on one condition: he had to make his method public. In the same year, he published a book that explained every step in detail.

Interestingly, Appert never knew why his method worked. He believed that air was the cause of the problem, so he tried to keep it out of his bottles. The real reason was not discovered until about fifty years later. In the 1860s, the French scientist Louis Pasteur showed that food goes bad because of tiny living organisms called microbes. Heat kills these microbes, and a tightly sealed container stops new ones from getting in. In other words, Appert had found the right answer without understanding the science behind it.

Glass bottles had one big disadvantage: they broke easily, especially when they were carried by soldiers or packed on ships. In Britain, a merchant called Peter Durand took out a patent in 1810 – a legal document that protected his idea – for keeping food in containers made of tin-coated iron as well as glass. Durand did not make any cans himself. Instead, he sold his patent to two businessmen, Bryan Donkin and John Hall, who opened a canning factory in London around 1813. Their cans were soon being supplied to the British Royal Navy, and they were also taken on long journeys of exploration to the Arctic.

Early cans were very different from the ones we buy today. They were made by hand, and a skilled worker could produce only about sixty cans a day. They were also thick and heavy; some early cans actually weighed more than the food inside them. Strangely, for many years nobody invented a special tool to open them. The instructions on one early can told people to 'cut round on the top near to the outer edge with a chisel and hammer', and soldiers often used knives, bayonets or even rocks. The first can openers did not appear until the 1850s, more than forty years after the can itself, and the familiar design with a turning wheel was only developed in 1870.

During the nineteenth and twentieth centuries, machines replaced hand work, and cans became lighter, cheaper and much easier to open. Canned food helped to feed armies in wartime, and it allowed families in cities to eat fruit, vegetables and fish from distant places at any time of year. Today, billions of cans are produced around the world every year. Although many people now prefer fresh or frozen food, the basic idea behind every can – heat the food and seal it from the air – is still the one that Nicolas Appert discovered more than two hundred years ago.`,
    questionGroups: [
      {
        id: 'headings',
        instructions:
          'The passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings below. There are more headings than paragraphs, so you will not use them all.',
        tip: 'Önce paragrafın ilk ve son cümlelerini okuyup ana fikrini bulun. Sadece aynı kelimeyi gördüğünüz için başlık seçmeyin: çeldirici başlıklar genelde metindeki kelimeleri kullanır ama paragrafın asıl konusunu anlatmaz.',
        optionsTitle: 'List of Headings',
        example: { prompt: 'Paragraph A', answer: 'iii' },
        options: [
          { letter: 'i', text: 'A scientist who disagreed with Appert' },
          { letter: 'ii', text: 'A reward for solving a problem' },
          { letter: 'iii', text: 'An old problem with no good solution' },
          { letter: 'iv', text: 'Slow to make and hard to open' },
          { letter: 'v', text: 'The science is explained at last' },
          { letter: 'vi', text: 'A stronger container and a new business' },
          { letter: 'vii', text: 'The health risks of early canned food' },
          { letter: 'viii', text: 'A simple idea that is still used today' }
        ]
      },
      {
        id: 'tfng',
        instructions: TFNG_INSTRUCTIONS,
        tip: TFNG_TIP
      },
      {
        id: 'sentences',
        instructions:
          'Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
        tip: 'Kelimeleri metinden aynen alın ve yazımına dikkat edin. Kelime sınırını aşan cevap, doğru kelimeleri içerse bile yanlış sayılır. Yazdığınız kelimenin cümleye dilbilgisi olarak da uyduğunu kontrol edin.',
        maxWords: 2,
        allowNumber: true
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'headings',
        questionText: 'Paragraph B',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'ii',
        evidence: 'It offered a prize of 12,000 francs to anyone who could find a better way to keep food fresh for its army.',
        explanation: 'Paragraph B is about the French government\'s prize and how Appert won it. "Prize" = "reward", and finding a better way to keep food fresh = "solving a problem".'
      },
      {
        id: 2,
        groupId: 'headings',
        questionText: 'Paragraph C',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'v',
        evidence: 'The real reason was not discovered until about fifty years later.',
        explanation: 'Paragraph C explains that Pasteur discovered why Appert\'s method worked, about fifty years later. Heading i is a trap: Pasteur does not disagree with Appert, he explains his success.'
      },
      {
        id: 3,
        groupId: 'headings',
        questionText: 'Paragraph D',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'vi',
        evidence: 'for keeping food in containers made of tin-coated iron as well as glass',
        explanation: 'Paragraph D describes metal containers that did not break like glass (a stronger container) and the factory opened by Donkin and Hall (a new business).'
      },
      {
        id: 4,
        groupId: 'headings',
        questionText: 'Paragraph E',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'iv',
        evidence: 'a skilled worker could produce only about sixty cans a day',
        explanation: 'Paragraph E says early cans were made slowly by hand (only about sixty a day) and that people had no proper tool to open them. Heading vii is a trap: the paragraph never mentions health.'
      },
      {
        id: 5,
        groupId: 'headings',
        questionText: 'Paragraph F',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'viii',
        evidence: 'is still the one that Nicolas Appert discovered more than two hundred years ago',
        explanation: 'The last sentence of paragraph F says the basic idea behind every can is still Appert\'s idea from more than two hundred years ago.'
      },
      {
        id: 6,
        groupId: 'tfng',
        questionText: 'The French government wanted a better way of preserving food for its soldiers.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'to anyone who could find a better way to keep food fresh for its army',
        explanation: 'TRUE. Paragraph B says the prize was for "a better way to keep food fresh for its army". "Keep food fresh" = "preserving food", and "army" = "soldiers".'
      },
      {
        id: 7,
        groupId: 'tfng',
        questionText: 'Appert was allowed to keep the details of his method secret.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'he had to make his method public',
        explanation: 'FALSE. Appert received the prize only on condition that "he had to make his method public". Public is the opposite of secret, so the passage contradicts the statement.'
      },
      {
        id: 8,
        groupId: 'tfng',
        questionText: 'Pasteur read Appert\'s book before he started his own research.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'the French scientist Louis Pasteur showed that food goes bad because of tiny living organisms called microbes',
        explanation: 'NOT GIVEN. The passage mentions Appert\'s book (paragraph B) and Pasteur\'s discovery (paragraph C), but it never says whether Pasteur read the book. Both names appear, but this connection is not there.'
      },
      {
        id: 9,
        groupId: 'tfng',
        questionText: 'Peter Durand produced the first cans in Britain himself.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'Durand did not make any cans himself.',
        explanation: 'FALSE. Paragraph D says "Durand did not make any cans himself". He sold his patent to Donkin and Hall, who opened the factory.'
      },
      {
        id: 10,
        groupId: 'tfng',
        questionText: 'Donkin and Hall\'s factory employed more than a hundred workers.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'who opened a canning factory in London around 1813',
        explanation: 'NOT GIVEN. The passage says when and where the factory opened, but not how many people worked there. Paragraph E mentions what one worker could produce, but that is not information about the size of this factory.'
      },
      {
        id: 11,
        groupId: 'sentences',
        questionText: 'Before canning, meat and fish were often dried, salted or ________.',
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'smoked',
        evidence: 'People dried, salted or smoked meat and fish',
        explanation: 'Paragraph A: "People dried, salted or smoked meat and fish". The sentence needs a past participle like "dried" and "salted", so the answer is "smoked".'
      },
      {
        id: 12,
        groupId: 'sentences',
        questionText: 'Appert closed his bottles tightly with cork and ________ before heating them.',
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'wax',
        evidence: 'closed them tightly with cork and wax',
        explanation: 'Paragraph B: he "closed them tightly with cork and wax, and then heated the bottles in boiling water".'
      },
      {
        id: 13,
        groupId: 'sentences',
        questionText: 'Pasteur showed that food goes bad because of ________.',
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'microbes',
        acceptedAnswers: ['living organisms'],
        evidence: 'tiny living organisms called microbes',
        explanation: 'Paragraph C: "food goes bad because of tiny living organisms called microbes". "Microbes" fits the limit. "Tiny living organisms" is three words, so it would be marked wrong.'
      },
      {
        id: 14,
        groupId: 'sentences',
        questionText: 'At first, one skilled worker could make only about ________ cans a day.',
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'sixty',
        acceptedAnswers: ['60'],
        evidence: 'a skilled worker could produce only about sixty cans a day',
        explanation: 'Paragraph E: "a skilled worker could produce only about sixty cans a day". Both "sixty" and "60" are accepted.'
      }
    ],
    createdAt: new Date('2026-10-17')
  },
  {
    id: 'ielts_2',
    title: 'The Surprising Mind of the Octopus',
    topic: 'Science & Nature',
    difficulty: 'Upper Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 671,
    estimatedTime: 20,
    passage: `For a long time, scientists believed that intelligence belonged mainly to animals with backbones, such as apes, dolphins and crows. The octopus, a soft-bodied sea creature related to snails and clams, did not seem a likely candidate. However, research over the last few decades has shown that octopuses can solve problems, learn quickly and even recognise individual people. Some scientists now describe the octopus as the closest thing on Earth to an intelligent alien.

Part of the reason for this surprise is the octopus's unusual body. An octopus has around 500 million nerve cells, which is similar to the number in a dog. However, only about a third of these cells are in its brain. The rest are spread through its eight arms, so each arm can touch, taste and even make simple decisions without help from the brain. In addition, an octopus has three hearts and blue blood, and its body contains no bones at all. As a result, it can squeeze through almost any gap that is larger than its beak, the only hard part of its body.

These soft bodies help to make octopuses famous escape artists. In 2016, an octopus called Inky escaped from his tank at the National Aquarium of New Zealand. Staff believe that he climbed out through a small gap at the top of the tank one night, moved across the floor and slid down a narrow pipe that led to the sea. Aquarium workers in other countries tell similar stories of octopuses that lift the lids of their tanks, visit a nearby tank to eat the fish, and then return home before morning.

Scientists have also studied how octopuses use objects. In 2009, the Australian biologist Julian Finn reported that veined octopuses in Indonesia collect empty coconut shells from the sea floor. The octopuses carry the shells with them, sometimes walking awkwardly on the tips of their arms, and later put two halves together to make a shelter. Finn argued that this is real tool use, because the animal carries the shells for later use rather than for an immediate benefit. Until then, tool use had been seen mainly in mammals and birds.

Other research suggests that octopuses can tell people apart. In a study at the Seattle Aquarium in the United States, Roland Anderson and his colleagues asked two members of staff to wear identical blue uniforms. One person always fed a group of giant Pacific octopuses, while the other always touched them with a rough brush, which the animals disliked. After about a week, the octopuses behaved very differently towards the two people. Most moved towards the person who fed them, but they often moved away from the other person, and some even shot jets of water at them.

The psychologist Jennifer Mather, who works at a university in Canada, has spent many years watching octopuses closely. She found that individual animals have their own personalities: some are shy and hide when people come near, while others are bold and curious. Mather has also described behaviour that looks like play. In one study, some octopuses repeatedly used jets of water to push an empty plastic bottle across their tank and then waited for it to float back, rather like a child bouncing a ball.

Perhaps the most puzzling fact about octopuses is how short their lives are. Most species live for only one or two years, and they usually die soon after they produce young. They also spend most of their lives alone, so young octopuses never learn from their parents. This is unusual, because intelligence usually develops in animals that live for a long time and live in groups, where they can learn from one another. Some researchers think the octopus became intelligent for a different reason: millions of years ago, its ancestors lost their protective shell, so it needed to be clever to find food and avoid predators. Whatever the explanation, the octopus has forced scientists to think again about what intelligence is and where it can be found.`,
    questionGroups: [
      {
        id: 'information',
        instructions:
          'The passage has seven paragraphs, A–G. Which paragraph contains the following information? NB You may use any letter more than once.',
        tip: 'Bu sorular metindeki sırayı takip etmez. Paragrafın genel konusunu değil, istenen bilgi türünü arayın: bir örnek mi, bir sebep mi, bir karşılaştırma mı? Önce anahtar kelimelerin eş anlamlılarını düşünün.',
        options: paragraphLetters(7),
        compactOptions: true
      },
      {
        id: 'tfng',
        instructions: TFNG_INSTRUCTIONS,
        tip: TFNG_TIP
      },
      {
        id: 'researchers',
        instructions:
          'Look at the following statements and the list of researchers below. Match each statement with the correct researcher, A, B or C.',
        tip: 'Önce her ismin metinde geçtiği yeri bulun. Sonra o kişinin bulgusunu ifadeyle karşılaştırın: ifade bulguyu metinden farklı kelimelerle anlatır.',
        optionsTitle: 'List of Researchers',
        options: [
          { letter: 'A', text: 'Julian Finn' },
          { letter: 'B', text: 'Roland Anderson' },
          { letter: 'C', text: 'Jennifer Mather' }
        ]
      },
      {
        id: 'summary',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
        tip: 'Özet genelde metnin tek bir bölümünü anlatır; önce o bölümü bulun. Boşluktan önceki ve sonraki kelimelere bakarak nasıl bir kelime (isim, sıfat, zarf) gerektiğini tahmin edin. Sadece bir kelime yazın.',
        maxWords: 1,
        summaryTitle: 'An unusual kind of intelligence',
        summary:
          'Most intelligent animals have long lives and live in [[12]], where they can learn from one another. Octopuses are different: most of them live for only one or two years, and they spend most of their time [[13]]. One theory is that octopuses had to become clever after their ancestors lost the [[14]] that once protected them.'
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'information',
        questionText: 'a description of an octopus leaving the place where it was kept',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'C',
        evidence: 'an octopus called Inky escaped from his tank at the National Aquarium of New Zealand',
        explanation: 'Paragraph C tells the story of Inky, who escaped from his tank at an aquarium. "Escaped from his tank" = "leaving the place where it was kept".'
      },
      {
        id: 2,
        groupId: 'information',
        questionText: 'a comparison of the number of nerve cells in an octopus and in another animal',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'B',
        evidence: 'An octopus has around 500 million nerve cells, which is similar to the number in a dog.',
        explanation: 'Paragraph B says an octopus has around 500 million nerve cells, "similar to the number in a dog".'
      },
      {
        id: 3,
        groupId: 'information',
        questionText: 'a reason why young octopuses cannot learn from adults',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'G',
        evidence: 'They also spend most of their lives alone, so young octopuses never learn from their parents.',
        explanation: 'Paragraph G: octopuses "spend most of their lives alone, so young octopuses never learn from their parents". The word "so" introduces the result, and "alone" is the reason.'
      },
      {
        id: 4,
        groupId: 'information',
        questionText: 'an explanation of why one activity counts as using a tool',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'D',
        evidence: 'Finn argued that this is real tool use, because the animal carries the shells for later use rather than for an immediate benefit.',
        explanation: 'Paragraph D: Finn says carrying coconut shells is "real tool use, because the animal carries the shells for later use". "Because" gives the explanation.'
      },
      {
        id: 5,
        groupId: 'tfng',
        questionText: 'Scientists have always believed that octopuses are highly intelligent.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'did not seem a likely candidate',
        explanation: 'FALSE. Paragraph A says that for a long time scientists linked intelligence with animals with backbones, and the octopus "did not seem a likely candidate". So scientists have not always thought this.'
      },
      {
        id: 6,
        groupId: 'tfng',
        questionText: 'Most of an octopus\'s nerve cells are found outside its brain.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'only about a third of these cells are in its brain',
        explanation: 'TRUE. Paragraph B: "only about a third of these cells are in its brain. The rest are spread through its eight arms." If one third is in the brain, two thirds (most) are outside it.'
      },
      {
        id: 7,
        groupId: 'tfng',
        questionText: 'Inky was found and brought back to the aquarium soon after his escape.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'slid down a narrow pipe that led to the sea',
        explanation: 'NOT GIVEN. Paragraph C explains how Inky escaped, but it says nothing about what happened to him afterwards.'
      },
      {
        id: 8,
        groupId: 'tfng',
        questionText: 'The two staff members in the Seattle study wore different clothes.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'asked two members of staff to wear identical blue uniforms',
        explanation: 'FALSE. Paragraph E says the two people wore "identical blue uniforms". Identical means exactly the same, which contradicts "different clothes".'
      },
      {
        id: 9,
        groupId: 'researchers',
        questionText: 'Octopuses can react differently to people who look the same.',
        questionType: 'matching_features',
        options: [],
        correctAnswer: 'B',
        evidence: 'After about a week, the octopuses behaved very differently towards the two people.',
        explanation: 'Roland Anderson (paragraph E): the two people wore identical uniforms (they looked the same), but the octopuses "behaved very differently towards the two people".'
      },
      {
        id: 10,
        groupId: 'researchers',
        questionText: 'Octopuses do not all have the same character.',
        questionType: 'matching_features',
        options: [],
        correctAnswer: 'C',
        evidence: 'individual animals have their own personalities',
        explanation: 'Jennifer Mather (paragraph F) found that "individual animals have their own personalities": some are shy, others are bold. "Personality" = "character".'
      },
      {
        id: 11,
        groupId: 'researchers',
        questionText: 'Octopuses keep objects so that they can use them in the future.',
        questionType: 'matching_features',
        options: [],
        correctAnswer: 'A',
        evidence: 'the animal carries the shells for later use',
        explanation: 'Julian Finn (paragraph D) reported that veined octopuses carry coconut shells "for later use". "Later" = "in the future".'
      },
      {
        id: 12,
        groupId: 'summary',
        questionText: 'Most intelligent animals have long lives and live in ________.',
        questionType: 'summary_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'groups',
        evidence: 'live for a long time and live in groups',
        explanation: 'Paragraph G: intelligence usually develops in animals that "live for a long time and live in groups". After "live in" we need a plural noun: "groups".'
      },
      {
        id: 13,
        groupId: 'summary',
        questionText: 'Octopuses spend most of their time ________.',
        questionType: 'summary_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'alone',
        evidence: 'They also spend most of their lives alone',
        explanation: 'Paragraph G: "They also spend most of their lives alone". "Most of their lives" in the passage = "most of their time" in the summary.'
      },
      {
        id: 14,
        groupId: 'summary',
        questionText: 'Their ancestors lost the ________ that once protected them.',
        questionType: 'summary_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'shell',
        evidence: 'its ancestors lost their protective shell',
        explanation: 'Paragraph G: "its ancestors lost their protective shell". The summary says "the ________ that once protected them", so the noun is "shell" ("protective" has become "that once protected them").'
      }
    ],
    createdAt: new Date('2026-10-17')
  },
  {
    id: 'ielts_3',
    title: 'How the Bicycle Changed the World',
    topic: 'History & Society',
    difficulty: 'Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 644,
    estimatedTime: 20,
    passage: `Today, the bicycle is so common that it is easy to forget how unusual it once was. There are thought to be about a billion bicycles in the world, and in the Netherlands there are more bicycles than people. Yet the machine we know today took most of the nineteenth century to develop, and along the way it changed the lives of millions of people in ways that its inventors could never have imagined.

The story usually begins in Germany in 1817, when an inventor called Karl Drais showed the public his 'running machine'. It had two wooden wheels, a seat and a simple way to steer, but no pedals. The rider sat on the seat and pushed the machine along the ground with his feet, rather like a child on a modern balance bike. Nobody knows for certain why Drais built it. Some historians believe that he was looking for a replacement for the horse, because many horses had died or been killed when food was scarce after the terrible harvests of 1816, but there is no clear proof of this.

The next important step came in France in the 1860s, when pedals were attached directly to the front wheel. For the first time, a rider could move along without touching the ground. These machines were called velocipedes, but in English they soon gained another name: 'boneshakers'. Their wheels were made of wood with iron rims, and on the stone streets of the time, every bump travelled straight through the frame to the rider's body.

Because the pedals turned the front wheel directly, a bigger wheel covered more ground with each turn of the pedals, which made the machine faster. By the 1870s, this idea had produced the high-wheeler, with a front wheel that could be one and a half metres tall and a much smaller wheel at the back. In Britain it was later nicknamed the 'penny-farthing', after two coins of very different sizes. It was fast, but it was also dangerous. A sudden stop could throw the rider over the front wheel, and such falls often caused serious injuries. As a result, high-wheelers were ridden mainly by young, athletic men who could afford to buy one.

The solution was the 'safety bicycle'. In 1885, John Kemp Starley, an English manufacturer, produced the Rover, which had two wheels of similar size and a chain that connected the pedals to the back wheel. The rider sat lower and could easily put a foot on the ground, so falls were far less serious. In 1888, a Scottish vet called John Boyd Dunlop, who was living in Belfast, produced an air-filled rubber tyre for his young son's tricycle. Dunlop's tyre made riding much more comfortable, and it was soon being fitted to bicycles.

In the 1890s, mass production made bicycles cheaper, and cycling became enormously popular in Europe and North America. For working people, a bicycle meant that they no longer had to live within walking distance of their factory or office. For women, the effect was even greater. A bicycle allowed a woman to travel on her own, without asking a man for help, and the long, heavy skirts of the time were gradually replaced by more practical clothes. The American campaigner Susan B. Anthony said in 1896 that the bicycle had done more to free women than anything else in the world.

Cyclists also changed the landscape. In the United States, cycling clubs campaigned for smooth, paved roads in the 1880s and 1890s, years before cars became common; when cars arrived, they used the roads that cyclists had demanded. The bicycle even played a part in the history of flight. Wilbur and Orville Wright ran a bicycle shop in Ohio, and the skills and money they gained from repairing and building bicycles helped them to build the first successful powered aeroplane in 1903.`,
    questionGroups: [
      {
        id: 'notes',
        instructions:
          'Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
        tip: 'Notlar metindeki sırayı takip eder. Her satırdaki tarihi metinde bulun; cevap genelde o tarihin hemen yakınındadır. Sadece bir kelime ya da bir sayı yazın.',
        maxWords: 1,
        allowNumber: true,
        summaryTitle: 'The development of the bicycle',
        summary: [
          "1817 – Drais's 'running machine': no pedals; the rider pushed it along with his [[1]]",
          "1860s – pedals fixed to the [[2]] wheel; called 'boneshakers' because of the iron rims and the [[3]] streets",
          '1870s – the high-wheeler: its big front wheel made it [[4]], but falls were dangerous',
          "1885 – Starley's Rover: wheels of similar size and a [[5]] that drove the back wheel",
          "[[6]] – Dunlop's air-filled tyre made riding more comfortable"
        ].join('\n')
      },
      {
        id: 'tfng',
        instructions: TFNG_INSTRUCTIONS,
        tip: TFNG_TIP
      },
      {
        id: 'information',
        instructions:
          'The passage has seven paragraphs, A–G. Which paragraph contains the following information? NB You may use any letter more than once.',
        tip: 'Bu sorular metindeki sırayı takip etmez. Önce ifadedeki anahtar fikrin eş anlamlısını düşünün ("money" → "coins", "work" → "factory or office"), sonra paragrafları hızlıca tarayın.',
        options: paragraphLetters(7),
        compactOptions: true
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'notes',
        questionText: 'The rider pushed the running machine along with his ________.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'feet',
        evidence: 'pushed the machine along the ground with his feet',
        explanation: 'Paragraph B: the rider "pushed the machine along the ground with his feet". The machine had no pedals, so the feet did the work.'
      },
      {
        id: 2,
        groupId: 'notes',
        questionText: 'In the 1860s, pedals were fixed to the ________ wheel.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'front',
        evidence: 'pedals were attached directly to the front wheel',
        explanation: 'Paragraph C: "pedals were attached directly to the front wheel". "Attached" in the passage = "fixed" in the notes.'
      },
      {
        id: 3,
        groupId: 'notes',
        questionText: 'Boneshakers were uncomfortable on the ________ streets of the time.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'stone',
        evidence: 'on the stone streets of the time',
        explanation: 'Paragraph C: "on the stone streets of the time, every bump travelled straight through the frame to the rider\'s body". The gap needs a word that describes the streets: "stone".'
      },
      {
        id: 4,
        groupId: 'notes',
        questionText: "The high-wheeler's big front wheel made it ________.",
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'faster',
        acceptedAnswers: ['fast'],
        evidence: 'which made the machine faster',
        explanation: 'Paragraph D: a bigger wheel covered more ground with each turn, "which made the machine faster". After "made it" we need an adjective: "faster" ("fast" is also accepted, because the passage says "It was fast").'
      },
      {
        id: 5,
        groupId: 'notes',
        questionText: 'The Rover had a ________ that drove the back wheel.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'chain',
        evidence: 'a chain that connected the pedals to the back wheel',
        explanation: 'Paragraph E: the Rover had "a chain that connected the pedals to the back wheel".'
      },
      {
        id: 6,
        groupId: 'notes',
        questionText: "Dunlop's air-filled tyre was produced in ________.",
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: '1888',
        evidence: 'In 1888, a Scottish vet called John Boyd Dunlop',
        explanation: 'Paragraph E: "In 1888, a Scottish vet called John Boyd Dunlop ... produced an air-filled rubber tyre". The gap is at the start of a line in the notes, where the other lines have a date.'
      },
      {
        id: 7,
        groupId: 'tfng',
        questionText: 'Historians agree about why Drais built his running machine.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'Nobody knows for certain why Drais built it.',
        explanation: 'FALSE. Paragraph B says "Nobody knows for certain why Drais built it". Only "some historians" believe the horse theory, and "there is no clear proof". So historians do not agree.'
      },
      {
        id: 8,
        groupId: 'tfng',
        questionText: 'Falls from high-wheelers often led to serious injuries.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'such falls often caused serious injuries',
        explanation: 'TRUE. Paragraph D: "such falls often caused serious injuries". "Caused" = "led to".'
      },
      {
        id: 9,
        groupId: 'tfng',
        questionText: 'The Rover cost more to buy than a high-wheeler.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'produced the Rover, which had two wheels of similar size',
        explanation: 'NOT GIVEN. Paragraph E describes how the Rover was built and why it was safer, but it never compares its price with the high-wheeler. Paragraph F says bicycles became cheaper in the 1890s, but that is not a comparison of these two machines.'
      },
      {
        id: 10,
        groupId: 'tfng',
        questionText: 'Dunlop first made his air-filled tyre for a racing bicycle.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: "produced an air-filled rubber tyre for his young son's tricycle",
        explanation: 'FALSE. Paragraph E says Dunlop made the tyre "for his young son\'s tricycle", not for a racing bicycle.'
      },
      {
        id: 11,
        groupId: 'information',
        questionText: 'an explanation of how cycling allowed people to live further from their work',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'F',
        evidence: 'they no longer had to live within walking distance of their factory or office',
        explanation: 'Paragraph F: with a bicycle, working people "no longer had to live within walking distance of their factory or office". "Factory or office" = "work".'
      },
      {
        id: 12,
        groupId: 'information',
        questionText: 'a reference to coins',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'D',
        evidence: 'after two coins of very different sizes',
        explanation: 'Paragraph D: the high-wheeler was nicknamed the "penny-farthing", "after two coins of very different sizes". Paragraph G mentions money, but not coins.'
      },
      {
        id: 13,
        groupId: 'information',
        questionText: 'an example of a later invention that the bicycle helped to make possible',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'G',
        evidence: 'helped them to build the first successful powered aeroplane in 1903',
        explanation: 'Paragraph G: the Wright brothers\' bicycle shop gave them skills and money that "helped them to build the first successful powered aeroplane".'
      },
      {
        id: 14,
        groupId: 'information',
        questionText: 'uncertainty about the reason for an invention',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'B',
        evidence: 'Nobody knows for certain why Drais built it.',
        explanation: 'Paragraph B: "Nobody knows for certain why Drais built it". "Nobody knows for certain" = "uncertainty", and "why" = "the reason".'
      }
    ],
    createdAt: new Date('2026-10-26')
  },
  {
    id: 'ielts_4',
    title: 'In Defence of the Pen',
    topic: 'Education & Opinion',
    difficulty: 'Upper Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 654,
    estimatedTime: 20,
    passage: `Not long ago, a pen was the most important tool a student owned. Today, in many classrooms, it is a laptop or a tablet. Notes are typed, homework is submitted online, and some education systems have reduced the time spent teaching children to write by hand. In 2016, for example, Finland stopped requiring its schools to teach joined-up handwriting, so that more time could be given to typing skills. To many people, this seems like common sense: most adults now write far more on screens than on paper. I understand this view, but I believe we are in danger of giving up handwriting too quickly, before we fully understand what it does for learning.

The strongest argument for the pen comes from research on how students take notes. In a well-known study published in 2014, the psychologists Pam Mueller and Daniel Oppenheimer asked university students to watch short talks and take notes either on a laptop or by hand. The laptop users wrote more words, but they also tended to copy the speaker's sentences almost word for word. When the students were tested afterwards, both groups remembered facts equally well, yet those who had written by hand did better on questions that required them to understand ideas. The researchers' explanation was simple: because handwriting is slower, students cannot record everything, so they have to choose what is important and put it in their own words. That process of selecting and summarising helps them to learn.

It would be a mistake, however, to treat this single study as the final word. Later attempts to repeat it, including studies published in 2019 and 2021, found that the advantage of handwriting was much smaller than first reported, and in some cases it disappeared altogether. In my opinion, the newspaper headlines announcing that laptops make students worse at learning were exaggerated. What the research really suggests is that the way students take notes matters more than the tool they use. A student who types thoughtful summaries will probably learn more than one who copies a lecture by hand without thinking.

For young children, however, the case for handwriting is much harder to dismiss. Karin James, a scientist at Indiana University in the United States, and her colleagues taught children who could not yet read to recognise letters in one of three ways: by writing them freehand, by tracing them, or by typing them. When the children were later shown letters inside a brain scanner, the areas linked to reading were much more active in those who had learned by writing freehand. Forming a letter by hand, it seems, forces a child to pay close attention to its shape in a way that pressing a key does not. More recently, researchers in Norway who recorded the brain activity of university students found wider connections between brain areas when the students wrote by hand than when they typed.

None of this means that keyboards should be removed from classrooms. Typing is an essential skill, and for long pieces of writing it has clear advantages: it is faster, it makes editing much easier, and it is kinder to students whose handwriting is slow or hard to read. For some students with physical difficulties, it is the only practical way to write at all. My argument is not that we should choose the pen instead of the keyboard, but that we should stop treating them as competitors. Each is better suited to different tasks.

In practice, this means that young children should still spend time learning to form letters by hand before they move on to keyboards. Older students should be shown why note-taking methods matter, and then be allowed to choose the tool that suits a particular task. Schools that drop handwriting completely may save some time in the short term, but they may also lose something more valuable. The pen is an old technology, but old does not mean useless.`,
    questionGroups: [
      {
        id: 'mc',
        instructions: 'Choose the correct letter, A, B, C or D.',
        tip: 'Önce soruyu okuyup metinde ilgili yeri bulun, sonra seçenekleri tek tek o kısımla karşılaştırın. Metindeki kelimeleri aynen tekrar eden seçenek çoğu zaman tuzaktır; doğru seçenek genelde aynı fikri başka kelimelerle verir.'
      },
      {
        id: 'ynng',
        instructions:
          'Do the following statements agree with the claims of the writer in the passage? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        tip: 'Bu sorular olguları değil, yazarın görüşünü sorar. YES: yazar bunu savunuyor. NO: yazar bunun tersini savunuyor. NOT GIVEN: yazar bu konuda bir görüş bildirmiyor. "I believe", "in my opinion", "however", "it seems" gibi ifadeler yazarın görüşünü gösterir. Bu sorular metindeki sırayı takip eder.'
      },
      {
        id: 'summary',
        instructions: 'Complete the summary using the list of words, A–I, below.',
        tip: 'Önce boşluğa ne tür bir kelime gerektiğini (isim, fiil, sıfat) belirleyin ve listede yalnızca o türdeki kelimelere bakın. Listede fazladan kelimeler var; metinde geçen bir kelime bile yanlış olabilir, anlamını kontrol edin.',
        optionsTitle: 'List of Words',
        wordBox: true,
        options: [
          { letter: 'A', text: 'partners' },
          { letter: 'B', text: 'removed' },
          { letter: 'C', text: 'spelling' },
          { letter: 'D', text: 'old' },
          { letter: 'E', text: 'choose' },
          { letter: 'F', text: 'expensive' },
          { letter: 'G', text: 'editing' },
          { letter: 'H', text: 'avoid' },
          { letter: 'I', text: 'competitors' }
        ],
        summaryTitle: "The writer's recommendations",
        summary:
          'The writer does not want keyboards to be [[10]] from classrooms, because typing is faster and makes [[11]] much easier. Pens and keyboards should not be seen as [[12]]. Young children should learn to form letters by hand, while older students should understand why note-taking methods matter and then be free to [[13]] the right tool for each task. Although the pen is an [[14]] technology, the writer believes it is still useful.'
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'mc',
        questionText: 'The writer mentions Finland in paragraph A as an example of',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'a country where students write unusually well.' },
          { letter: 'B', text: 'a change in what schools are required to teach.' },
          { letter: 'C', text: 'a country that has banned laptops from classrooms.' },
          { letter: 'D', text: 'the place where research on handwriting began.' }
        ],
        correctAnswer: 'B',
        evidence: 'Finland stopped requiring its schools to teach joined-up handwriting',
        explanation: 'Paragraph A: Finland "stopped requiring its schools to teach joined-up handwriting". That is a change in what schools must teach. The passage says nothing about banning laptops or about research starting there.'
      },
      {
        id: 2,
        groupId: 'mc',
        questionText: 'According to Mueller and Oppenheimer, why did writing by hand help students?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'It allowed them to write down more of each talk.' },
          { letter: 'B', text: 'It made them select and summarise the main ideas.' },
          { letter: 'C', text: 'It helped them to remember facts more accurately.' },
          { letter: 'D', text: 'It stopped them from being distracted by the internet.' }
        ],
        correctAnswer: 'B',
        evidence: 'so they have to choose what is important and put it in their own words',
        explanation: 'Paragraph B: because handwriting is slower, students "have to choose what is important and put it in their own words". A is the opposite (laptop users wrote more), C is wrong (both groups remembered facts equally well), and the internet is never mentioned.'
      },
      {
        id: 3,
        groupId: 'mc',
        questionText: 'What does the writer say about later research on note-taking?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'It proved that laptops make students worse at learning.' },
          { letter: 'B', text: 'It showed that the 2014 study had been badly designed.' },
          { letter: 'C', text: 'It found a smaller advantage for handwriting, or none at all.' },
          { letter: 'D', text: 'It was not reported in the newspapers.' }
        ],
        correctAnswer: 'C',
        evidence: 'found that the advantage of handwriting was much smaller than first reported, and in some cases it disappeared altogether',
        explanation: 'Paragraph C: later studies "found that the advantage of handwriting was much smaller than first reported, and in some cases it disappeared altogether". A repeats the headlines the writer calls "exaggerated".'
      },
      {
        id: 4,
        groupId: 'mc',
        questionText: "In Karin James's study, children who learned letters by writing them freehand",
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'learned to read earlier than the other children.' },
          { letter: 'B', text: 'showed more activity in brain areas linked to reading.' },
          { letter: 'C', text: 'enjoyed the activity more than typing.' },
          { letter: 'D', text: 'made fewer mistakes when tracing letters.' }
        ],
        correctAnswer: 'B',
        evidence: 'the areas linked to reading were much more active in those who had learned by writing freehand',
        explanation: 'Paragraph D: "the areas linked to reading were much more active in those who had learned by writing freehand". The passage does not say they learned to read earlier, so A goes further than the text.'
      },
      {
        id: 5,
        groupId: 'ynng',
        questionText: 'Handwriting may be abandoned before its value for learning is properly understood.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'YES',
        evidence: 'we are in danger of giving up handwriting too quickly, before we fully understand what it does for learning',
        explanation: 'YES. Paragraph A: "I believe we are in danger of giving up handwriting too quickly, before we fully understand what it does for learning". "Giving up" = "abandoned".'
      },
      {
        id: 6,
        groupId: 'ynng',
        questionText: 'The results of the 2014 study should be accepted without question.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'NO',
        evidence: 'It would be a mistake, however, to treat this single study as the final word.',
        explanation: 'NO. Paragraph C: "It would be a mistake ... to treat this single study as the final word". The writer thinks the study should be questioned, so the statement contradicts the writer.'
      },
      {
        id: 7,
        groupId: 'ynng',
        questionText: 'Students who type their notes usually spend less time revising for exams.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'the way students take notes matters more than the tool they use',
        explanation: 'NOT GIVEN. The writer talks about how notes are taken, but never says anything about how long students spend revising.'
      },
      {
        id: 8,
        groupId: 'ynng',
        questionText: 'Writing letters by hand helps young children to notice their shape.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'YES',
        evidence: 'forces a child to pay close attention to its shape',
        explanation: 'YES. Paragraph D: forming a letter by hand "forces a child to pay close attention to its shape". "Pay close attention to" = "notice".'
      },
      {
        id: 9,
        groupId: 'ynng',
        questionText: 'Keyboards offer no real advantages over handwriting.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'NO',
        evidence: 'for long pieces of writing it has clear advantages',
        explanation: 'NO. Paragraph E: for long pieces of writing, typing "has clear advantages" – it is faster, easier to edit and kinder to slow writers.'
      },
      {
        id: 10,
        groupId: 'summary',
        questionText: 'The writer does not want keyboards to be ________ from classrooms.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'B',
        evidence: 'None of this means that keyboards should be removed from classrooms.',
        explanation: 'Paragraph E: "None of this means that keyboards should be removed from classrooms." After "to be" we need a past participle, and "removed" is the only one in the list.'
      },
      {
        id: 11,
        groupId: 'summary',
        questionText: 'Typing is faster and makes ________ much easier.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'G',
        evidence: 'it makes editing much easier',
        explanation: 'Paragraph E: typing "makes editing much easier". "Spelling" also fits the grammar, but the passage never mentions spelling.'
      },
      {
        id: 12,
        groupId: 'summary',
        questionText: 'Pens and keyboards should not be seen as ________.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'I',
        evidence: 'we should stop treating them as competitors',
        explanation: 'Paragraph E: "we should stop treating them as competitors". "Partners" is the opposite idea: the writer wants us to stop seeing them as rivals.'
      },
      {
        id: 13,
        groupId: 'summary',
        questionText: 'Older students should be free to ________ the right tool for each task.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'E',
        evidence: 'be allowed to choose the tool that suits a particular task',
        explanation: 'Paragraph F: older students should "be allowed to choose the tool that suits a particular task". "Allowed to" = "free to".'
      },
      {
        id: 14,
        groupId: 'summary',
        questionText: 'Although the pen is an ________ technology, the writer believes it is still useful.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'D',
        evidence: 'The pen is an old technology, but old does not mean useless.',
        explanation: 'Paragraph F: "The pen is an old technology, but old does not mean useless." "Expensive" also fits after "an", but the writer never talks about cost.'
      }
    ],
    createdAt: new Date('2026-10-26')
  },
  {
    id: 'ielts_5',
    title: "The Lunchbox Carriers of Mumbai",
    topic: 'Business & Society',
    difficulty: 'Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 586,
    estimatedTime: 20,
    passage: `For more than a hundred years, office workers in Mumbai, India's largest city, have been able to eat a home-cooked lunch at their desks without carrying it to work themselves. The meals are delivered by men known as dabbawalas, many of them wearing traditional white cotton caps. The name comes from 'dabba', a local word for a box, and 'wala', a person who does a particular job. At its busiest, the service delivered around 200,000 lunches a day with about 5,000 workers. What makes it remarkable is that it has always worked almost entirely without computers or written delivery lists.

The service began in 1890, when a man called Mahadeo Havaji Bachche started delivering lunches with about a hundred helpers. At that time, many people were moving to Mumbai to work in its offices and factories, and they often lived far from their workplaces. Journeys were long and trains were crowded, so carrying food was difficult. In addition, many workers preferred food cooked at home, because it was cheaper, it followed their religious or family rules about food, and it simply tasted like home.

The daily routine is carefully organised. In the morning, a dabbawala collects lunchboxes from homes in his area and takes them by bicycle or handcart to the nearest railway station. There, the boxes are sorted according to where they are going and loaded onto the city's crowded suburban trains. At the station nearest each destination, they are sorted again and handed to another dabbawala, who delivers them to offices by lunchtime. In the afternoon, the whole process runs in reverse, and the empty boxes are back at home before the evening. On its journey, a single lunchbox may pass through the hands of three or four different people.

How do the boxes reach the right person? The answer is a simple code painted on the lid of each box. A short code of colours, numbers and letters shows the station where the box was collected, the station it is going to, and the building and floor where it must be delivered. Many dabbawalas have had little formal education, and some cannot read well, but the code is designed so that it can be understood at a glance. Each worker also knows his own small area extremely well, which reduces the risk of mistakes.

The dabbawalas' reliability has made them famous. A figure that is often repeated in newspapers and business books claims that they make only one mistake in every 16 million deliveries, although it is not clear how this number was calculated. Whatever the exact figure, the system clearly works very well, and business schools have studied it as an example of excellent organisation. The dabbawalas have also received famous visitors. In 2003, Britain's Prince Charles, now King Charles III, met them during a visit to Mumbai, and two years later some of them were invited to his wedding.

In recent years, the service has faced serious challenges. Food delivery apps now allow office workers to order almost any kind of meal from restaurants, and more people work from home for at least part of the week. In 2020, when offices and trains closed during the pandemic, deliveries stopped for months, and many dabbawalas had to find other work. Those who remain have tried to adapt, for example by delivering other goods as well as lunches. Whether the service can survive for another century is uncertain, but its story shows how much can be achieved with simple tools and excellent teamwork.`,
    questionGroups: [
      {
        id: 'headings',
        instructions:
          'The passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings below. There are more headings than paragraphs, so you will not use them all.',
        tip: 'Önce paragrafın ilk ve son cümlesini okuyup "Bu paragraf neyi anlatıyor?" sorusuna kısa bir cevap verin, sonra o cevaba en yakın başlığı seçin. Paragrafın sadece bir cümlesine uyan başlık genelde tuzaktır.',
        optionsTitle: 'List of Headings',
        example: { prompt: 'Paragraph A', answer: 'iii' },
        options: [
          { letter: 'i', text: 'A code that is easy to read' },
          { letter: 'ii', text: 'The daily route of a lunchbox' },
          { letter: 'iii', text: 'A huge service without modern technology' },
          { letter: 'iv', text: 'The reasons behind a new business' },
          { letter: 'v', text: 'An uncertain future' },
          { letter: 'vi', text: 'A reputation for accuracy' },
          { letter: 'vii', text: 'How new workers are trained' },
          { letter: 'viii', text: 'Competition between delivery companies' }
        ]
      },
      {
        id: 'tfng',
        instructions: TFNG_INSTRUCTIONS,
        tip: TFNG_TIP
      },
      {
        id: 'short',
        instructions:
          'Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
        tip: 'Soru kelimesine (what, which) bakarak ne tür bir cevap arandığını belirleyin. Cevabı metinden aynen alın ve en fazla üç kelime yazın. Bu sorular metindeki sırayı takip eder.',
        maxWords: 3
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'headings',
        questionText: 'Paragraph B',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'iv',
        evidence: 'The service began in 1890',
        explanation: 'Paragraph B explains when and why the service started: long journeys, crowded trains and a wish for home-cooked food. These are "the reasons behind a new business".'
      },
      {
        id: 2,
        groupId: 'headings',
        questionText: 'Paragraph C',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'ii',
        evidence: 'The daily routine is carefully organised.',
        explanation: 'Paragraph C follows a lunchbox step by step: from the home, to the station, onto the train, to the office, and back again. That is "the daily route of a lunchbox".'
      },
      {
        id: 3,
        groupId: 'headings',
        questionText: 'Paragraph D',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'i',
        evidence: 'the code is designed so that it can be understood at a glance',
        explanation: 'Paragraph D is about the code painted on each lid, which is designed "so that it can be understood at a glance", even by workers who cannot read well.'
      },
      {
        id: 4,
        groupId: 'headings',
        questionText: 'Paragraph E',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'vi',
        evidence: "The dabbawalas' reliability has made them famous.",
        explanation: 'The first sentence of paragraph E gives the main idea: "The dabbawalas\' reliability has made them famous." The visitors are an extra detail, not the main topic.'
      },
      {
        id: 5,
        groupId: 'headings',
        questionText: 'Paragraph F',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'v',
        evidence: 'Whether the service can survive for another century is uncertain',
        explanation: 'Paragraph F describes the problems the service faces and ends by saying its survival "is uncertain". Heading viii is a trap: delivery apps are only one of the challenges, and the dabbawalas are not a delivery company competing with others.'
      },
      {
        id: 6,
        groupId: 'tfng',
        questionText: 'Most of the lunches that dabbawalas deliver are cooked in restaurants.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'have been able to eat a home-cooked lunch at their desks',
        explanation: 'FALSE. Paragraph A says office workers eat "a home-cooked lunch", and paragraph B says people preferred "food cooked at home". Restaurants are only mentioned later, in connection with delivery apps.'
      },
      {
        id: 7,
        groupId: 'tfng',
        questionText: 'When the service began, it had about a hundred workers.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'started delivering lunches with about a hundred helpers',
        explanation: 'TRUE. Paragraph B: Bachche "started delivering lunches with about a hundred helpers". "Helpers" = "workers".'
      },
      {
        id: 8,
        groupId: 'tfng',
        questionText: 'A lunchbox is normally carried by the same person for its whole journey.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'a single lunchbox may pass through the hands of three or four different people',
        explanation: 'FALSE. Paragraph C: "a single lunchbox may pass through the hands of three or four different people". The boxes are also handed to another dabbawala at the destination station.'
      },
      {
        id: 9,
        groupId: 'tfng',
        questionText: 'Dabbawalas earn more money than most other workers in Mumbai.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'Many dabbawalas have had little formal education',
        explanation: 'NOT GIVEN. The passage describes the dabbawalas\' education and how well they know their areas, but it never mentions how much they earn.'
      },
      {
        id: 10,
        groupId: 'tfng',
        questionText: 'Prince Charles ate a lunch that had been delivered by the dabbawalas.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'met them during a visit to Mumbai',
        explanation: 'NOT GIVEN. Paragraph E says Prince Charles "met them during a visit to Mumbai" and invited some of them to his wedding. It does not say whether he ate one of their lunches.'
      },
      {
        id: 11,
        groupId: 'short',
        questionText: 'What do many dabbawalas wear on their heads?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'white cotton caps',
        acceptedAnswers: ['white caps', 'cotton caps', 'caps'],
        evidence: 'many of them wearing traditional white cotton caps',
        explanation: 'Paragraph A: "many of them wearing traditional white cotton caps". "Traditional white cotton caps" is four words, so it would be over the limit.'
      },
      {
        id: 12,
        groupId: 'short',
        questionText: 'Which kind of public transport carries the lunchboxes across the city?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'suburban trains',
        acceptedAnswers: ['trains'],
        evidence: "loaded onto the city's crowded suburban trains",
        explanation: 'Paragraph C: the boxes are "loaded onto the city\'s crowded suburban trains". Bicycles and handcarts are also mentioned, but they are not public transport.'
      },
      {
        id: 13,
        groupId: 'short',
        questionText: 'What is painted on the lid of each lunchbox?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'simple code',
        acceptedAnswers: ['code', 'short code'],
        evidence: 'a simple code painted on the lid of each box',
        explanation: 'Paragraph D: "a simple code painted on the lid of each box". The code is made of colours, numbers and letters, but "colours, numbers and letters" is four words.'
      },
      {
        id: 14,
        groupId: 'short',
        questionText: 'What kind of modern service now competes with the dabbawalas?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'food delivery apps',
        acceptedAnswers: ['delivery apps'],
        evidence: 'Food delivery apps now allow office workers to order almost any kind of meal from restaurants',
        explanation: 'Paragraph F: "Food delivery apps now allow office workers to order almost any kind of meal from restaurants". "Restaurants" alone is not the service that competes; the apps are.'
      }
    ],
    createdAt: new Date('2026-10-31')
  },
  {
    id: 'ielts_6',
    title: 'Wolves Return to Yellowstone',
    topic: 'Nature & Environment',
    difficulty: 'Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 444,
    estimatedTime: 20,
    passage: `In January 1995, a small group of grey wolves was released into Yellowstone National Park in the United States. It was a historic moment, because wolves had been missing from the park for about seventy years. By the 1920s, hunters and park rangers had killed them all, because wolves were seen as dangerous animals that attacked farm animals and the deer and elk that visitors came to see.

With no wolves to hunt them, the number of elk – a large kind of deer – grew. The elk ate young trees such as willow and aspen, especially along rivers, and in some areas these trees almost stopped growing. Scientists and park managers began to argue that the park was out of balance, and after many years of debate, the government agreed to bring wolves back.

The wolves were caught in Canada and taken to Yellowstone, where they were kept in large fenced areas for several weeks so that they could get used to their new home. In total, 31 wolves were released in 1995 and 1996. They did better than many people expected. They formed groups called packs, had young, and spread across the park, and today around a hundred wolves live there.

Soon, researchers noticed changes. Elk numbers fell, and the elk also seemed to behave differently, spending less time in open river valleys where they could easily be caught. In some places, willows and aspens began to grow taller again. With more willows to eat and build with, beavers returned to some streams, and their dams created ponds that became homes for fish, frogs and birds. Some scientists described this chain of effects as a 'trophic cascade': a change at the top of the food chain that spreads all the way down.

However, the story may not be as simple as it is often told. Other researchers point out that wolves were not the only reason that elk numbers fell. Bears and cougars also hunt young elk, human hunters killed elk outside the park, and several dry years reduced the food available. Some studies have also found that trees are recovering in only a few places, not across the whole park. For these scientists, the wolves are an important part of the story, but not the whole story.

Whatever the exact effects, the Yellowstone wolves have changed how many people think about nature. They show that removing one species can affect many others, and that bringing it back does not always return things exactly to how they were. The project has also encouraged similar plans in other places, although not everyone welcomes them: farmers who live near wolf areas still worry about their animals.`,
    questionGroups: [
      {
        id: 'mc',
        instructions: 'Choose the correct letter, A, B, C or D.',
        tip: 'Önce soruyu okuyup metinde ilgili yeri bulun, sonra seçenekleri tek tek o kısımla karşılaştırın. Metindeki kelimeleri aynen tekrar eden seçenek çoğu zaman tuzaktır; doğru seçenek genelde aynı fikri başka kelimelerle verir.'
      },
      {
        id: 'tfng',
        instructions: TFNG_INSTRUCTIONS,
        tip: TFNG_TIP
      },
      {
        id: 'summary',
        instructions: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.',
        tip: 'Özet metnin son kısmını anlatıyor; önce o bölümü bulun. Boşluktan önceki ve sonraki kelimelere bakarak nasıl bir kelime (isim, sıfat) gerektiğini tahmin edin. Sadece bir kelime yazın.',
        maxWords: 1,
        summaryTitle: 'A more complicated story',
        summary:
          'Not everyone agrees about what the wolves have done. Some researchers say elk numbers also fell because bears and [[10]] hunt young elk, because people hunted elk outside the park, and because several [[11]] years meant there was less food. Studies have also found that trees are recovering in only a few [[12]]. For these researchers, wolves are an important part of the story, but not the whole [[13]]. The project has encouraged similar plans elsewhere, but [[14]] living near wolf areas are still worried about their animals.'
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'mc',
        questionText: 'Why had wolves disappeared from Yellowstone?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'A disease had killed most of them.' },
          { letter: 'B', text: 'Hunters and park rangers had killed them.' },
          { letter: 'C', text: 'There was not enough food for them.' },
          { letter: 'D', text: 'They had moved north to Canada.' }
        ],
        correctAnswer: 'B',
        evidence: 'hunters and park rangers had killed them all',
        explanation: 'Paragraph A: "By the 1920s, hunters and park rangers had killed them all". Canada is mentioned later, but only as the place the new wolves came from.'
      },
      {
        id: 2,
        groupId: 'mc',
        questionText: 'What happened to trees along the rivers when there were no wolves?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'Park managers cut many of them down.' },
          { letter: 'B', text: 'They grew faster than before.' },
          { letter: 'C', text: 'Elk ate the young trees, so they hardly grew.' },
          { letter: 'D', text: 'Beavers used them to build dams.' }
        ],
        correctAnswer: 'C',
        evidence: 'The elk ate young trees such as willow and aspen',
        explanation: 'Paragraph B: "The elk ate young trees such as willow and aspen ... and in some areas these trees almost stopped growing". "Almost stopped growing" = "hardly grew". Beavers only return later, in paragraph D.'
      },
      {
        id: 3,
        groupId: 'mc',
        questionText: 'Why were the wolves kept in fenced areas at first?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'to protect visitors to the park' },
          { letter: 'B', text: 'to let them get used to their new home' },
          { letter: 'C', text: 'so that scientists could count them' },
          { letter: 'D', text: 'so that they could recover from an illness' }
        ],
        correctAnswer: 'B',
        evidence: 'so that they could get used to their new home',
        explanation: 'Paragraph C: they were kept in fenced areas "so that they could get used to their new home". The phrase "so that" introduces the reason.'
      },
      {
        id: 4,
        groupId: 'mc',
        questionText: "What does the writer mean by a 'trophic cascade'?",
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'the loss of trees along rivers' },
          { letter: 'B', text: 'a change at the top of the food chain that affects everything below it' },
          { letter: 'C', text: 'a sudden increase in the number of beavers' },
          { letter: 'D', text: 'a pond created by a beaver dam' }
        ],
        correctAnswer: 'B',
        evidence: 'a change at the top of the food chain that spreads all the way down',
        explanation: 'Paragraph D explains the term right after the colon: "a change at the top of the food chain that spreads all the way down". In IELTS, a definition often follows a colon, a dash or the word "or".'
      },
      {
        id: 5,
        groupId: 'tfng',
        questionText: 'The decision to bring wolves back was made only after a long discussion.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'after many years of debate, the government agreed to bring wolves back',
        explanation: 'TRUE. Paragraph B: "after many years of debate, the government agreed to bring wolves back". "Many years of debate" = "a long discussion".'
      },
      {
        id: 6,
        groupId: 'tfng',
        questionText: 'The wolves were set free in the park on the day they arrived.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'they were kept in large fenced areas for several weeks',
        explanation: 'FALSE. Paragraph C says the wolves "were kept in large fenced areas for several weeks" before they were released.'
      },
      {
        id: 7,
        groupId: 'tfng',
        questionText: 'Most of the wolves released in 1995 were young adults.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'In total, 31 wolves were released in 1995 and 1996.',
        explanation: 'NOT GIVEN. Paragraph C tells us how many wolves were released, but not how old they were.'
      },
      {
        id: 8,
        groupId: 'tfng',
        questionText: 'Beaver dams created places for other animals to live.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'their dams created ponds that became homes for fish, frogs and birds',
        explanation: 'TRUE. Paragraph D: the beavers\' "dams created ponds that became homes for fish, frogs and birds". "Homes" = "places to live".'
      },
      {
        id: 9,
        groupId: 'tfng',
        questionText: 'All scientists agree that wolves were the only reason elk numbers fell.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'wolves were not the only reason that elk numbers fell',
        explanation: 'FALSE. Paragraph E: "Other researchers point out that wolves were not the only reason that elk numbers fell." So scientists do not all agree. Watch out for strong words like "all" and "only" in statements.'
      },
      {
        id: 10,
        groupId: 'summary',
        questionText: 'Bears and ________ also hunt young elk.',
        questionType: 'summary_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'cougars',
        evidence: 'Bears and cougars also hunt young elk',
        explanation: 'Paragraph E: "Bears and cougars also hunt young elk". The gap needs a plural noun for an animal, like "bears".'
      },
      {
        id: 11,
        groupId: 'summary',
        questionText: 'Several ________ years meant there was less food.',
        questionType: 'summary_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'dry',
        evidence: 'several dry years reduced the food available',
        explanation: 'Paragraph E: "several dry years reduced the food available". "Reduced the food available" = "there was less food". The gap needs an adjective before "years".'
      },
      {
        id: 12,
        groupId: 'summary',
        questionText: 'Trees are recovering in only a few ________.',
        questionType: 'summary_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'places',
        evidence: 'trees are recovering in only a few places',
        explanation: 'Paragraph E: "trees are recovering in only a few places, not across the whole park". After "a few" we need a plural noun.'
      },
      {
        id: 13,
        groupId: 'summary',
        questionText: 'Wolves are an important part of the story, but not the whole ________.',
        questionType: 'summary_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'story',
        evidence: 'the wolves are an important part of the story, but not the whole story',
        explanation: 'Paragraph E ends: "the wolves are an important part of the story, but not the whole story". This one is copied almost word for word.'
      },
      {
        id: 14,
        groupId: 'summary',
        questionText: '________ living near wolf areas are still worried about their animals.',
        questionType: 'summary_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'farmers',
        evidence: 'farmers who live near wolf areas still worry about their animals',
        explanation: 'Paragraph F: "farmers who live near wolf areas still worry about their animals". "Worry" in the passage = "are worried" in the summary.'
      }
    ],
    createdAt: new Date('2026-11-08')
  },
  {
    id: 'ielts_7',
    title: 'Why Do We Laugh?',
    topic: 'Science & Psychology',
    difficulty: 'Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 511,
    estimatedTime: 20,
    passage: `Most people laugh many times a day, yet few of us ever stop to ask why. We usually assume that laughter is a reaction to something funny, such as a joke or a silly situation. Scientists who study laughter, however, have found that this idea explains only a small part of why we laugh. Laughter, it seems, has more to do with other people than with humour.

One of the first researchers to study laughter in everyday life was the American psychologist Robert Provine. Instead of bringing people into a laboratory, he and his students listened to conversations in public places, such as shopping centres and university campuses, and wrote down what people said just before they laughed. They found that most laughter did not follow jokes at all. It usually came after ordinary comments, such as 'I'll see you later' or 'It was nice meeting you too'. Surprisingly, the person who was speaking usually laughed more than the people who were listening. Provine also found that people were about thirty times more likely to laugh when they were with others than when they were alone.

Laughter is also much older than human language. The American scientist Jaak Panksepp discovered that rats make high-pitched sounds, too high for humans to hear, when they play together or when they are tickled by people. The rats seemed to enjoy being tickled and would follow the hand that had tickled them. Apes such as chimpanzees also make a breathy panting sound during play fights, which many scientists believe is an early form of human laughter.

The British scientist Sophie Scott, who has studied laughter for many years, believes that its main purpose is social. According to Scott, laughing together helps people to show that they like and agree with each other, and it can reduce tension after a disagreement. Her research has also shown that people can usually tell the difference between real laughter and laughter that is produced on purpose, even though the two can sound quite similar.

Laughter is also contagious: hearing other people laugh makes us more likely to laugh ourselves. This is why many television comedies have used recorded laughter, often called a 'laugh track'. Studies suggest that people laugh more at jokes when they can hear others laughing, even when they know that the laughter has been recorded. Scott's research suggests that when we hear laughter, the parts of the brain that control the face get ready to join in.

Many people also believe that laughter is good for our health. Some studies have found that laughing can reduce stress and increase the amount of pain that people can bear, at least for a short time. A study at Oxford University led by Robin Dunbar, for example, found that people could put up with more pain after watching a comedy than after watching a less amusing programme. However, claims that laughter can cure illness are not supported by strong evidence, so it is best to see laughter as something that makes life more pleasant, rather than as a medicine.`,
    questionGroups: [
      {
        id: 'information',
        instructions:
          'The passage has six paragraphs, A–F. Which paragraph contains the following information? NB You may use any letter more than once.',
        tip: 'Bu sorular metindeki sırayı takip etmez. İfadedeki anahtar fikrin eş anlamlısını düşünün ("cannot hear" → "too high for humans to hear", "warning" → "not supported by strong evidence"), sonra paragrafları hızlıca tarayın.',
        options: paragraphLetters(6),
        compactOptions: true
      },
      {
        id: 'researchers',
        instructions:
          'Look at the following statements and the list of researchers below. Match each statement with the correct researcher, A, B, C or D. NB You may use any letter more than once.',
        tip: 'Önce her ismin metinde geçtiği yeri bulun. Sonra o kişinin bulgusunu ifadeyle karşılaştırın: ifade bulguyu metinden farklı kelimelerle anlatır. Bir isim birden fazla soruya cevap olabilir.',
        optionsTitle: 'List of Researchers',
        options: [
          { letter: 'A', text: 'Robert Provine' },
          { letter: 'B', text: 'Jaak Panksepp' },
          { letter: 'C', text: 'Sophie Scott' },
          { letter: 'D', text: 'Robin Dunbar' }
        ]
      },
      {
        id: 'sentences',
        instructions:
          'Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
        tip: 'Kelimeleri metinden aynen alın ve yazımına dikkat edin. Kelime sınırını aşan cevap yanlış sayılır. Yazdığınız kelimenin cümleye dilbilgisi olarak uyduğunu kontrol edin.',
        maxWords: 2,
        allowNumber: true
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'information',
        questionText: 'a description of a sound that humans cannot hear',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'C',
        evidence: 'rats make high-pitched sounds, too high for humans to hear',
        explanation: 'Paragraph C: rats "make high-pitched sounds, too high for humans to hear". "Too high for humans to hear" = "humans cannot hear".'
      },
      {
        id: 2,
        groupId: 'information',
        questionText: 'examples of the kind of remark that people often laugh after',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'B',
        evidence: "such as 'I'll see you later' or 'It was nice meeting you too'",
        explanation: 'Paragraph B gives two examples of ordinary comments that people laughed after: "I\'ll see you later" and "It was nice meeting you too". "Such as" introduces examples.'
      },
      {
        id: 3,
        groupId: 'information',
        questionText: 'a warning not to believe a claim about laughter',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'F',
        evidence: 'claims that laughter can cure illness are not supported by strong evidence',
        explanation: 'Paragraph F: "claims that laughter can cure illness are not supported by strong evidence". The writer is warning the reader not to believe this claim.'
      },
      {
        id: 4,
        groupId: 'information',
        questionText: 'the reason why some television programmes include recorded laughter',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'E',
        evidence: "This is why many television comedies have used recorded laughter",
        explanation: 'Paragraph E: laughter is contagious, and "This is why many television comedies have used recorded laughter". "This is why" points back to the reason.'
      },
      {
        id: 5,
        groupId: 'researchers',
        questionText: 'Animals other than humans may enjoy a playful activity.',
        questionType: 'matching_features',
        options: [],
        correctAnswer: 'B',
        evidence: 'The rats seemed to enjoy being tickled',
        explanation: 'Jaak Panksepp (paragraph C): "The rats seemed to enjoy being tickled and would follow the hand that had tickled them." Rats are animals other than humans, and tickling is playful.'
      },
      {
        id: 6,
        groupId: 'researchers',
        questionText: 'Laughter can help people to deal with physical discomfort.',
        questionType: 'matching_features',
        options: [],
        correctAnswer: 'D',
        evidence: 'people could put up with more pain after watching a comedy',
        explanation: 'Robin Dunbar (paragraph F): people "could put up with more pain after watching a comedy". "Put up with more pain" = "deal with physical discomfort".'
      },
      {
        id: 7,
        groupId: 'researchers',
        questionText: 'People are usually able to recognise laughter that is not genuine.',
        questionType: 'matching_features',
        options: [],
        correctAnswer: 'C',
        evidence: 'people can usually tell the difference between real laughter and laughter that is produced on purpose',
        explanation: 'Sophie Scott (paragraph D): "people can usually tell the difference between real laughter and laughter that is produced on purpose". Laughter produced on purpose is not genuine.'
      },
      {
        id: 8,
        groupId: 'researchers',
        questionText: 'The person telling a story usually laughs more than the people hearing it.',
        questionType: 'matching_features',
        options: [],
        correctAnswer: 'A',
        evidence: 'the person who was speaking usually laughed more than the people who were listening',
        explanation: 'Robert Provine (paragraph B): "the person who was speaking usually laughed more than the people who were listening".'
      },
      {
        id: 9,
        groupId: 'researchers',
        questionText: 'Laughter helps people to show that they get on well with each other.',
        questionType: 'matching_features',
        options: [],
        correctAnswer: 'C',
        evidence: 'laughing together helps people to show that they like and agree with each other',
        explanation: 'Sophie Scott (paragraph D): "laughing together helps people to show that they like and agree with each other". "Like and agree with each other" = "get on well". This is the second statement that matches Scott.'
      },
      {
        id: 10,
        groupId: 'sentences',
        questionText: 'Provine and his students listened to conversations in places such as shopping centres and university ________.',
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'campuses',
        evidence: 'such as shopping centres and university campuses',
        explanation: 'Paragraph B: "public places, such as shopping centres and university campuses". The gap needs a plural noun after "university".'
      },
      {
        id: 11,
        groupId: 'sentences',
        questionText: 'People are about ________ times more likely to laugh with others than when they are alone.',
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'thirty',
        acceptedAnswers: ['30'],
        evidence: 'about thirty times more likely to laugh when they were with others',
        explanation: 'Paragraph B: people were "about thirty times more likely to laugh when they were with others than when they were alone". Both "thirty" and "30" are accepted.'
      },
      {
        id: 12,
        groupId: 'sentences',
        questionText: 'During play fights, chimpanzees make a breathy ________ sound.',
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'panting',
        evidence: 'make a breathy panting sound during play fights',
        explanation: 'Paragraph C: apes "make a breathy panting sound during play fights". The gap is between "breathy" and "sound", so it is a describing word: "panting".'
      },
      {
        id: 13,
        groupId: 'sentences',
        questionText: 'Laughing together can reduce ________ after people disagree.',
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'tension',
        evidence: 'it can reduce tension after a disagreement',
        explanation: 'Paragraph D: laughing together "can reduce tension after a disagreement". "A disagreement" in the passage = "people disagree" in the sentence.'
      },
      {
        id: 14,
        groupId: 'sentences',
        questionText: "Robin Dunbar's study on laughter and pain was carried out at ________.",
        questionType: 'sentence_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'Oxford University',
        acceptedAnswers: ['Oxford'],
        evidence: 'A study at Oxford University led by Robin Dunbar',
        explanation: 'Paragraph F: "A study at Oxford University led by Robin Dunbar". "Oxford" alone is also accepted.'
      }
    ],
    createdAt: new Date('2026-11-08')
  },
  {
    id: 'ielts_8',
    title: 'Buildings That Cool Themselves',
    topic: 'Architecture & Environment',
    difficulty: 'Upper Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 693,
    estimatedTime: 20,
    passage: `Modern cities increasingly rely on mechanical air conditioning to keep offices and apartments comfortable. As summers grow hotter, cooling accounts for a rising share of electricity demand, and in some hot cities it can use more than half of all power on peak afternoons. Yet air conditioners create an awkward trap: they cool the inside of a building by pumping heat straight out into the street, making the surrounding city even warmer. Worse still, many modern towers are wrapped in huge sheets of glass, which trap solar heat like a greenhouse. Although mechanical cooling will remain necessary in extreme heat, architects are now looking back at older designs that kept people comfortable long before electricity existed.

One of the oldest examples comes from the desert city of Yazd in central Iran, where summer temperatures regularly pass forty degrees Celsius. For more than a thousand years, builders there have topped houses with tall chimneys known as windcatchers, or badgirs. These towers catch cooler breezes moving several metres above the dusty streets and guide the air down into living rooms below. In some houses, the incoming air passes over a small underground pool or water channel, cooling it further through evaporation before it circulates. When the wind drops at night, the tower works in reverse, drawing warm indoor air upwards and out through the roof.

Across the Mediterranean, North Africa and South Asia, builders used several other passive techniques that worked together rather than relying on a single device. Thick walls made of stone or mud brick absorbed heat slowly during the day, keeping interiors cool until evening, and then released that warmth after sunset when desert air turned chilly. Narrow, winding streets shaded neighbouring houses from direct sunlight, while central courtyards acted as pockets of cool air sheltered by trees and balconies. Even the colour of buildings mattered: whitewashed walls reflected sunlight away instead of soaking it up, a simple practice that modern researchers have found can lower surface temperatures by several degrees.

Passive cooling is not limited to historic homes. One of the best-known modern examples is the Eastgate Centre, an office and shopping complex opened in 1996 in Harare, Zimbabwe. Its architect, Mick Pearce, studied the tall earthen mounds built by African termites. Contrary to popular belief, termites do not live inside the mound itself; they farm a fungus underground that needs a steady temperature to survive, and the mound acts as a lung, using tiny vents to draw in cool air and release warm air. Inspired by this, Pearce designed Eastgate with a concrete structure that absorbs heat during the day and releases it at night as cool air is drawn through hollow floors by low-energy fans. The building uses roughly ten per cent of the energy of a similar air-conditioned office block, saving its owners millions of dollars.

It would be unrealistic, however, to imagine that passive cooling can replace air conditioning everywhere. Most traditional designs rely on a large drop in temperature between day and night, or on dry air that allows water to evaporate easily. In coastal cities that remain hot and humid after dark, such as Singapore or Mumbai, opening windows at night brings little relief, and thick walls cannot cool down properly. Retrofitting older glass skyscrapers is also expensive and technically difficult. For these reasons, many engineers argue that the real future lies in hybrid buildings, which use shade, natural airflow and reflective surfaces to do most of the work, switching on mechanical cooling only during the hottest weeks of the year.

In my view, the biggest obstacle to cooler, lower-energy buildings is not a lack of technology, but a habit of design. For decades, architects and developers treated glass towers as a universal symbol of wealth and progress, building almost identical offices in chilly northern capitals and scorching desert cities alike. That one-size-fits-all approach made sense only when energy seemed cheap and unlimited. Today, designing a building that responds to its local climate is no longer a nostalgic luxury; it is a practical necessity. If cities combine ancient passive principles with modern materials and smart controls, they can stay liveable without overloading the power grid.`,
    questionGroups: [
      {
        id: 'headings',
        instructions:
          'The passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings below. There are more headings than paragraphs, so you will not use them all.',
        tip: 'Önce her paragrafın ilk ve son cümlelerine bakıp paragrafın bütün olarak ne anlattığını özetleyin. Metindeki tek bir kelimeyi tekrar eden başlıklar genelde çeldiricidir.',
        optionsTitle: 'List of Headings',
        example: { prompt: 'Paragraph A', answer: 'iv' },
        options: [
          { letter: 'i', text: 'Why passive design cannot solve every climate problem' },
          { letter: 'ii', text: 'Learning from insects to cool a modern building' },
          { letter: 'iii', text: 'Why glass towers are cheaper to build than stone houses' },
          { letter: 'iv', text: 'A modern habit that makes cities even hotter' },
          { letter: 'v', text: 'Changing how architects think about local climates' },
          { letter: 'vi', text: 'How a single tower directs air into desert homes' },
          { letter: 'vii', text: 'Everyday building choices that worked together in hot regions' },
          { letter: 'viii', text: 'The failure of traditional courtyards in modern cities' }
        ]
      },
      {
        id: 'notes',
        instructions:
          'Complete the notes below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
        tip: 'Notlar metindeki sırayı takip eder. Her boşluğa ne tür bir kelime (isim, sayı, sıfat+isim) gerektiğini önce tahmin edin ve kelimeleri metinden aynen alın; iki kelime sınırını aşmayın.',
        maxWords: 2,
        allowNumber: true,
        summaryTitle: 'Examples of passive cooling',
        summary: [
          'Yazd, Iran – windcatchers direct cooler air into homes; in some houses it passes over an underground [[6]] or water channel',
          'Traditional hot-climate towns – thick walls of stone or [[7]] absorb heat during the day and release it at night',
          'Whitewashed walls reflect sunlight and can lower [[8]] by several degrees',
          'Eastgate Centre, Harare (opened in [[9]]) – inspired by African termite mounds that keep an underground [[10]] at a steady temperature'
        ].join('\n')
      },
      {
        id: 'ynng',
        instructions:
          'Do the following statements agree with the claims of the writer in the passage? Choose YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.',
        tip: 'Bu sorular yazarın görüş ve iddialarını yoklar. "In my view", "it would be unrealistic", "no longer a nostalgic luxury" gibi ifadelere dikkat edin. Metinde geçmeyen bir öneri ya da yasak varsa NOT GIVEN seçin.',
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'headings',
        questionText: 'Paragraph B',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'vi',
        evidence: 'These towers catch cooler breezes moving several metres above the dusty streets and guide the air down into living rooms below.',
        explanation: 'Paragraph B explains how windcatchers (tall chimney-like towers) in the desert city of Yazd direct cooler breezes into homes and pull warm air out at night.'
      },
      {
        id: 2,
        groupId: 'headings',
        questionText: 'Paragraph C',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'vii',
        evidence: 'builders used several other passive techniques that worked together rather than relying on a single device',
        explanation: 'Paragraph C describes how thick walls, narrow streets, courtyards and whitewashed walls worked together in hot regions. Heading viii is a distractor because courtyards are presented as effective, not failures.'
      },
      {
        id: 3,
        groupId: 'headings',
        questionText: 'Paragraph D',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'ii',
        evidence: 'Its architect, Mick Pearce, studied the tall earthen mounds built by African termites.',
        explanation: 'Paragraph D describes the modern Eastgate Centre in Harare, whose cooling design was inspired by African termites (insects).'
      },
      {
        id: 4,
        groupId: 'headings',
        questionText: 'Paragraph E',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'i',
        evidence: 'It would be unrealistic, however, to imagine that passive cooling can replace air conditioning everywhere.',
        explanation: 'Paragraph E explains the limits of passive cooling in hot, humid coastal cities and older skyscrapers, showing why it cannot solve every climate problem on its own.'
      },
      {
        id: 5,
        groupId: 'headings',
        questionText: 'Paragraph F',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'v',
        evidence: 'Today, designing a building that responds to its local climate is no longer a nostalgic luxury; it is a practical necessity.',
        explanation: 'Paragraph F argues that architects and developers need to give up the habit of building identical glass towers everywhere and design for local climates instead.'
      },
      {
        id: 6,
        groupId: 'notes',
        questionText: 'In some houses in Yazd, incoming air passes over an underground ________ or water channel.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'pool',
        evidence: 'the incoming air passes over a small underground pool or water channel',
        explanation: 'Paragraph B: "the incoming air passes over a small underground pool or water channel". Since "underground" is already in the note, the missing noun is "pool".'
      },
      {
        id: 7,
        groupId: 'notes',
        questionText: 'Traditional hot-climate towns used thick walls of stone or ________.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'mud brick',
        evidence: 'Thick walls made of stone or mud brick absorbed heat slowly during the day',
        explanation: 'Paragraph C: "Thick walls made of stone or mud brick absorbed heat slowly during the day". "Mud brick" fits the two-word limit.'
      },
      {
        id: 8,
        groupId: 'notes',
        questionText: 'Whitewashed walls reflect sunlight and can lower ________ by several degrees.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'surface temperatures',
        evidence: 'whitewashed walls reflected sunlight away instead of soaking it up, a simple practice that modern researchers have found can lower surface temperatures by several degrees',
        explanation: 'Paragraph C: whitewashed walls "can lower surface temperatures by several degrees". Both words are needed for the full meaning, and the answer must be plural ("temperatures").'
      },
      {
        id: 9,
        groupId: 'notes',
        questionText: 'The Eastgate Centre in Harare opened in ________.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: '1996',
        evidence: 'an office and shopping complex opened in 1996 in Harare, Zimbabwe',
        explanation: 'Paragraph D states that the Eastgate Centre "opened in 1996 in Harare, Zimbabwe".'
      },
      {
        id: 10,
        groupId: 'notes',
        questionText: 'Termites build mounds that keep an underground ________ at a steady temperature.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'fungus',
        evidence: 'they farm a fungus underground that needs a steady temperature to survive',
        explanation: 'Paragraph D: termites "farm a fungus underground that needs a steady temperature to survive".'
      },
      {
        id: 11,
        groupId: 'ynng',
        questionText: 'In extreme heat, buildings will still require some mechanical cooling.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'YES',
        evidence: 'Although mechanical cooling will remain necessary in extreme heat',
        explanation: 'YES. Paragraph A clearly states that "mechanical cooling will remain necessary in extreme heat". "Remain necessary" = "will still require".'
      },
      {
        id: 12,
        groupId: 'ynng',
        questionText: 'Traditional passive designs work just as well in humid coastal cities as they do in dry areas.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'NO',
        evidence: 'In coastal cities that remain hot and humid after dark, such as Singapore or Mumbai, opening windows at night brings little relief, and thick walls cannot cool down properly.',
        explanation: 'NO. Paragraph E explains that traditional designs rely on dry air or cool nights, whereas in hot, humid coastal cities they bring little relief and thick walls cannot cool down properly.'
      },
      {
        id: 13,
        groupId: 'ynng',
        questionText: 'Governments should pass laws to ban glass office towers in desert cities.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'architects and developers treated glass towers as a universal symbol of wealth and progress, building almost identical offices in chilly northern capitals and scorching desert cities alike',
        explanation: 'NOT GIVEN. Paragraph F criticises building identical glass towers in desert cities, but the writer never mentions governments passing laws or banning them.'
      },
      {
        id: 14,
        groupId: 'ynng',
        questionText: 'Established design habits are a greater barrier to low-energy buildings than a shortage of technology.',
        questionType: 'yes_no_not_given',
        answerFormat: 'ynng',
        options: [],
        correctAnswer: 'YES',
        evidence: 'In my view, the biggest obstacle to cooler, lower-energy buildings is not a lack of technology, but a habit of design.',
        explanation: 'YES. Paragraph F: "In my view, the biggest obstacle to cooler, lower-energy buildings is not a lack of technology, but a habit of design." "Obstacle" = "barrier", and "lack of technology" = "shortage of technology".'
      }
    ],
    createdAt: new Date('2026-11-30')
  },
  {
    id: 'ielts_9',
    title: "A Frozen Bank for the World's Seeds",
    topic: 'Science & Food',
    difficulty: 'Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 539,
    estimatedTime: 20,
    passage: `Far inside the Arctic Circle, on a remote Norwegian island called Spitsbergen, a concrete doorway sticks out of a snow-covered hillside. Behind that doorway lies a long tunnel cut deep into a frozen mountain. This is the Svalbard Global Seed Vault, which opened in 2008 to protect the world's food supply. Inside its cold underground rooms sit boxes containing more than a million samples of crop seeds, including thousands of kinds of wheat, rice, beans and maize sent by countries all over the planet.

Why does the world need a seed vault? Around the globe, there are already more than a thousand smaller seed banks that store local varieties of crops. These varieties matter because a rare type of wheat or rice might resist a new plant disease or survive a dry summer. However, ordinary seed banks are vulnerable to floods, power cuts, fires and war. The Svalbard vault works like a safety deposit box in a bank: countries send spare copies of their seeds to Norway, and only the country that owns a box has the right to open it or ask for its seeds back.

Spitsbergen was chosen carefully for this job. The island lies about 1,300 kilometres from the North Pole and has no earthquakes or volcanoes. Even better, the mountain is permanently frozen rock known as permafrost. Normally, electric cooling machines keep the storage rooms at minus eighteen degrees Celsius, a temperature at which many seeds can stay alive for hundreds of years. If the electricity ever fails, the surrounding frozen rock will keep the seeds cold for months, giving engineers plenty of time to repair the system.

For its first seven years, the vault only received seeds and never sent any back. That changed in 2015, when researchers working on crops for dry regions asked to withdraw their samples. Their main seed bank in Aleppo, Syria, had been badly damaged during the war, making it impossible to reach the original collection. Thanks to the backup copies stored in Svalbard, the scientists were able to grow new plants in Lebanon and Morocco, harvest fresh seeds, and send a fresh set back to Norway a few years later.

Despite its remote location, the vault is not completely safe from climate change. In 2016, after an unusually warm and wet autumn, melted snow and rainwater flooded the entrance tunnel and froze into solid ice. None of the seeds were harmed, because the water stopped well short of the storage rooms, which sit 120 metres inside the mountain. Even so, the Norwegian government spent millions of euros rebuilding the tunnel with waterproof walls and moving electrical equipment outside, where it produces no heat inside the rock.

The Svalbard vault also has clear limits. It is built for dry seeds, so it cannot store crops that are normally grown from roots, cuttings or fresh fruit rather than dried seeds, such as bananas, apples and potatoes. Those plants have to be kept alive in special fields or laboratories instead. Still, as extreme weather becomes more common, farmers and scientists agree that protecting crop diversity has never been more important. A single frozen mountain cannot feed the world on its own, but it offers a vital insurance policy for the future.`,
    questionGroups: [
      {
        id: 'mc',
        instructions: 'Choose the correct letter, A, B, C or D.',
        tip: 'Önce soruyu okuyup metinde ilgili paragrafı bulun, sonra dört seçeneği tek tek metinle karşılaştırın. Doğru seçenek çoğu zaman metindeki fikri farklı kelimelerle anlatır.'
      },
      {
        id: 'tfng',
        instructions: TFNG_INSTRUCTIONS,
        tip: TFNG_TIP
      },
      {
        id: 'short',
        instructions:
          'Answer the questions below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
        tip: 'Soru kelimesine (what, which, how far, where) bakarak ne tür bir bilgi arandığını belirleyin. Kelimeleri metinden aynen alın; en fazla iki kelime ve/veya bir sayı yazın. Bu sorular metindeki sırayı takip eder.',
        maxWords: 2,
        allowNumber: true
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'mc',
        questionText: 'Why are rare local varieties of crops worth keeping?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'They usually grow faster than modern crops.' },
          { letter: 'B', text: 'They are cheaper for farmers to buy.' },
          { letter: 'C', text: 'They may survive dry weather or new plant diseases.' },
          { letter: 'D', text: 'They taste better than ordinary wheat and rice.' }
        ],
        correctAnswer: 'C',
        evidence: 'a rare type of wheat or rice might resist a new plant disease or survive a dry summer',
        explanation: 'Paragraph B explains that rare varieties matter because they "might resist a new plant disease or survive a dry summer". Growing speed, price and taste are never mentioned.'
      },
      {
        id: 2,
        groupId: 'mc',
        questionText: 'Why is the vault compared to a safety deposit box in a bank?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'Countries have to pay a high fee to store their seeds there.' },
          { letter: 'B', text: 'Only the country that owns a box can open it or ask for its seeds back.' },
          { letter: 'C', text: 'Armed guards watch the entrance tunnel day and night.' },
          { letter: 'D', text: 'Countries can freely borrow seeds from any other box.' }
        ],
        correctAnswer: 'B',
        evidence: 'only the country that owns a box has the right to open it or ask for its seeds back',
        explanation: 'Paragraph B explains the comparison right after the colon: countries send spare copies, and "only the country that owns a box has the right to open it or ask for its seeds back".'
      },
      {
        id: 3,
        groupId: 'mc',
        questionText: 'Why was Spitsbergen a good location for the seed vault?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: "It is close to Europe's largest farming regions." },
          { letter: 'B', text: 'It receives almost no rain or snow during the year.' },
          { letter: 'C', text: 'It already had an empty mine ready to use.' },
          { letter: 'D', text: 'It has permanently frozen rock and no earthquakes or volcanoes.' }
        ],
        correctAnswer: 'D',
        evidence: 'has no earthquakes or volcanoes. Even better, the mountain is permanently frozen rock known as permafrost.',
        explanation: 'Paragraph C gives two key reasons Spitsbergen was chosen: it "has no earthquakes or volcanoes" and the mountain is "permanently frozen rock known as permafrost".'
      },
      {
        id: 4,
        groupId: 'mc',
        questionText: 'What did the Norwegian government do after water flooded the entrance tunnel in 2016?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'It rebuilt the tunnel with waterproof walls and moved electrical equipment outside.' },
          { letter: 'B', text: 'It moved the seed boxes to a higher mountain nearby.' },
          { letter: 'C', text: 'It replaced the damaged seeds from other seed banks.' },
          { letter: 'D', text: 'It stopped accepting new seeds for several years.' }
        ],
        correctAnswer: 'A',
        evidence: 'rebuilding the tunnel with waterproof walls and moving electrical equipment outside',
        explanation: 'Paragraph E says none of the seeds were harmed, but the government spent millions of euros "rebuilding the tunnel with waterproof walls and moving electrical equipment outside".'
      },
      {
        id: 5,
        groupId: 'tfng',
        questionText: 'The Svalbard Global Seed Vault stores over one million seed samples.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'containing more than a million samples of crop seeds',
        explanation: 'TRUE. Paragraph A says the boxes hold "more than a million samples of crop seeds". "More than a million" = "over one million".'
      },
      {
        id: 6,
        groupId: 'tfng',
        questionText: 'If the electricity fails, the seeds in the vault will warm up within a few days.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'If the electricity ever fails, the surrounding frozen rock will keep the seeds cold for months',
        explanation: 'FALSE. Paragraph C states that if the electricity fails, "the surrounding frozen rock will keep the seeds cold for months", not warm up within days.'
      },
      {
        id: 7,
        groupId: 'tfng',
        questionText: 'The researchers from Aleppo had to pay a fee to take their seeds out of the vault.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'researchers working on crops for dry regions asked to withdraw their samples',
        explanation: 'NOT GIVEN. Paragraph D describes how the researchers withdrew their backup samples in 2015, but it says nothing about paying a fee.'
      },
      {
        id: 8,
        groupId: 'tfng',
        questionText: 'After growing new plants from the backup seeds, the scientists later returned fresh seeds to Norway.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'harvest fresh seeds, and send a fresh set back to Norway a few years later',
        explanation: 'TRUE. Paragraph D: the scientists were able to grow new plants, "harvest fresh seeds, and send a fresh set back to Norway a few years later".'
      },
      {
        id: 9,
        groupId: 'tfng',
        questionText: 'All major food crops can be kept safely inside the Svalbard vault.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'it cannot store crops that are normally grown from roots, cuttings or fresh fruit rather than dried seeds, such as bananas, apples and potatoes',
        explanation: 'FALSE. Paragraph F explains that the vault "cannot store crops that are normally grown from roots, cuttings or fresh fruit rather than dried seeds, such as bananas, apples and potatoes".'
      },
      {
        id: 10,
        groupId: 'short',
        questionText: 'In what year did the Svalbard Global Seed Vault open?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: '2008',
        evidence: 'This is the Svalbard Global Seed Vault, which opened in 2008',
        explanation: 'Paragraph A states that the Svalbard Global Seed Vault "opened in 2008".'
      },
      {
        id: 11,
        groupId: 'short',
        questionText: 'What is the permanently frozen rock inside the mountain called?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'permafrost',
        evidence: 'the mountain is permanently frozen rock known as permafrost',
        explanation: 'Paragraph C: "the mountain is permanently frozen rock known as permafrost". "Known as" introduces the exact term.'
      },
      {
        id: 12,
        groupId: 'short',
        questionText: 'In which city was the damaged seed bank that first withdrew seeds in 2015?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'Aleppo',
        acceptedAnswers: ['Aleppo, Syria'],
        evidence: 'Their main seed bank in Aleppo, Syria, had been badly damaged during the war',
        explanation: 'Paragraph D: "Their main seed bank in Aleppo, Syria, had been badly damaged during the war". The question asks for the city: "Aleppo".'
      },
      {
        id: 13,
        groupId: 'short',
        questionText: 'How far inside the mountain are the storage rooms located?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: '120 metres',
        evidence: 'the storage rooms, which sit 120 metres inside the mountain',
        explanation: 'Paragraph E: "the storage rooms, which sit 120 metres inside the mountain". Copy the exact spelling from the passage ("metres").'
      },
      {
        id: 14,
        groupId: 'short',
        questionText: 'Besides special fields, where are crops like bananas and potatoes kept alive?',
        questionType: 'short_answer',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'laboratories',
        evidence: 'Those plants have to be kept alive in special fields or laboratories instead.',
        explanation: 'Paragraph F: "Those plants have to be kept alive in special fields or laboratories instead." Since "special fields" is already in the question, the answer is "laboratories".'
      }
    ],
    createdAt: new Date('2026-12-08')
  },
  {
    id: 'ielts_10',
    title: 'The Story of Braille',
    topic: 'History & Communication',
    difficulty: 'Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 619,
    estimatedTime: 20,
    passage: `In 1812, a three-year-old boy named Louis Braille was playing in his father's leather workshop near Paris when he accidentally injured one eye with a sharp tool. An infection soon spread to his other eye, leaving him completely blind by the age of five. Even so, Louis was bright and determined to learn, and at ten he won a place at a special school for blind children in Paris. There, students were taught to read books with large raised letters pressed into thick paper. However, the system had serious drawbacks: the books were huge, expensive and very slow to read, because fingers had to trace the shape of every letter one by one.

The breakthrough came in 1821, when a former French army officer called Charles Barbier visited the school. Barbier had invented a system known as 'night writing', originally designed so that soldiers could read silent messages in the dark without lighting a lamp that might alert the enemy. Instead of ordinary letters, his code used raised dots punched into cardboard to represent sounds. The students were excited by the idea, yet Barbier's version was difficult to learn: each symbol used up to twelve dots arranged in two tall columns, which was too large to fit neatly under a single fingertip.

Louis Braille, still only a teenager, realised that the idea of raised dots was brilliant, even if Barbier's version was too complicated. Over the next three years, working in his spare time, he simplified the code completely. Instead of twelve dots representing sounds, Braille reduced each cell to just six dots arranged in two columns of three. A reader could feel the entire pattern with a single touch of one finger, without moving it up and down. By changing which of the six dots were raised, Braille created sixty-three combinations – enough for every letter of the alphabet, punctuation marks, numbers, and later even musical notes.

Braille published his system in 1829, when he was twenty years old, and soon became a teacher at the same school. His students picked up the six-dot code quickly and loved it, not least because they could also write it themselves using a simple pointed tool and a metal guide. Yet for years, many sighted teachers and school directors refused to accept it. They worried that a code so different from ordinary printed letters would cut blind people off from the rest of society, and one director even banned students from using it in class. Sadly, Louis Braille died in 1852, two years before his own school officially adopted his system.

After Braille's death, his invention gradually spread across Europe and then around the world. Because the six-dot grid is so flexible, educators were able to adapt it to almost every written language, including Greek, Arabic, Chinese and Japanese, as well as mathematics and science symbols. Over time, special typewriters and printing presses made braille books far quicker to produce, and public places began adding braille labels to lift buttons, medicine packets and bank notes so that blind people could navigate everyday life more independently.

Today, some people wonder whether braille is still necessary, now that smartphones and computers can read text aloud automatically. Listening to audio books and screen readers is certainly convenient, and far fewer blind children learn braille than in the past. Nevertheless, literacy experts argue that hearing a text is not the same as reading it. Braille allows people to see how words are spelled, study maths or foreign languages carefully, and read silently at their own pace. Modern electronic braille displays, which raise and lower tiny pins to match the words on a screen, are now helping Louis Braille's two-hundred-year-old code stay relevant in the digital age.`,
    questionGroups: [
      {
        id: 'headings',
        instructions:
          'The passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings below. There are more headings than paragraphs, so you will not use them all.',
        tip: 'Her paragrafın bütün olarak ana fikrini bulun; özellikle ilk ve son cümlelere dikkat edin. Paragrafta geçen tek bir kelimeyi tekrar eden başlıklar genelde çeldiricidir.',
        optionsTitle: 'List of Headings',
        example: { prompt: 'Paragraph A', answer: 'iii' },
        options: [
          { letter: 'i', text: 'A military idea that was too complex for fingertips' },
          { letter: 'ii', text: 'Why braille still matters in a world of spoken technology' },
          { letter: 'iii', text: 'A difficult early way of reading for blind students' },
          { letter: 'iv', text: 'How braille spread into new languages and daily life' },
          { letter: 'v', text: 'A simpler pattern designed by a teenage student' },
          { letter: 'vi', text: 'Why modern computers can no longer work with braille' },
          { letter: 'vii', text: 'Early enthusiasm from pupils, but resistance from adults' },
          { letter: 'viii', text: 'How Louis Braille became rich from his invention' }
        ]
      },
      {
        id: 'tfng',
        instructions: TFNG_INSTRUCTIONS,
        tip: TFNG_TIP
      },
      {
        id: 'summary',
        instructions: 'Complete the summary using the list of words, A–I, below.',
        tip: 'Önce her boşluğa ne tür bir kelime (isim, sıfat, zarf, fiil) gerektiğini belirleyin ve kutudaki yalnızca o türdeki kelimeleri inceleyin. Kutuda fazladan ve zıt anlamlı kelimeler vardır; anlamı metnin son paragrafıyla doğrulayın.',
        optionsTitle: 'List of Words',
        wordBox: true,
        options: [
          { letter: 'A', text: 'spelled' },
          { letter: 'B', text: 'fewer' },
          { letter: 'C', text: 'louder' },
          { letter: 'D', text: 'pins' },
          { letter: 'E', text: 'more' },
          { letter: 'F', text: 'useful' },
          { letter: 'G', text: 'silently' },
          { letter: 'H', text: 'expensive' },
          { letter: 'I', text: 'buttons' }
        ],
        summaryTitle: 'Braille in the digital age',
        summary:
          "Because smartphones and computers can now read text aloud, [[10]] blind children learn braille today than in the past. However, experts point out that listening is not the same as reading. Braille helps people to read [[11]] at their own speed and to see how words are [[12]]. Electronic braille displays use moving [[13]] to show words from a screen, helping Louis Braille's invention stay [[14]] today."
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'headings',
        questionText: 'Paragraph B',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'i',
        evidence: 'each symbol used up to twelve dots arranged in two tall columns, which was too large to fit neatly under a single fingertip',
        explanation: "Paragraph B describes Charles Barbier's army 'night writing' system and explains why its twelve-dot symbols were too large and complicated to feel under a single fingertip."
      },
      {
        id: 2,
        groupId: 'headings',
        questionText: 'Paragraph C',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'v',
        evidence: 'Louis Braille, still only a teenager, realised that the idea of raised dots was brilliant, even if Barbier\'s version was too complicated.',
        explanation: 'Paragraph C explains how Louis Braille, while still a teenager, simplified the twelve-dot code into a six-dot cell that could be felt in a single touch.'
      },
      {
        id: 3,
        groupId: 'headings',
        questionText: 'Paragraph D',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'vii',
        evidence: 'His students picked up the six-dot code quickly and loved it',
        explanation: 'Paragraph D contrasts how quickly students learned and loved the code with how sighted teachers and school directors resisted and even banned it.'
      },
      {
        id: 4,
        groupId: 'headings',
        questionText: 'Paragraph E',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'iv',
        evidence: 'educators were able to adapt it to almost every written language, including Greek, Arabic, Chinese and Japanese',
        explanation: 'Paragraph E explains how braille spread globally into many languages and entered everyday life on lift buttons, medicine packets and bank notes.'
      },
      {
        id: 5,
        groupId: 'headings',
        questionText: 'Paragraph F',
        questionType: 'matching_headings',
        options: [],
        correctAnswer: 'ii',
        evidence: 'Nevertheless, literacy experts argue that hearing a text is not the same as reading it.',
        explanation: 'Paragraph F explains why braille remains valuable even when smartphones and screen readers can read text aloud. Heading vi is the opposite of what the paragraph says about electronic braille displays.'
      },
      {
        id: 6,
        groupId: 'tfng',
        questionText: 'Barbier originally created his dot system so soldiers could read messages without using light.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'originally designed so that soldiers could read silent messages in the dark without lighting a lamp that might alert the enemy',
        explanation: 'TRUE. Paragraph B says Barbier\'s system was "originally designed so that soldiers could read silent messages in the dark without lighting a lamp".'
      },
      {
        id: 7,
        groupId: 'tfng',
        questionText: "In Louis Braille's system, readers had to move their finger up and down to feel each symbol.",
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'FALSE',
        evidence: 'A reader could feel the entire pattern with a single touch of one finger, without moving it up and down.',
        explanation: 'FALSE. Paragraph C explicitly states that readers could feel the whole pattern "with a single touch of one finger, without moving it up and down".'
      },
      {
        id: 8,
        groupId: 'tfng',
        questionText: 'Louis Braille did not live to see his own school officially adopt his system.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'TRUE',
        evidence: 'Sadly, Louis Braille died in 1852, two years before his own school officially adopted his system.',
        explanation: 'TRUE. Paragraph D states that Louis Braille died in 1852, "two years before his own school officially adopted his system".'
      },
      {
        id: 9,
        groupId: 'tfng',
        questionText: 'Japanese was the first non-European language to adapt the braille alphabet.',
        questionType: 'true_false_not_given',
        answerFormat: 'tfng',
        options: [],
        correctAnswer: 'NOT GIVEN',
        evidence: 'including Greek, Arabic, Chinese and Japanese',
        explanation: 'NOT GIVEN. Paragraph E mentions Greek, Arabic, Chinese and Japanese as languages braille was adapted to, but never says which non-European language was first.'
      },
      {
        id: 10,
        groupId: 'summary',
        questionText: 'Because smartphones and computers can now read text aloud, ________ blind children learn braille today than in the past.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'B',
        evidence: 'far fewer blind children learn braille than in the past',
        explanation: 'Paragraph F: "far fewer blind children learn braille than in the past". "More" (E) is the opposite of what the passage says.'
      },
      {
        id: 11,
        groupId: 'summary',
        questionText: 'Braille helps people to read ________ at their own speed.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'G',
        evidence: 'and read silently at their own pace',
        explanation: 'Paragraph F: braille allows people to "read silently at their own pace". "At their own speed" = "at their own pace".'
      },
      {
        id: 12,
        groupId: 'summary',
        questionText: 'Braille helps people to see how words are ________.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'A',
        evidence: 'Braille allows people to see how words are spelled',
        explanation: 'Paragraph F: "Braille allows people to see how words are spelled". After "are", we need a past participle ("spelled").'
      },
      {
        id: 13,
        groupId: 'summary',
        questionText: 'Electronic braille displays use moving ________ to show words from a screen.',
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'D',
        evidence: 'Modern electronic braille displays, which raise and lower tiny pins to match the words on a screen',
        explanation: 'Paragraph F: electronic braille displays "raise and lower tiny pins to match the words on a screen". "Buttons" (I) appears in paragraph E for lifts, not electronic displays.'
      },
      {
        id: 14,
        groupId: 'summary',
        questionText: "Electronic displays are helping Louis Braille's invention stay ________ today.",
        questionType: 'summary_completion',
        options: [],
        correctAnswer: 'F',
        evidence: "are now helping Louis Braille's two-hundred-year-old code stay relevant in the digital age",
        explanation: 'Paragraph F says electronic displays help the code "stay relevant in the digital age". "Useful" (F) paraphrases "relevant", whereas "expensive" (H) is not mentioned in paragraph F.'
      }
    ],
    createdAt: new Date('2026-12-20')
  },
  {
    id: 'ielts_11',
    title: 'Heating an Island with Volcanoes',
    topic: 'Energy & Geography',
    difficulty: 'Intermediate',
    format: 'ielts',
    labelParagraphs: true,
    wordCount: 567,
    estimatedTime: 20,
    passage: `Iceland sits just below the Arctic Circle, where winters are long, dark and cold. Yet visitors to the capital, Reykjavik, are often surprised to see people swimming comfortably in open-air pools even when snow is falling. The secret lies directly beneath the island. Iceland stands on a boundary where two huge plates of the Earth's crust are slowly pulling apart, allowing molten rock to rise close to the surface. As rainwater and melted snow sink deep underground, this hot rock heats the water up, creating a massive supply of natural heat known as geothermal energy.

Icelanders did not always rely on this underground heat. Until the twentieth century, most families burned imported coal or local peat to warm their homes, and the air in Reykjavik was often thick with smoke. The shift began in 1930, when the city built its first small pipeline from nearby hot springs to heat a school, a hospital and about seventy houses. When the price of imported oil jumped sharply during the 1970s, the government decided to invest heavily in drilling deeper wells across the country. Within a few decades, geothermal pipes had replaced coal and oil in almost every town.

Today, roughly nine out of ten Icelandic homes are heated by hot water pumped straight from underground. The water travels through insulated pipes to radiators inside buildings, and even after it cools slightly, it is not wasted. In Reykjavik and several other towns, leftover warm water is piped underneath pavements and car parks so that snow and ice melt automatically in winter. This reduces the need for salt trucks and lowers the number of people slipping on icy streets. The same hot water also fills more than a hundred public swimming pools, which serve as popular social meeting places all year round.

Geothermal energy does more than keep people warm; it also helps Iceland produce its own food and electricity. Deep wells tap super-heated steam that spins turbines to generate around a quarter of the country's electricity, while rivers and waterfalls provide the rest. Meanwhile, farmers channel underground heat into glass greenhouses so they can grow tomatoes, cucumbers, strawberries and flowers despite the short northern summer. Warm geothermal water is even used to dry fish and heat tanks at fish farms, turning a harsh climate into an unexpected advantage.

Harnessing heat from beneath the ground is not completely problem-free, however. Drilling a deep well is expensive, and there is always a risk that engineers will not find enough hot water where they expect it. Steam brought up from deep underground can also carry small amounts of natural gases, including sulphur, which gives some hot water a mild smell of boiled eggs and must be carefully monitored. In addition, power companies have to pump used water back into the rock in many areas so that underground pressure does not fall over time.

Could other countries copy Iceland's success? Places with active volcanoes, such as Kenya, New Zealand and Japan, already use geothermal power to generate electricity, and Kenya now gets nearly half of its power from underground steam. Most nations, however, do not sit on volcanic boundaries, so they cannot easily build large steam power stations. Even so, new drilling methods and ground-source heat pumps – which use milder warmth found just a few metres below ordinary soil – are allowing cooler, non-volcanic countries to tap a smaller share of the Earth's steady heat.`,
    questionGroups: [
      {
        id: 'information',
        instructions:
          'The passage has six paragraphs, A–F. Which paragraph contains the following information? NB You may use any letter more than once.',
        tip: 'Bu sorular metindeki sırayı takip etmez. Önce ifadedeki anahtar fikrin eş anlamlısını düşünün ("winter accidents" → "slipping on icy streets", "unpleasant smell" → "smell of boiled eggs"), sonra paragrafları hızlıca tarayın.',
        options: paragraphLetters(6),
        compactOptions: true
      },
      {
        id: 'notes',
        instructions:
          'Complete the notes below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
        tip: 'Notlar metindeki sırayı takip eder. Boşluktan önceki ve sonraki kelimelere bakarak ne tür bir kelime (isim, çoğul isim, sayı) gerektiğini belirleyin ve kelimeleri metinden aynen alın.',
        maxWords: 2,
        allowNumber: true,
        summaryTitle: 'How Iceland uses geothermal heat',
        summary: [
          '1930 – Reykjavik built its first pipeline to heat a school, a [[5]] and around 70 houses',
          'Today – roughly nine out of ten homes are heated by hot water sent through insulated [[6]]',
          'Leftover warm water runs underneath pavements and [[7]] to melt snow and ice',
          "Super-heated [[8]] spins turbines to generate around a quarter of Iceland's electricity",
          'Farmers heat glass [[9]] to grow tomatoes, cucumbers and strawberries'
        ].join('\n')
      },
      {
        id: 'mc',
        instructions: 'Choose the correct letter, A, B, C or D.',
        tip: 'Önce soruda geçen anahtar kavramı metinde bulun, sonra dört seçeneği tek tek o bölümle karşılaştırın. Özellikle "most" gibi miktar ifadelerine dikkat edin.',
      }
    ],
    questions: [
      {
        id: 1,
        groupId: 'information',
        questionText: 'a description of an unpleasant smell sometimes caused by geothermal water',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'E',
        evidence: 'which gives some hot water a mild smell of boiled eggs',
        explanation: 'Paragraph E mentions natural gases including sulphur, "which gives some hot water a mild smell of boiled eggs".'
      },
      {
        id: 2,
        groupId: 'information',
        questionText: 'an example of how leftover warm water helps prevent winter accidents',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'C',
        evidence: 'lowers the number of people slipping on icy streets',
        explanation: 'Paragraph C explains that leftover warm water melts snow under pavements and "lowers the number of people slipping on icy streets".'
      },
      {
        id: 3,
        groupId: 'information',
        questionText: "a figure showing how much of another country's electricity comes from underground steam",
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'F',
        evidence: 'Kenya now gets nearly half of its power from underground steam',
        explanation: 'Paragraph F gives a specific figure for another country: "Kenya now gets nearly half of its power from underground steam".'
      },
      {
        id: 4,
        groupId: 'information',
        questionText: 'the reason why the Icelandic government increased investment in drilling during the 1970s',
        questionType: 'matching_information',
        options: [],
        correctAnswer: 'B',
        evidence: 'When the price of imported oil jumped sharply during the 1970s, the government decided to invest heavily in drilling deeper wells across the country.',
        explanation: 'Paragraph B explains that the government invested heavily in deeper wells because "the price of imported oil jumped sharply during the 1970s".'
      },
      {
        id: 5,
        groupId: 'notes',
        questionText: 'In 1930, Reykjavik built its first pipeline to heat a school, a ________ and around 70 houses.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'hospital',
        evidence: 'to heat a school, a hospital and about seventy houses',
        explanation: 'Paragraph B: Reykjavik built its first small pipeline "to heat a school, a hospital and about seventy houses".'
      },
      {
        id: 6,
        groupId: 'notes',
        questionText: 'Today, hot water travels through insulated ________ to radiators inside homes.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'pipes',
        evidence: 'The water travels through insulated pipes to radiators inside buildings',
        explanation: 'Paragraph C: "The water travels through insulated pipes to radiators inside buildings". The gap needs the plural noun "pipes".'
      },
      {
        id: 7,
        groupId: 'notes',
        questionText: 'Leftover warm water runs underneath pavements and ________ to melt snow and ice.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'car parks',
        evidence: 'leftover warm water is piped underneath pavements and car parks so that snow and ice melt automatically in winter',
        explanation: 'Paragraph C: leftover warm water "is piped underneath pavements and car parks". Both words fit the two-word limit.'
      },
      {
        id: 8,
        groupId: 'notes',
        questionText: "Super-heated ________ spins turbines to generate around a quarter of Iceland's electricity.",
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'steam',
        evidence: "Deep wells tap super-heated steam that spins turbines to generate around a quarter of the country's electricity",
        explanation: 'Paragraph D: "Deep wells tap super-heated steam that spins turbines".'
      },
      {
        id: 9,
        groupId: 'notes',
        questionText: 'Farmers heat glass ________ to grow tomatoes, cucumbers and strawberries.',
        questionType: 'note_completion',
        answerFormat: 'text',
        options: [],
        correctAnswer: 'greenhouses',
        evidence: 'farmers channel underground heat into glass greenhouses so they can grow tomatoes, cucumbers, strawberries and flowers',
        explanation: 'Paragraph D: farmers "channel underground heat into glass greenhouses". The gap requires the plural noun "greenhouses".'
      },
      {
        id: 10,
        groupId: 'mc',
        questionText: 'Why does Iceland have such a large supply of natural underground heat?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'Its glaciers trap warm air beneath the snow.' },
          { letter: 'B', text: "Two plates of the Earth's crust are pulling apart beneath it, bringing hot rock near the surface." },
          { letter: 'C', text: 'Warm ocean currents heat the rock around its coastline.' },
          { letter: 'D', text: 'Underground coal deposits have been burning for centuries.' }
        ],
        correctAnswer: 'B',
        evidence: "two huge plates of the Earth's crust are slowly pulling apart, allowing molten rock to rise close to the surface",
        explanation: 'Paragraph A explains that two plates of the Earth\'s crust "are slowly pulling apart, allowing molten rock to rise close to the surface", which heats sinking water.'
      },
      {
        id: 11,
        groupId: 'mc',
        questionText: 'What was a problem in Reykjavik before geothermal heating became common?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'Water pipes broke every winter.' },
          { letter: 'B', text: 'Nearby hot springs dried up in summer.' },
          { letter: 'C', text: 'Burning coal and peat filled the air with smoke.' },
          { letter: 'D', text: 'Schools and hospitals had to close in winter.' }
        ],
        correctAnswer: 'C',
        evidence: 'most families burned imported coal or local peat to warm their homes, and the air in Reykjavik was often thick with smoke',
        explanation: 'Paragraph B states that families burned coal or peat and "the air in Reykjavik was often thick with smoke".'
      },
      {
        id: 12,
        groupId: 'mc',
        questionText: "Where does most of Iceland's electricity come from?",
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'rivers and waterfalls' },
          { letter: 'B', text: 'geothermal steam wells' },
          { letter: 'C', text: 'imported coal and oil' },
          { letter: 'D', text: 'coastal wind farms' }
        ],
        correctAnswer: 'A',
        evidence: "generate around a quarter of the country's electricity, while rivers and waterfalls provide the rest",
        explanation: 'Paragraph D says geothermal steam generates "around a quarter" (25%) of Iceland\'s electricity, "while rivers and waterfalls provide the rest" (about 75%, i.e. most of it).'
      },
      {
        id: 13,
        groupId: 'mc',
        questionText: 'Why do power companies often pump used water back into the rock?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'to remove the smell of sulphur from the steam' },
          { letter: 'B', text: 'to cool down volcanic rock near towns' },
          { letter: 'C', text: 'to stop rainwater from entering the wells' },
          { letter: 'D', text: 'to stop underground pressure from dropping over time' }
        ],
        correctAnswer: 'D',
        evidence: 'pump used water back into the rock in many areas so that underground pressure does not fall over time',
        explanation: 'Paragraph E explains that companies pump used water back into the rock "so that underground pressure does not fall over time". "Fall" = "dropping".'
      },
      {
        id: 14,
        groupId: 'mc',
        questionText: 'How can countries without volcanoes still make use of underground warmth?',
        questionType: 'multiple_choice',
        options: [
          { letter: 'A', text: 'by importing hot water through pipelines from volcanic neighbours' },
          { letter: 'B', text: 'by using ground-source heat pumps that draw mild heat from shallow soil' },
          { letter: 'C', text: 'by building steam power stations next to deep lakes' },
          { letter: 'D', text: 'by heating glass greenhouses with rainwater' }
        ],
        correctAnswer: 'B',
        evidence: "ground-source heat pumps – which use milder warmth found just a few metres below ordinary soil – are allowing cooler, non-volcanic countries to tap a smaller share of the Earth's steady heat",
        explanation: 'Paragraph F explains that "ground-source heat pumps – which use milder warmth found just a few metres below ordinary soil" allow non-volcanic countries to use Earth\'s warmth.'
      }
    ],
    createdAt: new Date('2026-12-27')
  }
];
