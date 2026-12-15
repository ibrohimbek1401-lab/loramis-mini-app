import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Onboarding from './components/Onboarding'
import BottomNav from './components/BottomNav'
import ProductSheet from './components/ProductSheet'
import { Toast } from './components/ui'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import { useShop } from './store/ShopContext'
import { useScheme } from './lib/telegram'

const ONBOARDED_KEY = 'loramis.onboarded'

export default function App() {
  useScheme()
  const { tab } = useShop()
  const [onboarded, setOnboarded] = useState(() => localStorage.getItem(ONBOARDED_KEY) === '1')

  const finishOnboarding = () => {
    localStorage.setItem(ONBOARDED_KEY, '1')
    setOnboarded(true)
  }
  const replayOnboarding = () => {
    localStorage.removeItem(ONBOARDED_KEY)
    setOnboarded(false)
  }

  const pages = {
    home: <Home />,
    catalog: <Catalog />,
    cart: <Cart />,
    profile: <Profile onReplayOnboarding={replayOnboarding} />,
  }

  return (
    <div className="mx-auto min-h-dvh max-w-[560px] bg-bg">
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          {pages[tab]}
        </motion.main>
      </AnimatePresence>

      <BottomNav />
      <ProductSheet />
      <Toast />

      <AnimatePresence>{!onboarded && <Onboarding onDone={finishOnboarding} />}</AnimatePresence>
    </div>
  )
}
