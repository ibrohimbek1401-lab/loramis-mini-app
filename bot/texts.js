// Bot matnlari (uz / ru). HTML parse_mode ishlatiladi.
export const PHONES = ['+998 91 007 88 66', '+998 50 786 70 70']
export const INSTAGRAM = 'https://instagram.com/loramis_official'

export const T = {
  uz: {
    welcome: (name) =>
      `✦ <b>Loramis</b> · Luxury Boutique ✦\n\n` +
      `Assalomu alaykum, <b>${name}</b>! Eng sifatli kiyimlar: abayalar, hijob va ro‘mollar, sumkalar, ko‘rpa-to‘shak va pijamalar — barcha razmerlarda.\n\n` +
      `• Pastdagi «🛍 Do‘kon» tugmasini bosing va kiyimni savatchaga qo‘shing\n` +
      `• Savolingiz bo‘lsa — shunchaki yozing, menejer javob beradi\n\n` +
      PHONES.map((p) => `📞 ${p}`).join('\n'),
    menu: '👇 Menyu',
    menuUpdated: '🔄 Menyu yangilandi 👇',
    btnShop: '🛍 Do‘kon',
    btnAsk: '💬 Savol berish',
    btnReviews: '⭐ Mijozlar fikri',
    btnAbout: 'ℹ️ Biz haqimizda',
    btnLang: '🌐 Til / Язык',
    chooseLang: 'Tilni tanlang / Выберите язык:',
    askPrompt: '✍️ Savolingizni yozing — menejerimiz tez orada javob beradi.',
    reviews:
      '⭐ <b>Mijozlarimiz fikrlari</b> Instagram sahifamizda.\n\nSiz ham fikringizni qoldiring — shu yerga yozib yuboring, biz uchun juda muhim! 🤍',
    openInstagram: '📸 Instagram’da ko‘rish',
    about:
      `ℹ️ <b>Loramis — Luxury Boutique</b>\n\n` +
      `▪️ Eng sifatli kiyimlar\n▪️ Abayalar va hijoblar\n▪️ Barcha razmerlar\n▪️ Sumkalar, ko‘rpa-to‘shak, pijamalar\n\n` +
      `🛡 Razmer to‘g‘ri kelmasa — bepul almashtiramiz\n🚚 O‘zbekiston bo‘ylab yetkazib berish\n\n` +
      PHONES.map((p) => `📞 ${p}`).join('\n'),
    sentQuestion: '✅ Savolingiz menejerga yuborildi. Tez orada javob beramiz!',
    sentReview: '🤍 Rahmat! Fikringiz biz uchun juda muhim.',
    noAdmin: `Hozircha qo‘ng‘iroq qiling:\n${PHONES.map((p) => `📞 ${p}`).join('\n')}`,
    managerReply: '💬 <b>Menejer javobi:</b>',
    orderOk: (id) => `✅ <b>Buyurtmangiz qabul qilindi!</b> №${id}`,
    orderFooter: (phone) => `Menejerimiz tez orada <b>${phone}</b> raqamiga qo‘ng‘iroq qiladi. Rahmat! 🤍`,
    total: 'Jami',
    payment: 'To‘lov',
    bump: 'Hijob ignasi + boni',
    pay: { payme: 'Payme', click: 'Click', card: 'Karta', cash: 'Naqd', stars: 'Telegram Stars' },
  },
  ru: {
    welcome: (name) =>
      `✦ <b>Loramis</b> · Luxury Boutique ✦\n\n` +
      `Здравствуйте, <b>${name}</b>! Самая качественная одежда: абаи, хиджабы и платки, сумки, постельное бельё и пижамы — во всех размерах.\n\n` +
      `• Нажмите кнопку «🛍 Магазин» внизу и добавьте вещи в корзину\n` +
      `• Есть вопрос — просто напишите, менеджер ответит\n\n` +
      PHONES.map((p) => `📞 ${p}`).join('\n'),
    menu: '👇 Меню',
    menuUpdated: '🔄 Меню обновлено 👇',
    btnShop: '🛍 Магазин',
    btnAsk: '💬 Задать вопрос',
    btnReviews: '⭐ Отзывы',
    btnAbout: 'ℹ️ О нас',
    btnLang: '🌐 Til / Язык',
    chooseLang: 'Tilni tanlang / Выберите язык:',
    askPrompt: '✍️ Напишите ваш вопрос — менеджер скоро ответит.',
    reviews:
      '⭐ <b>Отзывы наших клиентов</b> — в нашем Instagram.\n\nОставьте и вы свой отзыв — просто напишите сюда, нам это очень важно! 🤍',
    openInstagram: '📸 Смотреть в Instagram',
    about:
      `ℹ️ <b>Loramis — Luxury Boutique</b>\n\n` +
      `▪️ Самая качественная одежда\n▪️ Абаи и хиджабы\n▪️ Все размеры\n▪️ Сумки, постельное бельё, пижамы\n\n` +
      `🛡 Не подошёл размер — бесплатно обменяем\n🚚 Доставка по всему Узбекистану\n\n` +
      PHONES.map((p) => `📞 ${p}`).join('\n'),
    sentQuestion: '✅ Ваш вопрос отправлен менеджеру. Скоро ответим!',
    sentReview: '🤍 Спасибо! Ваш отзыв очень важен для нас.',
    noAdmin: `Пока позвоните нам:\n${PHONES.map((p) => `📞 ${p}`).join('\n')}`,
    managerReply: '💬 <b>Ответ менеджера:</b>',
    orderOk: (id) => `✅ <b>Ваш заказ принят!</b> №${id}`,
    orderFooter: (phone) => `Менеджер скоро позвонит на номер <b>${phone}</b>. Спасибо! 🤍`,
    total: 'Итого',
    payment: 'Оплата',
    bump: 'Булавка + бони',
    pay: { payme: 'Payme', click: 'Click', card: 'Карта', cash: 'Наличные', stars: 'Telegram Stars' },
  },
}
