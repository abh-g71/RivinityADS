'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Check, Pause, Play } from 'lucide-react'

type Decision = 'pending' | 'approved' | 'rejected'
type Review = { decision: Decision; note: string }
type Who = 'campaign' | 'site'

const PENDING: Review = { decision: 'pending', note: '' }

// The same two checks the real campaign wizard runs (HTTPS, headline <= 40).
const CAMPAIGN_CHECKS = ['HTTPS landing page', 'Headline 31/40 characters']
const SITE_CHECKS = ['Ownership tag found']

const ADVERTISER_STEPS = [
  { title: 'Build a campaign', body: 'By hand, with the AI assistant, or in advanced mode.' },
  { title: 'Add funds', body: 'Pay by UPI, card or wallet.' },
  { title: 'Submit for review', body: 'Rivinity checks it before it can run.' },
]

const PUBLISHER_STEPS = [
  { title: 'Add your website', body: 'Verify that you own it.' },
  { title: 'Create a placement', body: 'Pick a format and copy the ad tag.' },
  { title: 'Get paid', body: 'Payouts by UPI or bank transfer.' },
]

/* -------------------------------------------------------------------------- */

function Badge({ decision, pendingLabel }: { decision: Decision; pendingLabel: string }) {
  const styles = {
    pending: 'bg-amber-100 text-amber-800',
    approved: 'bg-emerald-100 text-emerald-800',
    rejected: 'bg-red-100 text-red-700',
  }[decision]
  const label = decision === 'pending' ? pendingLabel : decision === 'approved' ? 'Approved' : 'Rejected'
  return (
    <motion.span
      key={decision}
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles}`}
    >
      {label}
    </motion.span>
  )
}

function SidePanel({
  eyebrow,
  title,
  steps,
  children,
}: {
  eyebrow: string
  title: string
  steps: ReadonlyArray<{ title: string; body: string }>
  children: ReactNode
}) {
  return (
    <div className="flex flex-col rounded-3xl border border-black/10 bg-white p-4 sm:p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ra-ink-secondary)]">{eyebrow}</p>
      <h3 className="mt-1 text-xl font-semibold text-[var(--ra-ink)]">{title}</h3>
      <ol className="mt-4 space-y-3">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span className="mt-0.5 text-xs font-semibold tabular-nums text-[var(--ra-violet)]">0{i + 1}</span>
            <span>
              <span className="block text-sm font-semibold text-[var(--ra-ink)]">{step.title}</span>
              <span className="block text-xs leading-5 text-[var(--ra-ink-secondary)]">{step.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-auto border-t border-black/5 pt-4">{children}</div>
    </div>
  )
}

function Flow({ active, reduce }: { active: boolean; reduce: boolean }) {
  return (
    <div aria-hidden="true" className="relative hidden w-10 items-center lg:flex">
      <div className={`h-px w-full transition-colors duration-500 ${active ? 'bg-[var(--ra-violet)]' : 'bg-slate-300'}`} />
      {active && !reduce && (
        <motion.span
          animate={{ left: ['0%', '100%'] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--ra-violet)]"
        />
      )}
    </div>
  )
}

function QueueItem({
  kind,
  title,
  checks,
  review,
  rejecting,
  draft,
  onDraft,
  onApprove,
  onStartReject,
  onSend,
  onCancel,
  onUndo,
}: {
  kind: string
  title: string
  checks: string[]
  review: Review
  rejecting: boolean
  draft: string
  onDraft: (value: string) => void
  onApprove: () => void
  onStartReject: () => void
  onSend: () => void
  onCancel: () => void
  onUndo: () => void
}) {
  const decided = review.decision !== 'pending'
  return (
    <li className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/45">{kind}</p>
          <p className="text-sm font-semibold">{title}</p>
        </div>
        {decided && (
          <button
            type="button"
            onClick={onUndo}
            className="text-[11px] text-white/50 underline-offset-2 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-mint)]"
          >
            Undo
          </button>
        )}
      </div>

      <ul className="mt-2 space-y-1">
        {checks.map((check) => (
          <li key={check} className="flex items-center gap-1.5 text-xs text-white/70">
            <Check size={12} strokeWidth={3} aria-hidden="true" className="text-[var(--ra-mint)]" />
            {check}
          </li>
        ))}
      </ul>

      {review.decision === 'pending' && !rejecting && (
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={onApprove}
            className="rounded-full bg-[var(--ra-mint)] px-4 py-1.5 text-xs font-bold text-slate-900 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Approve
          </button>
          <button
            type="button"
            onClick={onStartReject}
            className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Reject
          </button>
        </div>
      )}

      {review.decision === 'pending' && rejecting && (
        <div className="mt-3">
          <label className="text-[11px] text-white/60">
            Reason for rejection (required)
            <input
              autoFocus
              value={draft}
              onChange={(event) => onDraft(event.target.value)}
              placeholder="e.g. Landing page doesn’t match the ad"
              className="mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs text-white placeholder:text-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-mint)]"
            />
          </label>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              disabled={draft.trim().length === 0}
              onClick={onSend}
              className="rounded-full bg-red-400 px-4 py-1.5 text-xs font-bold text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Send back
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="rounded-full px-3 py-1.5 text-xs text-white/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {decided && (
        <p className={`mt-3 text-xs font-semibold ${review.decision === 'approved' ? 'text-[var(--ra-mint)]' : 'text-red-300'}`}>
          {review.decision === 'approved' ? 'Approved' : `Rejected: ${review.note}`}
        </p>
      )}
    </li>
  )
}

/* -------------------------------------------------------------------------- */

export function ExchangeArchitecture() {
  const reduce = useReducedMotion() ?? false
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const [campaign, setCampaign] = useState<Review>(PENDING)
  const [site, setSite] = useState<Review>(PENDING)
  const [rejecting, setRejecting] = useState<Who | null>(null)
  const [draft, setDraft] = useState('')
  const [auto, setAuto] = useState(true)

  const running = auto && !reduce && inView

  // The demo plays by itself until the visitor takes over.
  useEffect(() => {
    if (!running) return
    let delay = 1900
    let action: () => void
    if (campaign.decision === 'pending') {
      action = () => setCampaign({ decision: 'approved', note: '' })
    } else if (site.decision === 'pending') {
      action = () => setSite({ decision: 'approved', note: '' })
    } else {
      delay = 4200
      action = () => {
        setCampaign(PENDING)
        setSite(PENDING)
      }
    }
    const timer = setTimeout(action, delay)
    return () => clearTimeout(timer)
  }, [running, campaign, site])

  function decide(who: Who, decision: Decision, note = '') {
    setAuto(false)
    const value: Review = { decision, note }
    if (who === 'campaign') setCampaign(value)
    else setSite(value)
    setRejecting(null)
    setDraft('')
  }

  function toggleAuto() {
    if (auto) {
      setAuto(false)
    } else {
      setCampaign(PENDING)
      setSite(PENDING)
      setRejecting(null)
      setDraft('')
      setAuto(true)
    }
  }

  const live = campaign.decision === 'approved' && site.decision === 'approved'
  const anyRejected = campaign.decision === 'rejected' || site.decision === 'rejected'

  let outcome = 'Two items are waiting for review.'
  if (live) outcome = 'Spring promo is live on Fieldnotes Weekly. Payouts go straight to the publisher.'
  else if (anyRejected) outcome = 'Sent back with your note. Nothing goes live until it is fixed.'
  else if (campaign.decision === 'approved') outcome = 'Campaign approved. Waiting on the website.'
  else if (site.decision === 'approved') outcome = 'Website approved. Waiting on the campaign.'

  return (
    <section ref={ref} aria-labelledby="exchange-title" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="max-w-2xl">
        <h2 id="exchange-title" className="text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold leading-tight text-[var(--ra-ink)]">
          Organised like an exchange, not a black box.
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--ra-ink-secondary)] sm:text-base">
          Advertisers publish ads. Publishers list their sites. Rivinity reviews both sides and moves the money.
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto_1.25fr_auto_1fr] lg:gap-0">
        <SidePanel eyebrow="Advertisers" title="Publish your ads" steps={ADVERTISER_STEPS}>
          <p className="text-[11px] text-[var(--ra-ink-secondary)]">Your campaign</p>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[var(--ra-ink)]">Spring promo</span>
            <Badge decision={campaign.decision} pendingLabel="In review" />
          </div>
          <p className="mt-1 min-h-8 text-xs leading-4 text-[var(--ra-ink-secondary)]">
            {campaign.decision === 'rejected'
              ? `Note from Rivinity: ${campaign.note}`
              : live
                ? 'Funded and running.'
                : 'Waiting for Rivinity to review it.'}
          </p>
        </SidePanel>

        <Flow active={campaign.decision !== 'rejected'} reduce={reduce} />

        {/* Rivinity */}
        <div className="flex flex-col rounded-3xl bg-[var(--ra-dark)] p-4 text-white sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ra-mint)]">Rivinity · admin</p>
              <h3 className="mt-1 text-xl font-semibold">Review desk</h3>
            </div>
            {!reduce && (
              <button
                type="button"
                onClick={toggleAuto}
                aria-label={auto ? 'Pause the demo' : 'Play the demo'}
                className="grid size-8 place-items-center rounded-full border border-white/20 text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-mint)]"
              >
                {auto ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
              </button>
            )}
          </div>

          <ul className="mt-4 space-y-3">
            <QueueItem
              kind="Campaign"
              title="Spring promo · Native 1.91:1"
              checks={CAMPAIGN_CHECKS}
              review={campaign}
              rejecting={rejecting === 'campaign'}
              draft={draft}
              onDraft={setDraft}
              onApprove={() => decide('campaign', 'approved')}
              onStartReject={() => {
                setAuto(false)
                setRejecting('campaign')
                setDraft('')
              }}
              onSend={() => decide('campaign', 'rejected', draft.trim())}
              onCancel={() => setRejecting(null)}
              onUndo={() => decide('campaign', 'pending')}
            />
            <QueueItem
              kind="Website"
              title="fieldnotes.example"
              checks={SITE_CHECKS}
              review={site}
              rejecting={rejecting === 'site'}
              draft={draft}
              onDraft={setDraft}
              onApprove={() => decide('site', 'approved')}
              onStartReject={() => {
                setAuto(false)
                setRejecting('site')
                setDraft('')
              }}
              onSend={() => decide('site', 'rejected', draft.trim())}
              onCancel={() => setRejecting(null)}
              onUndo={() => decide('site', 'pending')}
            />
          </ul>

          <p
            aria-live={running ? 'off' : 'polite'}
            className={`mt-auto pt-4 text-sm font-semibold ${live ? 'text-[var(--ra-mint)]' : anyRejected ? 'text-red-300' : 'text-white/70'}`}
          >
            {outcome}
          </p>
        </div>

        <Flow active={live} reduce={reduce} />

        <SidePanel eyebrow="Publishers" title="Earn from your sites" steps={PUBLISHER_STEPS}>
          <p className="text-[11px] text-[var(--ra-ink-secondary)]">Your website</p>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className="truncate text-sm font-semibold text-[var(--ra-ink)]">fieldnotes.example</span>
            <Badge decision={site.decision} pendingLabel="Pending" />
          </div>
          <p className="mt-1 min-h-8 text-xs leading-4 text-[var(--ra-ink-secondary)]">
            {site.decision === 'rejected'
              ? `Note from Rivinity: ${site.note}`
              : live
                ? 'Ads can run here. Earnings are paid out directly.'
                : 'Waiting for Rivinity to approve it.'}
          </p>
        </SidePanel>
      </div>

      <p className="mt-3 text-[11px] text-[var(--ra-ink-secondary)]">
        Sample data. Try it: approve or reject, and a rejection needs a note, as in the admin console.
      </p>
    </section>
  )
}