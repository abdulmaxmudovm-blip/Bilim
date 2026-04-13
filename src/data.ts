
export interface Lesson {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'audio';
  url: string;
  thumbnail: string;
  language: 'en' | 'tr' | 'it';
}

export interface FunFact {
  id: string;
  content: string;
  language: 'en' | 'tr' | 'it';
}

export interface Exercise {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  language: 'en' | 'tr' | 'it';
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Book {
  id: string;
  title: string;
  author: string;
  price: string;
  image: string;
  description: string;
  language: 'en' | 'tr' | 'it';
  link: string;
}

export const books: Book[] = [
  {
    id: 'b-en-1',
    title: 'English Grammar in Use',
    author: 'Raymond Murphy',
    price: '85,000 so\'m',
    image: 'https://m.media-amazon.com/images/I/812u8mS6S+L.jpg',
    description: 'Ingliz tili grammatikasini o\'rganish uchun dunyodagi eng mashhur qo\'llanma. PDF formatida yuklab olish va onlayn o\'qish imkoniyati.',
    language: 'en',
    link: 'https://ia801504.us.archive.org/15/items/EnglishGrammarInUseIntermediateRaymondMurphy/English%20Grammar%20in%20Use%20Intermediate%20-%20Raymond%20Murphy.pdf',
  },
  {
    id: 'b-tr-1',
    title: 'Yabancılar İçin Türkçe',
    author: 'Istanbul University',
    price: '120,000 so\'m',
    image: 'https://m.media-amazon.com/images/I/51R5-37-37L.jpg',
    description: 'Turk tilini chet tili sifatida o\'rganuvchilar uchun mukammal darslik to\'plami. A1 darajasi uchun PDF qo\'llanma.',
    language: 'tr',
    link: 'https://yunus.hacettepe.edu.tr/~tomer/dosyalar/yabancilar_icin_turkce_a1.pdf',
  },
  {
    id: 'b-it-1',
    title: 'Matematika 1-qism',
    author: 'Mirza Axmedov',
    price: '45,000 so\'m',
    image: 'https://kitobxon.com/img_knigi/2456.jpg',
    description: 'Matematika asoslarini mukammal o\'rganish va mantiqiy fikrlashni rivojlantirish uchun darslik.',
    language: 'it',
    link: 'https://n.ziyouz.com/books/darsliklar/5-sinf/Matematika.%201-qism%20(M.Axmedov%20va%20b.).pdf',
  },
];

export const lessons: Lesson[] = [
  // English Lessons
  {
    id: 'en-1',
    title: 'Ingliz tili alifbosi',
    description: 'Ingliz tilini noldan boshlang. Alifbo va talaffuz.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=75p-N9YKqNo',
    thumbnail: 'https://picsum.photos/seed/english-abc/800/600',
    language: 'en',
  },
  {
    id: 'en-2',
    title: 'Salomlashish',
    description: 'Kundalik salomlashish va tanishish iboralari.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    thumbnail: 'https://picsum.photos/seed/greeting/800/600',
    language: 'en',
  },
  {
    id: 'en-3',
    title: 'Ingliz tilida raqamlar',
    description: '1 dan 100 gacha sanashni o\'rganing.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=D0Ajq682yrA',
    thumbnail: 'https://picsum.photos/seed/numbers-en/800/600',
    language: 'en',
  },
  {
    id: 'en-4',
    title: 'Listening Practice (Audio)',
    description: 'Eshitish qobiliyatingizni audio orqali sinab ko\'ring.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    thumbnail: 'https://picsum.photos/seed/listen-en/800/600',
    language: 'en',
  },
  {
    id: 'en-5',
    title: 'Eng ko\'p ishlatiladigan fe\'llar',
    description: 'Kundalik hayotda eng ko\'p ishlatiladigan 20 ta fe\'lni o\'rganing.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=k8vS2i_WvS0',
    thumbnail: 'https://picsum.photos/seed/verbs-en/800/600',
    language: 'en',
  },
  {
    id: 'en-6',
    title: 'Oila a\'zolari (Audio)',
    description: 'Oila a\'zolarining inglizcha nomlarini audio orqali o\'rganing.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    thumbnail: 'https://picsum.photos/seed/family-en/800/600',
    language: 'en',
  },
  // Turkish Lessons
  {
    id: 'tr-1',
    title: 'Türkçe Alfabe',
    description: "Turk tili alifbosi va o'ziga xos harflar.",
    type: 'video',
    url: 'https://www.youtube.com/watch?v=f-XvT-S2T-M',
    thumbnail: 'https://picsum.photos/seed/turkish-abc/800/600',
    language: 'tr',
  },
  {
    id: 'tr-2',
    title: 'Günlük Konuşmalar',
    description: 'Turk tilida kundalik muloqot asoslari.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    thumbnail: 'https://picsum.photos/seed/turkish-talk/800/600',
    language: 'tr',
  },
  {
    id: 'tr-3',
    title: 'Türkçe Sayılar',
    description: 'Turk tilida sonlarni o\'rganing.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=f-XvT-S2T-M', // Real link for TR numbers
    thumbnail: 'https://picsum.photos/seed/numbers-tr/800/600',
    language: 'tr',
  },
  {
    id: 'tr-4',
    title: 'Dinleme Pratiği (Audio)',
    description: 'Turkcha talaffuzni audio darslik orqali o\'rganing.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    thumbnail: 'https://picsum.photos/seed/listen-tr/800/600',
    language: 'tr',
  },
  {
    id: 'tr-5',
    title: 'Temel Fiiller',
    description: 'Turk tilida eng ko\'p ishlatiladigan fe\'llar.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=f-XvT-S2T-M',
    thumbnail: 'https://picsum.photos/seed/verbs-tr/800/600',
    language: 'tr',
  },
];

export const funFacts: FunFact[] = [
  {
    id: 'f1',
    content: '"I am" ingliz tilidagi eng qisqa to\'liq gap hisoblanadi.',
    language: 'en',
  },
  {
    id: 'f2',
    content: 'Ingliz tilida eng ko\'p ishlatiladigan harf - "E".',
    language: 'en',
  },
  {
    id: 'f-en-3',
    content: 'Ingliz tilidagi "Queue" so\'zi oxirgi 4 ta harfini olib tashlasangiz ham bir xil o\'qiladi.',
    language: 'en',
  },
  {
    id: 'f-en-4',
    content: '"Pneumonoultramicroscopicsilicovolcanoconiosis" ingliz tilidagi eng uzun so\'z hisoblanadi.',
    language: 'en',
  },
  {
    id: 'f-en-5',
    content: 'Ingliz tili dunyodagi 67 ta davlatning rasmiy tili hisoblanadi.',
    language: 'en',
  },
  {
    id: 'f3',
    content: "Turk tili agglyutinativ til hisoblanadi, ya'ni so'zlarga qo'shimchalar qo'shib yangi ma'nolar yasaladi.",
    language: 'tr',
  },
  {
    id: 'f4',
    content: 'Turk tilida "O" harfi ham u, ham u (ayol), ham u (narsa) ma\'nosini bildiradi.',
    language: 'tr',
  },
  {
    id: 'f-it-1',
    content: 'Nol (0) soni qadimgi Hindistonda ixtiro qilingan.',
    language: 'it',
  },
  {
    id: 'f-it-2',
    content: 'Pifagor teoremasi dunyodagi eng mashhur matematik formulalardan biridir.',
    language: 'it',
  },
  {
    id: 'f-it-3',
    content: 'Arximed "Evrika!" deb qichqirib, suvning ko\'tarilish qonunini kashf qilgan.',
    language: 'it',
  },
];

export const exercises: Exercise[] = [
  // English Exercises
  {
    id: 'e1',
    question: '"Apple" so\'zining tarjimasi nima?',
    options: ['Olma', 'Anor', 'Behi', 'Uzum'],
    correctAnswer: 'Olma',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e2',
    question: 'Qaysi biri salomlashish iborasi?',
    options: ['Goodbye', 'Hello', 'Apple', 'Book'],
    correctAnswer: 'Hello',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e3',
    question: '"Book" so\'zining ma\'nosi nima?',
    options: ['Daftar', 'Qalam', 'Kitob', 'Ruchka'],
    correctAnswer: 'Kitob',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e4',
    question: 'Ingliz tilida "Suv" nima deyiladi?',
    options: ['Fire', 'Water', 'Earth', 'Air'],
    correctAnswer: 'Water',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e5',
    question: '"Yellow" qaysi rang?',
    options: ['Qizil', 'Sariq', 'Ko\'k', 'Yashil'],
    correctAnswer: 'Sariq',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e6',
    question: '"Father" kim?',
    options: ['Ona', 'Ota', 'Aka', 'Uka'],
    correctAnswer: 'Ota',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e7',
    question: '"To run" fe\'li nima degani?',
    options: ['Yurish', 'Yugurish', 'Sakrash', 'O\'tirish'],
    correctAnswer: 'Yugurish',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e-en-8',
    question: '"Computer" so\'zining tarjimasi nima?',
    options: ['Telefon', 'Kompyuter', 'Televizor', 'Radio'],
    correctAnswer: 'Kompyuter',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e-en-9',
    question: 'Qaysi biri meva?',
    options: ['Carrot', 'Banana', 'Potato', 'Onion'],
    correctAnswer: 'Banana',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e-en-10',
    question: '"Green" qaysi rang?',
    options: ['Qora', 'Oq', 'Yashil', 'Ko\'k'],
    correctAnswer: 'Yashil',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e-en-11',
    question: 'Choose the correct sentence:',
    options: ['I has a cat', 'I have a cat', 'I is a cat', 'I having a cat'],
    correctAnswer: 'I have a cat',
    language: 'en',
    difficulty: 'medium',
  },
  {
    id: 'e-en-12',
    question: 'What is the past tense of "Go"?',
    options: ['Went', 'Gone', 'Goes', 'Going'],
    correctAnswer: 'Went',
    language: 'en',
    difficulty: 'medium',
  },
  {
    id: 'e-en-13',
    question: 'Which word is a synonym of "Happy"?',
    options: ['Sad', 'Angry', 'Joyful', 'Tired'],
    correctAnswer: 'Joyful',
    language: 'en',
    difficulty: 'medium',
  },
  {
    id: 'e-en-14',
    question: 'What is the opposite of "Big"?',
    options: ['Huge', 'Large', 'Small', 'Tall'],
    correctAnswer: 'Small',
    language: 'en',
    difficulty: 'easy',
  },
  {
    id: 'e-en-15',
    question: 'Identify the adjective in: "The blue sky is beautiful."',
    options: ['Sky', 'Is', 'Blue', 'The'],
    correctAnswer: 'Blue',
    language: 'en',
    difficulty: 'medium',
  },
  {
    id: 'e-en-16',
    question: 'Complete the idiom: "Piece of ____"',
    options: ['Cake', 'Bread', 'Pie', 'Candy'],
    correctAnswer: 'Cake',
    language: 'en',
    difficulty: 'hard',
  },
  {
    id: 'e-en-17',
    question: 'What does "Break a leg" mean?',
    options: ['Get injured', 'Good luck', 'Dance well', 'Run fast'],
    correctAnswer: 'Good luck',
    language: 'en',
    difficulty: 'hard',
  },
  {
    id: 'e-en-18',
    question: 'Which of these is a "conjunction"?',
    options: ['And', 'Quickly', 'House', 'Very'],
    correctAnswer: 'And',
    language: 'en',
    difficulty: 'medium',
  },
  {
    id: 'e-en-19',
    question: 'What is the plural of "Child"?',
    options: ['Childs', 'Children', 'Childrens', 'Childes'],
    correctAnswer: 'Children',
    language: 'en',
    difficulty: 'medium',
  },
  {
    id: 'e-en-20',
    question: 'Choose the correct spelling:',
    options: ['Necessary', 'Neccessary', 'Necesary', 'Neccecary'],
    correctAnswer: 'Necessary',
    language: 'en',
    difficulty: 'hard',
  },

  // Turkish Exercises
  {
    id: 't1',
    question: '"Merhaba" nima degani?',
    options: ['Xayr', 'Salom', 'Rahmat', 'Iltimos'],
    correctAnswer: 'Salom',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't2',
    question: '"Teşekkür ederim" qanday tarjima qilinadi?',
    options: ['Xush kelibsiz', 'Rahmat', 'Kechirasiz', 'Yaxshiman'],
    correctAnswer: 'Rahmat',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't3',
    question: '"Kitap" so\'zining ma\'nosi nima?',
    options: ['Daftar', 'Kitob', 'Qalam', 'Maktab'],
    correctAnswer: 'Kitob',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't4',
    question: 'Turk tilida "Su" nima degani?',
    options: ['Suv', 'Sut', 'Choy', 'Sharbat'],
    correctAnswer: 'Suv',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't5',
    question: '"Güle güle" qachon aytiladi?',
    options: ['Salomlashganda', 'Xayrlashganda', 'Ovqatlanayotganda', 'Uxlayotganda'],
    correctAnswer: 'Xayrlashganda',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't6',
    question: '"Kırmızı" qaysi rang?',
    options: ['Qora', 'Oq', 'Qizil', 'Sariq'],
    correctAnswer: 'Qizil',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't7',
    question: '"Anne" kim?',
    options: ['Ota', 'Ona', 'Opa', 'Singil'],
    correctAnswer: 'Ona',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't8',
    question: '"Gelmek" fe\'li nima degani?',
    options: ['Ketish', 'Kelish', 'Borish', 'Qolish'],
    correctAnswer: 'Kelish',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't-tr-9',
    question: '"Nasılsın?" savoliga qanday javob beriladi?',
    options: ['İyiyim', 'Güle güle', 'Merhaba', 'Lütfen'],
    correctAnswer: 'İyiyim',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't-tr-10',
    question: '"Ekmek" nima degani?',
    options: ['Sut', 'Non', 'Suv', 'Tuxum'],
    correctAnswer: 'Non',
    language: 'tr',
    difficulty: 'easy',
  },
  {
    id: 't-tr-11',
    question: 'Turk tilida "Men seni sevaman" qanday aytiladi?',
    options: ['Seni seviyorum', 'Seni özledim', 'Seni bekliyorum', 'Seni biliyorum'],
    correctAnswer: 'Seni seviyorum',
    language: 'tr',
    difficulty: 'medium',
  },
  {
    id: 't-tr-12',
    question: '"Okul" so\'zining ma\'nosi nima?',
    options: ['Kasalxona', 'Maktab', 'Do\'kon', 'Bog\''],
    correctAnswer: 'Maktab',
    language: 'tr',
    difficulty: 'medium',
  },
  {
    id: 't-tr-13',
    question: 'Turk tilida "Bugun" nima deyiladi?',
    options: ['Dün', 'Yarın', 'Bugün', 'Şimdi'],
    correctAnswer: 'Bugün',
    language: 'tr',
    difficulty: 'medium',
  },
  {
    id: 't-tr-14',
    question: '"Büyük" so\'zining teskarisi nima?',
    options: ['Küçük', 'Geniş', 'Uzun', 'Kısa'],
    correctAnswer: 'Küçük',
    language: 'tr',
    difficulty: 'medium',
  },
  {
    id: 't-tr-15',
    question: '"Yemek yemek" nima degani?',
    options: ['Suv ichish', 'Ovqat yeyish', 'Uxlash', 'Yugurish'],
    correctAnswer: 'Ovqat yeyish',
    language: 'tr',
    difficulty: 'medium',
  },
  {
    id: 't-tr-16',
    question: 'Turk tilida "Mening ismim..." qanday boshlanadi?',
    options: ['Benim adım...', 'Senin adın...', 'Onun adı...', 'Bizim adımız...'],
    correctAnswer: 'Benim adım...',
    language: 'tr',
    difficulty: 'medium',
  },
  {
    id: 't-tr-17',
    question: 'Qaysi biri turkcha "Rahmat" degani emas?',
    options: ['Teşekkürler', 'Sağ ol', 'Eyvallah', 'Görüşürüz'],
    correctAnswer: 'Görüşürüz',
    language: 'tr',
    difficulty: 'hard',
  },
  {
    id: 't-tr-18',
    question: '"Gözlerin çok güzel" gapining ma\'nosi nima?',
    options: ['Ko\'zlaring juda chiroyli', 'Sochlaring juda chiroyli', 'Yuzing juda chiroyli', 'Ovozing juda chiroyli'],
    correctAnswer: 'Ko\'zlaring juda chiroyli',
    language: 'tr',
    difficulty: 'hard',
  },
  {
    id: 't-tr-19',
    question: '"Hangi" so\'zi nima degani?',
    options: ['Qachon', 'Qayerda', 'Qaysi', 'Nima uchun'],
    correctAnswer: 'Qaysi',
    language: 'tr',
    difficulty: 'hard',
  },
  {
    id: 't-tr-20',
    question: '"Hoşça kal" qachon aytiladi?',
    options: ['Uchrashganda', 'Xayrlashganda', 'Rahmat aytganda', 'Kechirim so\'raganda'],
    correctAnswer: 'Xayrlashganda',
    language: 'tr',
    difficulty: 'hard',
  },

  // Math Exercises
  {
    id: 'm-1',
    question: '2 + 2 * 2 necha bo\'ladi?',
    options: ['8', '6', '4', '2'],
    correctAnswer: '6',
    language: 'it',
    difficulty: 'easy',
  },
  {
    id: 'm-2',
    question: 'Qaysi son tub son hisoblanadi?',
    options: ['4', '6', '9', '7'],
    correctAnswer: '7',
    language: 'it',
    difficulty: 'easy',
  },
  {
    id: 'm-3',
    question: 'Kvadratning tomoni 5 bo\'lsa, uning yuzi necha?',
    options: ['20', '25', '15', '10'],
    correctAnswer: '25',
    language: 'it',
    difficulty: 'easy',
  },
  {
    id: 'm-4',
    question: '15 ning 20 foizi necha?',
    options: ['3', '5', '2', '4'],
    correctAnswer: '3',
    language: 'it',
    difficulty: 'medium',
  },
  {
    id: 'm-5',
    question: 'Uchburchakning ichki burchaklari yig\'indisi necha gradus?',
    options: ['90', '180', '360', '270'],
    correctAnswer: '180',
    language: 'it',
    difficulty: 'easy',
  },
  {
    id: 'm-6',
    question: 'x + 5 = 12 bo\'lsa, x necha?',
    options: ['7', '8', '6', '5'],
    correctAnswer: '7',
    language: 'it',
    difficulty: 'easy',
  },
  {
    id: 'm-7',
    question: 'Doiraning yuzi formulasi qaysi?',
    options: ['2πr', 'πr²', 'πd', 'bh/2'],
    correctAnswer: 'πr²',
    language: 'it',
    difficulty: 'medium',
  },
  {
    id: 'm-8',
    question: '100 ning kvadrat ildizi necha?',
    options: ['10', '20', '50', '5'],
    correctAnswer: '10',
    language: 'it',
    difficulty: 'easy',
  },
  {
    id: 'm-9',
    question: 'Sinus 90 gradusda nechaga teng?',
    options: ['0', '1', '0.5', '-1'],
    correctAnswer: '1',
    language: 'it',
    difficulty: 'hard',
  },
  {
    id: 'm-10',
    question: 'Pifagor teoremasi qaysi?',
    options: ['a+b=c', 'a²+b²=c²', 'a*b=c', 'a-b=c'],
    correctAnswer: 'a²+b²=c²',
    language: 'it',
    difficulty: 'medium',
  },
];
