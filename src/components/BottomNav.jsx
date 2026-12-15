import { AnimatePresence, motion } from 'framer-motion'
import { Icon } from './ui'
import { haptic } from '../lib/telegram'
import { useShop } from '../store/ShopContext'

const TABS = [
  { id: 'home', key: 'nav_home', icon: Icon.home },
  { id: 'cart', key: 'nav_cart', icon: Icon.bag },
  { id: 'profile', key: 'nav_profile', icon: Icon.user },
]

export default function BottomNav() {
  const { tab, setTab, totals, t } = useShop()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[560px] border-t border-line bg-bg/90 pb-safe backdrop-blur-xl">
      <div className="grid grid-cols-3 px-2 pt-2">
        {TABS.map((item) => {
          const active = tab === item.id
          const I = item.icon
          return (
            <button
              key={item.id}
              onClick={() => {
                if (!active) haptic.select()
                setTab(item.id)
                window.scrollTo({ top: 0 })
              }}
              className={`relative flex flex-col items-center gap-1 py-1 text-[11px] font-semibold transition-colors ${active ? 'text-emerald' : 'text-muted'}`}
            >
              {active && <motion.span layoutId="nav-dot" className="absolute -top-2 h-[3px] w-8 rounded-full bg-gold" />}
              <span className="relative">
                <I size={24} strokeWidth={active ? 2 : 1.6} />
                {item.id === 'cart' && (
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
              {t(item.key)}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
