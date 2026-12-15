# Loramis — Telegram Mini App

Abaya, hijob va ro‘mollar do‘koni uchun Telegram Web App.
React 19 + Vite + Tailwind CSS v4 + Framer Motion.

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:5173  (?theme=dark — tungi rejimni sinash)
npm run build    # dist/ — istalgan statik hostingga (Vercel, Netlify, GitHub Pages)
```

## Botga ulash
1. `npm run build` → `dist/` ni HTTPS hostingga joylang.
2. @BotFather → `/mybots` → Bot Settings → Configure Mini App (yoki Menu Button) → URL kiriting.
3. `src/config.js` da Telegram kanal havolasi va `ORDER_API_URL` ni to‘ldiring.
   `ORDER_API_URL` bo‘sh bo‘lsa — buyurtmalar faqat lokal saqlanadi (demo).
   Backend `initData` ni bot tokeni bilan albatta tekshirsin.

## Struktura
```
src/
  config.js              Do‘kon sozlamalari (kanal, telefonlar, order bump narxi, API)
  data/products.js       8 ta mock mahsulot, kategoriyalar, razmer jadvali
  data/stories.js        Stories kontenti
  lib/telegram.js        SDK: user, tema, MainButton, BackButton, Haptic, requestContact
  lib/api.js             Buyurtmani backendga yuborish
  store/ShopContext.jsx  Savatcha, buyurtmalar, saqlangan razmer (localStorage)
  components/            Onboarding, StoryViewer, ProductCard, ProductSheet, BottomNav, ProductArt, ui
  pages/                 Home, Catalog, Cart, Profile
```

## Haqiqiy rasmlar
Har bir mahsulotga `images: ['url-rang1.jpg', 'url-rang2.jpg', ...]` qo‘shing
(ranglar tartibida, vertikal 3:4). Shunda SVG-illyustratsiya o‘rniga rasm chiqadi.
