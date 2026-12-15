import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon, money } from '../components/ui'
import { ABAYA_SIZES, SIZE_TABLE } from '../data/products'
import { getUser, haptic, openLink } from '../lib/telegram'
import { useShop } from '../store/ShopContext'
import { BRAND } from '../config'

const PAY_LABEL = { payme: 'Payme', click: 'Click', card: 'Karta', cash: 'Naqd', stars: 'Telegram Stars' }

export default function Profile({ onReplayOnboarding }) {
  const user = getUser()
  const { orders, savedSize, setSavedSize, setTab } = useShop()
  const [openId, setOpenId] = useState(null)
  const row = SIZE_TABLE.find((r) => r.size === savedSize)

  return (
    <div className="pb-28">
      <div className="px-5 pt-safe">
        <div className="flex items-center gap-4 pt-2">
          <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-gold/60 bg-surface-2">
            {user.photoUrl ? (
              <img src={user.photoUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="grid h-full w-full place-items-center font-serif text-3xl font-bold text-gold">{user.firstName[0]}</span>
            )}
          </div>
          <div>
            <h1 className="font-serif text-[28px] font-semibold leading-none text-ink">
              {user.firstName} {user.lastName}
            </h1>
            {user.username && <p className="mt-1 text-sm text-muted">@{user.username}</p>}
          </div>
        </div>
      </div>

      {/* Saqlangan razmer */}
      <section className="mx-5 mt-6 rounded-[24px] bg-surface p-5 shadow-soft">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-ink">Mening razmerim</h2>
          <Icon.ruler className="text-gold" />
        </div>
        <p className="mt-1 text-xs text-muted">Katalogdagi “+” tugmasi abayalarni shu razmerda qo‘shadi.</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {ABAYA_SIZES.map((s) => (
            <motion.button
              key={s}
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                haptic.select()
                setSavedSize(s)
              }}
              className={`h-11 rounded-xl text-sm font-bold transition-colors ${s === savedSize ? 'bg-emerald text-white' : 'border border-line bg-bg text-ink'}`}
            >
              {s}
            </motion.button>
          ))}
        </div>
        {row && (
          <p className="mt-3 rounded-xl bg-surface-2 px-3 py-2 text-xs text-ink">
            {savedSize}: ko‘krak <b>{row.bust} sm</b>, son <b>{row.hip} sm</b>
          </p>
        )}
      </section>

      {/* Buyurtmalar tarixi */}
      <section className="mx-5 mt-6">
        <h2 className="mb-3 font-serif text-2xl font-semibold text-ink">Buyurtmalar tarixi</h2>
        {orders.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-line p-6 text-center">
            <p className="text-sm text-muted">Hali buyurtma yo‘q</p>
            <button onClick={() => setTab('catalog')} className="mt-3 text-sm font-bold text-gold">
              Katalogni ko‘rish →
            </button>
          </div>
        ) : (
          <ul className="space-y-2">
            {orders.map((o) => {
              const open = openId === o.id
              const count = o.items.reduce((s, i) => s + i.qty, 0)
              return (
                <li key={o.id} className="overflow-hidden rounded-[20px] bg-surface shadow-soft">
                  <button onClick={() => setOpenId(open ? null : o.id)} className="flex w-full items-center gap-3 p-4 text-left">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-soft text-emerald">
                      <Icon.bag size={20} />
                    </span>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-ink">{o.id}</div>
                      <div className="text-xs text-muted">
                        {new Date(o.createdAt).toLocaleDateString('uz-UZ')} · {count} ta · {PAY_LABEL[o.payment]}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[15px] font-extrabold text-ink">{money(o.total)}</div>
                      <div className="text-[11px] font-semibold text-emerald">{o.status}</div>
                    </div>
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        <ul className="space-y-1 border-t border-line px-4 py-3 text-xs text-ink">
                          {o.items.map((i) => (
                            <li key={i.key} className="flex justify-between">
                              <span>
                                {i.name} · {i.size} · {i.color} ×{i.qty}
                              </span>
                              <b>{money(i.price * i.qty)}</b>
                            </li>
                          ))}
                          {o.bump && (
                            <li className="flex justify-between">
                              <span>Hijob ignasi + boni</span>
                              <b>$4</b>
                            </li>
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
      <section className="mx-5 mt-6 divide-y divide-line overflow-hidden rounded-[24px] bg-surface shadow-soft">
        {[
          { icon: <Icon.send size={18} />, label: 'Telegram kanalimiz', onClick: () => openLink(BRAND.telegramChannel) },
          { icon: <Icon.insta size={18} />, label: 'Instagram · @loramis_official', onClick: () => openLink(BRAND.instagram) },
          { icon: <Icon.insta size={18} />, label: 'Loramis Home · @loramis_home', onClick: () => openLink(BRAND.instagramHome) },
          ...BRAND.phones.map((ph) => ({ icon: <Icon.phone size={18} />, label: ph, href: `tel:${ph.replace(/\s/g, '')}` })),
          { icon: <Icon.sparkle size={18} />, label: 'Tanishuv slaydlarini qayta ko‘rish', onClick: onReplayOnboarding },
        ].map((r) => {
          const C = r.href ? 'a' : 'button'
          return (
            <C key={r.label} href={r.href} onClick={r.onClick} className="flex w-full items-center gap-3 px-5 py-3.5 text-left text-sm font-semibold text-ink">
              <span className="text-gold">{r.icon}</span>
              <span className="flex-1">{r.label}</span>
              <span className="text-muted">›</span>
            </C>
          )
        })}
      </section>
      <p className="mt-6 text-center text-[11px] text-muted">
        {BRAND.name} · {BRAND.tagline}
      </p>
    </div>
  )
}
