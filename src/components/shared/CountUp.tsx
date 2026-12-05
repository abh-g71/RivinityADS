'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

type ParsedValue = {
  prefix: string
  suffix: string
  sign: string
  target: number
  scale: number
  decimals: number
  grouped: boolean
}

function parseValue(value: string): ParsedValue | null {
  const match = /[+-]?\d[\d,]*(?:\.\d+)?(?:\s?(?:k|m|l|cr))?/i.exec(value)
  if (!match) return null

  const token = match[0]
  const numberMatch = /^([+-]?)([\d,]+(?:\.\d+)?)(?:\s?(k|m|l|cr))?$/i.exec(token)
  if (!numberMatch) return null

  const [, sign, numberText, unit = ''] = numberMatch
  const decimals = numberText.split('.')[1]?.length ?? 0
  const scale = unit.toLowerCase() === 'k' ? 1_000
    : unit.toLowerCase() === 'l' ? 100_000
      : unit.toLowerCase() === 'm' ? 1_000_000
        : unit.toLowerCase() === 'cr' ? 10_000_000
          : 1
  const target = Number(numberText.replace(/,/g, '')) * scale
  if (!Number.isFinite(target)) return null

  const start = match.index ?? 0
  return {
    prefix: value.slice(0, start),
    suffix: value.slice(start + token.length),
    sign: sign ?? '',
    target,
    scale,
    decimals,
    grouped: numberText.includes(','),
  }
}

function formatValue(value: string, parsed: ParsedValue, progress: number) {
  if (progress >= 1) return value
  const amount = (parsed.target * progress) / parsed.scale
  const formatted = new Intl.NumberFormat('en-IN', {
    useGrouping: parsed.grouped,
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
  }).format(amount)
  const unit = value.match(/[+-]?\d[\d,]*(?:\.\d+)?(\s?(?:k|m|l|cr))?/i)?.[1] ?? ''
  return `${parsed.prefix}${parsed.sign}${formatted}${unit}${parsed.suffix}`
}

function useAnimatedText(value: string, animate: boolean, delayMs: number, duration: number) {
  const parsed = useMemo(() => parseValue(value), [value])
  const [displayValue, setDisplayValue] = useState(value)
  const [started, setStarted] = useState(false)
  const initialValue = useRef(value)
  const startedRef = useRef(false)
  const frameRef = useRef<number | null>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (!animate || !parsed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    startedRef.current = true
    const animateFromZero = () => {
      setStarted(true)
      const startTime = performance.now()
      const update = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - (1 - progress) ** 3
        setDisplayValue(formatValue(initialValue.current, parsed, eased))
        if (progress < 1) frameRef.current = window.requestAnimationFrame(update)
        else {
          if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current)
          frameRef.current = null
          setDisplayValue(initialValue.current)
        }
      }
      frameRef.current = window.requestAnimationFrame(update)
    }

    timerRef.current = window.setTimeout(animateFromZero, delayMs)
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current)
    }
  }, [animate, delayMs, duration, parsed])

  useEffect(() => {
    if (startedRef.current && value !== initialValue.current) {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current)
      frameRef.current = window.requestAnimationFrame(() => setDisplayValue(value))
    }
  }, [value])

  return { text: started ? displayValue : value, canAnimate: Boolean(animate && parsed) }
}

export function CountUp({ value, animate = true, delayMs = 0, duration = 1200 }: {
  value: string
  animate?: boolean
  delayMs?: number
  duration?: number
}) {
  const { text, canAnimate } = useAnimatedText(value, animate, delayMs, duration)
  if (!canAnimate) return <>{value}</>

  return (
    <span className="inline-grid max-w-full align-baseline text-current tabular-nums">
      <span className="invisible col-start-1 row-start-1 whitespace-nowrap" aria-hidden="true">{value}</span>
      <span className="col-start-1 row-start-1 whitespace-nowrap" aria-live="off">{text}</span>
    </span>
  )
}
