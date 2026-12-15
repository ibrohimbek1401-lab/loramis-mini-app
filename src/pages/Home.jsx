import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProductArt from '../components/ProductArt'
import StoryViewer from '../components/StoryViewer'
import ProductCard from '../components/ProductCard'
import { Icon, SectionTitle } from '../components/ui'
import { stories } from '../data/stories'
import { products, img } from '../data/products'
import { getUser, haptic, openLink } from '../lib/telegram'
import { useShop } from '../store/ShopContext'
import { BRAND } from '../config'

function greeting() {
  const h = new Date().getHours()
  if (h < 11) return 'Xayrli tong'
  if (h < 18) return 'Xayrli kun'
  return 'Xayrli kech'
}

function useSeen() {
  const [seen, setSeen] = useState(() => new Set(JSON.parse(localStorage.getItem('loramis.seen') || '[]')))
  const mark = useCallback((id) => {
    setSeen((prev) => {
      if (prev.has(id)) return prev
      const n = new Set(prev).add(id)
      localStorage.setItem('loramis.seen', JSON.stringify([...n]))
      return n
    })
  }, [])
  return [seen, mark]
}

export default function Home() {
  const user = getUser()
  const { setTab, setCategory } = useShop()
  const [openStory, setOpenStory] = useState(null)
  const [seen, markSeen] = useSeen()

  const goCatalog = (cat = 'all') => {
    haptic.medium()
    setCategory(cat)
    setTab('catalog')
  }

  const picks = products.filter((p) => ['velvet', 'atlas-blue', 'silk-hijab', 'lace-sleeve'].includes(p.id))

  return (
    <div className="pb-28">
      {/* Header */}
      <header className="px-5 pt-safe">
        <div className="flex items-center justify-between pt-1">
          <div className="font-serif text-[26px] font-bold tracking-wide text-ink">
            {BRAND.name}
            <span className="ml-1.5 align-top font-sans text-[8px] font-semibold uppercase tracking-[0.22em] text-gold">{BRAND.tagline}</span>
          </div>
          <button onClick={() => setTab('profile')} className="h-10 w-10 overflow-hidden rounded-full border border-gold/50 bg-surface-2">
            {user.photoUrl ? (
              <img src={user.photoUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="grid h-full w-full place-items-center font-serif text-lg font-bold text-gold">{user.firstName[0]}</span>
            )}
          </button>
        </div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <p className="text-sm font-medium text-muted">{greeting()} ✨</p>
          <h1 className="mt-1 font-serif text-[32px] font-semibold leading-[1.08] text-ink">
            Assalomu alaykum{user.id ? `, ${user.firstName}` : ''}! <span className="italic text-gold">Bugun qanday obraz tanlaymiz?</span>
          </h1>
        </motion.div>
      </header>

      {/* Stories */}
      <div className="no-scrollbar mt-5 flex gap-4 overflow-x-auto px-5 pb-2">
        {stories.map((s, i) => {
          const isSeen = seen.has(s.id)
          return (
            <motion.button
              key={s.id}
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                haptic.tap()
                setOpenStory(i)
              }}
              className="flex w-[70px] shrink-0 flex-col items-center gap-1.5"
            >
              <span className={`rounded-full p-[2.5px] ${isSeen ? 'bg-line' : 'gold-ring'}`}>
                <span className="block h-[62px] w-[62px] overflow-hidden rounded-full border-[3px] border-bg bg-surface-2">
                  {s.cover.img ? (
                    <img src={s.cover.img} alt="" className="h-full w-full object-cover object-top" />
                  ) : (
                    <ProductArt kind={s.cover.kind} variant={s.cover.variant} color={s.cover.color} hijab={s.cover.hijab} className="h-[190%] w-full -translate-y-[10%]" />
                  )}
                </span>
              </span>
              <span className="line-clamp-2 text-center text-[11px] font-semibold leading-tight text-ink">{s.title}</span>
            </motion.button>
          )
        })}
      </div>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative mx-5 mt-4 overflow-hidden rounded-[28px] bg-[#0f4c3a] text-white shadow-lift"
      >
        <div className="absolute bottom-0 right-0 top-0 w-[42%]">
          <div className="absolute inset-y-4 right-4 left-0 overflow-hidden rounded-t-full rounded-b-2xl border border-white/20">
            <img src={img('velvet-navy')} alt="" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="relative w-[60%] p-5 pr-1">
          <span className="inline-block rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e9cf98]">
            Yangi kolleksiya
          </span>
          <h2 className="mt-3 font-serif text-[25px] font-semibold leading-[1.05]">Barcha razmerdagi Abaya & Hijob</h2>
          <p className="mt-2 text-xs leading-relaxed text-white/75">S dan 5XL gacha · komplektda hijob</p>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => goCatalog()}
            className="mt-4 flex items-center gap-2 rounded-full bg-[#f3e2bd] px-4 py-2.5 text-sm font-bold text-[#2b2118]"
          >
            Katalogni ko‘rish <Icon.arrow size={16} />
          </motion.button>
        </div>
      </motion.section>

      {/* Ishonch belgilari */}
      <div className="mx-5 mt-4 grid grid-cols-3 gap-2">
        {[
          ['🛡️', 'Bepul almashtirish'],
          ['🚚', 'Tezkor yetkazish'],
          ['✨', 'Sifat kafolati'],
        ].map(([e, t]) => (
          <div key={t} className="rounded-2xl bg-surface px-2 py-3 text-center shadow-soft">
            <div className="text-xl">{e}</div>
            <div className="mt-1 text-[11px] font-semibold leading-tight text-ink">{t}</div>
          </div>
        ))}
      </div>

      {/* Tezkor kategoriyalar */}
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto px-5">
        {[
          ['abaya', 'Abayalar'],
          ['hijab', 'Hijoblar'],
          ['plus', 'Plus Size'],
          ['festive', 'Bayramona'],
        ].map(([id, label]) => (
          <button key={id} onClick={() => goCatalog(id)} className="shrink-0 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink">
            {label}
          </button>
        ))}
      </div>

      {/* Siz uchun tanlandi */}
      <section className="mt-7">
        <SectionTitle
          action={
            <button onClick={() => goCatalog()} className="text-sm font-bold text-gold">
              Barchasi →
            </button>
          }
        >
          Siz uchun tanlandi
        </SectionTitle>
        <div className="grid grid-cols-2 gap-3 px-5">
          {picks.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Kanal va aloqa */}
      <section className="mx-5 mt-7 rounded-[24px] bg-surface p-5 shadow-soft">
        <h3 className="font-serif text-2xl font-semibold text-ink">Biz bilan bog‘laning</h3>
        <p className="mt-1 text-sm text-muted">Yangi kolleksiyalar va chegirmalar birinchi bo‘lib kanalimizda.</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button onClick={() => openLink(BRAND.telegramChannel)} className="flex items-center justify-center gap-2 rounded-xl bg-[#2aabee] py-3 text-sm font-bold text-white">
            <Icon.send size={18} /> Telegram kanal
          </button>
          <button onClick={() => openLink(BRAND.instagram)} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-tr from-[#f9a03f] via-[#d62976] to-[#962fbf] py-3 text-sm font-bold text-white">
            <Icon.insta size={18} /> Instagram
          </button>
        </div>
        <div className="mt-3 space-y-1">
          {BRAND.phones.map((ph) => (
            <a key={ph} href={`tel:${ph.replace(/\s/g, '')}`} className="flex items-center gap-2 py-1 text-sm font-semibold text-ink">
              <Icon.phone size={16} className="text-gold" /> {ph}
            </a>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {openStory !== null && <StoryViewer startIndex={openStory} onClose={() => setOpenStory(null)} onSeen={markSeen} />}
      </AnimatePresence>
    </div>
  )
}
