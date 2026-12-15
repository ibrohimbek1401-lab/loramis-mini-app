// Mock mahsulotlar. `images` maydoniga haqiqiy rasm URL'larini qo'ysangiz,
// illyustratsiya o'rniga rasm ko'rsatiladi (har bir rang uchun alohida).

export const ABAYA_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL']
export const HIJAB_SIZES = ['Standart', 'Oversize']

export const CATEGORIES = [
  { id: 'all', label: 'Barchasi' },
  { id: 'abaya', label: 'Abayalar' },
  { id: 'hijab', label: 'Hijob va Ro‘mollar' },
  { id: 'daily', label: 'Kundalik obraz' },
  { id: 'festive', label: 'Bayramona' },
  { id: 'plus', label: 'Plus Size (2XL–5XL)' },
  { id: 'sale', label: 'Chegirmalar' },
]

const DEFAULT_TRUST = [
  { icon: '🛡️', text: 'Razmer to‘g‘ri kelmasa, bepul almashtirib beramiz' },
  { icon: '🚚', text: 'O‘zbekiston bo‘ylab tezkor yetkazib berish' },
  { icon: '✨', text: '100% sifatli chok va original mato kafolati' },
]

// Rasmlar: public/products/ (do'kon Instagram kadrlaridan kesilgan, vaqtinchalik past sifat).
// Original suratlar kelganda shu fayllarni almashtiring — kodni o'zgartirish shart emas.
export const img = (name) => `${import.meta.env.BASE_URL}products/${name}.jpg`

