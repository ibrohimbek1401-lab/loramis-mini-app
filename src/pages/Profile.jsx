import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon, money } from '../components/ui'
import { LangToggle, ThemeToggle } from '../components/Toggles'
import { ABAYA_SIZES, SIZE_TABLE, getProduct } from '../data/products'
import { getUser, haptic, openLink } from '../lib/telegram'
import { useShop } from '../store/ShopContext'
import { BRAND } from '../config'

const PAY = { payme: 'Payme', click: 'Click', card: 'pay_card', cash: 'pay_cash', stars: 'Telegram Stars' }

export default function Profile() {
  const user = getUser()
  const { orders, savedSize, setSavedSize, setTab, t, tr, lang } = useShop()
  const [openId, setOpenId] = useState(null)
  const row = SIZE_TABLE.find((r) => r.size === savedSize)

  return (
    <div className="pb-28">
      <div className="flex items-center gap-3 px-4 pt-safe">
        <div className="mt-1 h-14 w-14 overflow-hidden rounded-full border-2 border-gold/60 bg-surface-2">
          {user.photoUrl ? (
            <img src={user.photoUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="grid h-full w-full place-items-center text-2xl font-bold text-gold">{user.id ? user.firstName[0] : '👤'}</span>
          )}
        </div>
        <div>
          <h1 className="text-[22px] font-bold leading-none text-ink">{user.id ? `${user.firstName} ${user.lastName}`.trim() : t('nav_profile')}</h1>
          {user.username && <p className="mt-1 text-sm text-muted">@{user.username}</p>}
        </div>
      </div>

      {/* Sozlamalar */}
      <section className="mx-4 mt-5 divide-y divide-line rounded-[20px] bg-surface shadow-soft">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm font-semibold text-ink">🌐 {t('language')}</span>
          <LangToggle />
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm font-semibold text-ink">🌗 {t('theme')}</span>
          <ThemeToggle />
        </div>
      </section>

      {/* Saqlangan razmer */}
      <section className="mx-4 mt-4 rounded-[20px] bg-surface p-4 shadow-soft">
        <h2 className="text-lg font-bold text-ink">{t('mySize')}</h2>
        <p className="mt-0.5 text-xs text-muted">{t('mySizeHint')}</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {ABAYA_SIZES.map((s) => (
            <motion.button
              key={s}
              whileTap={{ scale: 0.92 }}
              onClick={() => { haptic.select(); setSavedSize(s) }}
              className={`h-10 rounded-xl text-sm font-bold transition-colors ${s === savedSize ? 'bg-emerald text-white' : 'border border-line bg-bg text-ink'}`}
            >
              {s}
            </motion.button>
          ))}
        </div>
        {row && (
          <p className="mt-3 rounded-xl bg-surface-2 px-3 py-2 text-xs text-ink">
            {savedSize}: {t('bust').toLowerCase()} <b>{row.bust}</b>, {t('hip').toLowerCase()} <b>{row.hip}</b> {lang === 'ru' ? 'см' : 'sm'}
          </p>
        )}
      </section>

      {/* Buyurtmalar */}
      <section className="mx-4 mt-5">
        <h2 className="mb-2 text-lg font-bold text-ink">{t('orders')}</h2>
        {orders.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-line p-6 text-center">
            <p className="text-sm text-muted">{t('noOrders')}</p>
            <button onClick={() => setTab('home')} className="mt-2 text-sm font-bold text-gold">{t('toShop')} →</button>
          </div>
        ) : (
          <ul className="space-y-2">
            {orders.map((o) => {
              const open = openId === o.id
              const count = o.items.reduce((s, i) => s + i.qty, 0)
              const pay = PAY[o.payment] || o.payment
              return (
                <li key={o.id} className="overflow-hidden rounded-[18px] bg-surface shadow-soft">
                  <button onClick={() => setOpenId(open ? null : o.id)} className="flex w-full items-center gap-3 p-4 text-left">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-soft text-emerald"><Icon.bag size={20} /></span>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-ink">{o.id}</div>
                      <div className="text-xs text-muted">
                        {new Date(o.createdAt).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'uz-UZ')} · {count} {t('pcs')} · {t(pay)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[15px] font-extrabold text-ink">{money(o.total)}</div>
                      <div className="text-[11px] font-semibold text-emerald">{t('status')}</div>
                    </div>
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        <ul className="space-y-1 border-t border-line px-4 py-3 text-xs text-ink">
                          {o.items.map((i) => {
                            const p = getProduct(i.productId)
                            return (
                              <li key={i.key} className="flex justify-between gap-2">
                                <span>{p ? tr(p.name) : i.productId} · {i.size} ×{i.qty}</span>
                                <b>{money(i.price * i.qty)}</b>
                              </li>
                            )
                          })}
                          {o.bump && (
                            <li className="flex justify-between"><span>{t('bumpRow')}</span><b>$4</b></li>
                          )}
                          <li className="pt-1 text-muted">📍 {o.address}</li>
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {/* Aloqa */}
      <section className="mx-4 mt-5">
        <h2 className="mb-2 text-lg font-bold text-ink">{t('contacts')}</h2>
        <div className="divide-y divide-line overflow-hidden rounded-[20px] bg-surface shadow-soft">
          {[
            { icon: <Icon.send size={18} />, label: t('channel'), onClick: () => openLink(BRAND.telegramChannel) },
            { icon: <Icon.insta size={18} />, label: 'Instagram · @loramis_official', onClick: () => openLink(BRAND.instagram) },
            ...BRAND.phones.map((ph) => ({ icon: <Icon.phone size={18} />, label: ph, href: `tel:${ph.replace(/\s/g, '')}` })),
          ].map((r) => {
            const C = r.href ? 'a' : 'button'
            return (
              <C key={r.label} href={r.href} onClick={r.onClick} className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-sm font-semibold text-ink">
                <span className="text-gold">{r.icon}</span>
                <span className="flex-1">{r.label}</span>
                <span className="text-muted">›</span>
              </C>
            )
          })}
        </div>
      </section>
    </div>
  )
}
