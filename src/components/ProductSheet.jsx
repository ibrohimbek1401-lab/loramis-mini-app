import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useDragControls } from 'framer-motion'
import { Icon, Price, ProductImage, money } from './ui'
import { defaultSizeFor, discountPct, getProduct, SIZE_TABLE } from '../data/products'
import { haptic, useBackButton } from '../lib/telegram'
import { useShop } from '../store/ShopContext'

export default function ProductSheet() {
  const { sheetProductId, closeProduct } = useShop()
  const product = sheetProductId ? getProduct(sheetProductId) : null

  useBackButton(Boolean(product), closeProduct)

  // Orqa fon skrolini qulflash (katalogdagi joy saqlanadi)
  useEffect(() => {
    if (!product) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [product])

  return (
    <AnimatePresence>
      {product && <SheetBody key={product.id} product={product} onClose={closeProduct} />}
    </AnimatePresence>
  )
}

function SheetBody({ product, onClose }) {
  const { addItem, savedSize, setTab, showToast } = useShop()
  const [colorIdx, setColorIdx] = useState(0)
  const [size, setSize] = useState(() => defaultSizeFor(product, savedSize))
  const [added, setAdded] = useState(false)
  const [showTable, setShowTable] = useState(false)
  const controls = useDragControls()
  const color = product.colors[colorIdx]

  useEffect(() => setAdded(false), [size, colorIdx])

  const add = () => {
    addItem(product.id, { size, color: color.name })
    haptic.success()
    setAdded(true)
    showToast(`${size} · ${color.name} — savatchada ✓`)
  }

  const swipeColor = (dir) => {
    const n = (colorIdx + dir + product.colors.length) % product.colors.length
    setColorIdx(n)
    haptic.select()
  }

  return (
    <>
      <motion.div
        className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-[3px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal
        className="fixed inset-x-0 bottom-0 z-[61] mx-auto flex max-h-[94dvh] max-w-[560px] flex-col overflow-hidden rounded-t-[30px] bg-bg shadow-lift"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 380, damping: 38 }}
        drag="y"
        dragListener={false}
        dragControls={controls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.9 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120 || info.velocity.y > 600) onClose()
        }}
      >
        {/* Surish zonasi: tutqich + galereya */}
        <div onPointerDown={(e) => controls.start(e)} className="relative shrink-0 touch-none">
          <div className="absolute inset-x-0 top-0 z-10 flex justify-center pt-2.5">
            <span className="h-1.5 w-11 rounded-full bg-white/80 shadow" />
          </div>
          <button onClick={onClose} onPointerDown={(e) => e.stopPropagation()} className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/25 text-white backdrop-blur" aria-label="Yopish">
            <Icon.close size={18} />
          </button>
          <div className="relative h-[42dvh] max-h-[440px] overflow-hidden bg-surface-2">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={colorIdx}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0"
              >
                <ProductImage product={product} colorIndex={colorIdx} className="object-[50%_20%]" />
              </motion.div>
            </AnimatePresence>
            {product.colors.length > 1 && (
              <>
                <button onPointerDown={(e) => e.stopPropagation()} onClick={() => swipeColor(-1)} className="absolute inset-y-0 left-0 w-1/4" aria-label="Oldingi rang" />
                <button onPointerDown={(e) => e.stopPropagation()} onClick={() => swipeColor(1)} className="absolute inset-y-0 right-0 w-1/4" aria-label="Keyingi rang" />
              </>
            )}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/20 px-2 py-1.5 backdrop-blur">
              {product.colors.map((c, i) => (
                <span key={c.name} className={`h-1.5 rounded-full bg-white transition-all ${i === colorIdx ? 'w-5' : 'w-1.5 opacity-50'}`} />
              ))}
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-sale px-2.5 py-1 text-xs font-extrabold text-white">−{discountPct(product)}%</span>
          </div>
        </div>

        {/* Kontent */}
        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-4">
          <h2 className="font-serif text-[28px] font-semibold leading-tight text-ink">
            {product.name} — {color.name}
          </h2>
          <div className="mt-1">
            <Price product={product} size="lg" />
          </div>

          {/* Rang */}
          <div className="mt-5">
            <div className="mb-2 text-sm font-bold text-ink">
              Rang: <span className="font-semibold text-muted">{color.name}</span>
            </div>
            <div className="flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => {
                    setColorIdx(i)
                    haptic.select()
                  }}
                  className={`h-14 w-11 overflow-hidden rounded-xl border-2 transition ${i === colorIdx ? 'border-gold' : 'border-transparent opacity-80'}`}
                  aria-label={c.name}
                >
                  <ProductImage product={product} colorIndex={i} />
                </button>
              ))}
            </div>
          </div>

          {/* Razmer */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-bold text-ink">
                Razmer: <span className="font-semibold text-muted">{size}</span>
              </span>
              {product.kind === 'abaya' && (
                <button onClick={() => setShowTable((v) => !v)} className="flex items-center gap-1 text-xs font-bold text-gold">
                  <Icon.ruler size={16} /> Razmer jadvali
                </button>
              )}
            </div>
            <div className={`grid gap-2 ${product.sizes.length > 2 ? 'grid-cols-4' : 'grid-cols-2'}`}>
              {product.sizes.map((s) => {
                const active = s === size
                const low = product.lowStock?.includes(s)
                return (
                  <motion.button
                    key={s}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => {
                      setSize(s)
                      haptic.select()
                    }}
                    className={`relative h-11 rounded-xl text-sm font-bold transition-colors ${active ? 'bg-ink text-bg' : 'border border-line bg-surface text-ink'}`}
                  >
                    {s}
                    <span className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${low ? 'bg-gold' : 'bg-emerald'}`} />
                  </motion.button>
                )
              })}
            </div>
            <p className="mt-2 flex items-center gap-3 text-[11px] text-muted">
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald" /> Mavjud</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> Kam qoldi</span>
            </p>
            <AnimatePresence>
              {showTable && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="mt-3 rounded-2xl bg-surface p-3 text-sm">
                    <div className="grid grid-cols-3 pb-1 text-[11px] font-bold uppercase tracking-wide text-muted">
                      <span>Razmer</span><span>Ko‘krak</span><span>Son</span>
                    </div>
                    {SIZE_TABLE.map((r) => (
                      <div key={r.size} className={`grid grid-cols-3 rounded-lg px-1 py-1 ${r.size === size ? 'bg-gold-soft font-bold' : ''}`}>
                        <span>{r.size}</span><span>{r.bust}</span><span>{r.hip}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Foyda va tarkib */}
          <ul className="mt-6 space-y-2.5">
            {product.features.map((f) => {
              const [k, ...rest] = f.split(':')
              return (
                <li key={f} className="flex gap-3 text-[14px] leading-snug text-ink">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                  <span>
                    {rest.length ? (
                      <>
                        <b>{k}:</b>
                        {rest.join(':')}
                      </>
                    ) : (
                      f
                    )}
                  </span>
                </li>
              )
            })}
          </ul>

          {/* Ishonch belgilari */}
          <div className="mt-6 space-y-2 rounded-[22px] bg-emerald-soft p-4">
            {product.trust.map((t) => (
              <div key={t.text} className="flex items-center gap-3 text-[13.5px] font-semibold text-ink">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-lg">{t.icon}</span>
                {t.text}
              </div>
            ))}
          </div>
        </div>

        {/* Sticky tugma */}
        <div className="shrink-0 border-t border-line bg-bg/95 px-5 pt-3 pb-safe backdrop-blur">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              if (added) {
                onClose()
                setTab('cart')
              } else add()
            }}
            className={`flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-[17px] font-bold shadow-lift transition-colors ${added ? 'bg-ink text-bg' : 'bg-emerald text-white'}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={added ? 'go' : 'add'} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="flex items-center gap-2">
                {added ? (
                  <>
                    <Icon.check size={20} /> Savatchaga o‘tish
                  </>
                ) : (
                  <>Savatchaga qo‘shish — {money(product.price)}</>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          {added && (
            <button onClick={() => setAdded(false)} className="mt-2 w-full text-center text-xs font-semibold text-muted">
              Yana boshqa razmer/rang qo‘shish
            </button>
          )}
        </div>
      </motion.div>
    </>
  )
}
