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
  const label = decision === 'pending' ? pendingLabel : decision === 'approved' ? 'Approved' : 'Rejected'
  const styles = decision === 'rejected'
    ? 'rounded-full border border-black bg-white px-2 py-0.5 text-black'
    : decision === 'approved'
      ? 'text-[var(--ra-green-on-dark)]'
      : 'text-white'
  return (
    <motion.span
      key={decision}
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${styles}`}
    >
      {decision === 'rejected' ? (
        <span aria-hidden="true">✕</span>
      ) : (
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${
            decision === 'approved' ? 'bg-[var(--ra-green-on-dark)]' : 'bg-[var(--ra-orange)]'
          }`}
        />
      )}
      <span>{label}</span>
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
    <div className="min-w-0">
      {children}
      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">{eyebrow}</p>
      <h4 className="mt-1 text-lg font-semibold text-white">{title}</h4>
      <ol className="mt-3 space-y-3">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span className="mt-0.5 text-xs font-semibold tabular-nums text-white/60">0{i + 1}</span>
            <span>
              <span className="block text-sm font-semibold text-white">{step.title}</span>
              <span className="block text-xs leading-5 text-white/60">{step.body}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Flow({ active, reduce }: { active: boolean; reduce: boolean }) {
  const transition = reduce ? 'transition-none' : 'transition-transform duration-500'
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="absolute left-[7px] top-2 -bottom-2 w-px bg-white/25 lg:left-1/2 lg:right-[-50%] lg:top-2 lg:bottom-auto lg:h-px lg:w-auto" />
      <span
        className={`absolute left-[7px] top-2 -bottom-2 w-px origin-top bg-[var(--ra-green-on-dark)] ${transition} ${
          active ? 'scale-y-100 lg:scale-x-100' : 'scale-y-0 lg:scale-x-0'
        } lg:left-1/2 lg:right-[-50%] lg:top-2 lg:bottom-auto lg:h-px lg:w-auto lg:origin-left lg:scale-y-100`}
      />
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
    <li className="relative py-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/60">{kind}</p>
          <p className="text-sm font-semibold text-white">{title}</p>
        </div>
        {decided && (
          <button
            type="button"
            onClick={onUndo}
            className="text-[11px] text-white/60 underline-offset-2 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Undo
          </button>
        )}
      </div>

      <ul className="mt-2 space-y-1">
        {checks.map((check) => (
          <li key={check} className="flex items-center gap-1.5 text-xs text-white/60">
            <Check size={12} strokeWidth={3} aria-hidden="true" className="text-[var(--ra-green-on-dark)]" />
            {check}
          </li>
        ))}
      </ul>

      {review.decision === 'pending' && !rejecting && (
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={onApprove}
            className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-black transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Approve
          </button>
          <button
            type="button"
            onClick={onStartReject}
            className="rounded-full border border-white bg-transparent px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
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
              className="mt-1 w-full rounded-none border-0 border-b border-white/60 bg-transparent px-0 py-1.5 text-xs text-white placeholder:text-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            />
          </label>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              disabled={draft.trim().length === 0}
              onClick={onSend}
              className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-black disabled:cursor-not-allowed disabled:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Send back
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="rounded-full border border-white bg-transparent px-3 py-1.5 text-xs text-white hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <p
        className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold ${
          review.decision === 'rejected'
            ? 'rounded-full border border-black bg-white px-2 py-1 text-black'
            : review.decision === 'approved'
              ? 'text-[var(--ra-green-on-dark)]'
              : 'text-white'
        }`}
        aria-live="polite"
      >
        {review.decision === 'rejected' ? (
          <span aria-hidden="true">✕</span>
        ) : (
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full ${
              review.decision === 'pending' ? 'bg-[var(--ra-orange)]' : 'bg-[var(--ra-green-on-dark)]'
            }`}
          />
        )}
        {review.decision === 'pending'
          ? 'Pending'
          : review.decision === 'approved'
            ? 'Approved'
            : `Rejected: ${review.note}`}
      </p>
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
    <section ref={ref} aria-labelledby="exchange-title" className="w-full bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="exchange-title" className="text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold leading-tight text-white">
            Organised like an exchange, not a black box.
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/60 sm:text-base">
            Advertisers publish ads. Publishers list their sites. Rivinity reviews both sides and moves the money.
          </p>
        </div>

        <ol className="mt-10 grid lg:grid-cols-3">
          <li className="relative min-w-0 pb-8 pl-10 lg:pb-0 lg:pl-0 lg:pt-10">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 z-10 size-4 rounded-full border lg:left-1/2 lg:-translate-x-1/2 ${
                campaign.decision === 'approved'
                  ? 'border-[var(--ra-green-on-dark)] bg-[var(--ra-green-on-dark)]'
                  : 'border-white bg-black'
              }`}
            />
            <Flow active={campaign.decision === 'approved'} reduce={reduce} />
            <SidePanel eyebrow="Advertisers" title="Publish your ads" steps={ADVERTISER_STEPS}>
              <p className="text-sm font-semibold text-white">Your campaign</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-base font-semibold text-white">Spring promo</span>
                <Badge decision={campaign.decision} pendingLabel="In review" />
              </div>
              <p className="mt-2 min-h-8 text-xs leading-5 text-white/60">
                {campaign.decision === 'rejected'
                  ? `Note from Rivinity: ${campaign.note}`
                  : live
                    ? 'Funded and running.'
                    : 'Waiting for Rivinity to review it.'}
              </p>
            </SidePanel>
          </li>

          <li aria-label="Admin review" className="relative min-w-0 pb-8 pl-10 lg:pb-0 lg:pl-0 lg:pt-10">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 z-10 size-4 rounded-full border lg:left-1/2 lg:-translate-x-1/2 ${
                campaign.decision === 'approved'
                  ? 'border-[var(--ra-green-on-dark)] bg-[var(--ra-green-on-dark)]'
                  : 'border-white bg-black'
              }`}
            />
            <Flow active={live} reduce={reduce} />
            <div className="min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">Rivinity · admin</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">Admin review</h3>
                  <p className="text-sm text-white/60">Review desk</p>
                </div>
                {!reduce && (
                  <button
                    type="button"
                    onClick={toggleAuto}
                    aria-label={auto ? 'Pause the demo' : 'Play the demo'}
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {auto ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                  </button>
                )}
              </div>

              <ul className="mt-3 divide-y divide-white/25">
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
                className={`mt-3 text-sm font-semibold ${
                  live || campaign.decision === 'approved' || site.decision === 'approved'
                    ? 'text-[var(--ra-green-on-dark)]'
                    : 'text-white'
                }`}
              >
                {live && <span aria-hidden="true" className="mr-1.5 inline-block size-1.5 rounded-full bg-[var(--ra-green-on-dark)]" />}
                {outcome}
              </p>
            </div>
          </li>

          <li className="relative min-w-0 pl-10 lg:pl-0 lg:pt-10">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 z-10 size-4 rounded-full border lg:left-1/2 lg:-translate-x-1/2 ${
                live
                  ? 'border-[var(--ra-green-on-dark)] bg-[var(--ra-green-on-dark)]'
                  : 'border-white bg-black'
              }`}
            />
            <SidePanel eyebrow="Publishers" title="Earn from your sites" steps={PUBLISHER_STEPS}>
              <p className="text-sm font-semibold text-white">Your website</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="truncate text-base font-semibold text-white">fieldnotes.example</span>
                <Badge decision={site.decision} pendingLabel="Pending" />
              </div>
              <p className="mt-2 min-h-8 text-xs leading-5 text-white/60">
                {site.decision === 'rejected'
                  ? `Note from Rivinity: ${site.note}`
                  : live
                    ? 'Ads can run here. Earnings are paid out directly.'
                    : 'Waiting for Rivinity to approve it.'}
              </p>
            </SidePanel>
          </li>
        </ol>

        <p className="mt-4 text-[11px] text-white/60">
          Sample data. Try it: approve or reject, and a rejection needs a note, as in the admin console.
        </p>
      </div>
    </section>
  )
}