import { AnimatePresence, motion } from 'framer-motion'
import { Icon } from './ui'
import { haptic } from '../lib/telegram'
import { useShop } from '../store/ShopContext'

const TABS = [
  { id: 'home', label: 'Bosh sahifa', icon: Icon.home },
  { id: 'catalog', label: 'Katalog', icon: Icon.search },
  { id: 'cart', label: 'Savatcha', icon: Icon.bag },
  { id: 'profile', label: 'Profil', icon: Icon.user },
]

export default function BottomNav() {
  const { tab, setTab, totals } = useShop()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[560px] border-t border-line bg-bg/90 pb-safe backdrop-blur-xl">
      <div className="grid grid-cols-4 px-2 pt-2">
        {TABS.map((t) => {
          const active = tab === t.id
          const I = t.icon
          return (
            <button
              key={t.id}
              onClick={() => {
                if (!active) haptic.select()
                setTab(t.id)
                window.scrollTo({ top: 0 })
              }}
              className={`relative flex flex-col items-center gap-1 py-1 text-[10.5px] font-semibold transition-colors ${active ? 'text-emerald' : 'text-muted'}`}
            >
              {active && <motion.span layoutId="nav-dot" className="absolute -top-2 h-[3px] w-8 rounded-full bg-gold" />}
              <span className="relative">
                <I size={24} strokeWidth={active ? 2 : 1.6} />
                {t.id === 'cart' && (
                  <AnimatePresence>
                    {totals.count > 0 && (
                      <motion.span
                        key={totals.count}
                        initial={{ scale: 0.4 }}
                        animate={{ scale: [1.35, 1] }}
                        exit={{ scale: 0 }}
                        className="absolute -right-2.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-sale px-1 text-[10px] font-extrabold text-white"
                      >
                        {totals.count}
                      </motion.span>
                    )}
                  </AnimatePresence>
                )}
              </span>
              {t.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
