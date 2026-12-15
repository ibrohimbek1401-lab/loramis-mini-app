import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, products } from '../data/products'
import { haptic } from '../lib/telegram'
import { useShop } from '../store/ShopContext'

export default function Catalog() {
  const { category, setCategory, savedSize } = useShop()
  const chipsRef = useRef(null)

  const list = category === 'all' ? products : products.filter((p) => p.tags.includes(category))

  // Tanlangan kategoriyani ko'rinadigan joyga suramiz
  useEffect(() => {
    const el = chipsRef.current?.querySelector(`[data-cat="${category}"]`)
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [category])

  return (
    <div className="pb-28">
      <div className="sticky top-0 z-20 bg-bg/90 pb-3 pt-safe backdrop-blur-xl">
        <div className="flex items-end justify-between px-5 pt-1">
          <h1 className="font-serif text-[34px] font-semibold leading-none text-ink">Katalog</h1>
          <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold text-muted">
            Razmeringiz: <b className="text-ink">{savedSize}</b>
          </span>
        </div>
        <div ref={chipsRef} className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-5">
          {CATEGORIES.map((c) => {
            const active = c.id === category
            return (
              <button
                key={c.id}
                data-cat={c.id}
                onClick={() => {
                  haptic.select()
                  setCategory(c.id)
                }}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${active ? 'text-white' : 'border border-line bg-surface text-ink'}`}
              >
                {active && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-emerald" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                <span className="relative">{c.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-5 pt-2">
        <p className="mb-3 text-xs font-medium text-muted">{list.length} ta mahsulot · “+” — abayalar {savedSize} razmerda darhol qo‘shiladi</p>
        <motion.div layout className="grid grid-cols-2 gap-x-3 gap-y-5">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-20 text-center text-muted">Bu bo‘limda hozircha mahsulot yo‘q</p>}
      </div>
    </div>
  )
}
