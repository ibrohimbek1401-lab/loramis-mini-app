# Loramis — Telegram Mini App + bot

Abaya, hijob va ro'mollar do'koni. Sayt: https://ibrohimbek1401-lab.github.io/loramis-mini-app/

## Ilova (Mini App)
```
npm install
npm run dev      # lokal ko'rish
npm run deploy   # GitHub Pages'ga chiqarish
```
Mahsulotlar: `src/data/products.js`, rasmlar: `public/products/`, matnlar (UZ/RU): `src/i18n.js`.

## Bot (@Loramisbot)
/start bosilganda: logo + salomlashuv, til tanlash, menyu (Do'kon, Savol berish, Mijozlar fikri, Biz haqimizda, Til).
Savol va fikrlar menejerga boradi; menejer xabarga **Reply** qilsa javob mijozga yetadi.
Chatdagi «🛍 Do'kon» tugmasidan qilingan buyurtma botga va menejerga keladi.

1. `bot/.env.example` faylini `bot/.env` qilib nusxalang, `BOT_TOKEN` ni yozing (tokenni hech kimga bermang).
2. `npm run bot`
3. Botga `/myid` yozing, chiqqan raqamni `.env` dagi `ADMIN_CHAT_ID` ga yozing va botni qayta ishga tushiring.

Bot kompyuter yoqiq turganda ishlaydi. Doimiy ishlashi uchun uni serverga (masalan Render, Railway yoki VPS) qo'yish kerak.
Matnlar: `bot/texts.js`. Logo: `bot/assets/logo.png`.
