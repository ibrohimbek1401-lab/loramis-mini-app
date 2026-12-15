import { motion } from 'framer-motion'
import { ProductImage, money } from './ui'
import { discountPct } from '../data/products'
import { haptic } from '../lib/telegram'
import { useShop } from '../store/ShopContext'

// Qisqa tavsif: birinchi xususiyatning ":" dan keyingi qismi
const descOf = (text) => (text.includes(':') ? text.split(':').slice(1).join(':').trim() : text)

export default function ProductCard({ product, index = 0 }) {
  const { openProduct, favs, toggleFav, t, tr } = useShop()
  const fav = favs.includes(product.id)

  const open = () => {
    haptic.tap()
    openProduct(product.id)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: Math.min(index, 6) * 0.04, duration: 0.3 }}
      className="flex flex-col overflow-hidden rounded-[22px] border border-line bg-surface"
    >
      <div className="relative">
        <button onClick={open} className="block aspect-[3/4] w-full overflow-hidden bg-surface-2">
          <ProductImage product={product} className="object-top" />
        </button>
        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-black">
          {product.badge ? tr(product.badge) : `−${discountPct(product)}%`}
        </span>
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => toggleFav(product.id)}
          className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-black/40 backdrop-blur"
          aria-label="♡"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={fav ? '#e0525f' : 'none'} stroke={fav ? '#e0525f' : '#fff'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="font-serif text-[19px] font-semibold leading-[1.15] text-ink">{tr(product.name)}</h3>
        <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-muted">{descOf(tr(product.features[0]))}</p>
        <div className="mt-auto flex items-baseline gap-1.5 pt-2.5">
          <span className="text-[16px] font-semibold text-ink">{money(product.price)}</span>
          <span className="text-[12px] text-muted line-through">{money(product.oldPrice)}</span>
          <span className="ml-auto text-[11px] font-bold text-sale">−{discountPct(product)}%</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={open}
          className="mt-2.5 h-10 rounded-xl border border-gold/70 text-[12px] font-semibold uppercase tracking-[0.2em] text-ink"
        >
          {t('view')}
        </motion.button>
      </div>
    </motion.article>
  )
}
