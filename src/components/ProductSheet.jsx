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

  // Orqa fon skrolini qulflash (do'kondagi joy saqlanadi)
  useEffect(() => {
    if (!product) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [product])

  return <AnimatePresence>{product && <SheetBody key={product.id} product={product} onClose={closeProduct} />}</AnimatePresence>
}

function SheetBody({ product, onClose }) {
  const { addItem, savedSize, setTab, showToast, t, tr } = useShop()
  const [ci, setCi] = useState(0)
  const [size, setSize] = useState(() => defaultSizeFor(product, savedSize))
  const [added, setAdded] = useState(false)
  const [showTable, setShowTable] = useState(false)
  const controls = useDragControls()
  const color = product.colors[ci]
  const sizeLabel = (s) => t(`size_${s}`) === `size_${s}` ? s : t(`size_${s}`)

  useEffect(() => setAdded(false), [size, ci])

  const add = () => {
    addItem(product.id, { size, ci })
    haptic.success()
    setAdded(true)
    showToast(`${sizeLabel(size)} · ${tr(color.name)} — ${t('inCart')}`)
  }

  const step = (dir) => {
    setCi((ci + dir + product.colors.length) % product.colors.length)
    haptic.select()
  }

  return (
    <>
      <motion.div className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-[3px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        role="dialog"
        aria-modal
        className="fixed inset-x-0 bottom-0 z-[61] mx-auto flex max-h-[94dvh] max-w-[560px] flex-col overflow-hidden rounded-t-[28px] bg-bg shadow-lift"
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
        {/* Surish zonasi: tutqich + rasm */}
        <div onPointerDown={(e) => controls.start(e)} className="relative shrink-0 touch-none">
          <div className="absolute inset-x-0 top-0 z-10 flex justify-center pt-2.5">
            <span className="h-1.5 w-11 rounded-full bg-white/80 shadow" />
          </div>
          <button onClick={onClose} onPointerDown={(e) => e.stopPropagation()} className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/30 text-white backdrop-blur" aria-label="×">
            <Icon.close size={18} />
          </button>
          <div className="relative h-[42dvh] max-h-[440px] overflow-hidden bg-surface-2">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div key={ci} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0">
                <ProductImage product={product} colorIndex={ci} className="object-[50%_20%]" />
              </motion.div>
            </AnimatePresence>
            {product.colors.length > 1 && (
              <>
                <button onPointerDown={(e) => e.stopPropagation()} onClick={() => step(-1)} className="absolute inset-y-0 left-0 w-1/4" aria-label="‹" />
                <button onPointerDown={(e) => e.stopPropagation()} onClick={() => step(1)} className="absolute inset-y-0 right-0 w-1/4" aria-label="›" />
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/25 px-2 py-1.5 backdrop-blur">
                  {product.colors.map((c, i) => (
                    <span key={i} className={`h-1.5 rounded-full bg-white transition-all ${i === ci ? 'w-5' : 'w-1.5 opacity-50'}`} />
                  ))}
                </div>
              </>
            )}
            <span className="absolute left-4 top-4 rounded-full bg-sale px-2.5 py-1 text-xs font-extrabold text-white">−{discountPct(product)}%</span>
          </div>
        </div>

        {/* Kontent */}
        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-4">
          <h2 className="text-[22px] font-bold leading-tight text-ink">{tr(product.name)}</h2>
          <div className="mt-1">
            <Price product={product} size="lg" />
          </div>

          {product.colors.length > 1 && (
            <div className="mt-5">
              <div className="mb-2 text-sm font-bold text-ink">
                {t('color')}: <span className="font-semibold text-muted">{tr(color.name)}</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCi(i)
                      haptic.select()
                    }}
                    className={`h-14 w-11 overflow-hidden rounded-xl border-2 transition ${i === ci ? 'border-gold' : 'border-transparent opacity-80'}`}
                    aria-label={tr(c.name)}
                  >
                    <ProductImage product={product} colorIndex={i} className="object-top" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Razmer */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-bold text-ink">
                {t('size')}: <span className="font-semibold text-muted">{sizeLabel(size)}</span>
              </span>
              {product.kind === 'abaya' && (
                <button onClick={() => setShowTable((v) => !v)} className="flex items-center gap-1 text-xs font-bold text-gold">
                  <Icon.ruler size={16} /> {t('sizeTable')}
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
                    {sizeLabel(s)}
                    <span className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${low ? 'bg-gold' : 'bg-emerald'}`} />
                  </motion.button>
                )
              })}
            </div>
            <p className="mt-2 flex items-center gap-3 text-[11px] text-muted">
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald" /> {t('inStock')}</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> {t('lowStock')}</span>
            </p>
            <AnimatePresence>
              {showTable && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="mt-3 rounded-2xl bg-surface p-3 text-sm text-ink">
                    <div className="grid grid-cols-3 pb-1 text-[11px] font-bold uppercase tracking-wide text-muted">
                      <span>{t('size')}</span><span>{t('bust')}</span><span>{t('hip')}</span>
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

          {/* Tarkib */}
          <ul className="mt-6 space-y-2.5">
            {product.features.map((f, i) => {
              const [k, ...rest] = tr(f).split(':')
              return (
                <li key={i} className="flex gap-3 text-[14px] leading-snug text-ink">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                  <span>{rest.length ? <><b>{k}:</b>{rest.join(':')}</> : k}</span>
                </li>
              )
            })}
          </ul>

          {/* Ishonch belgilari */}
          <div className="mt-6 space-y-2 rounded-[20px] bg-emerald-soft p-4">
            {[['🛡️', 'trust1'], ['🚚', 'trust2'], ['✨', 'trust3']].map(([e, k]) => (
              <div key={k} className="flex items-center gap-3 text-[13.5px] font-semibold text-ink">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-lg">{e}</span>
                {t(k)}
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
                    <Icon.check size={20} /> {t('goCart')}
                  </>
                ) : (
                  <>
                    {t('addToCart')} — {money(product.price)}
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          {added && (
            <button onClick={() => setAdded(false)} className="mt-2 w-full text-center text-xs font-semibold text-muted">
              {t('addAnother')}
            </button>
          )}
        </div>
      </motion.div>
    </>
  )
}
