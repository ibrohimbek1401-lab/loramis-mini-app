// Loramis Telegram bot — tashqi kutubxonalarsiz (Node 20+).
// Ishga tushirish:  1) bot/.env.example → bot/.env qilib nusxalang va to'ldiring
//                   2) npm run bot
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { T, INSTAGRAM } from './texts.js'
import { getProduct } from '../src/data/products.js'

const HERE = new URL('.', import.meta.url)
const DEFAULT_WEBAPP = 'https://ibrohimbek1401-lab.github.io/loramis-mini-app/'

const esc = (s = '') => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])

// ——— Oddiy JSON ombor (foydalanuvchi tili, holati, menejer suhbatlari) ———
export function createStore(path) {
  let data = { users: {}, threads: {}, logoFileId: null }
  if (path && existsSync(path)) {
    try {
      data = { ...data, ...JSON.parse(readFileSync(path, 'utf8')) }
    } catch {}
  }
  const save = () => path && writeFileSync(path, JSON.stringify(data, null, 2))
  return {
    data,
    user(id) {
      return (data.users[id] ??= { lang: null, state: null })
    },
    save,
  }
}

// ——— Telegram Bot API ———
export function createApi(token) {
  const base = `https://api.telegram.org/bot${token}`
  return async function api(method, payload = {}, file) {
    let body
    let headers
    if (file) {
      body = new FormData()
      for (const [k, v] of Object.entries(payload)) body.append(k, typeof v === 'object' ? JSON.stringify(v) : String(v))
      body.append(file.field, new Blob([readFileSync(file.path)]), file.name)
    } else {
      body = JSON.stringify(payload)
      headers = { 'Content-Type': 'application/json' }
    }
    const res = await fetch(`${base}/${method}`, { method: 'POST', body, headers })
    const json = await res.json()
    if (!json.ok) throw new Error(`${method}: ${json.description}`)
    return json.result
  }
}

