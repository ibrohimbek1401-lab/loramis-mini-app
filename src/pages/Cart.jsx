import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon, ProductImage, QtyStepper, Switch, money } from '../components/ui'
import { getProduct } from '../data/products'
import { ORDER_BUMP } from '../config'
import { canRequestPhone, haptic, requestPhone, useMainButton } from '../lib/telegram'
import { submitOrder } from '../lib/api'
import { useShop } from '../store/ShopContext'

const PAYMENTS = [
  { id: 'payme', label: 'Payme', badge: <span className="font-extrabold"><span className="text-[#00a5b5]">pay</span><span className="text-ink">me</span></span> },
  { id: 'click', label: 'Click', badge: <span className="font-extrabold text-[#0080ff]">click</span> },
  { id: 'card', label: 'Karta orqali', badge: <span className="text-lg">💳</span> },
  { id: 'cash', label: 'Naqd (yetkazilganda)', badge: <span className="text-lg">💵</span> },
  { id: 'stars', label: 'Telegram Stars', badge: <span className="text-lg">⭐️</span>, optional: true },
]

const PROFILE_KEY = 'loramis.contact'

export default function Cart() {
  const { cart, setQty, removeItem, bump, setBump, totals, placeOrder, setTab } = useShop()
  const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}')
  const [phone, setPhone] = useState(saved.phone || '')
  const [address, setAddress] = useState(saved.address || '')
  const [payment, setPayment] = useState('payme')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null)

  const empty = cart.length === 0

  const sharePhone = async () => {
    haptic.tap()
    const p = await requestPhone()
    if (p) {
      setPhone(p)
      setErrors((e) => ({ ...e, phone: null }))
      haptic.success()
    }
  }

  const submit = async () => {
    const digits = phone.replace(/\D/g, '')
    const errs = {
      phone: digits.length < 9 ? 'Telefon raqamini kiriting' : null,
      address: address.trim().length < 5 ? 'Manzilni kiriting' : null,
    }
    setErrors(errs)
    if (errs.phone || errs.address) {
      haptic.error()
      document.getElementById(errs.phone ? 'f-phone' : 'f-address')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setLoading(true)
    try {
      const details = { phone, address: address.trim(), payment }
      await submitOrder({ ...details, items: cart, bump, total: totals.total })
      localStorage.setItem(PROFILE_KEY, JSON.stringify({ phone, address: address.trim() }))
      const order = placeOrder(details)
      haptic.success()
      setDone(order)
    } catch {
      haptic.error()
      setErrors({ form: 'Buyurtmani yuborib bo‘lmadi. Qayta urinib ko‘ring.' })
    } finally {
      setLoading(false)
    }
  }

  const inTelegram = useMainButton({
    text: `Buyurtma berish — ${money(totals.total)}`,
    visible: !empty && !done,
    onClick: submit,
    loading,
  })

  if (done) return <Success order={done} onClose={() => { setDone(null); setTab('profile') }} onHome={() => { setDone(null); setTab('home') }} />

  if (empty)
    return (
      <div className="flex min-h-[80dvh] flex-col items-center justify-center px-8 text-center">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-surface-2 text-gold">
          <Icon.bag size={44} />
        </div>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-ink">Savatcha bo‘sh</h1>
        <p className="mt-2 text-sm text-muted">Katalogdan o‘zingizga yoqqan obrazni tanlang — 5 soniyada qo‘shiladi.</p>
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => setTab('catalog')} className="mt-6 rounded-2xl bg-emerald px-6 py-3.5 font-bold text-white shadow-lift">
          Katalogga o‘tish
        </motion.button>
      </div>
    )

  return (
    <div className={inTelegram ? 'pb-28' : 'pb-48'}>
      <div className="px-5 pt-safe">
        <h1 className="pt-1 font-serif text-[34px] font-semibold leading-none text-ink">Savatcha</h1>
        <p className="mt-1 text-sm text-muted">{totals.count} ta mahsulot</p>
      </div>

      {/* Order stack */}
      <ul className="mt-4 space-y-3 px-5">
        <AnimatePresence initial={false}>
          {cart.map((l) => {
            const p = getProduct(l.productId)
            if (!p) return null
            const ci = Math.max(0, p.colors.findIndex((c) => c.name === l.color))
            return (
              <motion.li
                key={l.key}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -60, height: 0, marginTop: 0 }}
                className="flex gap-3 rounded-[22px] bg-surface p-3 shadow-soft"
              >
                <div className="h-[104px] w-[78px] shrink-0 overflow-hidden rounded-2xl bg-surface-2">
                  <ProductImage product={p} colorIndex={ci} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[14px] font-semibold leading-snug text-ink">{p.name}</h3>
                    <button
                      onClick={() => {
                        haptic.medium()
                        removeItem(l.key)
                      }}
                      className="-mr-1 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted"
                      aria-label="O‘chirish"
                    >
                      <Icon.trash size={18} />
                    </button>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                    <span className="rounded-md bg-surface-2 px-2 py-0.5 text-ink">{l.size}</span>
                    <span className="flex items-center gap-1 rounded-md bg-surface-2 px-2 py-0.5 text-ink">
                      <span className="h-2.5 w-2.5 rounded-full border border-black/10" style={{ background: p.colors[ci].hex }} />
                      {l.color}
                    </span>
                  </div>
                  <div className="mt-auto flex items-end justify-between pt-2">
                    <div>
                      <div className="text-[15px] font-extrabold text-ink">{money(p.price * l.qty)}</div>
                      <div className="text-[11px] text-muted line-through">{money(p.oldPrice * l.qty)}</div>
                    </div>
                    <QtyStepper compact qty={l.qty} onDec={() => setQty(l.key, l.qty - 1)} onInc={() => setQty(l.key, l.qty + 1)} />
                  </div>
                </div>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>

      {/* Order bump */}
      <motion.div
        layout
        className={`mx-5 mt-4 flex items-center gap-3 rounded-[22px] border-2 border-dashed p-4 transition-colors ${bump ? 'border-emerald bg-emerald-soft' : 'border-gold/50 bg-surface'}`}
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-soft text-2xl">📌</span>
        <p className="flex-1 text-[13px] leading-snug text-ink">
          Obrazingizga mos <b>magnitli hijob ignasi va ichki shapochka (boni)</b> to‘plamini atigi{' '}
          <b className="text-emerald">+{money(ORDER_BUMP.price)}</b> ga qo‘shasizmi?
        </p>
        <Switch
          checked={bump}
          onChange={(v) => {
            haptic.select()
            setBump(v)
          }}
        />
      </motion.div>

      {/* Rasmiylashtirish */}
      <section className="mx-5 mt-6">
        <h2 className="font-serif text-2xl font-semibold text-ink">Rasmiylashtirish</h2>

        <label id="f-phone" className="mt-3 block text-xs font-bold uppercase tracking-wide text-muted">Telefon raqam</label>
        <div className="mt-1.5 flex gap-2">
          <div className={`flex flex-1 items-center gap-2 rounded-2xl border bg-surface px-4 ${errors.phone ? 'border-sale' : 'border-line'}`}>
            <Icon.phone size={18} className="text-gold" />
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 123 45 67"
              className="h-12 w-full bg-transparent text-[15px] font-semibold text-ink outline-none placeholder:font-normal placeholder:text-muted/70"
            />
          </div>
          {canRequestPhone() && (
            <motion.button whileTap={{ scale: 0.95 }} onClick={sharePhone} className="shrink-0 rounded-2xl bg-[#2aabee] px-3 text-xs font-bold leading-tight text-white">
              Telegramdan
              <br />
              ulashish
            </motion.button>
          )}
        </div>
        {errors.phone && <p className="mt-1 text-xs font-semibold text-sale">{errors.phone}</p>}

        <label id="f-address" className="mt-4 block text-xs font-bold uppercase tracking-wide text-muted">Yetkazib berish manzili / izoh</label>
        <div className={`mt-1.5 flex gap-2 rounded-2xl border bg-surface px-4 py-3 ${errors.address ? 'border-sale' : 'border-line'}`}>
          <Icon.pin size={18} className="mt-0.5 shrink-0 text-gold" />
          <textarea
            rows={2}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Shahar, ko‘cha, uy. Masalan: Toshkent, Chilonzor 9-kvartal, 12-uy"
            className="w-full resize-none bg-transparent text-[15px] text-ink outline-none placeholder:text-muted/70"
          />
        </div>
        {errors.address && <p className="mt-1 text-xs font-semibold text-sale">{errors.address}</p>}

        <label className="mt-5 block text-xs font-bold uppercase tracking-wide text-muted">To‘lov usuli</label>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {PAYMENTS.map((m) => {
            const active = payment === m.id
            return (
              <motion.button
                key={m.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  haptic.select()
                  setPayment(m.id)
                }}
                className={`relative flex h-16 flex-col items-start justify-center rounded-2xl border-2 px-3 text-left transition-colors ${m.id === 'stars' ? 'col-span-2' : ''} ${active ? 'border-emerald bg-emerald-soft' : 'border-line bg-surface'}`}
              >
                <span className="text-[15px]">{m.badge}</span>
                <span className="text-[11px] font-semibold text-muted">
                  {m.label}
                  {m.optional && ' · ixtiyoriy'}
                </span>
                {active && (
                  <motion.span layoutId="pay-check" className="absolute right-2.5 top-2.5 grid h-5 w-5 place-items-center rounded-full bg-emerald text-white">
                    <Icon.check size={13} strokeWidth={3} />
                  </motion.span>
                )}
              </motion.button>
            )
          })}
        </div>
      </section>

      {/* Jami */}
      <section className="mx-5 mt-6 rounded-[24px] bg-surface p-5 shadow-soft">
        <Row label="Mahsulotlar" value={money(totals.subtotal)} />
        {bump && <Row label="Hijob ignasi + boni" value={`+${money(ORDER_BUMP.price)}`} />}
        <Row label="Yetkazib berish" value={<span className="font-bold text-emerald">Bepul</span>} />
        <Row label="Siz tejadingiz" value={<span className="font-bold text-sale">−{money(totals.savings)}</span>} />
        <div className="my-3 h-px bg-line" />
        <div className="flex items-baseline justify-between">
          <span className="font-serif text-2xl font-semibold text-ink">Jami:</span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={totals.total} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} className="text-[32px] font-extrabold text-ink">
              {money(totals.total)}
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="mt-1 text-[11px] text-muted">Yashirin komissiyalarsiz. Razmer to‘g‘ri kelmasa — bepul almashtiramiz.</p>
        {errors.form && <p className="mt-2 text-sm font-semibold text-sale">{errors.form}</p>}
      </section>

      {!inTelegram && (
        <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+76px)] z-30 mx-auto max-w-[560px] px-5">
          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            onClick={submit}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald text-[17px] font-bold text-white shadow-lift disabled:opacity-70"
          >
            {loading ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <>Buyurtma berish — {money(totals.total)}</>}
          </motion.button>
        </div>
      )}
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between py-1 text-sm">
      <span className="text-muted">{label}</span>
      <span className="font-semibold text-ink">{value}</span>
    </div>
  )
}

function Success({ order, onClose, onHome }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-[85dvh] flex-col items-center justify-center px-8 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        className="grid h-24 w-24 place-items-center rounded-full bg-emerald text-white shadow-lift"
      >
        <Icon.check size={48} strokeWidth={2.4} />
      </motion.div>
      <h1 className="mt-6 font-serif text-[34px] font-semibold leading-tight text-ink">Rahmat! Buyurtmangiz qabul qilindi</h1>
      <p className="mt-2 text-sm text-muted">
        Buyurtma raqami <b className="text-ink">{order.id}</b>. Menejerimiz tez orada <b className="text-ink">{order.phone}</b> raqamiga qo‘ng‘iroq qiladi.
      </p>
      <div className="mt-4 rounded-2xl bg-surface px-5 py-3 text-2xl font-extrabold text-ink shadow-soft">{money(order.total)}</div>
      <div className="mt-8 flex w-full flex-col gap-2">
        <button onClick={onClose} className="h-13 rounded-2xl bg-emerald py-3.5 font-bold text-white">
          Buyurtmalarim
        </button>
        <button onClick={onHome} className="py-3 font-semibold text-muted">
          Bosh sahifaga qaytish
        </button>
      </div>
    </motion.div>
  )
}
