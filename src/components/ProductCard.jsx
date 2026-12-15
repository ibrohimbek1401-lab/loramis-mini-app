import { AnimatePresence, motion } from 'framer-motion'
import { Icon, Price, ProductImage, QtyStepper } from './ui'
import { discountPct } from '../data/products'
import { haptic } from '../lib/telegram'
import { useShop } from '../store/ShopContext'

export default function ProductCard({ product, index = 0 }) {
  const { openProduct, addItem, decProduct, productQty, showToast } = useShop()
  const qty = productQty(product.id)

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
      className="flex flex-col"
    >
      <div className="relative">
        <button onClick={open} className="block aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-surface-2 shadow-soft">
          <ProductImage product={product} className="transition-transform duration-500 hover:scale-105" />
        </button>
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1">
          <span className="rounded-full bg-sale px-2 py-0.5 text-[10px] font-extrabold text-white">−{discountPct(product)}%</span>
          {product.badge && !product.badge.startsWith('−') && (
            <span className="rounded-full bg-surface/90 px-2 py-0.5 text-[10px] font-bold text-ink backdrop-blur">{product.badge}</span>
          )}
        </div>
        <div className="absolute bottom-2 right-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {qty === 0 ? (
              <motion.button
                key="add"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                whileTap={{ scale: 0.85 }}
                onClick={() => {
                  addItem(product.id)
                  showToast('Savatchaga qo‘shildi ✓')
                }}
                className="grid h-9 w-9 place-items-center rounded-full bg-surface text-ink shadow-lift"
                aria-label="Savatchaga qo‘shish"
              >
                <Icon.plus size={20} />
              </motion.button>
            ) : (
              <motion.div key="qty" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
                <QtyStepper compact qty={qty} onDec={() => decProduct(product.id)} onInc={() => addItem(product.id)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <button onClick={open} className="mt-2 px-1 text-left">
        <h3 className="line-clamp-2 text-[13.5px] font-semibold leading-snug text-ink">
          {product.name} <span className="text-muted">— {product.colors[0].name}</span>
        </h3>
        <div className="mt-1">
          <Price product={product} />
        </div>
      </button>
    </motion.article>
  )
}
