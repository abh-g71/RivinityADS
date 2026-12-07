import { useState } from 'react'
import { FiFileText, FiTag } from 'react-icons/fi'
import { formatPrice, getPathLabels, promotions } from '../../data/postAd'
import type { StepProps } from './types'

const tabs = [
  { id: 'cart', label: 'My Cart' },
  { id: 'delivery', label: 'Delivery and Invoice' },
  { id: 'payment', label: 'Payment' },
]

export function Step5Summary({ data }: StepProps) {
  const [tab, setTab] = useState('cart')
  const promo = promotions.find((p) => p.id === data.promotionId)
  const total = promo ? formatPrice(promo.price) : 'Free'
  const category = getPathLabels(data.path).join(' › ') || '—'

  return (
    <div>
      <h2 className="text-base font-semibold">Summary</h2>

      <div className="mt-4 inline-flex max-w-full flex-wrap gap-1 overflow-x-auto rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] p-0.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`h-11 whitespace-nowrap rounded-lg px-5 text-sm font-semibold transition-colors ${
              tab === t.id ? 'bg-[var(--ra-cta,#000000)] text-[var(--ra-on-ink)] shadow-sm' : 'text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {tab === 'cart' ? (
            <div className="overflow-x-auto rounded-xl border border-black/12">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead className="bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Promotion</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Qty</th>
                    <th className="px-4 py-3 font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {promo ? (
                    <tr className="border-t border-black/12">
                      <td className="px-4 py-3 font-medium">{promo.title}</td>
                      <td className="px-4 py-3 text-success-600">{formatPrice(promo.price)}</td>
                      <td className="px-4 py-3">1</td>
                      <td className="px-4 py-3 font-semibold text-success-600">{formatPrice(promo.price)}</td>
                    </tr>
                  ) : (
                    <tr className="border-t border-black/12">
                      <td colSpan={4} className="px-4 py-6 text-center text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
                        No promotion selected. Your ad will be posted for free.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-black/12 p-4 text-center text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
              This section will be connected to the real invoice and payment flow.
            </p>
          )}
        </div>

        <aside className="h-fit rounded-xl border border-black/12 bg-[var(--ra-soft,rgba(0,0,0,0.03))]/60 p-3.5">
          <h3 className="text-sm font-semibold">Order summary</h3>

          <div className="mt-4 flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink,#000000)]">
              <FiFileText aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{data.title.trim() || 'Untitled ad'}</p>
              <p className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{category}</p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink,#000000)]">
              <FiTag aria-hidden />
            </span>
            <p className="text-sm">{promo ? promo.title : 'No promotion'}</p>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-black/12 pt-3">
            <span className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Total</span>
            <span className="text-xl font-bold text-[var(--ra-ink,#000000)]">{total}</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
