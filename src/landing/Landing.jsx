import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ABAYA_SIZES, discountPct, products } from '../data/products'
import { BRAND } from '../config'
import { L } from './texts'

const BOT = 'https://t.me/Loramisbot'
// Landing /site/ papkasida turadi, rasmlar esa bir pog'ona yuqorida
const up = (src) => (src?.startsWith('./') ? `.${src}` : src)
const LOGO = '../logo.png'

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: 'easeOut' },
}

export default function Landing() {
  const [lang, setLang] = useState(() => localStorage.getItem('loramis.site.lang') || (navigator.language?.startsWith('ru') ? 'ru' : 'uz'))
  const t = L[lang]
  const tr = (v) => (v && typeof v === 'object' ? v[lang] ?? v.uz : v)

  useEffect(() => {
    localStorage.setItem('loramis.site.lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div className="min-h-dvh bg-bg text-ink">
      {/* Yuqori panel */}
      <nav className="sticky top-0 z-40 border-b border-line/60 bg-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2.5">
            <img src={LOGO} alt="" className="h-9 w-9 rounded-full" />
            <span className="pl-[0.3em] text-[15px] font-light tracking-[0.3em]">LORAMIS</span>
          </a>
          <div className="hidden items-center gap-7 text-[13px] tracking-wide text-muted md:flex">
            <a href="#why" className="hover:text-ink">{t.nav_why}</a>
            <a href="#catalog" className="hover:text-ink">{t.nav_catalog}</a>
            <a href="#how" className="hover:text-ink">{t.nav_how}</a>
            <a href="#contact" className="hover:text-ink">{t.nav_contact}</a>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'uz' ? 'ru' : 'uz')} className="flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[12px] font-bold tracking-wider">
              <span className={lang === 'uz' ? 'text-ink' : 'text-muted'}>UZ</span>
              <span className="text-muted">·</span>
              <span className={lang === 'ru' ? 'text-ink' : 'text-muted'}>RU</span>
            </button>
            <a href={BOT} className="hidden h-9 items-center rounded-full bg-gold px-4 text-[12px] font-bold uppercase tracking-[0.15em] text-bg sm:flex">
              {t.cta_short}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header id="top" className="hero-glow relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-2 md:pb-24 md:pt-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center md:text-left">
            <img src={LOGO} alt="" className="logo-glow mx-auto h-24 w-24 rounded-full md:mx-0" />
            <h1 className="mt-7 pl-[0.45em] text-[44px] font-light leading-none tracking-[0.45em] md:pl-0 md:text-[64px]">LORAMIS</h1>
            <p className="mt-4 text-[11px] font-medium tracking-[0.35em] text-muted md:text-[12px]">LUXURY BOUTIQUE · ABAYA & HIJAB</p>
            <p className="mt-6 font-serif text-[26px] italic leading-snug text-ink/90 md:text-[34px]">{t.hero_title}</p>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted md:mx-0">{t.hero_text}</p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
              <a href={BOT} className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gold px-7 text-[13px] font-bold uppercase tracking-[0.18em] text-bg shadow-lift sm:w-auto">
                <TgIcon /> {t.cta}
              </a>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="flex h-14 w-full items-center justify-center rounded-2xl border border-gold/60 px-7 text-[13px] font-semibold uppercase tracking-[0.18em] text-gold sm:w-auto">
                Instagram
              </a>
            </div>
            <p className="mt-5 text-[12px] tracking-wide text-muted">{t.hero_note}</p>
          </motion.div>

          {/* Rasm kollaj */}
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-3">
            {[products[0], products[1], products[3], products[6]].map((p, i) => (
              <div key={p.id} className={`overflow-hidden rounded-[22px] border border-line ${i % 2 ? 'mt-10' : ''}`}>
                <img src={up(p.images[0])} alt={tr(p.name)} className="aspect-[3/4] w-full object-cover object-top" />
              </div>
            ))}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/50 bg-surface px-5 py-2 text-[12px] font-semibold text-gold shadow-lift">
              🔥 {t.sale}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Afzalliklar */}
      <section id="why" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <SectionHead kicker={t.why_kicker} title={t.why_title} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.map((w, i) => (
            <motion.div key={w.title} {...fade} transition={{ ...fade.transition, delay: i * 0.08 }} className="rounded-[22px] border border-line bg-surface p-6">
              <div className="grid h-12 w-12 place-items-center rounded-full border border-gold/50 text-[22px]">{w.icon}</div>
              <h3 className="mt-5 font-serif text-[22px] font-semibold leading-tight">{w.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{w.text}</p>
            </motion.div>
          ))}
        </div>
        <motion.div {...fade} className="mt-6 flex flex-wrap items-center justify-center gap-2 rounded-[22px] border border-line bg-surface p-5">
          <span className="mr-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-muted">{t.sizes}</span>
          {ABAYA_SIZES.map((s) => (
            <span key={s} className="rounded-full border border-gold/50 px-3.5 py-1.5 text-[13px] font-semibold text-gold">{s}</span>
          ))}
        </motion.div>
      </section>

      {/* Katalog */}
      <section id="catalog" className="border-y border-line/60 bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <SectionHead kicker={t.cat_kicker} title={t.cat_title} />
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
            {products.map((p, i) => (
              <motion.a
                key={p.id}
                href={BOT}
                {...fade}
                transition={{ ...fade.transition, delay: (i % 4) * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-surface"
              >
                <div className="relative overflow-hidden">
                  <img src={up(p.images[0])} alt={tr(p.name)} loading="lazy" className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-black">
                    {p.badge ? tr(p.badge) : `−${discountPct(p)}%`}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3 md:p-4">
                  <h3 className="font-serif text-[19px] font-semibold leading-tight md:text-[21px]">{tr(p.name)}</h3>
                  <div className="mt-auto flex items-baseline gap-1.5 pt-3">
                    <span className="text-[16px] font-semibold">${p.price}</span>
                    <span className="text-[12px] text-muted line-through">${p.oldPrice}</span>
                    <span className="ml-auto text-[11px] font-bold text-sale">−{discountPct(p)}%</span>
                  </div>
                  <span className="mt-3 flex h-10 items-center justify-center rounded-xl border border-gold/70 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors group-hover:bg-gold group-hover:text-bg">
                    {t.order}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href={BOT} className="inline-flex h-14 items-center gap-2 rounded-2xl bg-gold px-8 text-[13px] font-bold uppercase tracking-[0.18em] text-bg shadow-lift">
              <TgIcon /> {t.cat_all}
            </a>
          </div>
        </div>
      </section>

      {/* Buyurtma tartibi */}
      <section id="how" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <SectionHead kicker={t.how_kicker} title={t.how_title} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {t.how.map((s, i) => (
            <motion.div key={s.title} {...fade} transition={{ ...fade.transition, delay: i * 0.1 }} className="relative rounded-[22px] border border-line bg-surface p-6">
              <span className="font-serif text-[56px] font-semibold leading-none text-gold/80">0{i + 1}</span>
              <h3 className="mt-3 font-serif text-[22px] font-semibold">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA + aloqa */}
      <section id="contact" className="hero-glow border-t border-line/60">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
          <motion.img {...fade} src={LOGO} alt="" className="logo-glow mx-auto h-20 w-20 rounded-full" />
          <motion.h2 {...fade} className="mt-6 font-serif text-[32px] italic leading-tight md:text-[44px]">{t.final_title}</motion.h2>
          <motion.p {...fade} className="mx-auto mt-3 max-w-md text-[15px] text-muted">{t.final_text}</motion.p>
          <motion.div {...fade} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={BOT} className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gold px-8 text-[13px] font-bold uppercase tracking-[0.18em] text-bg shadow-lift sm:w-auto">
              <TgIcon /> {t.cta}
            </a>
            <a href={`tel:${BRAND.phones[0].replace(/\s/g, '')}`} className="flex h-14 w-full items-center justify-center rounded-2xl border border-gold/60 px-8 text-[13px] font-semibold uppercase tracking-[0.18em] text-gold sm:w-auto">
              {t.call}
            </a>
          </motion.div>
          <div className="mt-12 grid gap-3 text-[14px] sm:grid-cols-3">
            {BRAND.phones.map((ph) => (
              <a key={ph} href={`tel:${ph.replace(/\s/g, '')}`} className="rounded-2xl border border-line bg-surface px-4 py-3.5 font-semibold">☎️ {ph}</a>
            ))}
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="rounded-2xl border border-line bg-surface px-4 py-3.5 font-semibold">📸 @loramis_official</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line/60 px-5 py-8 text-center text-[12px] tracking-wide text-muted">
        © {new Date().getFullYear()} LORAMIS · Luxury Boutique
      </footer>

      {/* Telefonda doim ko'rinadigan tugma */}
      <a href={BOT} className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+14px)] z-40 flex h-14 items-center justify-center gap-2 rounded-2xl bg-gold text-[13px] font-bold uppercase tracking-[0.18em] text-bg shadow-lift sm:hidden">
        <TgIcon /> {t.cta}
      </a>
      <div className="h-20 sm:hidden" />
    </div>
  )
}

function SectionHead({ kicker, title }) {
  return (
    <motion.div {...fade} className="text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">{kicker}</p>
      <h2 className="mt-3 font-serif text-[34px] font-semibold leading-tight md:text-[46px]">{title}</h2>
    </motion.div>
  )
}

function TgIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.6 13.2 1.9 11.7c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z" />
    </svg>
  )
}
