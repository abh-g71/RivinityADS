'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { PLATFORM_FEE_LABEL } from '@/data/landing'

const questions = [
  {
    question: 'How does the ₹0.00 platform fee work?',
    answer: `${PLATFORM_FEE_LABEL} is the platform charge shown for campaigns. Card, wallet, or payment-provider charges may apply separately.`,
  },
  {
    question: 'Can I target audiences outside India?',
    answer:
      'Yes. Choose available countries, regions, or cities when setting up a campaign. Inventory and targeting options depend on the selected market.',
  },
  {
    question: 'How long does creative approval take?',
    answer:
      'Creative reviews are targeted for approval in under 15 minutes. Actual review times may vary.', // TODO: verify approval-time target.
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
      aria-labelledby="faq-title"
      className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <h2
        id="faq-title"
        className="text-3xl font-semibold text-[var(--ra-ink)] sm:text-4xl"
      >
        Questions, answered.
      </h2>

      <div className="mt-7 divide-y divide-black/10 border-y border-black/10">
        {questions.map((item, index) => {
          const expanded = openIndex === index
          const buttonId = `landing-faq-trigger-${index}`
          const panelId = `landing-faq-panel-${index}`

          return (
            <div key={item.question}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(expanded ? null : index)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[var(--ra-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ra-violet)]"
                >
                  {item.question}
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform motion-reduce:transition-none ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!expanded}
                inert={!expanded}
                className="grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none"
                style={{ gridTemplateRows: expanded ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p className="max-w-3xl pb-5 pr-8 text-sm leading-6 text-[var(--ra-ink-secondary)]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
