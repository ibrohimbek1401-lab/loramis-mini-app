import { AnimatePresence, motion } from 'framer-motion'
import ProductArt from './ProductArt'
import { useShop } from '../store/ShopContext'

export function ProductImage({ product, colorIndex = 0, className = '' }) {
  const c = product.colors[colorIndex] || product.colors[0]
  const src = product.images?.[colorIndex]
  if (src) return <img src={src} alt={product.name} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  return <ProductArt kind={product.kind} variant={product.variant} color={c.hex} hijab={c.hijab} className={`h-full w-full ${className}`} />
}

export const money = (n) => `$${n}`

export function Price({ product, size = 'md' }) {
  const big = size === 'lg'
  return (
    <div className="flex items-baseline gap-2">
      <span className={`font-extrabold text-ink ${big ? 'text-2xl' : 'text-[15px]'}`}>{money(product.price)}</span>
      <span className={`text-muted line-through decoration-sale/70 ${big ? 'text-base' : 'text-xs'}`}>{money(product.oldPrice)}</span>
    </div>
  )
}

export function QtyStepper({ qty, onDec, onInc, compact = false }) {
  const btn = compact ? 'h-8 w-8 text-lg' : 'h-9 w-9 text-xl'
  return (
    <div className="flex items-center rounded-full bg-emerald text-white shadow-soft">
      <motion.button whileTap={{ scale: 0.85 }} onClick={onDec} className={`${btn} grid place-items-center leading-none`} aria-label="Kamaytirish">
        −
      </motion.button>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={qty}
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 8, opacity: 0 }}
          className="min-w-4 text-center text-sm font-bold tabular-nums"
        >
          {qty}
        </motion.span>
      </AnimatePresence>
      <motion.button whileTap={{ scale: 0.85 }} onClick={onInc} className={`${btn} grid place-items-center leading-none`} aria-label="Ko‘paytirish">
        +
      </motion.button>
    </div>
  )
}

export function Switch({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-emerald' : 'bg-line'}`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 600, damping: 35 }}
        className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow ${checked ? 'right-0.5' : 'left-0.5'}`}
      />
    </button>
  )
}

export function Toast() {
  const { toast } = useShop()
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[80] flex justify-center pt-safe">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ y: -40, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -30, opacity: 0 }}
            className="mt-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-bg shadow-lift"
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function SectionTitle({ children, action }) {
  return (
    <div className="mb-3 flex items-end justify-between px-5">
      <h2 className="font-serif text-[26px] font-semibold leading-none text-ink">{children}</h2>
      {action}
    </div>
  )
}

/* ——— Ikonkalar (yengil, chiziqli) ——— */
const I = ({ children, size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
    {children}
  </svg>
)
export const Icon = {
  home: (p) => <I {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" /></I>,
  search: (p) => <I {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></I>,
  bag: (p) => <I {...p}><path d="M5 8h14l-1 12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></I>,
  user: (p) => <I {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></I>,
  plus: (p) => <I {...p}><path d="M12 5v14M5 12h14" /></I>,
  trash: (p) => <I {...p}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></I>,
  close: (p) => <I {...p}><path d="M6 6l12 12M18 6 6 18" /></I>,
  check: (p) => <I {...p}><path d="m5 12 5 5 9-10" /></I>,
  arrow: (p) => <I {...p}><path d="M5 12h14M13 6l6 6-6 6" /></I>,
  phone: (p) => <I {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></I>,
  pin: (p) => <I {...p}><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></I>,
  ruler: (p) => <I {...p}><rect x="3" y="7" width="18" height="10" rx="1.5" /><path d="M7 7v3M11 7v4M15 7v3M19 7v4" /></I>,
  send: (p) => <I {...p}><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z" /><path d="m10 13 4-4" /></I>,
  insta: (p) => <I {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></I>,
  sparkle: (p) => <I {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></I>,
}
