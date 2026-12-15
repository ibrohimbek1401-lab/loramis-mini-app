import { motion } from 'framer-motion'
import { haptic } from '../lib/telegram'
import { useShop } from '../store/ShopContext'

export function LangToggle() {
  const { lang, setLang } = useShop()
  return (
    <div className="flex rounded-full bg-surface-2 p-0.5 text-[12px] font-bold">
      {['uz', 'ru'].map((l) => (
        <button
          key={l}
          onClick={() => {
            haptic.select()
            setLang(l)
          }}
          className={`relative h-8 w-10 rounded-full uppercase transition-colors ${lang === l ? 'text-bg' : 'text-muted'}`}
        >
          {lang === l && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
          <span className="relative">{l}</span>
        </button>
      ))}
    </div>
  )
}

export function ThemeToggle() {
  const { theme, setTheme } = useShop()
  const dark = theme === 'dark'
  return (
    <motion.button
      whileTap={{ scale: 0.88 }}
      onClick={() => {
        haptic.select()
        setTheme(dark ? 'light' : 'dark')
      }}
      className="grid h-9 w-9 place-items-center rounded-full bg-surface-2 text-ink"
      aria-label="Kun / tun"
    >
      <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="text-[17px] leading-none">
        {dark ? '☀️' : '🌙'}
      </motion.span>
    </motion.button>
  )
}
