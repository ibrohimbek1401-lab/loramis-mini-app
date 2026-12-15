import { AnimatePresence, motion } from 'framer-motion'
import BottomNav from './components/BottomNav'
import ProductSheet from './components/ProductSheet'
import { Toast } from './components/ui'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import { useShop } from './store/ShopContext'

export default function App() {
  const { tab } = useShop()
  const pages = { home: <Home />, cart: <Cart />, profile: <Profile /> }

  return (
    <div className="mx-auto min-h-dvh max-w-[560px] bg-bg">
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {pages[tab] ?? pages.home}
        </motion.main>
      </AnimatePresence>

      <BottomNav />
      <ProductSheet />
      <Toast />
    </div>
  )
}
