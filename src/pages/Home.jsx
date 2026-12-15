import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { Icon } from '../components/ui'
import { CATEGORIES, products } from '../data/products'
import { getUser, haptic, openLink } from '../lib/telegram'
import { useShop } from '../store/ShopContext'
import { BRAND } from '../config'

const SORTS = ['new', 'cheap', 'exp']

export default function Home() {
  const user = getUser()
  const { t, category, setCategory, lang, setLang, theme, setTheme } = useShop()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('new')
  const [about, setAbout] = useState(false)
  const chipsRef = useRef(null)
  const listTopRef = useRef(null)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    let l = category === 'all' ? products : products.filter((p) => p.tags.includes(category))
    if (q) l = l.filter((p) => [p.name.uz, p.name.ru, ...p.features.flatMap((f) => [f.uz, f.ru])].join(' ').toLowerCase().includes(q))
    if (sort === 'cheap') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'exp') l = [...l].sort((a, b) => b.price - a.price)
    return l
  }, [category, query, sort])

  useEffect(() => {
    const el = chipsRef.current?.querySelector(`[data-cat="${category}"]`)
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [category])

  const pick = (id) => {
    haptic.select()
    setCategory(id)
    const top = listTopRef.current
    if (top && window.scrollY > top.offsetTop) window.scrollTo({ top: top.offsetTop, behavior: 'smooth' })
  }

  return (
    <div className="pb-28">
      {/* Bosh qism */}
      <header className="hero-glow px-4 pb-6 pt-safe text-center">
        <div className="flex items-center justify-between pt-1">
          <button onClick={() => { haptic.tap(); setAbout(true) }} className="flex h-10 items-center gap-2 rounded-full border border-line px-3.5 text-[13px] font-semibold tracking-wide text-ink">
            <span className="grid h-5 w-5 place-items-center rounded-full border border-ink/70 text-[11px] font-bold">i</span>
            {t('about')}
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { haptic.select(); setLang(lang === 'uz' ? 'ru' : 'uz') }}
              className="flex h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-[13px] font-bold tracking-wider"
            >
              <span className="text-[15px]">🌐</span>
              <span className={lang === 'uz' ? 'text-ink' : 'text-muted'}>UZ</span>
              <span className="text-muted">·</span>
              <span className={lang === 'ru' ? 'text-ink' : 'text-muted'}>RU</span>
            </button>
            <button onClick={() => { haptic.select(); setTheme(theme === 'dark' ? 'light' : 'dark') }} className="grid h-10 w-10 place-items-center rounded-full border border-line text-[16px]" aria-label="Kun / tun">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          src={`${import.meta.env.BASE_URL}logo.png`}
          alt=""
          className="logo-glow mx-auto mt-4 h-[88px] w-[88px] rounded-full"
        />
        <h1 className="mt-5 pl-[0.5em] text-[34px] font-light leading-none tracking-[0.5em] text-ink">{BRAND.name.toUpperCase()}</h1>
        <p className="mt-3 pl-[0.35em] text-[10.5px] font-medium tracking-[0.35em] text-muted">{t('subtitle')}</p>
        <p className="mt-3 font-serif text-[17px] italic text-ink/80">{t('tagline')}</p>
        <p className="mt-2 text-[14px] text-muted">
          {t('welcome')}
          {user.id ? (
            <>
              , <b className="font-serif text-[17px] font-bold text-gold">{user.firstName}</b>
            </>
          ) : null}
        </p>
        <button onClick={() => pick('sale')} className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-1.5 text-[12px] font-semibold tracking-wide text-gold">
          🔥 {t('saleBanner')} →
        </button>
      </header>

      {/* Qidiruv + saralash + kategoriyalar */}
      <div ref={listTopRef} className="sticky top-0 z-20 bg-bg/95 pb-3 pt-3 backdrop-blur-xl">
        <div className="flex gap-2 px-4">
          <label className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-2xl border border-line bg-surface px-3.5">
            <Icon.search size={18} className="shrink-0 text-muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('search')} className="w-full min-w-0 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted/80" />
            {query && (
              <button onClick={() => setQuery('')} className="text-muted" aria-label="×">
                <Icon.close size={16} />
              </button>
            )}
          </label>
          <div className="relative shrink-0">
            <select
              value={sort}
              onChange={(e) => { haptic.select(); setSort(e.target.value) }}
              className="h-12 appearance-none rounded-2xl border border-line bg-surface pl-3.5 pr-8 text-[14px] text-ink outline-none"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>{t(`sort_${s}`)}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-muted">⇅</span>
          </div>
        </div>
        <div ref={chipsRef} className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-4">
          {CATEGORIES.map((id) => {
            const active = id === category
            return (
              <button
                key={id}
                data-cat={id}
                onClick={() => pick(id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.15em] transition-colors ${active ? 'text-bg' : 'border border-line text-ink'}`}
              >
                {active && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                <span className="relative">{t(`cat_${id}`)}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mahsulotlar */}
      <div className="px-4 pt-1">
        <motion.div layout className="grid grid-cols-2 gap-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-20 text-center text-muted">{query ? t('noResults') : t('emptyCat')}</p>}
      </div>

      {/* Pastki kontaktlar */}
      <footer className="mt-8 px-6 text-center text-[13px] leading-relaxed text-muted">
        <div>
          {BRAND.name.toUpperCase()} · ☎️ <a href={`tel:${BRAND.phones[0].replace(/\s/g, '')}`} className="text-ink/80">{BRAND.phones[0]}</a>
        </div>
        <div>
          <button onClick={() => openLink(BRAND.instagram)} className="text-ink/80">@loramis_official</button> · Instagram
        </div>
      </footer>

      {/* Biz haqimizda */}
      <AnimatePresence>
        {about && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAbout(false)} className="fixed inset-0 z-50 bg-black/60" />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[560px] rounded-t-[28px] border-t border-line bg-surface px-6 pb-[calc(env(safe-area-inset-bottom)+24px)] pt-6 text-center"
            >
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" className="logo-glow mx-auto h-16 w-16 rounded-full" />
              <h2 className="mt-4 pl-[0.4em] text-[22px] font-light tracking-[0.4em] text-ink">{BRAND.name.toUpperCase()}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{t('aboutText')}</p>
              <div className="mt-4 space-y-1 text-[14px] font-semibold text-ink">
                {BRAND.phones.map((ph) => (
                  <a key={ph} href={`tel:${ph.replace(/\s/g, '')}`} className="block">☎️ {ph}</a>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <button onClick={() => openLink(BRAND.instagram)} className="h-12 flex-1 rounded-2xl border border-gold/60 text-[13px] font-semibold uppercase tracking-[0.15em] text-gold">Instagram</button>
                <button onClick={() => setAbout(false)} className="h-12 flex-1 rounded-2xl bg-gold text-[13px] font-semibold uppercase tracking-[0.15em] text-bg">{t('close')}</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
