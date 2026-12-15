import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { LangToggle, ThemeToggle } from '../components/Toggles'
import { CATEGORIES, products } from '../data/products'
import { getUser, haptic } from '../lib/telegram'
import { useShop } from '../store/ShopContext'
import { BRAND } from '../config'

// Bitta oddiy sahifa: salom → chegirma banneri → kategoriyalar → mahsulotlar
export default function Home() {
  const user = getUser()
  const { t, category, setCategory } = useShop()
  const chipsRef = useRef(null)
  const listTopRef = useRef(null)

  const list = category === 'all' ? products : products.filter((p) => p.tags.includes(category))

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
      {/* Salomlashuv + til + rejim */}
      <header className="px-4 pt-safe">
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" className="h-9 w-9 rounded-full" />
            <span className="font-serif text-[22px] font-bold tracking-wide text-ink">{BRAND.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
          </div>
        </div>
        <h1 className="mt-3 text-[20px] font-bold leading-snug text-ink">
          {t('hello')}
          {user.id ? (
            <>
              , <span className="text-gold">{user.firstName}</span>
            </>
          ) : null}
          ! 👋
        </h1>
        <p className="mt-0.5 text-sm text-muted">{t('helloSub')}</p>
      </header>

      {/* Kichkina chegirma banneri */}
      <div className="px-4 pt-3">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => pick('sale')}
          style={{ background: 'linear-gradient(90deg,#a63d3d,#c9774e)' }}
          className="flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-left text-white shadow-soft"
        >
          <span className="text-[14px] font-bold">🔥 {t('saleBanner')}</span>
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">{t('saleCta')} →</span>
        </motion.button>
      </div>

      {/* Kategoriyalar */}
      <div ref={listTopRef} className="sticky top-0 z-20 mt-3 bg-bg/95 py-2 backdrop-blur-xl">
        <div ref={chipsRef} className="no-scrollbar flex gap-2 overflow-x-auto px-4">
          {CATEGORIES.map((id) => {
            const active = id === category
            return (
              <button
                key={id}
                data-cat={id}
                onClick={() => pick(id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${active ? 'text-white' : 'border border-line bg-surface text-ink'}`}
              >
                {active && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-emerald" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                <span className="relative">{t(`cat_${id}`)}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mahsulotlar */}
      <div className="px-4 pt-2">
        <motion.div layout className="grid grid-cols-2 gap-x-3 gap-y-5">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-20 text-center text-muted">{t('emptyCat')}</p>}
      </div>
    </div>
  )
}
