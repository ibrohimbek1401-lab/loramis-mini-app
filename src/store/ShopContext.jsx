import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct, defaultSizeFor } from '../data/products'
import { ORDER_BUMP } from '../config'
import { haptic } from '../lib/telegram'

const ShopContext = createContext(null)

function usePersisted(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

const lineKey = (productId, size, color) => `${productId}|${size}|${color}`

export function ShopProvider({ children }) {
  const [cart, setCart] = usePersisted('loramis.cart', [])

  // Katalogdan olib tashlangan mahsulotlar savatchada qolib ketmasin
  useEffect(() => {
    setCart((prev) => (prev.every((l) => getProduct(l.productId)) ? prev : prev.filter((l) => getProduct(l.productId))))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const [orders, setOrders] = usePersisted('loramis.orders', [])
  const [savedSize, setSavedSize] = usePersisted('loramis.size', 'M')
  const [bump, setBump] = usePersisted('loramis.bump', false)

  // UI holati
  const [tab, setTab] = useState('home')
  const [category, setCategory] = useState('all')
  const [sheetProductId, setSheetProductId] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((text) => {
    setToast({ text, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 1800)
    return () => clearTimeout(t)
  }, [toast])

  const addItem = useCallback(
    (productId, { size, color, qty = 1 } = {}) => {
      const p = getProduct(productId)
      const s = size || defaultSizeFor(p, savedSize)
      const c = color || p.colors[0].name
      const key = lineKey(productId, s, c)
      setCart((prev) => {
        const found = prev.find((l) => l.key === key)
        if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        return [...prev, { key, productId, size: s, color: c, qty, addedAt: Date.now() }]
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

  // Katalog kartochkasidagi "- 1 +" uchun: mahsulotning oxirgi qo'shilgan qatorini kamaytiradi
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
        items: cart.map((l) => ({ ...l, price: getProduct(l.productId)?.price ?? 0, name: getProduct(l.productId)?.name })),
        bump,
        total: totals.total,
        status: 'Qabul qilindi',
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
    cart, orders, savedSize, setSavedSize, bump, setBump,
    tab, setTab, category, setCategory,
    sheetProductId, openProduct: setSheetProductId, closeProduct: () => setSheetProductId(null),
    toast, showToast,
    addItem, setQty, removeItem, decProduct, productQty, totals, placeOrder,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export const useShop = () => useContext(ShopContext)
