'use client'
import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Stepper } from '../../components/wizard/Stepper'
import { getPathLabels, isCategoryComplete } from '../../data/postAd'
import { Step1Category } from './Step1Category'
import { Step2Details } from './Step2Details'
import { Step3Preview } from './Step3Preview'
import { Step4Promotion } from './Step4Promotion'
import { Step5Summary } from './Step5Summary'
import type { PostAdData } from './types'
   import { SuccessScreen } from './SuccessScreen'

const stepLabels = ['Category', 'Listing details', 'Preview', 'Promotion', 'Summary']
const DRAFT_KEY = 'post-ad-draft'

const initialData: PostAdData = {
  path: [],
  title: '',
  price: '',
  currency: 'inr',
  description: '',
  terms: false,
  promotionId: null,
  skipPromo: false,
}

export function PostAdWizard() {
  const [step, setStep] = useState(0)
  const [finished, setFinished] = useState(false)
  const [data, setData] = useState<PostAdData>(initialData)
  const [loaded, setLoaded] = useState(false)

  // Load saved draft once, after the page opens
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(DRAFT_KEY)
        if (raw) {
          const saved = JSON.parse(raw)
          setData({ ...initialData, ...saved.data })
          setStep(typeof saved.step === 'number' ? saved.step : 0)
        }
      } catch {
        // Keep the initial draft when saved data is unavailable or invalid.
      }
      setLoaded(true)
    })
  }, [])

  // Save draft on every change
  useEffect(() => {
    if (!loaded || finished) return
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ data, step }))
    } catch {}
  }, [data, step, loaded, finished])

  const update = (patch: Partial<PostAdData>) => setData((prev) => ({ ...prev, ...patch }))

  const canContinue = [
    isCategoryComplete(data.path),
    data.title.trim() !== '' && data.price.trim() !== '' && data.terms,
    true,
    data.promotionId !== null || data.skipPromo,
    true,
  ][step]

  const finish = () => {
    localStorage.removeItem(DRAFT_KEY)
    setFinished(true)
  }

  const restart = () => {
    localStorage.removeItem(DRAFT_KEY)
    setData(initialData)
    setStep(0)
    setFinished(false)
  }

  const stepProps = { data, update }
  const isLast = step === stepLabels.length - 1

  return (
    <div className="mx-auto -my-3 h-[calc(100svh-68px)] min-h-0 w-full max-w-6xl py-2 lg:-my-4">
      <Card className="flex h-full min-h-0 flex-col overflow-hidden p-3">
        {finished ? (
             <SuccessScreen data={data} onRestart={restart} />
        ) : (
          <>
            <div className="flex shrink-0 items-center justify-between gap-3">
              <div><p className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Home <span aria-hidden>›</span> Post Ad</p><h1 className="text-xl font-semibold tracking-tight text-[var(--ra-ink,#000000)]">Post Ad</h1></div>
              <p className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Step {step + 1} of {stepLabels.length}</p>
            </div>

            <div className="mt-2 shrink-0">
              <Stepper steps={stepLabels} current={step} />
            </div>

            <div className="mt-2 grid min-h-0 flex-1 gap-3 overflow-hidden rounded-lg border border-black/12 p-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(250px,0.8fr)]">
              <div className="min-h-0 min-w-0 overflow-hidden">
                {step === 0 && <Step1Category {...stepProps} />}
                {step === 1 && <Step2Details {...stepProps} />}
                {step === 2 && <Step3Preview {...stepProps} />}
                {step === 3 && <Step4Promotion {...stepProps} />}
                {step === 4 && <Step5Summary {...stepProps} />}
              </div>
              <aside aria-label="Live listing preview" className="hidden min-h-0 rounded-lg border border-black/12 bg-white p-3 lg:block">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Live preview</p>
                <div className="mt-2 flex aspect-[2/1] items-center justify-center rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Listing photo</div>
                <p className="mt-3 text-lg font-bold text-[var(--ra-ink,#000000)]">{data.price ? `${data.currency === 'usd' ? '$' : '₹'}${data.price}` : 'Price not set'}</p>
                <h2 className="mt-1 line-clamp-2 font-semibold text-[var(--ra-ink,#000000)]">{data.title.trim() || 'Your listing title'}</h2>
                <p className="mt-1 truncate text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{getPathLabels(data.path).join(' · ') || 'Choose a category'}</p>
                <p className="mt-2 line-clamp-3 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{data.description.trim() || 'Add a short description to complete your listing.'}</p>
              </aside>
            </div>

            <div className="mt-2 flex shrink-0 justify-between gap-3">
              <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>
                Back
              </Button>
              <Button
                disabled={!canContinue}
                onClick={() => (isLast ? finish() : setStep(step + 1))}
              >
                {isLast ? 'Finish' : 'Continue'}
              </Button>
            </div>
          </>
        )}
      </Card>
    </div>
  )
}
