'use client'
import { useState } from 'react'
import { CheckCircle2, Image as ImageIcon, MapPin, Phone, User } from 'lucide-react'
import { getPathLabels } from '../../data/postAd'
import type { StepProps } from './types'

const tones = ['bg-[var(--ra-soft,rgba(0,0,0,0.03))]', 'bg-border', 'bg-[var(--ra-soft,rgba(0,0,0,0.03))]', 'bg-border']

export function Step3Preview({ data }: StepProps) {
  const [active, setActive] = useState(0)

  const symbol = data.currency === 'usd' ? '$' : '₹'
  const priceNum = Number(data.price)
  const price = priceNum > 0 ? `${symbol}${priceNum.toLocaleString(data.currency === 'usd' ? 'en-US' : 'en-IN')}` : '—'
  const labels = getPathLabels(data.path)
  const category = labels.length ? labels.join(' › ') : '—'

  const specs = [
    ['Category', category],
    ['Price', price],
    ['Currency', data.currency.toUpperCase()],
    ['Condition', 'Used – good'],
    ['Posted', 'Just now'],
  ]

  return (
    <div>
      <h2 className="text-base font-semibold">Preview</h2>
      <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
        Check your ad. Click Continue if everything looks right, or Back to edit.
      </p>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className={`flex aspect-video max-h-56 items-center justify-center rounded-lg ${tones[active]}`}>
            <ImageIcon className="h-8 w-8 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]" aria-hidden="true" />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {tones.map((tone, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Photo ${i + 1}`}
                className={`aspect-video rounded-lg ${tone} ring-offset-2 ${
                  active === i ? 'ring-2 ring-[var(--ra-ink,#000000)]' : 'opacity-70 hover:opacity-100'
                }`}
              />
            ))}
          </div>

          <h3 className="mt-5 text-xl font-semibold">{data.title.trim() || 'Untitled ad'}</h3>
          <p className="mt-2 whitespace-pre-line text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
            {data.description.trim() || 'No description added.'}
          </p>

          <table className="mt-3 w-full overflow-hidden rounded-lg border border-black/12 text-sm">
            <tbody>
              {specs.map(([label, value]) => (
                <tr key={label} className="border-b border-black/12 last:border-0">
                  <th scope="row" className="w-1/3 bg-[var(--ra-soft,rgba(0,0,0,0.03))] px-4 py-2.5 text-left font-medium text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
                    {label}
                  </th>
                  <td className="px-4 py-2.5">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="h-fit rounded-lg border border-black/12 p-3.5">
          <p className="text-2xl font-bold text-[var(--ra-ink,#000000)]">{price}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
            <MapPin className="h-4 w-4" aria-hidden="true" /> Your city
          </p>

          <div className="mt-3 flex items-center gap-3 border-t border-black/12 pt-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
              <User className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium">Seller name</p>
              <p className="flex items-center gap-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
                <CheckCircle2 className="h-4 w-4 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]" aria-hidden="true" /> Verified seller
              </p>
            </div>
          </div>

          <button
            type="button"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ra-cta,#000000)] py-2.5 text-sm font-medium text-[var(--ra-ink,#000000)]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> Show phone number
          </button>
        </aside>
      </div>
    </div>
  )
}
