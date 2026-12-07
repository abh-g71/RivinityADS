import { CheckCircle2 } from 'lucide-react'
import { getPathLabels } from '../../data/postAd'
import type { StepProps } from './types'

export function Step3Preview({ data }: StepProps) {
  const currency = data.currency === 'usd' ? '$' : '₹'
  const category = getPathLabels(data.path).join(' · ') || 'Choose a category'
  return (
    <section aria-labelledby="post-ad-preview-title" className="space-y-3">
      <div><h2 id="post-ad-preview-title" className="text-base font-semibold">Preview</h2><p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Your listing preview updates as you edit.</p></div>
      <div className="grid gap-2 rounded-lg border border-black/12 p-3 text-sm sm:grid-cols-2">
        <div><p className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Title</p><p className="mt-0.5 truncate font-medium">{data.title.trim() || 'Untitled ad'}</p></div>
        <div><p className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Price</p><p className="mt-0.5 font-medium">{data.price ? `${currency}${Number(data.price).toLocaleString(data.currency === 'usd' ? 'en-US' : 'en-IN')}` : 'Not set'}</p></div>
        <div className="sm:col-span-2"><p className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Category</p><p className="mt-0.5 truncate font-medium">{category}</p></div>
        <div className="sm:col-span-2"><p className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Description</p><p className="mt-0.5 line-clamp-2">{data.description.trim() || 'No description added.'}</p></div>
      </div>
      <p className="flex items-center gap-2 text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]"><CheckCircle2 className="h-4 w-4" aria-hidden="true" />Continue when the details look right.</p>
    </section>
  )
}
