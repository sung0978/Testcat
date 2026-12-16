import { SKDQuestion } from '../types/exam';

export const POLRI_INGGRIS_QUESTIONS: SKDQuestion[] = [
  {
    id: 'ing-01',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Subject-Verb Agreement',
    prompt: 'The collection of forensic reports submitted yesterday ___ been reviewed by the senior investigator.',
    options: [
      { key: 'A', text: 'have' },
      { key: 'B', text: 'has' },
      { key: 'C', text: 'were' },
      { key: 'D', text: 'are' },
      { key: 'E', text: 'had being' },
    ],
    correctOption: 'B',
    explanation:
      'Subjek inti kalimat adalah kata benda tunggal "The collection" (bukan "reports"). Karena diikuti "been reviewed" dalam bentuk present perfect passive, kata kerja bantu yang tepat adalah "has".',
  },
  {
    id: 'ing-02',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Conditional Sentence Type 3',
    prompt: 'If the patrol team had arrived ten minutes earlier, they ___ the suspect at the harbor gate.',
    options: [
      { key: 'A', text: 'will intercept' },
      { key: 'B', text: 'would intercept' },
      { key: 'C', text: 'would have intercepted' },
      { key: 'D', text: 'had intercepted' },
      { key: 'E', text: 'intercepted' },
    ],
    correctOption: 'C',
    explanation:
      'Kalimat ini merupakan Conditional Sentence Type 3 (pengandaian masa lampau): If + Past Perfect (had arrived), S + would have + V3 (would have intercepted).',
  },
  {
    id: 'ing-03',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Passive Voice',
    prompt: 'Every digital transaction on the public portal ___ automatically by the security server right now.',
    options: [
      { key: 'A', text: 'is monitoring' },
      { key: 'B', text: 'is being monitored' },
      { key: 'C', text: 'monitored' },
      { key: 'D', text: 'was monitor' },
      { key: 'E', text: 'has monitoring' },
    ],
    correctOption: 'B',
    explanation:
      'Penanda waktu "right now" menunjukkan Present Continuous, dan subjek "Every digital transaction" bersifat pasif (dipantau). Pola Present Continuous Passive adalah is/am/are + being + V3 ("is being monitored").',
  },
  {
    id: 'ing-04',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Tenses (Past Perfect vs Simple Past)',
    prompt: 'By the time the rescue helicopter landed near the ridge, the local volunteers ___ all injured hikers to a safer shelter.',
    options: [
      { key: 'A', text: 'have moved' },
      { key: 'B', text: 'had moved' },
      { key: 'C', text: 'are moving' },
      { key: 'D', text: 'will move' },
      { key: 'E', text: 'move' },
    ],
    correctOption: 'B',
    explanation:
      'Kejadian pertama yang sudah tuntas sebelum kejadian lampau lain ("landed") menggunakan Past Perfect Tense: "had + V3" ("had moved").',
  },
  {
    id: 'ing-05',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Gerund after Preposition',
    prompt: 'Community officers play a vital role in ___ neighborhood disputes before they escalate into violence.',
    options: [
      { key: 'A', text: 'resolve' },
      { key: 'B', text: 'to resolve' },
      { key: 'C', text: 'resolving' },
      { key: 'D', text: 'resolved' },
      { key: 'E', text: 'resolves' },
    ],
    correctOption: 'C',
    explanation:
      'Kata kerja yang hadir tepat setelah preposisi ("in") harus berbentuk Gerund (V-ing), yaitu "resolving".',
  },
  {
    id: 'ing-06',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Relative Pronoun',
    prompt: 'The witness ___ testimony clarified the timeline of the accident received formal protection.',
    options: [
      { key: 'A', text: 'who' },
      { key: 'B', text: 'whom' },
      { key: 'C', text: 'whose' },
      { key: 'D', text: 'which' },
      { key: 'E', text: 'where' },
    ],
    correctOption: 'C',
    explanation:
      '"Whose" digunakan untuk menyatakan kepemilikan (kesaksian milik saksi tersebut: "the witness\'s testimony").',
  },
  {
    id: 'ing-07',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Correlative Conjunction',
    prompt: 'Neither the regional commander nor the district supervisors ___ informed about the sudden schedule change.',
    options: [
      { key: 'A', text: 'was' },
      { key: 'B', text: 'were' },
      { key: 'C', text: 'is' },
      { key: 'D', text: 'has been' },
      { key: 'E', text: 'being' },
    ],
    correctOption: 'B',
    explanation:
      'Pada konstruksi "Neither A nor B", kata kerja menyesuaikan subjek yang paling dekat dengan kata kerja, yaitu "the district supervisors" (jamak), sehingga menggunakan "were".',
  },
  {
    id: 'ing-08',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Modal Perfect',
    prompt: 'The front door lock shows no signs of forced entry; the intruder ___ entered using a duplicate key.',
    options: [
      { key: 'A', text: 'must have' },
      { key: 'B', text: 'should had' },
      { key: 'C', text: 'can be' },
      { key: 'D', text: 'would be' },
      { key: 'E', text: 'might been' },
    ],
    correctOption: 'A',
    explanation:
      'Untuk menyimpulkan kepastian logis atas peristiwa di masa lampau berdasarkan bukti saat ini ("no signs of forced entry"), digunakan "must have + V3".',
  },
  {
    id: 'ing-09',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Subjunctive / Bare Infinitive',
    prompt: 'The regulation requires that every cadet ___ a comprehensive medical checkup prior to field training.',
    options: [
      { key: 'A', text: 'undergoes' },
      { key: 'B', text: 'undergo' },
      { key: 'C', text: 'underwent' },
      { key: 'D', text: 'to undergo' },
      { key: 'E', text: 'undergoing' },
    ],
    correctOption: 'B',
    explanation:
      'Setelah verba "require that ...", bahasa Inggris baku menggunakan subjunctive berbentuk kata kerja dasar tanpa -s (bare infinitive): "undergo".',
  },
  {
    id: 'ing-10',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Inversion with Negative Adverb',
    prompt: 'Rarely ___ such remarkable discipline and teamwork during an emergency evacuation.',
    options: [
      { key: 'A', text: 'we have witnessed' },
      { key: 'B', text: 'have we witnessed' },
      { key: 'C', text: 'we witnessed' },
      { key: 'D', text: 'did we witnessed' },
      { key: 'E', text: 'we are witnessing' },
    ],
    correctOption: 'B',
    explanation:
      'Ketika kata keterangan negatif/pembatas seperti "Rarely" diletakkan di awal kalimat, susunan subjek dan kata kerja bantu dibalik (inversi): Rarely + auxiliary (have) + S (we) + V3 (witnessed).',
  },
  {
    id: 'ing-11',
    category: 'ING_POLRI',
    subtopic: 'Vocabulary · Synonym',
    prompt: 'The cyber unit aims to MITIGATE the damage caused by ransomware attacks on hospital networks. The closest meaning to "mitigate" is...',
    options: [
      { key: 'A', text: 'aggravate' },
      { key: 'B', text: 'alleviate' },
      { key: 'C', text: 'ignore' },
      { key: 'D', text: 'accelerate' },
      { key: 'E', text: 'invent' },
    ],
    correctOption: 'B',
    explanation:
      '"Mitigate" berarti meringankan atau mengurangi tingkat keparahan dampak, yang bersinonim dengan "alleviate". Sebaliknya "aggravate" berarti memperparah.',
  },
  {
    id: 'ing-12',
    category: 'ING_POLRI',
    subtopic: 'Vocabulary · Synonym',
    prompt: 'All evidence gathered at the scene must remain INTACT until laboratory analysts complete their examination. "Intact" means...',
    options: [
      { key: 'A', text: 'damaged' },
      { key: 'B', text: 'scattered' },
      { key: 'C', text: 'undamaged and complete' },
      { key: 'D', text: 'confidential' },
      { key: 'E', text: 'temporary' },
    ],
    correctOption: 'C',
    explanation:
      '"Intact" berarti utuh, tidak rusak, atau belum tersentuh/berubah keadaannya ("undamaged and complete").',
  },
  {
    id: 'ing-13',
    category: 'ING_POLRI',
    subtopic: 'Vocabulary · Antonym',
    prompt: 'Public trust grows when law enforcement procedures are TRANSPARENT. The opposite of "transparent" in this context is...',
    options: [
      { key: 'A', text: 'clear' },
      { key: 'B', text: 'open' },
      { key: 'C', text: 'opaque' },
      { key: 'D', text: 'honest' },
      { key: 'E', text: 'visible' },
    ],
    correctOption: 'C',
    explanation:
      '"Transparent" berarti terbuka dan jelas; lawan katanya adalah "opaque" (buram, tertutup, tidak transparan).',
  },
  {
    id: 'ing-14',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Conjunction of Contrast',
    prompt: '___ the heavy downpour, traffic police remained at the intersection to guide evening commuters safely.',
    options: [
      { key: 'A', text: 'Although' },
      { key: 'B', text: 'Even though' },
      { key: 'C', text: 'Despite' },
      { key: 'D', text: 'However' },
      { key: 'E', text: 'Because' },
    ],
    correctOption: 'C',
    explanation:
      '"The heavy downpour" adalah frasa nomina (noun phrase), bukan klausa lengkap (S + V). Kata hubung kontras yang diikuti noun phrase adalah "Despite" (atau "In spite of"), sedangkan "Although" dan "Even though" harus diikuti klausa.',
  },
  {
    id: 'ing-15',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Causative Verb',
    prompt: 'The chief inspector had the technical staff ___ the surveillance cameras along the main corridor.',
    options: [
      { key: 'A', text: 'repaired' },
      { key: 'B', text: 'to repair' },
      { key: 'C', text: 'repair' },
      { key: 'D', text: 'repairing' },
      { key: 'E', text: 'repairs' },
    ],
    correctOption: 'C',
    explanation:
      'Pola kausatif aktif dengan "have": S + have/had + objek orang (the technical staff) + V1 tanpa "to" ("repair").',
  },
  {
    id: 'ing-16',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Parallel Structure',
    prompt: 'An effective investigator must be observant, analytical, and ___ under pressure.',
    options: [
      { key: 'A', text: 'calmness' },
      { key: 'B', text: 'calmly' },
      { key: 'C', text: 'composed' },
      { key: 'D', text: 'to compose' },
      { key: 'E', text: 'composing' },
    ],
    correctOption: 'C',
    explanation:
      'Struktur paralel setelah "must be": "observant" (adjektiva), "analytical" (adjektiva), sehingga posisi ketiga juga harus adjektiva, yakni "composed" (tenang/terkendali).',
  },
  {
    id: 'ing-17',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Comparison',
    prompt: 'The updated digital archive retrieves citizen records ___ than the manual filing room did.',
    options: [
      { key: 'A', text: 'much fast' },
      { key: 'B', text: 'more faster' },
      { key: 'C', text: 'far more quickly' },
      { key: 'D', text: 'most quickly' },
      { key: 'E', text: 'quickliest' },
    ],
    correctOption: 'C',
    explanation:
      'Kata kerja "retrieves" diterangkan oleh adverb ("quickly"). Bentuk komparatif yang benar dengan penguat adalah "far more quickly" (tidak boleh double comparative seperti "more faster").',
  },
  {
    id: 'ing-18',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Participle Clause',
    prompt: '___ by reliable intelligence reports, the joint task force launched the operation at dawn.',
    options: [
      { key: 'A', text: 'Guiding' },
      { key: 'B', text: 'Guided' },
      { key: 'C', text: 'To guide' },
      { key: 'D', text: 'Having guide' },
      { key: 'E', text: 'Guides' },
    ],
    correctOption: 'B',
    explanation:
      'Subjek klausa utama ("the joint task force") menerima aksi ("dipandu oleh laporan intelijen"), sehingga klausa partisipial di awal kalimat berbentuk pasif (V3): "Guided".',
  },
  {
    id: 'ing-19',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Conditional Type 2',
    prompt: 'If every motorist obeyed speed limits strictly, urban road fatalities ___ significantly.',
    options: [
      { key: 'A', text: 'will decrease' },
      { key: 'B', text: 'would decrease' },
      { key: 'C', text: 'decreased' },
      { key: 'D', text: 'have decreased' },
      { key: 'E', text: 'had decreased' },
    ],
    correctOption: 'B',
    explanation:
      'Conditional Sentence Type 2 (pengandaian saat ini): If + Simple Past (obeyed), S + would + V1 (would decrease).',
  },
  {
    id: 'ing-20',
    category: 'ING_POLRI',
    subtopic: 'Error Recognition',
    prompt:
      'Identify the grammatically INCORRECT word or phrase in the sentence: "Each of the newly recruited officers (A) were instructed (B) to wear a clean uniform (C) during the morning assembly (D) at the courtyard (E)."',
    options: [
      { key: 'A', text: 'officers' },
      { key: 'B', text: 'were instructed' },
      { key: 'C', text: 'to wear' },
      { key: 'D', text: 'during' },
      { key: 'E', text: 'at the courtyard' },
    ],
    correctOption: 'B',
    explanation:
      'Kata ganti tak tentu "Each" selalu bermakna tunggal meskipun diikuti "of the ... officers". Oleh karena itu, "were instructed" salah dan seharusnya "was instructed".',
  },
  {
    id: 'ing-21',
    category: 'ING_POLRI',
    subtopic: 'Error Recognition',
    prompt:
      'Identify the INCORRECT part: "The department plans (A) to upgrade its communication equipments (B) before (C) the regional summit begins (D) next month (E)."',
    options: [
      { key: 'A', text: 'plans' },
      { key: 'B', text: 'communication equipments' },
      { key: 'C', text: 'before' },
      { key: 'D', text: 'begins' },
      { key: 'E', text: 'next month' },
    ],
    correctOption: 'B',
    explanation:
      '"Equipment" merupakan kata benda tak terhitung (uncountable noun) dalam bahasa Inggris, sehingga tidak pernah diberi akhiran jamak -s ("equipments" salah, seharusnya "equipment").',
  },
  {
    id: 'ing-22',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Reported Speech',
    prompt: 'The spokesperson stated that the investigation team ___ key witnesses the previous day.',
    options: [
      { key: 'A', text: 'interviews' },
      { key: 'B', text: 'had interviewed' },
      { key: 'C', text: 'will interview' },
      { key: 'D', text: 'is interviewing' },
      { key: 'E', text: 'interview' },
    ],
    correctOption: 'B',
    explanation:
      'Dalam kalimat tidak langsung (reported speech) dengan induk kalimat lampau ("stated") dan keterangan waktu "the previous day", Simple Past berubah menjadi Past Perfect ("had interviewed").',
  },
  {
    id: 'ing-23',
    category: 'ING_POLRI',
    subtopic: 'Vocabulary · Prepositional Collocation',
    prompt: 'All personnel must comply ___ the standard operating procedures established by headquarters.',
    options: [
      { key: 'A', text: 'to' },
      { key: 'B', text: 'with' },
      { key: 'C', text: 'for' },
      { key: 'D', text: 'at' },
      { key: 'E', text: 'about' },
    ],
    correctOption: 'B',
    explanation:
      'Kata kerja "comply" selalu berpasangan dengan preposisi "with" ("comply with" = mematuhi).',
  },
  {
    id: 'ing-24',
    category: 'ING_POLRI',
    subtopic: 'Vocabulary · Phrasal Verb',
    prompt: 'The special committee was established to LOOK INTO complaints regarding public service delays. "Look into" means...',
    options: [
      { key: 'A', text: 'postpone' },
      { key: 'B', text: 'investigate' },
      { key: 'C', text: 'dismiss' },
      { key: 'D', text: 'celebrate' },
      { key: 'E', text: 'conceal' },
    ],
    correctOption: 'B',
    explanation:
      'Phrasal verb "look into" bermakna memeriksa atau menyelidiki secara saksama ("investigate").',
  },
  {
    id: 'ing-25',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Used to vs Be used to',
    prompt: 'After three months at the academy, the recruits are now used to ___ at five in the morning.',
    options: [
      { key: 'A', text: 'wake up' },
      { key: 'B', text: 'waking up' },
      { key: 'C', text: 'woke up' },
      { key: 'D', text: 'woken up' },
      { key: 'E', text: 'wakes up' },
    ],
    correctOption: 'B',
    explanation:
      'Konstruksi "be used to" (terbiasa dengan) diikuti kata benda atau Gerund (V-ing): "are used to waking up". Berbeda dengan "used to + V1" untuk kebiasaan masa lalu.',
  },
  {
    id: 'ing-26',
    category: 'ING_POLRI',
    subtopic: 'Reading Comprehension · Passage 1',
    prompt:
      'Read the passage: "Modern community policing emphasizes partnership between law enforcement agencies and local residents. Rather than relying solely on reactive patrols after crimes occur, officers collaborate with neighborhood leaders to identify root causes of disorder, improve street lighting, and educate youth about legal responsibility." What is the main idea of the passage?',
    options: [
      { key: 'A', text: 'Reactive patrols are the only effective method to stop street crime.' },
      { key: 'B', text: 'Community policing focuses on proactive collaboration between police and citizens to prevent disorder.' },
      { key: 'C', text: 'Neighborhood leaders should replace formal police officers in urban districts.' },
      { key: 'D', text: 'Street lighting is unnecessary when youth education programs exist.' },
      { key: 'E', text: 'Law enforcement agencies refuse to share responsibility with local residents.' },
    ],
    correctOption: 'B',
    explanation:
      'Kalimat pertama dan kedua menyoroti bahwa pemolisian masyarakat modern mengutamakan kemitraan proaktif antara polisi dan warga untuk mencegah gangguan keamanan sejak akarnya.',
  },
  {
    id: 'ing-27',
    category: 'ING_POLRI',
    subtopic: 'Reading Comprehension · Passage 1',
    prompt:
      'Based on the same passage about community policing ("...improve street lighting, and educate youth about legal responsibility"), which activity is mentioned as part of the preventive partnership?',
    options: [
      { key: 'A', text: 'Raising municipal taxes for highway construction' },
      { key: 'B', text: 'Teaching young people about legal accountability' },
      { key: 'C', text: 'Closing neighborhood parks after sunset' },
      { key: 'D', text: 'Replacing community leaders with automated sensors' },
      { key: 'E', text: 'Waiting until crimes occur before taking action' },
    ],
    correctOption: 'B',
    explanation:
      'Teks secara eksplisit menyebutkan "...and educate youth about legal responsibility" yang sepadan dengan "Teaching young people about legal accountability".',
  },
  {
    id: 'ing-28',
    category: 'ING_POLRI',
    subtopic: 'Reading Comprehension · Passage 2',
    prompt:
      'Read the passage: "Digital forensics specialists often face the challenge of volatile data—information stored in a computer\'s temporary memory that disappears immediately once the power is turned off. Therefore, first responders are trained never to unplug a running device suspected of containing critical cyber evidence without following proper acquisition protocols." Why should first responders avoid unplugging a running suspect computer?',
    options: [
      { key: 'A', text: 'Because unplugging increases electricity bills at the police station' },
      { key: 'B', text: 'Because temporary memory data can be permanently lost when power stops' },
      { key: 'C', text: 'Because running devices always repair corrupted files automatically' },
      { key: 'D', text: 'Because keyboards become locked if the monitor turns dark' },
      { key: 'E', text: 'Because digital forensics only examines paper documents' },
    ],
    correctOption: 'B',
    explanation:
      'Teks menjelaskan bahwa data volatil di memori sementara langsung hilang saat aliran listrik terputus ("disappears immediately once the power is turned off").',
  },
  {
    id: 'ing-29',
    category: 'ING_POLRI',
    subtopic: 'Reading Comprehension · Passage 2',
    prompt:
      'In the digital forensics passage above, the word "volatile" is closest in meaning to...',
    options: [
      { key: 'A', text: 'permanent and unchangeable' },
      { key: 'B', text: 'temporary and easily lost' },
      { key: 'C', text: 'heavy and metallic' },
      { key: 'D', text: 'publicly broadcast' },
      { key: 'E', text: 'legally invalid' },
    ],
    correctOption: 'B',
    explanation:
      'Dalam teks dijelaskan definisinya melalui tanda pisah: "volatile data—information stored in a computer\'s temporary memory that disappears immediately...", sehingga maknanya adalah sementara dan mudah hilang.',
  },
  {
    id: 'ing-30',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Adverbial Clause of Purpose',
    prompt: 'The officer spoke slowly and clearly ___ the elderly witness could understand every question.',
    options: [
      { key: 'A', text: 'in order to' },
      { key: 'B', text: 'so that' },
      { key: 'C', text: 'due to' },
      { key: 'D', text: 'because of' },
      { key: 'E', text: 'instead of' },
    ],
    correctOption: 'B',
    explanation:
      'Untuk menyatakan tujuan yang diikuti klausa lengkap (S + modal + V: "the elderly witness could understand"), digunakan "so that", bukan "in order to" (yang diikuti V1).',
  },
  {
    id: 'ing-31',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Quantifiers',
    prompt: 'Because there was very ___ time left before the floodwaters rose, the team prioritized evacuating children and seniors.',
    options: [
      { key: 'A', text: 'few' },
      { key: 'B', text: 'many' },
      { key: 'C', text: 'little' },
      { key: 'D', text: 'several' },
      { key: 'E', text: 'a lot' },
    ],
    correctOption: 'C',
    explanation:
      'Kata "time" (waktu) merupakan uncountable noun, sehingga menggunakan "little" (sedikit) untuk menyatakan keterbatasan waktu, bukan "few" atau "many" (untuk countable noun).',
  },
  {
    id: 'ing-32',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Question Tag',
    prompt: 'Everyone at the briefing understood the new safety protocol, ___?',
    options: [
      { key: 'A', text: 'didn\'t he' },
      { key: 'B', text: 'didn\'t they' },
      { key: 'C', text: 'did they' },
      { key: 'D', text: 'weren\'t they' },
      { key: 'E', text: 'haven\'t they' },
    ],
    correctOption: 'B',
    explanation:
      'Kata kerja induk adalah Simple Past positif ("understood") dan subjeknya "Everyone" yang dalam question tag menggunakan pronomina "they". Jadi tag yang benar adalah "didn\'t they?".',
  },
  {
    id: 'ing-33',
    category: 'ING_POLRI',
    subtopic: 'Vocabulary · Contextual Meaning',
    prompt: 'A credible leader must remain IMPARTIAL when mediating conflicts between two opposing groups.',
    options: [
      { key: 'A', text: 'biased and emotional' },
      { key: 'B', text: 'fair and neutral' },
      { key: 'C', text: 'indifferent and lazy' },
      { key: 'D', text: 'secretive and distant' },
      { key: 'E', text: 'strict and unforgiving' },
    ],
    correctOption: 'B',
    explanation:
      '"Impartial" berarti tidak memihak, objektif, dan adil ("fair and neutral").',
  },
  {
    id: 'ing-34',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Modal Obligation',
    prompt: 'You ___ reveal confidential case details on personal social media accounts under any circumstances.',
    options: [
      { key: 'A', text: 'don\'t have to' },
      { key: 'B', text: 'must not' },
      { key: 'C', text: 'need not' },
      { key: 'D', text: 'might have' },
      { key: 'E', text: 'ought to' },
    ],
    correctOption: 'B',
    explanation:
      '"Must not" menyatakan larangan keras (prohibition), sedangkan "don\'t have to" / "need not" berarti tidak wajib (opsional).',
  },
  {
    id: 'ing-35',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Conditional Mixed / Unless',
    prompt: '___ the applicant submits all verified original documents by Friday, the registration will be rejected automatically.',
    options: [
      { key: 'A', text: 'If' },
      { key: 'B', text: 'Unless' },
      { key: 'C', text: 'Provided' },
      { key: 'D', text: 'Since' },
      { key: 'E', text: 'While' },
    ],
    correctOption: 'B',
    explanation:
      '"Unless" berarti "jika tidak" (if ... not): Jika pelamar tidak menyerahkan dokumen asli terverifikasi paling lambat Jumat, pendaftaran otomatis ditolak.',
  },
  {
    id: 'ing-36',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Infinitive of Purpose',
    prompt: 'Regular physical drills are conducted ___ cadets\' endurance during long field deployments.',
    options: [
      { key: 'A', text: 'for strengthen' },
      { key: 'B', text: 'to strengthen' },
      { key: 'C', text: 'strengthening' },
      { key: 'D', text: 'strengthened' },
      { key: 'E', text: 'strengthen' },
    ],
    correctOption: 'B',
    explanation:
      'Untuk menyatakan tujuan secara ringkas digunakan to-infinitive ("to strengthen"), bukan "for + V1".',
  },
  {
    id: 'ing-37',
    category: 'ING_POLRI',
    subtopic: 'Error Recognition',
    prompt:
      'Find the error: "Despite of (A) the tight deadline, the analysts completed (B) the statistical summary (C) with remarkable accuracy (D) and clarity (E)."',
    options: [
      { key: 'A', text: 'Despite of' },
      { key: 'B', text: 'completed' },
      { key: 'C', text: 'statistical summary' },
      { key: 'D', text: 'remarkable accuracy' },
      { key: 'E', text: 'and clarity' },
    ],
    correctOption: 'A',
    explanation:
      '"Despite" tidak pernah diikuti kata "of" (yang benar adalah "Despite the tight deadline" atau "In spite of the tight deadline").',
  },
  {
    id: 'ing-38',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Word Order & Adjective Order',
    prompt: 'The patrol unit inspected a ___ van parked near the restricted warehouse.',
    options: [
      { key: 'A', text: 'white large suspicious' },
      { key: 'B', text: 'suspicious large white' },
      { key: 'C', text: 'large white suspicious' },
      { key: 'D', text: 'white suspicious large' },
      { key: 'E', text: 'suspicious white large' },
    ],
    correctOption: 'B',
    explanation:
      'Urutan adjektiva baku (OSASCOMP): Opinion ("suspicious") → Size ("large") → Color ("white") → Noun ("van").',
  },
  {
    id: 'ing-39',
    category: 'ING_POLRI',
    subtopic: 'Reading Comprehension · Passage 3',
    prompt:
      'Read the notice: "Effective Monday, all visitors entering the provincial headquarters must exchange an official identification card for a numbered visitor badge at the reception desk. Badges must remain visible at all times and be returned prior to departure. Unauthorized photography inside operational briefing rooms is strictly prohibited." Which statement is TRUE according to the notice?',
    options: [
      { key: 'A', text: 'Visitors may keep the numbered badge as a souvenir after leaving.' },
      { key: 'B', text: 'Visitors are allowed to take photos inside operational briefing rooms if they wear a badge.' },
      { key: 'C', text: 'Visitors must display their badge throughout their stay and hand it back before leaving.' },
      { key: 'D', text: 'No identification card is required to enter the headquarters.' },
      { key: 'E', text: 'The new rule takes effect next month.' },
    ],
    correctOption: 'C',
    explanation:
      'Kalimat kedua berbunyi "Badges must remain visible at all times and be returned prior to departure", yang sesuai dengan pilihan C.',
  },
  {
    id: 'ing-40',
    category: 'ING_POLRI',
    subtopic: 'Reading Comprehension · Passage 3',
    prompt: 'In the headquarters notice above, the phrase "prior to" can best be replaced by...',
    options: [
      { key: 'A', text: 'after' },
      { key: 'B', text: 'before' },
      { key: 'C', text: 'during' },
      { key: 'D', text: 'without' },
      { key: 'E', text: 'instead of' },
    ],
    correctOption: 'B',
    explanation:
      '"Prior to" adalah ungkapan formal yang berarti "sebelum" ("before").',
  },
  {
    id: 'ing-41',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Pronoun Case',
    prompt: 'The task force assigned the perimeter inspection duties to Sergeant Adi and ___.',
    options: [
      { key: 'A', text: 'I' },
      { key: 'B', text: 'me' },
      { key: 'C', text: 'myself' },
      { key: 'D', text: 'mine' },
      { key: 'E', text: 'my' },
    ],
    correctOption: 'B',
    explanation:
      'Posisi setelah preposisi "to" membutuhkan pronomina objek (object pronoun), yaitu "me" (bukan subjek "I").',
  },
  {
    id: 'ing-42',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Present Perfect Continuous',
    prompt: 'The maritime unit ___ coastal waters for missing fishermen since early yesterday morning.',
    options: [
      { key: 'A', text: 'patrols' },
      { key: 'B', text: 'has been patrolling' },
      { key: 'C', text: 'will patrol' },
      { key: 'D', text: 'is patrolled' },
      { key: 'E', text: 'had patrol' },
    ],
    correctOption: 'B',
    explanation:
      'Kejadian yang dimulai di masa lampau ("since early yesterday morning") dan masih berlangsung hingga sekarang menggunakan Present Perfect Continuous: "has been patrolling".',
  },
  {
    id: 'ing-43',
    category: 'ING_POLRI',
    subtopic: 'Vocabulary · Synonym',
    prompt: 'The witness gave a CONCISE account of the incident without unnecessary digressions. "Concise" means...',
    options: [
      { key: 'A', text: 'lengthy and confusing' },
      { key: 'B', text: 'brief and clear' },
      { key: 'C', text: 'incomplete and false' },
      { key: 'D', text: 'loud and aggressive' },
      { key: 'E', text: 'hesitant and vague' },
    ],
    correctOption: 'B',
    explanation:
      '"Concise" bermakna ringkas, padat, dan jelas ("brief and clear").',
  },
  {
    id: 'ing-44',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Too / Enough',
    prompt: 'The visibility along the mountain pass was ___ poor for the convoy to proceed safely.',
    options: [
      { key: 'A', text: 'enough' },
      { key: 'B', text: 'too' },
      { key: 'C', text: 'such' },
      { key: 'D', text: 'many' },
      { key: 'E', text: 'much' },
    ],
    correctOption: 'B',
    explanation:
      'Pola "too + adjektiva + for ... + to V1" menyatakan sesuatu yang terlalu buruk sehingga tidak memungkinkan aksi dilakukan ("too poor for the convoy to proceed").',
  },
  {
    id: 'ing-45',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Either / Neither / Both',
    prompt: '___ integrity and technical competence are indispensable qualities for modern law enforcement officers.',
    options: [
      { key: 'A', text: 'Either' },
      { key: 'B', text: 'Neither' },
      { key: 'C', text: 'Both' },
      { key: 'D', text: 'Not only' },
      { key: 'E', text: 'Whether' },
    ],
    correctOption: 'C',
    explanation:
      'Pasangan konjungsi yang tepat dengan "and" dan kata kerja jamak "are" adalah "Both ... and ...". ("Not only" berpasangan dengan "but also", "Either" dengan "or").',
  },
  {
    id: 'ing-46',
    category: 'ING_POLRI',
    subtopic: 'Error Recognition',
    prompt:
      'Find the error: "The more carefully (A) you verify (B) each witness statement, the less (C) mistakes will appear (D) in the final dossier (E)."',
    options: [
      { key: 'A', text: 'The more carefully' },
      { key: 'B', text: 'verify' },
      { key: 'C', text: 'the less' },
      { key: 'D', text: 'will appear' },
      { key: 'E', text: 'final dossier' },
    ],
    correctOption: 'C',
    explanation:
      'Kata "mistakes" adalah countable noun jamak, sehingga bentuk komparatif "lebih sedikit" harus memakai "the fewer", bukan "the less".',
  },
  {
    id: 'ing-47',
    category: 'ING_POLRI',
    subtopic: 'Vocabulary · Antonym',
    prompt: 'During crisis negotiations, officials must avoid PROVOCATIVE remarks. The antonym of "provocative" is...',
    options: [
      { key: 'A', text: 'inflammatory' },
      { key: 'B', text: 'calming' },
      { key: 'C', text: 'hostile' },
      { key: 'D', text: 'offensive' },
      { key: 'E', text: 'reckless' },
    ],
    correctOption: 'B',
    explanation:
      '"Provocative" berarti memancing emosi atau kemarahan; lawan katanya adalah "calming" (menenangkan).',
  },
  {
    id: 'ing-48',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Wish / Unreal Past',
    prompt: 'The coordinator wishes the communication signal ___ stronger during yesterday\'s coastal drill.',
    options: [
      { key: 'A', text: 'is' },
      { key: 'B', text: 'will be' },
      { key: 'C', text: 'had been' },
      { key: 'D', text: 'has been' },
      { key: 'E', text: 'would' },
    ],
    correctOption: 'C',
    explanation:
      'Penyesalan atau harapan terhadap kejadian yang sudah lewat ("yesterday\'s coastal drill") setelah "wishes" menggunakan Past Perfect ("had been").',
  },
  {
    id: 'ing-49',
    category: 'ING_POLRI',
    subtopic: 'Reading Comprehension · Passage 4',
    prompt:
      'Read the passage: "Electronic traffic enforcement cameras do not merely issue automated citations; over a two-year period in three pilot cities, intersections equipped with active sensors recorded a 34 percent decline in red-light violations and faster emergency ambulance response times." What additional benefit besides fewer red-light violations is noted in the passage?',
    options: [
      { key: 'A', text: 'Lower fuel prices for private cars' },
      { key: 'B', text: 'Quicker travel times for emergency ambulances' },
      { key: 'C', text: 'Elimination of all traffic police officers' },
      { key: 'D', text: 'Shorter driver license validity periods' },
      { key: 'E', text: 'Higher speed limits near school zones' },
    ],
    correctOption: 'B',
    explanation:
      'Bagian akhir kalimat menyebutkan "...and faster emergency ambulance response times", yang berarti waktu respons ambulans darurat menjadi lebih cepat.',
  },
  {
    id: 'ing-50',
    category: 'ING_POLRI',
    subtopic: 'Grammar · Preposition of Time & Place',
    prompt: 'The regional physical fitness assessment will commence promptly ___ 06:00 a.m. ___ Monday morning.',
    options: [
      { key: 'A', text: 'in / on' },
      { key: 'B', text: 'on / at' },
      { key: 'C', text: 'at / on' },
      { key: 'D', text: 'at / in' },
      { key: 'E', text: 'by / in' },
    ],
    correctOption: 'C',
    explanation:
      'Waktu jam spesifik menggunakan "at" ("at 06:00 a.m."), sedangkan nama hari atau bagian hari yang disertai nama hari menggunakan "on" ("on Monday morning").',
  },
];
