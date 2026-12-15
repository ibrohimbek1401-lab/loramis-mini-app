// Telegram WebApp SDK uchun yupqa qobiq.
// Brauzerda (Telegramdan tashqarida) ham xatosiz ishlaydi.
import { useEffect, useRef, useState } from 'react'

export const tg = typeof window !== 'undefined' ? window.Telegram?.WebApp : undefined
export const isTelegram = Boolean(tg && tg.initData)

const atLeast = (v) => isTelegram && tg.isVersionAtLeast?.(v)

export function initTelegram() {
  if (!isTelegram) return
  tg.ready()
  tg.expand()
  if (atLeast('7.7')) tg.disableVerticalSwipes() // bottom sheet surilganda ilova yopilmasin
  applyChrome()
  tg.onEvent('themeChanged', applyChrome)
}

function applyChrome() {
  const dark = getScheme() === 'dark'
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  const bg = dark ? '#15110d' : '#f6efe4'
  if (atLeast('6.1')) {
    tg.setHeaderColor(bg)
    tg.setBackgroundColor(bg)
  }
  if (atLeast('7.10')) tg.setBottomBarColor?.(bg)
}

export function getScheme() {
  if (isTelegram) return tg.colorScheme
  const forced = new URLSearchParams(location.search).get('theme')
  return forced === 'dark' ? 'dark' : 'light'
}

export function getUser() {
  const u = isTelegram ? tg.initDataUnsafe?.user : null
  return {
    firstName: u?.first_name || 'Mehmon',
    lastName: u?.last_name || '',
    username: u?.username || '',
    photoUrl: u?.photo_url || '',
    id: u?.id || null,
  }
}

export const haptic = {
  tap: () => atLeast('6.1') && tg.HapticFeedback.impactOccurred('light'),
  medium: () => atLeast('6.1') && tg.HapticFeedback.impactOccurred('medium'),
  select: () => atLeast('6.1') && tg.HapticFeedback.selectionChanged(),
  success: () => atLeast('6.1') && tg.HapticFeedback.notificationOccurred('success'),
  error: () => atLeast('6.1') && tg.HapticFeedback.notificationOccurred('error'),
}

// Telegram MainButton. Telegramdan tashqarida `false` qaytaradi —
// shunda komponent o'zining ichki tugmasini ko'rsatadi.
export function useMainButton({ text, visible, onClick, loading = false, disabled = false }) {
  const handler = useRef(onClick)
  handler.current = onClick

  useEffect(() => {
    if (!isTelegram) return
    const fn = () => handler.current?.()
    tg.MainButton.onClick(fn)
    return () => {
      tg.MainButton.offClick(fn)
      tg.MainButton.hide()
    }
  }, [])

  useEffect(() => {
    if (!isTelegram) return
    const mb = tg.MainButton
    if (!visible) return void mb.hide()
    mb.setParams({
      text,
      color: getScheme() === 'dark' ? '#d2ab6c' : '#0f4c3a',
      text_color: getScheme() === 'dark' ? '#15110d' : '#ffffff',
      is_active: !disabled,
      is_visible: true,
    })
    loading ? mb.showProgress(false) : mb.hideProgress()
  }, [text, visible, loading, disabled])

  return isTelegram
}

// Telegram BackButton — overlay (sheet, story) ochiq bo'lganda yopish uchun
export function useBackButton(active, onBack) {
  const handler = useRef(onBack)
  handler.current = onBack
  useEffect(() => {
    if (!atLeast('6.1') || !active) return
    const fn = () => handler.current?.()
    tg.BackButton.onClick(fn)
    tg.BackButton.show()
    return () => {
      tg.BackButton.offClick(fn)
      tg.BackButton.hide()
    }
  }, [active])
}

// Telefon raqamini Telegram orqali so'rash (Bot API 6.9+)
export function requestPhone() {
  return new Promise((resolve) => {
    if (!atLeast('6.9')) return resolve(null)
    tg.requestContact((shared, res) => {
      const phone = shared ? res?.responseUnsafe?.contact?.phone_number : null
      resolve(phone ? (phone.startsWith('+') ? phone : `+${phone}`) : null)
    })
  })
}

export const canRequestPhone = () => atLeast('6.9')

export function openLink(url) {
  if (isTelegram && url.startsWith('https://t.me/')) return tg.openTelegramLink(url)
  if (isTelegram) return tg.openLink(url)
  window.open(url, '_blank', 'noopener')
}

export function useScheme() {
  const [scheme, setScheme] = useState(getScheme)
  useEffect(() => {
    document.documentElement.dataset.theme = scheme
    if (!isTelegram) return
    const fn = () => setScheme(tg.colorScheme)
    tg.onEvent('themeChanged', fn)
    return () => tg.offEvent('themeChanged', fn)
  }, [scheme])
  return scheme
}
