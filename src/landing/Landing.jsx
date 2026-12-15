import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { discountPct, products } from '../data/products'
import { BRAND } from '../config'
import { L } from './texts'

const BOT = 'https://t.me/Loramisbot'
// Landing /site/ papkasida turadi, rasmlar esa bir pog'ona yuqorida
const up = (src) => (src?.startsWith('./') ? `.${src}` : src)
const LOGO = '../logo.png'
const FEATURED = ['velvet', 'atlas-blue', 'beaded-velvet', 'silk-hijab', 'lace-sleeve', 'knit-navy']

// Ixcham bir sahifa: bosh qism → afzalliklar qatori → modellar (suriladigan) → aloqa
export default function Landing() {
  const [lang, setLang] = useState(() => localStorage.getItem('loramis.site.lang') || (navigator.language?.startsWith('ru') ? 'ru' : 'uz'))
  const t = L[lang]
  const tr = (v) => (v && typeof v === 'object' ? v[lang] ?? v.uz : v)
  const list = FEATURED.map((id) => products.find((p) => p.id === id)).filter(Boolean)

  useEffect(() => {
    localStorage.setItem('loramis.site.lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <div className="hero-glow">
        {/* Yuqori panel */}
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <span className="flex items-center gap-2.5">
            <img src={LOGO} alt="" className="h-9 w-9 rounded-full" />
            <span className="pl-[0.3em] text-[15px] font-light tracking-[0.3em]">LORAMIS</span>
          </span>
          <button onClick={() => setLang(lang === 'uz' ? 'ru' : 'uz')} className="flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[12px] font-bold tracking-wider">
            <span className={lang === 'uz' ? 'text-ink' : 'text-muted'}>UZ</span>
            <span className="text-muted">·</span>
            <span className={lang === 'ru' ? 'text-ink' : 'text-muted'}>RU</span>
          </button>
        </nav>

        {/* Bosh qism */}
        <header className="mx-auto max-w-2xl px-5 pb-10 pt-4 text-center md:pb-14 md:pt-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <img src={LOGO} alt="" className="logo-glow mx-auto h-20 w-20 rounded-full" />
            <h1 className="mt-6 pl-[0.45em] text-[40px] font-light leading-none tracking-[0.45em] md:text-[56px]">LORAMIS</h1>
            <p className="mt-3 pl-[0.35em] text-[10.5px] font-medium tracking-[0.35em] text-muted">LUXURY BOUTIQUE · ABAYA & HIJAB</p>
            <p className="mt-5 font-serif text-[24px] italic leading-snug text-ink/90 md:text-[30px]">{t.hero_title}</p>
            <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-muted">{t.hero_text}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
              <a href={BOT} className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gold px-7 py-4 text-[13px] font-bold uppercase tracking-[0.18em] text-bg shadow-lift sm:w-auto">
                <TgIcon /> {t.cta}
              </a>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="flex w-full items-center justify-center rounded-2xl border border-gold/60 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-gold sm:w-auto">
                Instagram
              </a>
            </div>
          </motion.div>

          {/* Afzalliklar — bitta ixcham qator */}
          <div className="mt-7 grid grid-cols-2 gap-2 text-left sm:grid-cols-4">
            {t.why.map((w) => (
              <div key={w.title} className="flex items-center gap-2 rounded-2xl border border-line bg-surface/70 px-3 py-2.5">
                <span className="text-[16px]">{w.icon}</span>
                <span className="text-[12px] font-semibold leading-tight">{w.title}</span>
              </div>
            ))}
          </div>
        </header>
      </div>

      {/* Modellar — telefonda yonga suriladi */}
      <section className="mx-auto max-w-6xl pb-10 pt-8">
        <div className="flex items-end justify-between px-5">
          <h2 className="font-serif text-[28px] font-semibold leading-none md:text-[34px]">{t.cat_title}</h2>
          <span className="whitespace-nowrap rounded-full border border-gold/50 px-3 py-1 text-[11px] font-semibold text-gold">🔥 {t.sale}</span>
        </div>
        <div className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:grid md:grid-cols-6 md:overflow-visible">
          {list.map((p) => (
            <a key={p.id} href={BOT} className="group w-[44%] shrink-0 snap-start overflow-hidden rounded-[20px] border border-line bg-surface sm:w-[30%] md:w-auto">
              <div className="relative overflow-hidden">
                <img src={up(p.images[0])} alt={tr(p.name)} loading="lazy" className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-black">−{discountPct(p)}%</span>
              </div>
              <div className="p-3">
                <h3 className="line-clamp-1 font-serif text-[17px] font-semibold leading-tight">{tr(p.name)}</h3>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-[15px] font-semibold">${p.price}</span>
                  <span className="text-[11px] text-muted line-through">${p.oldPrice}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-5 px-5 text-center">
          <a href={BOT} className="inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">
            {t.cat_all} →
          </a>
        </div>
      </section>

      {/* Aloqa */}
      <footer className="border-t border-line/60 px-5 pb-28 pt-8 text-center sm:pb-10">
        <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-2 text-[13px] font-semibold">
          {BRAND.phones.map((ph) => (
            <a key={ph} href={`tel:${ph.replace(/\s/g, '')}`} className="rounded-full border border-line bg-surface px-4 py-2.5">☎️ {ph}</a>
          ))}
          <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-surface px-4 py-2.5">📸 @loramis_official</a>
        </div>
        <p className="mt-6 text-[11px] tracking-wide text-muted">© {new Date().getFullYear()} LORAMIS · Luxury Boutique</p>
      </footer>

      {/* Telefonda doim ko'rinadigan tugma */}
      <a href={BOT} className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+14px)] z-40 flex h-14 items-center justify-center gap-2 rounded-2xl bg-gold text-[13px] font-bold uppercase tracking-[0.18em] text-bg shadow-lift sm:hidden">
        <TgIcon /> {t.cta}
      </a>
    </div>
  )
}

function TgIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.6 13.2 1.9 11.7c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z" />
    </svg>
  )
}