// ——— Bot mantiqi ———
export function createBot({ api, store, adminChatId, webAppUrl = DEFAULT_WEBAPP, logoPath }) {
  const admin = adminChatId ? String(adminChatId) : null

  const langOf = (from) => {
    const u = store.user(from.id)
    if (!u.lang) u.lang = from.language_code === 'ru' ? 'ru' : 'uz'
    return u.lang
  }

  const keyboard = (t) => ({
    keyboard: [
      [{ text: t.btnShop, web_app: { url: webAppUrl } }],
      [{ text: t.btnAsk }, { text: t.btnReviews }],
      [{ text: t.btnAbout }, { text: t.btnLang }],
    ],
    resize_keyboard: true,
    is_persistent: true,
  })

  const langButtons = {
    inline_keyboard: [[{ text: '🇺🇿 O‘zbekcha', callback_data: 'lang:uz' }, { text: '🇷🇺 Русский', callback_data: 'lang:ru' }]],
  }

  const fullName = (f) => [f.first_name, f.last_name].filter(Boolean).join(' ')
  const who = (f) => `${esc(fullName(f))}${f.username ? ` (@${esc(f.username)})` : ''} · id <code>${f.id}</code>`

  async function sendWelcome(chatId, from) {
    const t = T[langOf(from)]
    const caption = t.welcome(esc(from.first_name || ''))
    const params = { chat_id: chatId, caption, parse_mode: 'HTML', reply_markup: langButtons }
    // Logo fayli o'zgarsa (hajmi/vaqti), Telegram'dagi eski nusxa ishlatilmaydi
    const stamp = logoPath && existsSync(logoPath) ? `${statSync(logoPath).size}-${statSync(logoPath).mtimeMs}` : null
    if (store.data.logoFileId && store.data.logoStamp === stamp) {
      await api('sendPhoto', { ...params, photo: store.data.logoFileId })
    } else if (stamp) {
      const msg = await api('sendPhoto', params, { field: 'photo', path: logoPath, name: 'logo.png' })
      store.data.logoFileId = msg.photo?.at(-1)?.file_id ?? null
      store.data.logoStamp = stamp
    } else {
      await api('sendMessage', { chat_id: chatId, text: caption, parse_mode: 'HTML', reply_markup: langButtons })
    }
    await api('sendMessage', { chat_id: chatId, text: t.menu, reply_markup: keyboard(t) })
  }

  // Mijoz xabarini menejerga yuborish; menejer "Reply" qilsa javob mijozga boradi
  async function toAdmin(msg, kind) {
    const header = `${kind === 'review' ? '⭐ <b>Fikr</b>' : '❓ <b>Savol</b>'}\n👤 ${who(msg.from)}`
    const h = await api('sendMessage', { chat_id: admin, text: header, parse_mode: 'HTML' })
    const c = await api('copyMessage', { chat_id: admin, from_chat_id: msg.chat.id, message_id: msg.message_id })
    store.data.threads[h.message_id] = msg.chat.id
    store.data.threads[c.message_id] = msg.chat.id
  }

  async function handleOrder(msg, raw) {
    const t = T[langOf(msg.from)]
    let o
    try {
      o = JSON.parse(raw)
    } catch {
      return
    }
    // Narxlar ilovadan emas, katalogdan hisoblanadi. Mijozga — uning tilida, menejerga — o'zbekcha
    const render = (lang) => {
      const tt = T[lang]
      const lines = []
      let sum = 0
      for (const [pid, size, ci, qty] of o.i || []) {
        const p = getProduct(pid)
        if (!p) continue
        const color = p.colors[ci] || p.colors[0]
        const n = Math.max(1, Number(qty) || 1)
        sum += p.price * n
        lines.push(`• ${esc(p.name[lang])} — ${esc(size)}, ${esc(color.name[lang])} ×${n} — $${p.price * n}`)
      }
      if (o.b) {
        sum += 4
        lines.push(`• ${tt.bump} — $4`)
      }
      return `${lines.join('\n')}\n\n<b>${tt.total}: $${sum}</b>\n${tt.payment}: ${esc(tt.pay[o.m] || o.m)}\n📍 ${esc(o.a)}`
    }
    const id = o.id || `LR-${String(Date.now()).slice(-6)}`
    const body = render(store.user(msg.from.id).lang || 'uz')

    await api('sendMessage', { chat_id: msg.chat.id, text: `${t.orderOk(esc(id))}\n\n${body}\n\n${t.orderFooter(esc(o.p))}`, parse_mode: 'HTML' })
    if (admin) {
      const m = await api('sendMessage', {
        chat_id: admin,
        text: `🛒 <b>Yangi buyurtma</b> №${esc(id)}\n👤 ${who(msg.from)}\n📞 ${esc(o.p)}\n\n${render('uz')}`,
        parse_mode: 'HTML',
      })
      store.data.threads[m.message_id] = msg.chat.id
    }
  }

  async function handleMessage(msg) {
    const chatId = msg.chat.id
    if (msg.chat.type !== 'private') return
    const fromAdmin = admin && String(chatId) === admin

    // Menejer javobi
    if (fromAdmin && msg.reply_to_message) {
      const target = store.data.threads[msg.reply_to_message.message_id]
      if (target) {
        const t = T[store.user(target).lang || 'uz']
        await api('sendMessage', { chat_id: target, text: t.managerReply, parse_mode: 'HTML' })
        await api('copyMessage', { chat_id: target, from_chat_id: chatId, message_id: msg.message_id })
        await api('sendMessage', { chat_id: chatId, text: '✅ Mijozga yuborildi' })
        return
      }
    }

    if (msg.web_app_data) return handleOrder(msg, msg.web_app_data.data)

    const text = (msg.text || '').trim()
    const u = store.user(msg.from.id)
    const t = T[langOf(msg.from)]
    const is = (key) => text === T.uz[key] || text === T.ru[key]

    if (text.startsWith('/start')) {
      u.state = null
      return sendWelcome(chatId, msg.from)
    }
    if (text === '/myid') {
      return api('sendMessage', { chat_id: chatId, text: `Sizning chat ID: <code>${chatId}</code>\nUni bot/.env dagi ADMIN_CHAT_ID ga yozing.`, parse_mode: 'HTML' })
    }
    if (text === '/menu') return api('sendMessage', { chat_id: chatId, text: t.menu, reply_markup: keyboard(t) })
    if (is('btnAsk')) {
      u.state = 'ask'
      return api('sendMessage', { chat_id: chatId, text: t.askPrompt })
    }
    if (is('btnReviews')) {
      u.state = 'review'
      return api('sendMessage', {
        chat_id: chatId,
        text: t.reviews,
        parse_mode: 'HTML',
        reply_markup: { inline_keyboard: [[{ text: t.openInstagram, url: INSTAGRAM }]] },
      })
    }
    if (is('btnAbout')) {
      u.state = null
      return api('sendMessage', {
        chat_id: chatId,
        text: t.about,
        parse_mode: 'HTML',
        reply_markup: { inline_keyboard: [[{ text: t.openInstagram, url: INSTAGRAM }]] },
      })
    }
    if (is('btnLang')) return api('sendMessage', { chat_id: chatId, text: t.chooseLang, reply_markup: langButtons })

    // Qolgan har qanday xabar — savol yoki fikr sifatida menejerga
    if (fromAdmin) return
    const kind = u.state === 'review' ? 'review' : 'ask'
    u.state = null
    if (!admin) return api('sendMessage', { chat_id: chatId, text: t.noAdmin })
    await toAdmin(msg, kind)
    return api('sendMessage', { chat_id: chatId, text: kind === 'review' ? t.sentReview : t.sentQuestion })
  }

  async function handleCallback(q) {
    const [type, value] = (q.data || '').split(':')
    if (type === 'lang' && T[value]) {
      store.user(q.from.id).lang = value
      await api('answerCallbackQuery', { callback_query_id: q.id, text: value === 'ru' ? 'Русский ✓' : 'O‘zbekcha ✓' })
      const t = T[value]
      await api('sendMessage', { chat_id: q.message.chat.id, text: t.menuUpdated, reply_markup: keyboard(t) })
      return
    }
    await api('answerCallbackQuery', { callback_query_id: q.id })
  }

  async function handleUpdate(update) {
    try {
      if (update.message) await handleMessage(update.message)
      else if (update.callback_query) await handleCallback(update.callback_query)
    } catch (e) {
      console.error('Xato:', e.message)
    } finally {
      store.save()
    }
  }

  return { handleUpdate }
}

