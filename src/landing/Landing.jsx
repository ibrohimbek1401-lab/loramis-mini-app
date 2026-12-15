import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { discountPct, products } from '../data/products'
import { BRAND } from '../config'
import { L } from './texts'

const BOT = 'https://t.me/Loramisbot'
// Landing /site/ papkasida turadi, rasmlar esa bir pog'ona yuqorida
const up = (src) => (src?.startsWith('./') ? `.${src}` : src)
const LOGO = '../logo.png'
const HERO = '../products/velvet-plum.jpg'

// Jurnal uslubi: butun ekranli surat → yuguruvchi qator → rasm to'ri → aloqa
export default function Landing() {
  const [lang, setLang] = useState(() => localStorage.getItem('loramis.site.lang') || (navigator.language?.startsWith('ru') ? 'ru' : 'uz'))
  const t = L[lang]
  const tr = (v) => (v && typeof v === 'object' ? v[lang] ?? v.uz : v)

  useEffect(() => {
    localStorage.setItem('loramis.site.lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const strip = [...t.why.map((w) => `${w.icon} ${w.title}`), `🔥 ${t.sale}`]

  return (
    <div className="min-h-dvh bg-bg text-ink">
      {/* Butun ekranli bosh qism */}
      <header className="relative h-[100svh] min-h-[560px] overflow-hidden">
        <motion.img
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          src={HERO}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[50%_20%] md:object-contain md:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/30 md:bg-gradient-to-r md:from-bg md:via-bg/80 md:to-transparent" />

        <nav className="relative z-10 mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <img src={LOGO} alt="" className="h-10 w-10 rounded-full ring-1 ring-gold/60" />
          <button onClick={() => setLang(lang === 'uz' ? 'ru' : 'uz')} className="flex h-9 items-center gap-1.5 rounded-full bg-black/30 px-3 text-[12px] font-bold tracking-wider text-white backdrop-blur">
            <span className={lang === 'uz' ? '' : 'opacity-50'}>UZ</span>
            <span className="opacity-50">·</span>
            <span className={lang === 'ru' ? '' : 'opacity-50'}>RU</span>
          </button>
        </nav>

        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-6xl px-5 pb-[calc(env(safe-area-inset-bottom)+28px)] md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:pb-0">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="max-w-lg">
            <p className="text-[11px] font-semibold tracking-[0.4em] text-gold">LUXURY BOUTIQUE</p>
            <h1 className="mt-3 font-serif text-[64px] font-semibold leading-[0.9] md:text-[96px]">Loramis</h1>
            <p className="mt-4 font-serif text-[22px] italic leading-snug text-ink/90 md:text-[28px]">{t.hero_title}</p>
            <p className="mt-2 text-[14px] text-ink/70">{t.hero_text}</p>
            <div className="mt-6 flex gap-2.5">
              <a href={BOT} className="flex h-14 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 text-[12px] font-bold uppercase tracking-[0.1em] text-bg md:flex-none">
                <TgIcon /> {t.cta}
              </a>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-ink/30 text-ink backdrop-blur">
                <InstaIcon />
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Yuguruvchi qator */}
      <div className="overflow-hidden border-y border-gold/30 bg-emerald/30 py-3">
        <div className="marquee flex w-max gap-10 whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
          {[...strip, ...strip, ...strip].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>

      {/* Instagram'dagidek rasm to'ri */}
      <section className="mx-auto max-w-6xl px-1.5 py-10 md:px-5 md:py-16">
        <div className="mb-5 flex items-end justify-between px-3.5 md:px-0">
          <h2 className="font-serif text-[34px] font-semibold leading-none md:text-[44px]">{t.cat_title}</h2>
          <a href={BOT} className="text-[12px] font-semibold uppercase tracking-[0.15em] text-gold">{t.cat_all_short} →</a>
        </div>
        <div className="grid grid-cols-3 gap-1 md:gap-3">
          {products.map((p, i) => (
            <motion.a
              key={p.id}
              href={BOT}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative block overflow-hidden md:rounded-2xl"
            >
              <img src={up(p.images[0])} alt={tr(p.name)} loading="lazy" className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute right-1.5 top-1.5 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-black md:text-[11px]">−{discountPct(p)}%</span>
              <div className="absolute inset-x-0 bottom-0 p-2 text-white md:p-4">
                <p className="line-clamp-1 font-serif text-[13px] font-semibold leading-tight md:text-[20px]">{tr(p.name)}</p>
                <p className="mt-0.5 text-[12px] font-bold md:text-[15px]">
                  ${p.price} <span className="text-[10px] font-normal text-white/60 line-through md:text-[12px]">${p.oldPrice}</span>
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Aloqa */}
      <footer className="border-t border-line/60 px-5 pb-28 pt-10 text-center md:pb-12">
        <img src={LOGO} alt="" className="mx-auto h-14 w-14 rounded-full ring-1 ring-gold/60" />
        <p className="mt-4 font-serif text-[22px] italic">{t.final_title}</p>
        <div className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-2 text-[13px] font-semibold">
          {BRAND.phones.map((ph) => (
            <a key={ph} href={`tel:${ph.replace(/\s/g, '')}`} className="rounded-full border border-line bg-surface px-4 py-2.5">☎️ {ph}</a>
          ))}
        </div>
        <p className="mt-6 text-[11px] tracking-wide text-muted">© {new Date().getFullYear()} LORAMIS · @loramis_official</p>
      </footer>

      {/* Telefonda, bosh qismdan o'tgach ko'rinadigan tugma */}
      <StickyCta t={t} />
    </div>
  )
}

function StickyCta({ t }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <motion.a
      href={BOT}
      initial={false}
      animate={{ y: show ? 0 : 120 }}
      className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+14px)] z-40 flex h-14 items-center justify-center gap-2 rounded-full bg-gold text-[13px] font-bold uppercase tracking-[0.15em] text-bg shadow-lift md:hidden"
    >
      <TgIcon /> {t.cta}
    </motion.a>
  )
}

function TgIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.6 13.2 1.9 11.7c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z" />
    </svg>
  )
}

function InstaIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}
