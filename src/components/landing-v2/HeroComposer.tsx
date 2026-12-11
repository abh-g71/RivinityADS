'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'

const CARDS = [
  { id: 1, src: '/hero/1.jpg', alt: 'Laptop showing an analytics dashboard' },
  { id: 2, src: '/hero/2.jpg', alt: 'Desktop computer displaying digital marketing content' },
  { id: 3, src: '/hero/3.jpg', alt: 'Phone showing an audience reach chart' },
] as const

const ROTATION_MS = 3500
const STACK_OFFSET = 34
const EXIT_MS = 430
const IMAGE_SIZES = '(max-width: 639px) calc(100vw - 100px), (max-width: 707px) calc(100vw - 116px), (max-width: 1023px) 592px, (max-width: 1279px) 42vw, 592px'

export function HeroComposer() {
  const reduceMotion = useReducedMotion() ?? false
  const [order, setOrder] = useState([1, 2, 3])
  const [exitingId, setExitingId] = useState<number | null>(null)
  const [hovered, setHovered] = useState(false)
  const orderRef = useRef(order)
  const exitTimerRef = useRef<number | null>(null)

  const advance = useCallback(() => {
    if (reduceMotion) {
      setOrder((current) => {
        const next = [...current.slice(1), current[0]]
        return next
      })
      return
    }

    if (exitTimerRef.current !== null) return
    setExitingId(orderRef.current[0])
    exitTimerRef.current = window.setTimeout(() => {
      setOrder((current) => {
        const next = [...current.slice(1), current[0]]
        return next
      })
      setExitingId(null)
      exitTimerRef.current = null
    }, EXIT_MS)
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion || hovered) return
    const timer = window.setInterval(advance, ROTATION_MS)
    return () => window.clearInterval(timer)
  }, [advance, hovered, reduceMotion])

  useEffect(() => {
    orderRef.current = order
  }, [order])

  useEffect(() => () => {
    if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current)
  }, [])

  return (
    <div
      className="landing-load-photos relative mx-auto mt-8 w-full max-w-[660px] overflow-x-clip pt-12 pl-12 sm:mt-8 sm:pt-12 sm:pl-12 lg:mt-5 lg:max-w-[min(660px,max(360px,calc((100svh-395px)*4/3)))]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[4/3] w-full" aria-label="Featured campaign images">
        {order.map((id, index) => {
          const card = CARDS.find((item) => item.id === id)!
          const isFront = index === 0
          const isExiting = exitingId === id
          const offset = index * STACK_OFFSET
          const shadow = isFront || isExiting
            ? 'shadow-[0_2px_6px_rgba(0,0,0,0.22),0_18px_38px_rgba(0,0,0,0.14)]'
            : 'shadow-[0_1px_4px_rgba(0,0,0,0.16),0_12px_28px_rgba(0,0,0,0.08)]'
          const cardClass = `absolute inset-0 overflow-hidden rounded-[10px] border-[6px] border-white bg-white ${shadow}`
          const animate = isExiting
            ? { x: '105%', y: -18, rotate: 2, scale: 1.015, opacity: 1 }
            : { x: -offset, y: -offset, rotate: isFront ? 0 : index === 1 ? -1.5 : 3, scale: 1, opacity: isFront ? 1 : index === 1 ? 0.86 : 0.72 }

          return (
            <motion.div
              key={card.id}
              initial={false}
              animate={animate}
              transition={reduceMotion
                ? { duration: 0 }
                : isExiting
                  ? { duration: EXIT_MS / 1000, ease: [0.32, 0.72, 0, 1] }
                  : { type: 'spring', stiffness: 180, damping: 24, mass: 0.9 }}
              style={{ zIndex: isExiting ? 4 : CARDS.length - index }}
              className={cardClass}
            >
              {isFront ? (
                <button
                  type="button"
                  onClick={advance}
                  aria-label={`Show next photo. Current photo: ${card.alt}`}
                  className="absolute inset-[6px] size-[calc(100%-12px)] cursor-pointer overflow-hidden rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black"
                >
                  <Image src={card.src} alt={card.alt} fill priority quality={90} sizes={IMAGE_SIZES} className="object-cover object-center" />
                </button>
              ) : (
                <div className="absolute inset-[6px] overflow-hidden rounded-[4px]">
                  <Image src={card.src} alt="" fill quality={90} sizes={IMAGE_SIZES} className="object-cover object-center" />
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
