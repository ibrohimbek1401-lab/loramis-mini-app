import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProductArt from './ProductArt'
import { stories } from '../data/stories'
import { SIZE_TABLE } from '../data/products'
import { haptic, useBackButton } from '../lib/telegram'
import { useShop } from '../store/ShopContext'
import { Icon } from './ui'

const DURATION = 5000

export default function StoryViewer({ startIndex, onClose, onSeen }) {
  const { setTab, setCategory } = useShop()
  const [si, setSi] = useState(startIndex)
  const [slide, setSlide] = useState(0)
  const [progress, setProgress] = useState(0)
  const paused = useRef(false)

  const story = stories[si]
  const s = story.slides[slide]

  useBackButton(true, onClose)

  useEffect(() => onSeen(story.id), [story.id, onSeen])

  useEffect(() => {
    setProgress(0)
    let last = performance.now()
    let raf
    const tick = (now) => {
      if (!paused.current) setProgress((p) => Math.min(1, p + (now - last) / DURATION))
      last = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [si, slide])

  useEffect(() => {
    if (progress >= 1) next()
  }, [progress]) // eslint-disable-line react-hooks/exhaustive-deps

  function next() {
    if (slide < story.slides.length - 1) return setSlide(slide + 1)
    if (si < stories.length - 1) {
      setSi(si + 1)
      setSlide(0)
      return
    }
    onClose()
  }
  function prev() {
    if (slide > 0) return setSlide(slide - 1)
    if (si > 0) {
      setSi(si - 1)
      setSlide(stories[si - 1].slides.length - 1)
    }
  }

  const onCta = (cta) => {
    haptic.medium()
    if (cta.category) {
      setCategory(cta.category)
      setTab('catalog')
    }
    if (cta.tab) setTab(cta.tab)
    onClose()
  }

  const textColor = s.light ? 'text-[#2b2118]' : 'text-white'

  return (
    <motion.div
      className="fixed inset-0 z-[70] bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ scale: 0.92, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 60 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={(_, i) => (i.offset.y > 110 || i.velocity.y > 600) && onClose()}
        onPointerDown={() => (paused.current = true)}
        onPointerUp={() => (paused.current = false)}
        onPointerCancel={() => (paused.current = false)}
        style={{ background: s.bg }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${si}-${slide}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            {s.art && (
              <div className="absolute inset-x-0 top-0 h-[68%] opacity-95 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
                {s.art.img ? (
                  <img src={s.art.img} alt="" className="h-full w-full object-cover object-top" />
                ) : (
                  <ProductArt kind={s.art.kind} variant={s.art.variant} color={s.art.color} hijab={s.art.hijab} className="h-full w-full" />
                )}
              </div>
            )}

            {s.emoji && (
              <div className="absolute inset-x-0 top-[22%] grid place-items-center">
                <span className="grid h-40 w-40 place-items-center rounded-full border border-white/20 bg-white/10 text-7xl">{s.emoji}</span>
              </div>
            )}
            <div className={`absolute inset-x-0 bottom-0 px-6 pb-[calc(env(safe-area-inset-bottom)+28px)] ${textColor}`}>
              {s.review ? (
                <div className="mb-[30vh]">
                  <div className="font-serif text-[120px] leading-[0.6] opacity-30">“</div>
                  <p className="font-serif text-[30px] font-medium leading-[1.15]">{s.review.text}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="tracking-widest text-[#b48a4e]">★★★★★</span>
                    <span className="text-sm font-bold">{s.review.name}</span>
                    <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs font-bold">{s.review.size}</span>
                  </div>
                </div>
              ) : s.sizeTable ? (
                <div className="mb-6">
                  <h3 className="mb-4 font-serif text-3xl font-semibold">Razmerlar jadvali</h3>
                  <div className="overflow-hidden rounded-2xl bg-white/10 backdrop-blur">
                    <div className="grid grid-cols-3 border-b border-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-wider opacity-70">
                      <span>Razmer</span><span>Ko‘krak, sm</span><span>Son, sm</span>
                    </div>
                    {SIZE_TABLE.map((r) => (
                      <div key={r.size} className="grid grid-cols-3 px-4 py-1.5 text-sm">
                        <span className="font-bold">{r.size}</span><span>{r.bust}</span><span>{r.hip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mb-4">
                  {s.kicker && <div className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#e9cf98]">{s.kicker}</div>}
                  <h3 className="font-serif text-[38px] font-semibold leading-[1.05]">{s.title}</h3>
                  {s.text && <p className="mt-3 text-[15px] leading-relaxed opacity-85">{s.text}</p>}
                </div>
              )}
              {s.cta && (
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation()
                    onCta(s.cta)
                  }}
                  className="relative z-10 mt-2 flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-white py-3.5 text-[16px] font-bold text-[#2b2118]"
                >
                  {s.cta.label} <Icon.arrow size={18} />
                </motion.button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Tap zonalar: chap — oldingi, o'ng — keyingi */}
        <div className="absolute inset-x-0 top-24 bottom-40 flex">
          <button className="h-full w-1/3" onClick={prev} aria-label="Oldingi" />
          <button className="h-full w-2/3" onClick={next} aria-label="Keyingi" />
        </div>

        {/* Progress va sarlavha */}
        <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/35 to-transparent px-3 pb-6 pt-safe">
          <div className="flex gap-1">
            {story.slides.map((_, i) => (
              <div key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
                <div className="h-full bg-white" style={{ width: `${i < slide ? 100 : i === slide ? progress * 100 : 0}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-white">
            <span className="h-8 w-8 overflow-hidden rounded-full border border-white/60">
              {story.cover.img ? (
                <img src={story.cover.img} alt="" className="h-full w-full object-cover object-top" />
              ) : (
                <ProductArt kind={story.cover.kind} variant={story.cover.variant} color={story.cover.color} hijab={story.cover.hijab} className="h-[180%] w-full -translate-y-[8%]" />
              )}
            </span>
            <span className="text-sm font-bold">{story.title}</span>
            <span className="text-xs opacity-70">Loramis</span>
            <button onClick={onClose} className="ml-auto grid h-9 w-9 place-items-center" aria-label="Yopish">
              <Icon.close />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
