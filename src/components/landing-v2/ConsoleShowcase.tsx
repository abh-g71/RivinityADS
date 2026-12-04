'use client'

import { useMemo, useRef, useState } from 'react'
import { motion, useScroll } from 'motion/react'
import { Check, Copy } from 'lucide-react'
import { consoleShowcaseContent } from '@/data/landing'
import { ArcGallery } from '@/components/ui/arc-gallery'

const stepImages = [
  '/console-steps/campaign-posting.svg',
  '/console-steps/preflight-ad-tester.svg',
  '/console-steps/admin-approval.svg',
  '/console-steps/live-delivery.svg',
  '/console-steps/publisher-script-studio.svg',
]

export function ConsoleShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const [staticMode, setStaticMode] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const items = useMemo(
    () =>
      consoleShowcaseContent.workflow.map((item, index) => ({
        title: item.title,
        caption: item.description,
        image: stepImages[index],
      })),
    [],
  )

  async function copyEmbed() {
    try {
      await navigator.clipboard.writeText(consoleShowcaseContent.embedSnippet)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <section
      ref={sectionRef}
      id="exchange-tools"
      aria-labelledby="console-showcase-title"
      className={staticMode ? 'bg-black px-4 py-12 sm:px-6 lg:px-8' : 'relative h-[500svh] bg-black'}
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      <div
        className={
          staticMode
            ? 'mx-auto max-w-7xl'
            : 'sticky top-0 flex h-svh flex-col overflow-hidden bg-black px-6 pb-6 pt-[104px] text-white sm:px-10'
        }
      >
        <header
          className={
            staticMode
              ? 'mb-8 max-w-4xl'
              : 'relative z-10 mx-auto w-full max-w-7xl shrink-0'
          }
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
            {consoleShowcaseContent.eyebrow}
          </p>
          <h2
            id="console-showcase-title"
            className="mt-2 line-clamp-2 max-w-[52rem] text-[clamp(1.75rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-white max-sm:text-[clamp(1.125rem,5.5vw,1.75rem)]"
          >
            {consoleShowcaseContent.title}
          </h2>
        </header>

        <div
          className={
            staticMode
              ? 'mx-auto max-w-7xl'
              : 'mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col'
          }
        >
          <ArcGallery
            items={items}
            accent="#FFFFFF"
            ink="rgba(255,255,255,0.7)"
            progress={staticMode ? undefined : scrollYProgress}
            onFallbackChange={setStaticMode}
            onActiveIndexChange={setActiveIndex}
            footerAction={
            <div className="flex flex-col items-start gap-1">
              <button
                type="button"
                onClick={copyEmbed}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-black transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                {copyStatus === 'copied' ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                {copyStatus === 'copied'
                  ? consoleShowcaseContent.embedCopiedLabel
                  : consoleShowcaseContent.embedCopyLabel}
              </button>
              <span aria-live="polite" role="status" className="text-xs text-white/70">
                {copyStatus === 'copied'
                  ? consoleShowcaseContent.embedCopyAnnouncement
                  : copyStatus === 'error'
                    ? consoleShowcaseContent.embedErrorLabel
                    : ''}
              </span>
            </div>
            }
          />
        </div>

        <div
          className={
            staticMode
              ? 'hidden'
              : 'relative z-20 mx-auto mt-3 flex w-full max-w-7xl shrink-0 flex-col items-start gap-2'
          }
        >
          <p className="text-xs font-semibold tabular-nums tracking-[0.16em] text-[var(--ra-green-on-dark)]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </p>
          <div className="h-px w-32 overflow-hidden bg-white/25">
            <motion.div
              className="h-full origin-left bg-[var(--ra-green-on-dark)]"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
