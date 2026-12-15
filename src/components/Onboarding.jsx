import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProductArt from './ProductArt'
import { haptic } from '../lib/telegram'
import { BRAND } from '../config'
import { img } from '../data/products'

const SWATCHES = ['#17151a', '#1f2a4a', '#4a2a33', '#7d93ad', '#d9c6ae']

function VisualProblem() {
  return (
    <div className="relative mx-auto h-full w-[78%] max-w-[300px]">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-gold/40 shadow-lift"
      >
        <img src={img('velvet-plum')} alt="" className="h-full w-full object-cover" />
      </motion.div>
      {SWATCHES.map((c, i) => (
        <motion.span
          key={c}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, y: [0, -6, 0] }}
          transition={{ delay: 0.3 + i * 0.08, y: { repeat: Infinity, duration: 3 + i * 0.4, ease: 'easeInOut' } }}
          className="absolute h-9 w-9 rounded-full border-2 border-white shadow-soft"
          style={{ background: c, right: -14, top: `${18 + i * 14}%` }}
        />
      ))}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute -left-4 bottom-8 rounded-2xl bg-surface px-3 py-2 shadow-lift"
      >
        <div className="text-[10px] font-semibold uppercase tracking-widest text-muted">Razmerlar</div>
        <div className="font-serif text-xl font-bold text-ink">XS — 5XL</div>
      </motion.div>
    </div>
  )
}

function VisualHow() {
  const steps = [
    { title: 'Fason', node: <div className="h-14 w-11 overflow-hidden rounded-t-full rounded-b-lg"><ProductArt color="#5a1a26" hijab="#6f2533" variant="velvet" className="h-full w-full" /></div> },
    { title: 'Razmer', node: <div className="grid grid-cols-2 gap-1">{['M', 'L', 'XL', '2XL'].map((s, i) => <span key={s} className={`grid h-6 w-8 place-items-center rounded-md text-[10px] font-bold ${i === 2 ? 'bg-emerald text-white' : 'bg-surface-2 text-ink'}`}>{s}</span>)}</div> },
    { title: 'Yetkazish', node: <span className="text-4xl">🚚</span> },
  ]
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      {steps.map((s, i) => (
        <div key={s.title} className="flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15 + i * 0.18, type: 'spring' }}
            className="flex w-56 items-center gap-4 rounded-3xl bg-surface p-3 pr-5 shadow-soft"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-surface-2">{s.node}</span>
            <div>
              <div className="text-[11px] font-bold text-gold">0{i + 1}</div>
              <div className="font-serif text-2xl font-semibold text-ink">{s.title}</div>
            </div>
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.3 + i * 0.18 }} className="h-4 w-px origin-top bg-gold" />
          )}
        </div>
      ))}
    </div>
  )
}

function VisualProof() {
  const people = ['#c9ac88', '#5a1a26', '#124a3c', '#6f86a6', '#3d2a22', '#d8b4ae']
  return (
    <div className="flex h-full flex-col items-center justify-center">
      <div className="relative h-44 w-44">
        {people.map((c, i) => {
          const a = (i / people.length) * Math.PI * 2
          return (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 + i * 0.07, type: 'spring' }}
              className="absolute h-16 w-16 overflow-hidden rounded-full border-[3px] border-surface shadow-soft"
              style={{ left: 56 + Math.cos(a) * 70, top: 56 + Math.sin(a) * 70 }}
            >
              <ProductArt color={c} className="h-[180%] w-full -translate-y-[8%]" />
            </motion.div>
          )
        })}
        <div className="absolute inset-10 grid place-items-center rounded-full bg-emerald text-white shadow-lift">
          <div className="text-center leading-none">
            <div className="font-serif text-3xl font-bold">5 000+</div>
            <div className="mt-1 text-[10px] uppercase tracking-widest opacity-80">mijoz</div>
          </div>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-16 flex items-center gap-2 rounded-full bg-surface px-4 py-2 shadow-soft">
        <span className="tracking-widest text-gold">★★★★★</span>
        <span className="text-sm font-bold text-ink">4.9</span>
        <span className="text-xs text-muted">· 1 200+ sharh</span>
      </motion.div>
    </div>
  )
}

const SLIDES = [
  {
    visual: VisualProblem,
    title: 'Mos razmer va nafis abaya topishga qiynalyapsizmi?',
    text: 'Biz sizga barcha o‘lchamlardagi mukammal obrazni topishga yordam beramiz.',
  },
  {
    visual: VisualHow,
    title: 'Qanday ishlaydi?',
    text: 'O‘zingizga yoqqan fason va o‘lchamni tanlang — biz esa sifatli matodan tikilgan libosni uyingizgacha tez yetkazib beramiz.',
  },
  {
    visual: VisualProof,
    title: '5 000+ nafis ayollar bizni tanlamoqda',
    text: 'Siz ham o‘z uslubingizni hoziroq yarating!',
  },
]

export default function Onboarding({ onDone }) {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const last = index === SLIDES.length - 1

  const go = (next) => {
    if (next < 0 || next >= SLIDES.length) return
    setDir(next > index ? 1 : -1)
    setIndex(next)
    haptic.select()
  }

  const finish = () => {
    haptic.success()
    onDone()
  }

  const Slide = SLIDES[index]
  const Visual = Slide.visual

  return (
    <motion.div className="fixed inset-0 z-[90] flex flex-col bg-bg pt-safe pb-safe" exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: 0.35 }}>
      <div className="flex items-center justify-between px-5 pt-1">
        <div className="font-serif text-2xl font-bold tracking-wide text-ink">
          {BRAND.name}
          <span className="ml-1 align-top text-[9px] font-sans font-semibold uppercase tracking-[0.2em] text-gold">{BRAND.tagline}</span>
        </div>
        {!last && (
          <button onClick={finish} className="text-sm font-semibold text-muted">
            O‘tkazib yuborish
          </button>
        )}
      </div>

      <motion.div
        className="relative flex flex-1 touch-pan-y flex-col overflow-hidden"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.25}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60 || info.velocity.x < -400) go(index + 1)
          else if (info.offset.x > 60 || info.velocity.x > 400) go(index - 1)
        }}
      >
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={index}
            custom={dir}
            initial={{ x: dir * 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir * -80, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex flex-1 flex-col"
          >
            <div className="relative mt-4 min-h-0 flex-1 py-4">
              <Visual />
            </div>
            <div className="px-7 pb-2 text-center">
              <h1 className="font-serif text-[30px] font-semibold leading-[1.1] text-ink">{Slide.title}</h1>
              <p className="mx-auto mt-3 max-w-[320px] text-[15px] leading-relaxed text-muted">{Slide.text}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="px-5 pt-3">
        <div className="mb-4 flex justify-center gap-2">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => go(i)} aria-label={`Slayd ${i + 1}`} className="py-2">
              <motion.span animate={{ width: i === index ? 26 : 8, opacity: i === index ? 1 : 0.35 }} className="block h-2 rounded-full bg-gold" />
            </button>
          ))}
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => (last ? finish() : go(index + 1))}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald text-[17px] font-bold text-white shadow-lift"
        >
          {last ? 'Boshlash' : 'Davom etish'}
          <span className="text-xl">→</span>
        </motion.button>
      </div>
    </motion.div>
  )
}