export const products = [
  {
    id: 'velvet',
    name: 'Baxmal abaya',
    kind: 'abaya',
    variant: 'velvet',
    oldPrice: 69,
    price: 52,
    tags: ['abaya', 'festive', 'plus'],
    sizes: ABAYA_SIZES,
    lowStock: ['5XL'],
    colors: [
      { name: 'Olxo‘ri', hex: '#4a2a33', hijab: '#5a3540' },
      { name: 'To‘q ko‘k', hex: '#1f2a4a', hijab: '#2b375c' },
      { name: 'Qora', hex: '#17151a', hijab: '#222026' },
    ],
    images: [img('velvet-plum'), img('velvet-navy'), img('velvet-black')],
    badge: 'Xit',
    features: [
      'Matosi: Yumshoq, tovlanuvchi premium baxmal',
      'Komplektda: Abaya + mos rangdagi shifon hijob',
      'Barcha qomatlarga mos erkin va nafis bichim',
    ],
  },
  {
    id: 'atlas-blue',
    name: 'Atlas abaya',
    kind: 'abaya',
    variant: 'kimono',
    oldPrice: 49,
    price: 38,
    tags: ['abaya', 'daily', 'plus'],
    sizes: ABAYA_SIZES,
    colors: [{ name: 'Moviy-kulrang', hex: '#7d93ad', hijab: '#a9bad0' }],
    images: [img('atlas-blue')],
    badge: 'Yangi',
    features: [
      'Matosi: Nafas oluvchi, g‘ijimlanmaydigan atlas-krepp',
      'Komplektda: Abaya + mos rangdagi shifon hijob',
      'Yengil va erkin bichim — kundalik uchun qulay',
    ],
  },
  {
    id: 'daily-black',
    name: 'Kundalik qora abaya',
    kind: 'abaya',
    variant: 'plain',
    oldPrice: 39,
    price: 29,
    tags: ['abaya', 'daily', 'plus', 'sale'],
    sizes: ABAYA_SIZES,
    colors: [{ name: 'Qora', hex: '#1d1a1c', hijab: '#2a2629' }],
    images: [img('daily-black')],
    features: [
      'Matosi: Zich, g‘ijimlanmaydigan krepp',
      'Komplektda: Abaya + shifon hijob',
      'Har qanday sumka va poyabzalga mos klassika',
    ],
  },
  {
    id: 'beaded-velvet',
    name: 'Munchoqli baxmal abaya',
    kind: 'abaya',
    variant: 'embroidery',
    oldPrice: 75,
    price: 56,
    tags: ['abaya', 'festive'],
    sizes: ABAYA_SIZES,
    lowStock: ['S', '4XL'],
    colors: [{ name: 'Qora', hex: '#17151a', hijab: '#222026' }],
    images: [img('beaded-velvet')],
    badge: 'Premium',
    features: [
      'Matosi: Premium baxmal, qo‘lda tikilgan munchoqlar',
      'Komplektda: Abaya + atlas hijob',
      'Bayram va to‘ylar uchun hashamatli bichim',
    ],
  },
  {
    id: 'pattern-velvet',
    name: 'Naqshli baxmal abaya',
    kind: 'abaya',
    variant: 'velvet',
    oldPrice: 72,
    price: 54,
    tags: ['abaya', 'festive', 'plus'],
    sizes: ABAYA_SIZES,
    colors: [{ name: 'Qora', hex: '#1a1a22', hijab: '#26262e' }],
    images: [img('pattern-velvet')],
    features: [
      'Matosi: Bo‘rttirma naqshli yumshoq baxmal',
      'Komplektda: Abaya + shifon hijob',
      'Erkin bichim — 2XL–5XL uchun ham mos',
    ],
  },
  {
    id: 'lace-sleeve',
    name: 'Kashtali yengli abaya',
    kind: 'abaya',
    variant: 'velvet',
    oldPrice: 65,
    price: 49,
    tags: ['abaya', 'festive', 'sale'],
    sizes: ABAYA_SIZES,
    colors: [{ name: 'Qora', hex: '#141316', hijab: '#201e23' }],
    images: [img('lace-sleeve')],
    badge: 'Yangi',
    features: [
      'Matosi: Baxmal, yenglarida nozik kashta',
      'Komplektda: Abaya + shifon hijob',
      'Kashtali manjetlar — nafis va o‘ziga xos detal',
    ],
  },
  {
    id: 'silk-hijab',
    name: 'Shoyi hijob',
    kind: 'hijab',
    oldPrice: 15,
    price: 11,
    tags: ['hijab', 'daily', 'festive', 'sale'],
    sizes: HIJAB_SIZES,
    colors: [{ name: 'To‘q ko‘k', hex: '#1f2a4a' }],
    images: [img('silk-hijab-navy')],
    features: [
      'Matosi: Yengil, sirpanmaydigan tabiiy shoyi',
      'O‘lchami: 180×70 sm — har xil bog‘lashga qulay',
      'Barcha abayalar bilan uyg‘un',
    ],
  },
  {
    id: 'ready-hijab',
    name: 'Tayyor hijob (paketda)',
    kind: 'hijab',
    oldPrice: 12,
    price: 9,
    tags: ['hijab', 'daily', 'sale'],
    sizes: HIJAB_SIZES,
    colors: [
      { name: 'To‘q ko‘k', hex: '#2b3a5c' },
      { name: 'Bej', hex: '#d9c6ae' },
    ],
    images: [img('ready-hijab'), img('ready-hijab')],
    badge: 'Paketda',
    features: [
      'Matosi: Cho‘ziluvchan, nafas oluvchi jersey',
      'Tayyor shakl — bog‘lash va to‘g‘nog‘ich shart emas',
      'Dazmol talab qilmaydi — kundalik uchun ideal',
    ],
  },
  {
    id: 'knit-navy',
    name: 'Trikotaj sviter',
    kind: 'abaya',
    variant: 'plain',
    oldPrice: 35,
    price: 27,
    tags: ['daily', 'plus', 'sale'],
    sizes: ABAYA_SIZES,
    colors: [{ name: 'To‘q ko‘k', hex: '#24305a', hijab: '#2b375c' }],
    images: [img('knit-navy')],
    features: [
      'Matosi: Yumshoq, issiq trikotaj',
      'Erkin oversize bichim — yubka va abaya bilan mos',
      'Kundalik qishki obraz uchun',
    ],
  },
].map((p) => ({ ...p, trust: DEFAULT_TRUST }))

export const getProduct = (id) => products.find((p) => p.id === id)

export const discountPct = (p) => Math.round((1 - p.price / p.oldPrice) * 100)

export const defaultSizeFor = (product, savedSize) => {
  if (product.kind === 'hijab') return product.sizes[0]
  return product.sizes.includes(savedSize) ? savedSize : 'M'
}

export const SIZE_TABLE = [
  { size: 'S', bust: '84–88', hip: '90–94' },
  { size: 'M', bust: '88–92', hip: '94–98' },
  { size: 'L', bust: '92–98', hip: '98–104' },
  { size: 'XL', bust: '98–104', hip: '104–110' },
  { size: '2XL', bust: '104–110', hip: '110–116' },
  { size: '3XL', bust: '110–116', hip: '116–122' },
  { size: '4XL', bust: '116–122', hip: '122–128' },
  { size: '5XL', bust: '122–130', hip: '128–136' },
]
