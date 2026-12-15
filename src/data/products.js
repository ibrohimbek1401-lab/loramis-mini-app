// Mahsulotlar. Matnlar ikki tilda: { uz, ru }.
// Rasmlar: public/products/ (do'kon Instagram kadrlaridan kesilgan, vaqtinchalik).
// Original suratlar kelganda shu fayllarni xuddi shu nom bilan almashtiring.

export const ABAYA_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL']
export const HIJAB_SIZES = ['Standart', 'Oversize']

export const CATEGORIES = ['all', 'abaya', 'hijab', 'daily', 'festive', 'plus', 'sale']

export const img = (name) => `${import.meta.env.BASE_URL}products/${name}.jpg`

const BLACK = { uz: 'Qora', ru: 'Чёрный' }
const NAVY = { uz: 'To‘q ko‘k', ru: 'Тёмно-синий' }

export const products = [
  {
    id: 'velvet',
    name: { uz: 'Baxmal abaya', ru: 'Бархатная абая' },
    kind: 'abaya',
    variant: 'velvet',
    oldPrice: 69,
    price: 52,
    tags: ['abaya', 'festive', 'plus'],
    sizes: ABAYA_SIZES,
    lowStock: ['5XL'],
    colors: [
      { name: { uz: 'Olxo‘ri', ru: 'Сливовый' }, hex: '#4a2a33', hijab: '#5a3540' },
      { name: NAVY, hex: '#1f2a4a', hijab: '#2b375c' },
      { name: BLACK, hex: '#17151a', hijab: '#222026' },
    ],
    images: [img('velvet-plum'), img('velvet-navy'), img('velvet-black')],
    badge: { uz: 'Xit', ru: 'Хит' },
    features: [
      { uz: 'Matosi: Yumshoq, tovlanuvchi premium baxmal', ru: 'Ткань: мягкий переливающийся премиум-бархат' },
      { uz: 'Komplektda: Abaya + mos rangdagi shifon hijob', ru: 'В комплекте: абая + шифоновый хиджаб в тон' },
      { uz: 'Barcha qomatlarga mos erkin va nafis bichim', ru: 'Свободный изящный крой для любой фигуры' },
    ],
  },
  {
    id: 'atlas-blue',
    name: { uz: 'Atlas abaya', ru: 'Атласная абая' },
    kind: 'abaya',
    variant: 'kimono',
    oldPrice: 49,
    price: 38,
    tags: ['abaya', 'daily', 'plus'],
    sizes: ABAYA_SIZES,
    colors: [{ name: { uz: 'Moviy-kulrang', ru: 'Серо-голубой' }, hex: '#7d93ad', hijab: '#a9bad0' }],
    images: [img('atlas-blue')],
    badge: { uz: 'Yangi', ru: 'Новинка' },
    features: [
      { uz: 'Matosi: Nafas oluvchi, g‘ijimlanmaydigan atlas-krepp', ru: 'Ткань: дышащий немнущийся атлас-креп' },
      { uz: 'Komplektda: Abaya + mos rangdagi shifon hijob', ru: 'В комплекте: абая + шифоновый хиджаб в тон' },
      { uz: 'Yengil va erkin bichim — kundalik uchun qulay', ru: 'Лёгкий свободный крой — удобно каждый день' },
    ],
  },
  {
    id: 'daily-black',
    name: { uz: 'Kundalik qora abaya', ru: 'Повседневная чёрная абая' },
    kind: 'abaya',
    variant: 'plain',
    oldPrice: 39,
    price: 29,
    tags: ['abaya', 'daily', 'plus', 'sale'],
    sizes: ABAYA_SIZES,
    colors: [{ name: BLACK, hex: '#1d1a1c', hijab: '#2a2629' }],
    images: [img('daily-black')],
    features: [
      { uz: 'Matosi: Zich, g‘ijimlanmaydigan krepp', ru: 'Ткань: плотный немнущийся креп' },
      { uz: 'Komplektda: Abaya + shifon hijob', ru: 'В комплекте: абая + шифоновый хиджаб' },
      { uz: 'Har qanday sumka va poyabzalga mos klassika', ru: 'Классика к любой сумке и обуви' },
    ],
  },
  {
    id: 'beaded-velvet',
    name: { uz: 'Munchoqli baxmal abaya', ru: 'Бархатная абая с бусинами' },
    kind: 'abaya',
    variant: 'embroidery',
    oldPrice: 75,
    price: 56,
    tags: ['abaya', 'festive'],
    sizes: ABAYA_SIZES,
    lowStock: ['S', '4XL'],
    colors: [{ name: BLACK, hex: '#17151a', hijab: '#222026' }],
    images: [img('beaded-velvet')],
    badge: { uz: 'Premium', ru: 'Премиум' },
    features: [
      { uz: 'Matosi: Premium baxmal, qo‘lda tikilgan munchoqlar', ru: 'Ткань: премиум-бархат, бусины ручной работы' },
      { uz: 'Komplektda: Abaya + atlas hijob', ru: 'В комплекте: абая + атласный хиджаб' },
      { uz: 'Bayram va to‘ylar uchun hashamatli bichim', ru: 'Роскошный крой для праздников и свадеб' },
    ],
  },
  {
    id: 'pattern-velvet',
    name: { uz: 'Naqshli baxmal abaya', ru: 'Бархатная абая с узором' },
    kind: 'abaya',
    variant: 'velvet',
    oldPrice: 72,
    price: 54,
    tags: ['abaya', 'festive', 'plus'],
    sizes: ABAYA_SIZES,
    colors: [{ name: BLACK, hex: '#1a1a22', hijab: '#26262e' }],
    images: [img('pattern-velvet')],
    features: [
      { uz: 'Matosi: Bo‘rttirma naqshli yumshoq baxmal', ru: 'Ткань: мягкий бархат с тиснёным узором' },
      { uz: 'Komplektda: Abaya + shifon hijob', ru: 'В комплекте: абая + шифоновый хиджаб' },
      { uz: 'Erkin bichim — 2XL–5XL uchun ham mos', ru: 'Свободный крой — подходит и для 2XL–5XL' },
    ],
  },
  {
    id: 'lace-sleeve',
    name: { uz: 'Kashtali yengli abaya', ru: 'Абая с кружевными рукавами' },
    kind: 'abaya',
    variant: 'velvet',
    oldPrice: 65,
    price: 49,
    tags: ['abaya', 'festive', 'sale'],
    sizes: ABAYA_SIZES,
    colors: [{ name: BLACK, hex: '#141316', hijab: '#201e23' }],
    images: [img('lace-sleeve')],
    badge: { uz: 'Yangi', ru: 'Новинка' },
    features: [
      { uz: 'Matosi: Baxmal, yenglarida nozik kashta', ru: 'Ткань: бархат, нежная вышивка на рукавах' },
      { uz: 'Komplektda: Abaya + shifon hijob', ru: 'В комплекте: абая + шифоновый хиджаб' },
      { uz: 'Kashtali manjetlar — nafis va o‘ziga xos detal', ru: 'Кружевные манжеты — изящная деталь' },
    ],
  },
  {
    id: 'silk-hijab',
    name: { uz: 'Shoyi ro‘mol', ru: 'Шёлковый платок' },
    kind: 'hijab',
    oldPrice: 15,
    price: 11,
    tags: ['hijab', 'daily', 'festive', 'sale'],
    sizes: HIJAB_SIZES,
    colors: [{ name: NAVY, hex: '#1f2a4a' }],
    images: [img('silk-hijab-navy')],
    features: [
      { uz: 'Matosi: Yengil, sirpanmaydigan tabiiy shoyi', ru: 'Ткань: лёгкий нескользящий натуральный шёлк' },
      { uz: 'O‘lchami: 180×70 sm — har xil bog‘lashga qulay', ru: 'Размер: 180×70 см — удобно завязывать по-разному' },
      { uz: 'Barcha abayalar bilan uyg‘un', ru: 'Гармонирует со всеми абаями' },
    ],
  },
  {
    id: 'ready-hijab',
    name: { uz: 'Tayyor hijob (paketda)', ru: 'Готовый хиджаб (в упаковке)' },
    kind: 'hijab',
    oldPrice: 12,
    price: 9,
    tags: ['hijab', 'daily', 'sale'],
    sizes: HIJAB_SIZES,
    colors: [
      { name: NAVY, hex: '#2b3a5c' },
      { name: { uz: 'Bej', ru: 'Бежевый' }, hex: '#d9c6ae' },
    ],
    images: [img('ready-hijab'), img('ready-hijab')],
    badge: { uz: 'Paketda', ru: 'В упаковке' },
    features: [
      { uz: 'Matosi: Cho‘ziluvchan, nafas oluvchi jersey', ru: 'Ткань: тянущийся дышащий джерси' },
      { uz: 'Tayyor shakl — bog‘lash va to‘g‘nog‘ich shart emas', ru: 'Готовая форма — без завязок и булавок' },
      { uz: 'Dazmol talab qilmaydi — kundalik uchun ideal', ru: 'Не требует глажки — идеально на каждый день' },
    ],
  },
  {
    id: 'knit-navy',
    name: { uz: 'Trikotaj sviter', ru: 'Трикотажный свитер' },
    kind: 'abaya',
    variant: 'plain',
    oldPrice: 35,
    price: 27,
    tags: ['daily', 'plus', 'sale'],
    sizes: ABAYA_SIZES,
    colors: [{ name: NAVY, hex: '#24305a', hijab: '#2b375c' }],
    images: [img('knit-navy')],
    features: [
      { uz: 'Matosi: Yumshoq, issiq trikotaj', ru: 'Ткань: мягкий тёплый трикотаж' },
      { uz: 'Erkin oversize bichim — yubka va abaya bilan mos', ru: 'Свободный oversize — с юбкой и абаей' },
      { uz: 'Kundalik qishki obraz uchun', ru: 'Для повседневного зимнего образа' },
    ],
  },
]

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
