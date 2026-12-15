import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct, defaultSizeFor } from '../data/products'
import { ORDER_BUMP } from '../config'
import { applyTheme, haptic } from '../lib/telegram'
import { detectLang, makeT, makeTr } from '../i18n'

const ShopContext = createContext(null)

function usePersisted(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : typeof initial === 'function' ? initial() : initial
    } catch {
      return typeof initial === 'function' ? initial() : initial
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

// Savatcha qatori: mahsulot + razmer + rang indeksi
const lineKey = (productId, size, ci) => `${productId}|${size}|${ci}`

export function ShopProvider({ children }) {
  const [cart, setCart] = usePersisted('loramis.cart.v2', [])
  const [orders, setOrders] = usePersisted('loramis.orders.v2', [])
  const [savedSize, setSavedSize] = usePersisted('loramis.size', 'M')
  const [bump, setBump] = usePersisted('loramis.bump', false)
  const [lang, setLang] = usePersisted('loramis.lang', detectLang)
  const [theme, setTheme] = usePersisted('loramis.theme', 'dark')
  const [favs, setFavs] = usePersisted('loramis.favs', [])
  const toggleFav = useCallback((id) => { haptic.select(); setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])) }, [setFavs])

  useEffect(() => applyTheme(theme), [theme])

  const t = useMemo(() => makeT(lang), [lang])
  const tr = useMemo(() => makeTr(lang), [lang])

  // Katalogdan olib tashlangan mahsulotlar savatchada qolmasin
  useEffect(() => {
    setCart((prev) => (prev.every((l) => getProduct(l.productId)) ? prev : prev.filter((l) => getProduct(l.productId))))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // UI holati
  const [tab, setTab] = useState('home')
  const [category, setCategory] = useState('all')
  const [sheetProductId, setSheetProductId] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((text) => setToast({ text, id: Date.now() }), [])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 1800)
    return () => clearTimeout(id)
  }, [toast])

  const addItem = useCallback(
    (productId, { size, ci = 0, qty = 1 } = {}) => {
      const p = getProduct(productId)
      const s = size || defaultSizeFor(p, savedSize)
      const key = lineKey(productId, s, ci)
      setCart((prev) => {
        const found = prev.find((l) => l.key === key)
        if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        return [...prev, { key, productId, size: s, ci, qty, addedAt: Date.now() }]
      })
      haptic.medium()
    },
    [savedSize, setCart],
  )

  const setQty = useCallback(
    (key, qty) => {
      haptic.select()
      setCart((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l))))
    },
    [setCart],
  )

  const removeItem = useCallback((key) => setCart((prev) => prev.filter((l) => l.key !== key)), [setCart])

  // Kartochkadagi "- 1 +": mahsulotning oxirgi qo'shilgan qatorini kamaytiradi
  const decProduct = useCallback(
    (productId) => {
      haptic.select()
      setCart((prev) => {
        const lines = prev.filter((l) => l.productId === productId)
        if (!lines.length) return prev
        const last = lines.reduce((a, b) => (a.addedAt > b.addedAt ? a : b))
        return last.qty <= 1 ? prev.filter((l) => l.key !== last.key) : prev.map((l) => (l.key === last.key ? { ...l, qty: l.qty - 1 } : l))
      })
    },
    [setCart],
  )

  const productQty = useCallback(
    (productId) => cart.filter((l) => l.productId === productId).reduce((s, l) => s + l.qty, 0),
    [cart],
  )

  const totals = useMemo(() => {
    let subtotal = 0
    let old = 0
    let count = 0
    for (const l of cart) {
      const p = getProduct(l.productId)
      if (!p) continue
      subtotal += p.price * l.qty
      old += p.oldPrice * l.qty
      count += l.qty
    }
    const bumpPrice = bump && count > 0 ? ORDER_BUMP.price : 0
    return { subtotal, savings: old - subtotal, count, bumpPrice, total: subtotal + bumpPrice }
  }, [cart, bump])

  const placeOrder = useCallback(
    (details) => {
      const order = {
        id: `LR-${String(Date.now()).slice(-6)}`,
        createdAt: new Date().toISOString(),
        items: cart.map((l) => ({ ...l, price: getProduct(l.productId)?.price ?? 0 })),
        bump,
        total: totals.total,
        ...details,
      }
      setOrders((prev) => [order, ...prev])
      setCart([])
      setBump(false)
      return order
    },
    [cart, bump, totals.total, setOrders, setCart, setBump],
  )

  const value = {
    lang, setLang, t, tr, theme, setTheme, favs, toggleFav,
    cart, orders, savedSize, setSavedSize, bump, setBump,
    tab, setTab, category, setCategory,
    sheetProductId, openProduct: setSheetProductId, closeProduct: () => setSheetProductId(null),
    toast, showToast,
    addItem, setQty, removeItem, decProduct, productQty, totals, placeOrder,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export const useShop = () => useContext(ShopContext)
