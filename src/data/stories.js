import { img } from './products'

export const stories = [
  {
    id: 'new',
    title: 'Yangi kolleksiya',
    cover: { img: img('velvet-plum') },
    slides: [
      {
        bg: 'linear-gradient(160deg,#3b1219,#6f2533 60%,#c9a46a)',
        art: { img: img('velvet-plum') },
        kicker: 'Qish 2026',
        title: 'Baxmal va shoyi kolleksiyasi',
        text: 'Bayram va to‘ylar uchun hashamatli abayalar — S dan 5XL gacha.',
      },
      {
        bg: 'linear-gradient(160deg,#2c3a52,#6f86a6 60%,#e7d9c3)',
        art: { img: img('atlas-blue') },
        kicker: 'Yangi',
        title: 'Atlas abaya — Moviy-kulrang',
        text: 'Yengil, g‘ijimlanmaydigan atlas — kundalik va ish uchun.',
        cta: { label: 'Kolleksiyani ko‘rish', category: 'abaya' },
      },
    ],
  },
  {
    id: 'reviews',
    title: 'Mijozlar sharhi',
    cover: { color: '#c9ac88', hijab: '#e6d5bd' },
    slides: [
      {
        bg: 'linear-gradient(160deg,#efe3d0,#d9c3a2)',
        light: true,
        review: { name: 'Madina, Toshkent', size: '3XL', text: 'Nihoyat o‘z razmerimda chiroyli abaya topdim! Matosi juda yumshoq, 2 kunda yetib keldi.' },
      },
      {
        bg: 'linear-gradient(160deg,#e9e1d6,#c9b8a8)',
        light: true,
        review: { name: 'Gulnoza, Samarqand', size: 'M', text: 'Razmer to‘g‘ri kelmadi — muammosiz almashtirib berishdi. Xizmatdan juda mamnunman.' },
      },
      {
        bg: 'linear-gradient(160deg,#dfe8e2,#a9c3b6)',
        light: true,
        review: { name: 'Shahnoza, Farg‘ona', size: 'XL', text: 'Shifon hijob abayaga juda mos tushdi, komplekt sifatida olganim yaxshi bo‘ldi.' },
      },
    ],
  },
  {
    id: 'size',
    title: 'Razmer tanlash',
    cover: { color: '#124a3c', hijab: '#1b5b4a', variant: 'belt' },
    slides: [
      {
        bg: 'linear-gradient(160deg,#0b3a2d,#124a3c 60%,#2e6b58)',
        emoji: '📏',
        kicker: 'Qo‘llanma',
        title: 'O‘lchamingizni 1 daqiqada aniqlang',
        text: 'Ko‘krak va son aylanasini santimetr lentasi bilan o‘lchang, so‘ng jadvaldan mos razmerni toping.',
      },
      {
        bg: 'linear-gradient(160deg,#0b3a2d,#124a3c)',
        sizeTable: true,
        cta: { label: 'Razmerimni saqlash', tab: 'profile' },
      },
    ],
  },
  {
    id: 'sale',
    title: 'Chegirmalar',
    cover: { img: img('daily-black') },
    slides: [
      {
        bg: 'linear-gradient(160deg,#5b1a1a,#a63d3d 55%,#e0b26f)',
        art: { img: img('daily-black') },
        kicker: 'Faqat shu hafta',
        title: '−30% gacha chegirma',
        text: 'Abaya + hijob komplektlariga maxsus narxlar. Soni cheklangan!',
        cta: { label: 'Chegirmalarni ko‘rish', category: 'sale' },
      },
    ],
  },
  {
    id: 'fabric',
    title: 'Matolar sifati',
    cover: { img: img('pattern-velvet') },
    slides: [
      {
        bg: 'linear-gradient(160deg,#3d2a22,#7b5a49 60%,#d9c29a)',
        art: { img: img('pattern-velvet') },
        kicker: 'Baxmal va shoyi',
        title: 'Nafas oluvchi va g‘ijimlanmaydi',
        text: 'Yozda salqin, qishda iliq. Har bir mato tikishdan oldin qo‘lda tekshiriladi.',
      },
      {
        bg: 'linear-gradient(160deg,#17151a,#3a3340 60%,#8a7764)',
        art: { img: img('lace-sleeve') },
        kicker: 'Premium baxmal',
        title: '100% sifatli chok kafolati',
        text: 'Ikki qavatli chok, original furnitura va mustahkam kashtalar.',
      },
    ],
  },
]
