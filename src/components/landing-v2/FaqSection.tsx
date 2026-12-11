'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'

const questions = [
  {
    question: 'Can I target audiences outside India?',
    answer:
      'Yes. Choose available countries, regions, or cities when setting up a campaign. Inventory and targeting options depend on the selected market.',
  },
  {
    question: 'How long does creative approval take?',
    answer:
      'Every creative is reviewed before it goes live.',
  },
  {
    question: 'How do publishers add the ad tag?',
    answer:
      'Copy the async <script> tag, add your placement ID, and place it in the page markup where the ad should appear. Test the placement before serving live traffic.',
  },
] as const

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      data-landing-scroll-reveal
      className="scroll-mt-[104px] bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-10"
    >
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-9 text-center sm:mb-12 lg:mb-6">
          <h2 id="faq-title" className="text-[var(--landing-heading)]">FAQ</h2>
        </header>

        <div className="grid gap-3">
          {questions.map((item, index) => {
            const expanded = openIndex === index
            const buttonId = `landing-faq-trigger-${index}`
            const panelId = `landing-faq-panel-${index}`

            return (
              <article key={item.question} className="landing-faq-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_20px_rgba(15,23,42,0.035)]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(expanded ? null : index)}
                    className={`flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--landing-primary)] sm:px-6 ${
                      expanded ? 'text-[var(--landing-heading)]' : 'text-slate-700'
                    }`}
                  >
                    {item.question}
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border transition-colors ${
                        expanded
                          ? 'border-[var(--landing-primary)] bg-[var(--landing-primary)] text-white'
                          : 'border-slate-200 bg-white text-slate-500'
                      }`}
                    >
                      {expanded ? (
                        <Minus size={14} aria-hidden="true" />
                      ) : (
                        <Plus size={14} aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!expanded}
                  inert={!expanded}
                  className="grid transition-[grid-template-rows] duration-[350ms] ease-in-out motion-reduce:transition-none"
                  style={{ gridTemplateRows: expanded ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl px-5 pb-5 text-sm leading-6 text-[var(--landing-body)] sm:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
