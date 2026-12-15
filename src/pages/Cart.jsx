import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon, ProductImage, QtyStepper, Switch, money } from '../components/ui'
import { getProduct } from '../data/products'
import { ORDER_BUMP } from '../config'
import { canRequestPhone, canSendData, haptic, requestPhone, sendDataToBot, useMainButton } from '../lib/telegram'
import { submitOrder } from '../lib/api'
import { useShop } from '../store/ShopContext'

const PAYMENTS = [
  { id: 'payme', label: 'Payme', badge: <span className="font-extrabold"><span className="text-[#00a5b5]">pay</span><span className="text-ink">me</span></span> },
  { id: 'click', label: 'Click', badge: <span className="font-extrabold text-[#0080ff]">click</span> },
  { id: 'card', labelKey: 'pay_card', badge: <span className="text-lg">💳</span> },
  { id: 'cash', labelKey: 'pay_cash', badge: <span className="text-lg">💵</span> },
  { id: 'stars', label: 'Telegram Stars', badge: <span className="text-lg">⭐️</span>, optional: true },
]

const CONTACT_KEY = 'loramis.contact'

export default function Cart() {
  const { cart, setQty, removeItem, bump, setBump, totals, placeOrder, setTab, t, tr } = useShop()
  const saved = JSON.parse(localStorage.getItem(CONTACT_KEY) || '{}')
  const [phone, setPhone] = useState(saved.phone || '')
  const [address, setAddress] = useState(saved.address || '')
  const [payment, setPayment] = useState('payme')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null)

  const empty = cart.length === 0
  const sizeLabel = (s) => (t(`size_${s}`) === `size_${s}` ? s : t(`size_${s}`))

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
    const errs = {
      phone: phone.replace(/\D/g, '').length < 9 ? t('errPhone') : null,
      address: address.trim().length < 5 ? t('errAddress') : null,
    }
    setErrors(errs)
    if (errs.phone || errs.address) {
      haptic.error()
      document.getElementById(errs.phone ? 'f-phone' : 'f-address')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const details = { phone, address: address.trim(), payment }
    localStorage.setItem(CONTACT_KEY, JSON.stringify({ phone, address: address.trim() }))

    // Chatdagi «🛍 Do'kon» tugmasidan ochilgan: buyurtma botga boradi (ilova yopiladi)
    if (canSendData()) {
      const items = cart.map((l) => [l.productId, l.size, l.ci, l.qty])
      const order = placeOrder(details)
      haptic.success()
      sendDataToBot({ id: order.id, i: items, b: bump, p: phone, a: details.address, m: payment })
      return
    }

    setLoading(true)
    try {
      await submitOrder({ ...details, items: cart, bump, total: totals.total })
      const order = placeOrder(details)
      haptic.success()
      setDone(order)
    } catch {
      haptic.error()
      setErrors({ form: t('errForm') })
    } finally {
      setLoading(false)
    }
  }

  const inTelegram = useMainButton({
    text: `${t('order')} — ${money(totals.total)}`,
    visible: !empty && !done,
    onClick: submit,
    loading,
  })

  if (done)
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-[85dvh] flex-col items-center justify-center px-8 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} className="grid h-20 w-20 place-items-center rounded-full bg-emerald text-white shadow-lift">
          <Icon.check size={42} strokeWidth={2.4} />
        </motion.div>
        <h1 className="mt-5 text-2xl font-bold leading-tight text-ink">{t('successTitle')}</h1>
        <p className="mt-2 text-sm text-muted">{t('successText', done.id, done.phone)}</p>
        <div className="mt-4 rounded-2xl bg-surface px-5 py-3 text-2xl font-extrabold text-ink shadow-soft">{money(done.total)}</div>
        <div className="mt-8 flex w-full flex-col gap-2">
          <button onClick={() => { setDone(null); setTab('profile') }} className="rounded-2xl bg-emerald py-3.5 font-bold text-white">{t('myOrders')}</button>
          <button onClick={() => { setDone(null); setTab('home') }} className="py-3 font-semibold text-muted">{t('backShop')}</button>
        </div>
      </motion.div>
    )

  if (empty)
    return (
      <div className="flex min-h-[80dvh] flex-col items-center justify-center px-8 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-surface-2 text-gold">
          <Icon.bag size={38} />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-ink">{t('cartEmpty')}</h1>
        <p className="mt-2 text-sm text-muted">{t('cartEmptyText')}</p>
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => setTab('home')} className="mt-6 rounded-2xl bg-emerald px-6 py-3.5 font-bold text-white shadow-lift">
          {t('toShop')}
        </motion.button>
      </div>
    )

  return (
    <div className={inTelegram ? 'pb-28' : 'pb-48'}>
      <div className="px-4 pt-safe">
        <h1 className="pt-1 text-[26px] font-bold leading-none text-ink">{t('cart')}</h1>
        <p className="mt-1 text-sm text-muted">{totals.count} {t('pcs')}</p>
      </div>

      <ul className="mt-4 space-y-3 px-4">
        <AnimatePresence initial={false}>
          {cart.map((l) => {
            const p = getProduct(l.productId)
            if (!p) return null
            const c = p.colors[l.ci] || p.colors[0]
            return (
              <motion.li key={l.key} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -60, height: 0 }} className="flex gap-3 rounded-[20px] bg-surface p-3 shadow-soft">
                <div className="h-[100px] w-[76px] shrink-0 overflow-hidden rounded-2xl bg-surface-2">
                  <ProductImage product={p} colorIndex={l.ci} className="object-top" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[14px] font-semibold leading-snug text-ink">{tr(p.name)}</h3>
                    <button onClick={() => { haptic.medium(); removeItem(l.key) }} className="-mr-1 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted" aria-label="×">
                      <Icon.trash size={18} />
                    </button>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5 text-[11px] font-semibold text-ink">
                    <span className="rounded-md bg-surface-2 px-2 py-0.5">{sizeLabel(l.size)}</span>
                    <span className="flex items-center gap-1 rounded-md bg-surface-2 px-2 py-0.5">
                      <span className="h-2.5 w-2.5 rounded-full border border-black/10" style={{ background: c.hex }} />
                      {tr(c.name)}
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

      {/* Qo'shimcha taklif */}
      <div className={`mx-4 mt-4 flex items-center gap-3 rounded-[20px] border-2 border-dashed p-4 transition-colors ${bump ? 'border-emerald bg-emerald-soft' : 'border-gold/50 bg-surface'}`}>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-soft text-xl">📌</span>
        <p className="flex-1 text-[13px] leading-snug text-ink">
          {t('bump')} <b className="text-emerald">+{money(ORDER_BUMP.price)}</b>
        </p>
        <Switch checked={bump} onChange={(v) => { haptic.select(); setBump(v) }} />
      </div>

      {/* Rasmiylashtirish */}
      <section className="mx-4 mt-6">
        <h2 className="text-xl font-bold text-ink">{t('checkout')}</h2>

        <label id="f-phone" className="mt-3 block text-xs font-bold uppercase tracking-wide text-muted">{t('phone')}</label>
        <div className="mt-1.5 flex gap-2">
          <div className={`flex flex-1 items-center gap-2 rounded-2xl border bg-surface px-4 ${errors.phone ? 'border-sale' : 'border-line'}`}>
            <Icon.phone size={18} className="text-gold" />
            <input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+998 90 123 45 67" className="h-12 w-full bg-transparent text-[15px] font-semibold text-ink outline-none placeholder:font-normal placeholder:text-muted/70" />
          </div>
          {canRequestPhone() && (
            <motion.button whileTap={{ scale: 0.95 }} onClick={sharePhone} className="w-24 shrink-0 rounded-2xl bg-[#2aabee] px-2 text-xs font-bold leading-tight text-white">
              {t('share')}
            </motion.button>
          )}
        </div>
        {errors.phone && <p className="mt-1 text-xs font-semibold text-sale">{errors.phone}</p>}

        <label id="f-address" className="mt-4 block text-xs font-bold uppercase tracking-wide text-muted">{t('address')}</label>
        <div className={`mt-1.5 flex gap-2 rounded-2xl border bg-surface px-4 py-3 ${errors.address ? 'border-sale' : 'border-line'}`}>
          <Icon.pin size={18} className="mt-0.5 shrink-0 text-gold" />
          <textarea rows={2} value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t('addressPh')} className="w-full resize-none bg-transparent text-[15px] text-ink outline-none placeholder:text-muted/70" />
        </div>
        {errors.address && <p className="mt-1 text-xs font-semibold text-sale">{errors.address}</p>}

        <label className="mt-5 block text-xs font-bold uppercase tracking-wide text-muted">{t('payment')}</label>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {PAYMENTS.map((m) => {
            const active = payment === m.id
            return (
              <motion.button
                key={m.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => { haptic.select(); setPayment(m.id) }}
                className={`relative flex h-16 flex-col items-start justify-center rounded-2xl border-2 px-3 text-left transition-colors ${m.id === 'stars' ? 'col-span-2' : ''} ${active ? 'border-emerald bg-emerald-soft' : 'border-line bg-surface'}`}
              >
                <span className="text-[15px]">{m.badge}</span>
                <span className="text-[11px] font-semibold text-muted">
                  {m.labelKey ? t(m.labelKey) : m.label}
                  {m.optional && ` · ${t('optional')}`}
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
      <section className="mx-4 mt-6 rounded-[22px] bg-surface p-5 shadow-soft">
        <Row label={t('subtotal')} value={money(totals.subtotal)} />
        {bump && <Row label={t('bumpRow')} value={`+${money(ORDER_BUMP.price)}`} />}
        <Row label={t('delivery')} value={<span className="font-bold text-emerald">{t('free')}</span>} />
        <Row label={t('saved')} value={<span className="font-bold text-sale">−{money(totals.savings)}</span>} />
        <div className="my-3 h-px bg-line" />
        <div className="flex items-baseline justify-between">
          <span className="text-xl font-bold text-ink">{t('total')}:</span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={totals.total} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} className="text-[30px] font-extrabold text-ink">
              {money(totals.total)}
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="mt-1 text-[11px] text-muted">{t('noFees')}</p>
        {errors.form && <p className="mt-2 text-sm font-semibold text-sale">{errors.form}</p>}
      </section>

      {!inTelegram && (
        <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+76px)] z-30 mx-auto max-w-[560px] px-4">
          <motion.button whileTap={{ scale: 0.97 }} disabled={loading} onClick={submit} className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald text-[17px] font-bold text-white shadow-lift disabled:opacity-70">
            {loading ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <>{t('order')} — {money(totals.total)}</>}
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