// Token yo'q bo'lsa — terminalda yashirin so'rab, bot/.env ga saqlaydi
async function askToken() {
  if (!process.stdin.isTTY) return ''
  process.stdout.write('BotFather bergan tokenni qo‘ying va Enter bosing (ekranda ko‘rinmaydi): ')
  const token = await new Promise((resolve) => {
    let buf = ''
    process.stdin.setRawMode(true)
    process.stdin.resume()
    process.stdin.setEncoding('utf8')
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === '\r' || ch === '\n') {
          process.stdin.setRawMode(false)
          process.stdin.pause()
          process.stdin.off('data', onData)
          process.stdout.write('\n')
          return resolve(buf.trim())
        }
        if (ch === '\u0003') process.exit(1)
        if (ch === '\u007f') buf = buf.slice(0, -1)
        else buf += ch
      }
    }
    process.stdin.on('data', onData)
  })
  if (!/^\d+:[\w-]{30,}$/.test(token)) {
    console.error('❌ Bu token emasga o‘xshaydi. Format: 1234567890:AAF...')
    return ''
  }
  const envPath = fileURLToPath(new URL('.env', HERE))
  const base = existsSync(envPath) ? readFileSync(envPath, 'utf8') : readFileSync(fileURLToPath(new URL('.env.example', HERE)), 'utf8')
  const next = /^BOT_TOKEN=.*$/m.test(base) ? base.replace(/^BOT_TOKEN=.*$/m, `BOT_TOKEN=${token}`) : `BOT_TOKEN=${token}\n${base}`
  writeFileSync(envPath, next)
  console.log('💾 Token bot/.env ga saqlandi.')
  return token
}

// ——— Long polling ———
async function main() {
  try {
    process.loadEnvFile(fileURLToPath(new URL('.env', HERE)))
  } catch {}
  let token = (process.env.BOT_TOKEN || '').trim()
  if (!token) token = await askToken()
  if (!token) {
    console.error('BOT_TOKEN topilmadi.')
    process.exit(1)
  }
  const api = createApi(token)
  const store = createStore(fileURLToPath(new URL('data.json', HERE)))
  const bot = createBot({
    api,
    store,
    adminChatId: process.env.ADMIN_CHAT_ID,
    webAppUrl: process.env.WEBAPP_URL || DEFAULT_WEBAPP,
    logoPath: fileURLToPath(new URL('assets/logo.png', HERE)),
  })

  const me = await api('getMe')
  await api('deleteWebhook')
  await api('setMyCommands', { commands: [{ command: 'start', description: 'Boshlash / Начать' }, { command: 'menu', description: 'Menyu / Меню' }] })
  console.log(`✅ @${me.username} ishga tushdi. To'xtatish: Ctrl+C`)
  if (!process.env.ADMIN_CHAT_ID) console.log('ℹ️  ADMIN_CHAT_ID yo‘q: botga /myid yozing va chiqqan raqamni bot/.env ga qo‘shing.')

  let offset = 0
  for (;;) {
    try {
      const updates = await api('getUpdates', { offset, timeout: 30, allowed_updates: ['message', 'callback_query'] })
      for (const u of updates) {
        offset = u.update_id + 1
        await bot.handleUpdate(u)
      }
    } catch (e) {
      console.error('Ulanish xatosi:', e.message)
      await new Promise((r) => setTimeout(r, 3000))
    }
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main()
