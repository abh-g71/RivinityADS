'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react'
import { MapPicker } from '@/features/advertiser/MapPicker'
import { AdPreview } from '@/features/advertiser/AdPreview'
import { campaignDraftStorageKey, campaignTemplates } from '@/features/advertiser/campaignTemplates'
import { useToast } from '@/components/shared/Toast'
import { createEmptyCampaignDraft, createObjectiveDetails, migrateCampaignDraft, type CampaignDraft, type CampaignTargetLocation } from '@/types/campaign'
import { campaignObjectives, getObjectiveReadiness, isCampaignObjective } from '@/features/advertiser/campaignObjectives'
import { ObjectiveAdStep } from '@/features/advertiser/ObjectiveAdStep'
import { mockCountries } from '@/features/advertiser/locationSuggestions'

const interests = ['Shopping', 'Food', 'Travel', 'Technology', 'Events', 'Fashion', 'Health', 'Education', 'Finance', 'Sports']
const audienceEligibilityNote = 'These settings decide who sees your ad. They do not affect where people can register.'
const durations: (number | 'ongoing')[] = [7, 14, 30, 'ongoing']

type ReviewField = 'objective' | 'location' | 'age' | 'gender' | 'interests' | 'budget' | 'duration' | 'headline' | 'text' | 'cta' | 'url'

function audienceSummary(draft: CampaignDraft) {
  const firstPlace = draft.locations[0]?.name
  const places = !firstPlace ? 'No locations selected' : draft.locations.length > 1 ? `${firstPlace} and ${draft.locations.length - 1} more places` : firstPlace
  const placeCountryNames = new Set(draft.locations.filter((item) => item.type === 'country').map((item) => item.name))
  const countries = draft.includedCountries.filter((country) => !placeCountryNames.has(country)).join(', ') || (draft.includedCountries.length ? '' : 'No included countries')
  const interestsText = draft.interests.join(', ') || 'All interests'
  return `Showing your ad to: ${places}${countries ? `, ${countries}` : ''} · Ages ${draft.ageMin}–${draft.ageMax} · ${interestsText}`
}

export function CampaignWizard({ templateId = '', startReview = false }: { templateId?: string; startReview?: boolean }) {
  const router = useRouter()
  const toast = useToast()
  const [draft, setDraft] = useState<CampaignDraft>(createEmptyCampaignDraft)
  const [ready, setReady] = useState(false)
  const [step, setStep] = useState(0)
  const [transitionDirection, setTransitionDirection] = useState(1)
  const [review, setReview] = useState(startReview)
  const [confirming, setConfirming] = useState(false)
  const [pendingObjective, setPendingObjective] = useState<CampaignDraft['objective']>( '')
  const [published, setPublished] = useState(false)
  const [editing, setEditing] = useState<ReviewField | null>(null)
  const [imageError, setImageError] = useState('')
  const [saveMessage, setSaveMessage] = useState('Saving…')
  const currentDraft = useRef<CampaignDraft>(draft)
  const focusedDraft = useRef<CampaignDraft>(draft)
  const imageUploadButton = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        const template = campaignTemplates.find((item) => item.id === templateId)
        const stored = window.localStorage.getItem(campaignDraftStorageKey)
        const value: unknown = stored ? JSON.parse(stored) : null
        const migrated = migrateCampaignDraft(value)
        const savedDraft = { ...migrated, dailyBudget: migrated.dailyBudget || 500 }
        const initial = template ? migrateCampaignDraft({ ...template.draft, locations: undefined }) : savedDraft
        setDraft(initial)
        currentDraft.current = initial
      } catch (error) {
        console.error('Unable to load campaign draft', error)
        toast({ title: 'Could not load the saved draft', description: 'A new draft is ready; check browser storage if this continues.', variant: 'error' })
      } finally {
        setReady(true)
      }
    }, 0)
    return () => window.clearTimeout(timeout)
  }, [templateId, toast])

  useEffect(() => {
    if (!ready || published) return
    const timeout = window.setTimeout(() => {
      try {
        window.localStorage.setItem(campaignDraftStorageKey, JSON.stringify(draft))
        setSaveMessage('Draft saved')
      } catch (error) {
        console.error('Unable to save campaign draft', error)
        setSaveMessage('Could not save')
        toast({ title: 'Draft could not be saved', description: 'Browser storage may be full or unavailable.', variant: 'error' })
      }
    }, 350)
    return () => window.clearTimeout(timeout)
  }, [draft, published, ready, toast])

  useEffect(() => {
    if (!confirming) return
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setConfirming(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [confirming])

  const offerUndo = useCallback((snapshot: CampaignDraft) => {
    toast({
      title: 'Change saved',
      description: 'You can undo this change.',
      action: {
        label: 'Undo',
        onClick: () => {
          currentDraft.current = snapshot
          setDraft(snapshot)
        },
      },
    })
  }, [toast])

  const updateDraft = useCallback((update: (current: CampaignDraft) => CampaignDraft, undoable = false) => {
    const oldDraft = currentDraft.current
    const nextDraft = update(oldDraft)
    currentDraft.current = nextDraft
    setDraft(nextDraft)
    if (undoable) offerUndo(oldDraft)
  }, [offerUndo])

  const beginFieldEdit = () => {
    focusedDraft.current = currentDraft.current
  }

  const finishFieldEdit = () => {
    if (focusedDraft.current !== currentDraft.current) offerUndo(focusedDraft.current)
  }

  const setField = useCallback(<K extends keyof CampaignDraft>(field: K, value: CampaignDraft[K], undoable = false) => {
    updateDraft((current) => ({ ...current, [field]: value }), undoable)
  }, [updateDraft])

  useEffect(() => {
    if (!ready || published) return
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && review && !confirming) {
        setTransitionDirection(-1)
        setReview(false)
        setEditing(null)
      }
      if (event.key === 'Enter' && !event.shiftKey && !review && !confirming) {
        const target = event.target as HTMLElement
        if (target.tagName === 'TEXTAREA' || target.tagName === 'BUTTON' || target.tagName === 'SELECT') return
        if (target.tagName === 'INPUT' && (target as HTMLInputElement).type !== 'range') return
        if (step < 1) {
          setTransitionDirection(1)
          setStep((current) => Math.min(current + 1, 1))
        } else {
          setTransitionDirection(1)
          setReview(true)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [confirming, ready, review, step, published])

  const locationSummary = draft.locations.map((item) => item.label).join(' · ') || 'No locations selected'
  const missingLocation = draft.locations.length === 0
  const readiness = getObjectiveReadiness(draft)
  const canPublish = Boolean(draft.objective) && readiness.filter((item) => !item.warning).every((item) => item.ready)
  const totalBudget = draft.duration === 'ongoing' ? null : draft.dailyBudget * draft.duration
  const reachMultiplier = Math.max(0.25, (Math.max(1, draft.locations.length) * Math.max(1, draft.includedCountries.length)) / ((draft.excludedCountries.length + 1) * (1 + draft.interests.length * 0.08)))

  function chooseGoal(goal: string) {
    if (!isCampaignObjective(goal)) return
    const currentDetails = draft.objectiveDetails
    const defaults = createObjectiveDetails(currentDetails.objective)
    const hasObjectiveData = JSON.stringify(currentDetails) !== JSON.stringify(defaults) || Boolean(draft.url.trim())
    if (draft.objective && draft.objective !== goal && hasObjectiveData) {
      setPendingObjective(goal)
      return
    }
    applyObjective(goal)
  }

  function applyObjective(goal: CampaignDraft['objective']) {
    if (!isCampaignObjective(goal)) return
    const details = createObjectiveDetails(goal)
    updateDraft((current) => ({ ...current, objective: goal, objectiveDetails: details, cta: details.buttonText, url: '' }), true)
    setPendingObjective('')
  }

  function toggleInterest(value: string) {
    const selected = draft.interests
    if (!selected.includes(value) && selected.length >= 8) {
      toast({ title: 'Choose up to 8 interests', description: 'Remove an interest before adding another.' })
      return
    }
    setField('interests', selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value], true)
  }

  function toggleCountry(country: string, side: 'include' | 'exclude') {
    const ownList = side === 'include' ? draft.includedCountries : draft.excludedCountries
    const otherList = side === 'include' ? draft.excludedCountries : draft.includedCountries
    const isSelected = ownList.includes(country)
    const moved = !isSelected && otherList.includes(country)
    updateDraft((current) => {
      const own = side === 'include' ? current.includedCountries : current.excludedCountries
      const other = side === 'include' ? current.excludedCountries : current.includedCountries
      const nextOwn = own.includes(country) ? own.filter((item) => item !== country) : [...own, country]
      const nextOther = !own.includes(country) ? other.filter((item) => item !== country) : other
      return side === 'include'
        ? { ...current, includedCountries: nextOwn, excludedCountries: nextOther }
        : { ...current, excludedCountries: nextOwn, includedCountries: nextOther }
    })
    if (moved) toast({ title: `${country} moved`, description: `It was removed from ${side === 'include' ? 'Exclude' : 'Include'} countries.` })
  }

  function uploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    const acceptsVideo = draft.objective === 'Build awareness' && file.type.startsWith('video/')
    if (!file.type.startsWith('image/') && !acceptsVideo) {
      setImageError(draft.objective === 'Build awareness' ? 'Choose an image or video file.' : 'Choose an image file.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError('Choose an image smaller than 5 MB.')
      return
    }
    if (acceptsVideo) {
      updateDraft((current) => ({ ...current, imageName: file.name, imageDataUrl: '', objectiveDetails: current.objectiveDetails.objective === 'Build awareness' ? { ...current.objectiveDetails, mediaKind: 'video' } : current.objectiveDetails }))
      setImageError('')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
    const imageDataUrl = reader.result
    if (typeof imageDataUrl === 'string') {
      updateDraft((current) => ({ ...current, imageName: file.name, imageDataUrl }))
      setImageError('')
    }
    }
    reader.onerror = () => setImageError('This image could not be read. Choose another file.')
    reader.readAsDataURL(file)
  }

  function saveDraftNow() {
    try {
      window.localStorage.setItem(campaignDraftStorageKey, JSON.stringify(draft))
      setSaveMessage('Draft saved')
      toast({ title: 'Draft saved', description: 'You can continue where you left off.' })
    } catch (error) {
      console.error('Unable to save campaign draft', error)
      toast({ title: 'Draft could not be saved', description: 'Browser storage may be full or unavailable.', variant: 'error' })
    }
  }

  function focusReadiness(key: string) {
    if (key === 'image') {
      setTransitionDirection(-1)
      setReview(false)
      setStep(1)
      setEditing(null)
      window.setTimeout(() => {
        imageUploadButton.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        imageUploadButton.current?.focus()
      }, 0)
      return
    }
    const targets: Record<string, { step: number; id: string }> = {
      location: { step: 1, id: 'location-search' },
      headline: { step: 1, id: 'headline' },
      adText: { step: 1, id: 'ad-text' },
      website: { step: 1, id: 'website-url' },
      leadFormName: { step: 1, id: 'lead-form-name' },
      leadPrivacy: { step: 1, id: 'lead-privacy-url' },
      productName: { step: 1, id: 'product-name' },
      productPrice: { step: 1, id: 'price' },
      brandName: { step: 1, id: 'brand-name' },
      tagline: { step: 1, id: 'tagline' },
    }
    const target = targets[key] ?? { step: 1, id: key }
    setTransitionDirection(-1)
    setStep(target.step)
    setReview(false)
    setEditing(null)
    window.setTimeout(() => {
      const element = document.getElementById(target.id)
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      element?.focus()
    }, 0)
  }

  function reviewFieldValue(field: ReviewField) {
    switch (field) {
      case 'objective': return draft.objective || 'Choose a goal'
      case 'location': return locationSummary
      case 'age': return `${draft.ageMin}–${draft.ageMax} years`
      case 'gender': return draft.gender
      case 'interests': return draft.interests.join(', ') || 'No interests selected'
      case 'budget': return `₹${draft.dailyBudget.toLocaleString('en-IN')} per day`
      case 'duration': return draft.duration === 'ongoing' ? 'Keep running' : `${draft.duration} days`
      case 'headline': return draft.headline || 'Add a headline'
      case 'text': return draft.text || 'Add ad text'
      case 'cta': return draft.cta
      case 'url': return draft.url || 'Add a website link'
    }
  }

  function updateReviewField(field: ReviewField, value: string) {
    switch (field) {
      case 'objective': if (isCampaignObjective(value)) applyObjective(value); break
      case 'location': break
      case 'age': {
        const [min, max] = value.split('-').map(Number)
        if (Number.isFinite(min) && Number.isFinite(max)) updateDraft((current) => ({ ...current, ageMin: min, ageMax: max }))
        break
      }
      case 'gender': setField('gender', value); break
      case 'interests': setField('interests', value.split(',').map((item) => item.trim()).filter(Boolean).slice(0, 8)); break
      case 'budget': setField('dailyBudget', Number(value.replace(/[^\d]/g, '')) || 0); break
      case 'duration': setField('duration', value.toLowerCase().includes('ongoing') ? 'ongoing' : Number(value.replace(/[^\d]/g, '')) || 0); break
      case 'headline': setField('headline', value); break
      case 'text': setField('text', value); break
      case 'cta': setField('cta', value); break
      case 'url': setField('url', value); break
    }
  }

  if (!ready) return <main className="mx-auto max-w-3xl px-4 py-10"><div className="h-48 rounded-lg border border-black/12 bg-[var(--ra-soft,rgba(0,0,0,0.03))]" /></main>

  if (published) {
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-16 text-center sm:px-6">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ra-green)] text-[var(--ra-green)]"><Check className="h-7 w-7" aria-hidden="true" /></span>
        <p className="mt-5 text-sm font-semibold text-[var(--ra-green)]">Campaign submitted</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--ra-ink,#000000)]">Your campaign is ready for review</h1>
        <p className="mt-3 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">This does not deliver ads. You can view the campaign list or create another draft.</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/campaigns" className="rounded-lg bg-[var(--ra-cta,#000000)] px-5 py-3 text-sm font-semibold text-[var(--ra-on-ink)] hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">View campaigns</Link>
          <button type="button" onClick={() => {
            try { window.localStorage.removeItem(campaignDraftStorageKey) } catch (error) { console.error('Unable to clear campaign draft', error) }
            router.push('/campaigns/new')
          }} className="rounded-lg border border-black/12 px-5 py-3 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Create another</button>
        </div>
      </main>
    )
  }

  const updateStep = (nextStep: number) => {
    setTransitionDirection(nextStep < step ? -1 : 1)
    setReview(false)
    setStep(Math.max(0, Math.min(1, nextStep)))
    setEditing(null)
  }

  const advanceStep = () => {
    if (step === 0 && !draft.objective) {
      toast({ title: 'Pick a goal for your campaign' })
      return
    }
    if (step === 1 && missingLocation) {
      toast({ title: 'Pick where your ad should show' })
      setEditing('location')
      const input = document.getElementById('country-picker') as HTMLInputElement | null
      input?.focus()
      return
    }
    if (step === 1) { setReview(true); return }
    setTransitionDirection(1)
    setStep(1)
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/campaigns/new" className="inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-medium text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] hover:text-[var(--ra-ink,#000000)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Exit setup</Link>
        <div className="flex items-center gap-3">
          <Link href="/campaigns/new/ai" onClick={saveDraftNow} className="rounded-lg px-2 py-1 text-sm font-medium text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Switch to AI</Link>
          <p className={`text-sm ${saveMessage === 'Could not save' ? 'text-black/60' : 'text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]'}`} role="status">{saveMessage}</p>
        </div>
      </div>

      <section className="mt-5 rounded-lg border border-black/12 bg-white p-4 shadow-sm sm:p-5 lg:mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold text-[var(--ra-ink,#000000)]">{review ? 'Step 3 &middot; Review' : `Step ${step + 1} &middot; ${step === 0 ? 'Objective & Budget' : 'Audience & Creative'}`}</p><p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{review ? 'Check your selections before launch.' : step === 0 ? 'Set the goal, daily budget, and schedule.' : 'Choose who sees your ad and shape the creative.'}</p></div>
        <nav aria-label="Campaign setup steps" className="flex flex-wrap items-center gap-2 text-sm">{['Objective', 'Audience & Creative', 'Review'].map((label, index) => { const completed = index < (review ? 2 : step); const current = review ? index === 2 : index === step; return <span key={label} className="flex items-center gap-2">{index > 0 && <span aria-hidden="true" className="text-black/35">&rarr;</span>}<button type="button" onClick={() => { if (index < 2 && completed) { setTransitionDirection(index < step || review ? -1 : 1); setReview(false); setStep(index) } }} disabled={!completed && !current} aria-current={current ? 'step' : undefined} className={`rounded-lg px-2 py-1 ${current ? 'font-semibold text-[var(--ra-ink,#000000)]' : completed ? 'font-medium text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] underline underline-offset-4' : 'text-black/40'}`}>{index + 1}. {label}</button></span> })}</nav></div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--ra-soft,rgba(0,0,0,0.03))]" aria-hidden="true"><div className="h-full rounded-full bg-progress transition-all duration-300" style={{ width: `${review ? 100 : step === 0 ? 33 : 66}%` }} /></div>
      </section>

      <AnimatePresence mode="wait" initial={false}>
      {!review ? (
        <motion.section
          key={`setup-${step}`}
          initial={reduceMotion ? false : { opacity: 0, x: transitionDirection * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: transitionDirection * -24 }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
          className="mx-auto mt-4 flex w-full max-w-2xl flex-col gap-5 transition-all duration-300 ease-out"
        >
          <div className="min-w-0 rounded-lg border border-black/12 bg-white p-4 shadow-sm sm:p-5">
            {step === 0 && (
              <>
                <h1 className="text-2xl font-bold text-[var(--ra-ink,#000000)]">What is your main goal?</h1>
                <p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Choose one. You can change this later.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {campaignObjectives.map((goal) => (
                    <button key={goal.title} type="button" onClick={() => chooseGoal(goal.title)} className={`min-h-28 rounded-lg border p-4 text-left transition hover:border-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] ${draft.objective === goal.title ? 'border-[var(--ra-ink,#000000)] bg-[var(--ra-soft,rgba(0,0,0,0.03))]' : 'border-black/12'}`}>
                      <span className="block font-semibold text-[var(--ra-ink,#000000)]">{goal.title}</span>
                      <span className="mt-1 block text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{goal.hint}</span>
                      <span className="mt-2 block text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Recommended · continue in 1 tap</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {step === 0 && <label className="mt-5 block text-sm font-semibold text-[var(--ra-ink,#000000)]">Campaign name<input value={draft.campaignName} onChange={(event) => setField('campaignName', event.target.value)} placeholder="e.g. Summer launch" className="mt-2 h-11 w-full rounded-lg border border-black/12 px-3 font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]" /></label>}
            {step === 1 && (
              <>
                <h1 className="text-2xl font-bold text-[var(--ra-ink,#000000)]">Where and who</h1>
                <p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Add one or more places on the map, then choose who should see your ad.</p>
                <div className="mt-5 space-y-5">
                  <div>
                    <p className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Age range: {draft.ageMin}–{draft.ageMax}</p>
                    <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Choose an age range that fits your audience.</p>
                    <div className="mt-3 grid grid-cols-2 gap-4">
                      <label className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">From {draft.ageMin}
                        <input aria-label="Minimum age" type="range" min="18" max={Math.max(18, draft.ageMax - 1)} value={draft.ageMin} onChange={(event) => setField('ageMin', Number(event.target.value))} className="mt-2 w-full accent-primary" />
                      </label>
                      <label className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">To {draft.ageMax}
                        <input aria-label="Maximum age" type="range" min={Math.min(65, draft.ageMin + 1)} max="65" value={draft.ageMax} onChange={(event) => setField('ageMax', Number(event.target.value))} className="mt-2 w-full accent-primary" />
                      </label>
                    </div>
                  </div>
                  <fieldset>
                    <legend className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Gender</legend>
                    <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Everyone is a broad starting point.</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {['Everyone', 'Men', 'Women'].map((gender) => <button key={gender} type="button" aria-pressed={draft.gender === gender} onClick={() => setField('gender', gender, true)} className={`min-h-10 rounded-lg border px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] ${draft.gender === gender ? 'border-[var(--ra-ink,#000000)] bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink,#000000)]' : 'border-black/12 text-[var(--ra-ink,#000000)]'}`}>{gender}</button>)}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Interests <span className="font-normal text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">(optional, choose up to 8)</span></legend>
                    <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Choose topics that match the people you want to reach.</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {interests.map((interest) => <button key={interest} type="button" aria-pressed={draft.interests.includes(interest)} onClick={() => toggleInterest(interest)} className={`min-h-10 rounded-lg border px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] ${draft.interests.includes(interest) ? 'border-[var(--ra-ink,#000000)] bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink,#000000)]' : 'border-black/12 text-[var(--ra-ink,#000000)]'}`}>{interest}</button>)}
                    </div>
                  </fieldset>
                  <section aria-label="Country audience targeting" className="space-y-3">
                    <h2 className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Country audience</h2>
                    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                      <CountryMultiSelect title="Include countries" countries={mockCountries} selected={draft.includedCountries} recommended="India" onToggle={(country) => toggleCountry(country, 'include')} helper={audienceEligibilityNote} />
                      <CountryMultiSelect title="Exclude countries" countries={mockCountries} selected={draft.excludedCountries} onToggle={(country) => toggleCountry(country, 'exclude')} helper={audienceEligibilityNote} />
                    </div>
                  </section>
                  <p className="rounded-lg border border-black/12 bg-[var(--ra-soft,rgba(0,0,0,0.03))] p-3 text-sm text-[var(--ra-ink,#000000)]">{audienceSummary(draft)}</p>
                </div>
              </>
            )}
            {step === 0 && (
              <>
                <h1 className="text-2xl font-bold text-[var(--ra-ink,#000000)]">{campaignObjectives.find((item) => item.title === draft.objective)?.budgetTitle ?? 'Choose your budget'}</h1>
                <p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Set a daily limit. You can change it whenever you like.</p>
                <div className="mt-5 rounded-lg border border-black/12 bg-[var(--ra-soft,rgba(0,0,0,0.03))] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Daily budget</p>
                    <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-[var(--ra-ink,#000000)]">Recommended</span>
                  </div>
                  <p className="mt-2 text-3xl font-bold text-[var(--ra-ink,#000000)]">₹{draft.dailyBudget.toLocaleString('en-IN')}<span className="text-sm font-medium text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]"> / day</span></p>
                  <input aria-label="Daily budget" type="range" min="200" max="10000" step="100" value={draft.dailyBudget} onFocus={beginFieldEdit} onPointerUp={finishFieldEdit} onKeyUp={finishFieldEdit} onChange={(event) => setField('dailyBudget', Number(event.target.value))} className="mt-4 w-full accent-primary" />
                  <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">This is the most you plan to spend each day.</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2" aria-label="Common daily budgets">
                  {[200, 500, 1000].map((amount) => <button key={amount} type="button" aria-pressed={draft.dailyBudget === amount} onClick={() => setField('dailyBudget', amount, true)} className={`min-h-10 rounded-lg border px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] ${draft.dailyBudget === amount ? 'border-[var(--ra-ink,#000000)] bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink,#000000)]' : 'border-black/12 text-[var(--ra-ink,#000000)]'}`}>₹{amount.toLocaleString('en-IN')}{amount === 500 ? ' · Recommended' : ''}</button>)}
                </div>
                <div className="mt-5 rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] p-4">
                  <p className="text-sm font-semibold text-[var(--ra-ink,#000000)]">{campaignObjectives.find((item) => item.title === draft.objective)?.estimateLabels[0] ?? 'Estimated results'}</p>
                  <p className="mt-1 text-sm text-[var(--ra-ink,#000000)]">{draft.objective === 'Get leads' ? `${Math.max(1, Math.round(draft.dailyBudget / 250))}–${Math.max(2, Math.round(draft.dailyBudget / 100))} leads · Cost per lead ₹${Math.max(50, Math.round(draft.dailyBudget / 5))}` : draft.objective === 'Get sales' ? `${Math.max(1, Math.round(draft.dailyBudget / 500))}–${Math.max(2, Math.round(draft.dailyBudget / 200))} sales · Return on ad spend 1.8×` : draft.objective === 'Build awareness' ? `${Math.round(draft.dailyBudget * 20 * reachMultiplier).toLocaleString('en-IN')}–${Math.round(draft.dailyBudget * 45 * reachMultiplier).toLocaleString('en-IN')} people · ${draft.objectiveDetails.objective === 'Build awareness' ? draft.objectiveDetails.frequency : 3} times each` : `${(draft.dailyBudget * 2).toLocaleString('en-IN')}–${(draft.dailyBudget * 5).toLocaleString('en-IN')} visits`}</p>
                </div>
                {draft.objective === 'Build awareness' && draft.objectiveDetails.objective === 'Build awareness' && <label className="mt-4 block text-sm font-medium text-[var(--ra-ink,#000000)]">Average frequency: {draft.objectiveDetails.frequency}<input aria-label="Average frequency" type="range" min="1" max="8" value={draft.objectiveDetails.frequency} onChange={(event) => updateDraft((current) => current.objectiveDetails.objective === 'Build awareness' ? { ...current, objectiveDetails: { ...current.objectiveDetails, frequency: Number(event.target.value) } } : current)} className="mt-2 w-full accent-primary" /></label>}
                {draft.objective === 'Get sales' && <p className="mt-4 rounded-lg border border-black/12 p-3 text-sm text-[var(--ra-ink,#000000)]">Conversion tracking: ready to configure</p>}
                <fieldset className="mt-5">
                  <legend className="text-sm font-semibold text-[var(--ra-ink,#000000)]">How long should it run?</legend>
                  <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Choose a run time or keep the campaign running.</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {durations.map((duration) => <button key={duration} type="button" aria-pressed={draft.duration === duration} onClick={() => setField('duration', duration, true)} className={`min-h-11 rounded-lg border px-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] ${draft.duration === duration ? 'border-[var(--ra-ink,#000000)] bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink,#000000)]' : 'border-black/12 text-[var(--ra-ink,#000000)]'}`}>{duration === 'ongoing' ? 'Keep running' : `${duration} days`}</button>)}
                  </div>
                </fieldset>
                <p className="mt-4 rounded-lg border border-black/12 p-3 text-sm text-[var(--ra-ink,#000000)]">
                  {totalBudget === null ? <>Your daily cap is <strong>₹{draft.dailyBudget.toLocaleString('en-IN')}</strong>. No end date is set.</> : <>Estimated maximum: <strong>₹{totalBudget.toLocaleString('en-IN')}</strong> over {draft.duration} days.</>}
                </p>
                <details className="mt-4 rounded-lg border border-black/12 p-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[var(--ra-ink,#000000)]">More options <ChevronDown className="h-4 w-4" aria-hidden="true" /></summary>
                  <p className="mt-3 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Your daily budget is a spending limit, not a promise to spend the full amount.</p>
                </details>
              </>
            )}
            {step === 1 && <div className="mt-6 border-t border-black/12 pt-6"><h2 className="mb-4 text-xl font-bold text-[var(--ra-ink,#000000)]">Ad creative</h2><ObjectiveAdStep draft={draft} updateDraft={updateDraft} beginFieldEdit={beginFieldEdit} finishFieldEdit={finishFieldEdit} uploadImage={uploadImage} imageError={imageError} imageUploadButton={imageUploadButton} /></div>}
            <div className="sticky bottom-0 z-10 mt-6 -mx-4 border-t border-black/12 bg-white px-4 pb-4 pt-4 sm:-mx-5 sm:px-5">
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button type="button" onClick={() => updateStep(step - 1)} disabled={step === 0} className="inline-flex h-11 min-h-11 items-center justify-center gap-2 rounded-lg border border-black/12 px-5 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] disabled:opacity-40"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back</button>
                <button type="button" onClick={advanceStep} className="inline-flex h-11 min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--ra-cta,#000000)] px-5 text-sm font-semibold text-[var(--ra-on-ink)] hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">{step === 1 ? 'Review campaign' : 'Continue'}<ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
              </div>
            </div>
          </div>
          {step === 1 && <aside className="rounded-lg border border-black/12 bg-white p-4 shadow-sm sm:p-5"><AdPreview draft={draft} /></aside>}
          {step === 1 && (
            <aside className="min-w-0 rounded-lg border border-black/12 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="mb-4 text-base font-semibold text-[var(--ra-ink,#000000)]">Locations and map</h2>
              <MapPicker locations={draft.locations} onChange={(locations: CampaignTargetLocation[]) => setField('locations', locations)} />
            </aside>
          )}
        </motion.section>
      ) : (
        <motion.section
          key="review"
          initial={reduceMotion ? false : { opacity: 0, x: transitionDirection * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: transitionDirection * -24 }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
          className="mx-auto mt-5 flex w-full max-w-2xl flex-col gap-5 transition-all duration-300 ease-out"
        >
          <div className="rounded-lg border border-black/12 bg-white p-4 shadow-sm sm:p-5 lg:overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-[var(--ra-ink,#000000)]">Review your campaign</h1>
                <p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Select any value to edit it right here.</p>
              </div>
              <p className="rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] px-3 py-2 text-sm font-semibold text-[var(--ra-ink,#000000)]">₹{draft.dailyBudget.toLocaleString('en-IN')} per day</p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-black/12 p-3"><p className="text-sm font-medium text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Campaign name</p><p className="mt-1 text-sm font-medium text-[var(--ra-ink,#000000)]">{draft.campaignName || 'Untitled campaign'}</p></div>
              {(['objective', 'location', 'age', 'gender', 'interests', 'budget', 'duration', 'headline', 'text', 'cta', 'url'] as ReviewField[]).map((field) => (
                <div key={field} className="min-w-0 rounded-lg border border-black/12 p-3">
                  <p className="text-sm font-medium capitalize text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{field === 'cta' ? 'Button text' : field === 'url' ? 'Website link' : field === 'text' ? 'Ad text' : field}</p>
                  {editing === field ? (
                    <div className="mt-1 flex gap-2">
                      {field === 'text'
                        ? <textarea autoFocus value={draft.text} onChange={(event) => updateReviewField(field, event.target.value)} className="min-h-20 w-full rounded-lg border border-black/12 p-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]" />
                        : <input autoFocus aria-label={`Edit ${field}`} value={field === 'age' ? `${draft.ageMin}-${draft.ageMax}` : field === 'interests' ? draft.interests.join(', ') : field === 'budget' ? String(draft.dailyBudget) : field === 'duration' ? (draft.duration === 'ongoing' ? 'ongoing' : String(draft.duration)) : field === 'location' ? locationSummary : field === 'objective' ? draft.objective : field === 'gender' ? draft.gender : field === 'headline' ? draft.headline : field === 'cta' ? draft.cta : draft.url} onChange={(event) => updateReviewField(field, event.target.value)} className="h-10 min-w-0 flex-1 rounded-lg border border-black/12 px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]" />}
                      <button type="button" onClick={() => setEditing(null)} className="rounded-lg px-2 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Done</button>
                    </div>
                  ) : (
                    field === 'location'
                      ? <p className="mt-1 break-words text-sm font-medium text-[var(--ra-ink,#000000)]">{reviewFieldValue(field) ?? ''}</p>
                      : <button type="button" onClick={() => setEditing(field)} className="mt-1 block max-w-full break-words text-left text-sm font-medium text-[var(--ra-ink,#000000)] underline decoration-dotted underline-offset-4 hover:text-[var(--ra-ink,#000000)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">{reviewFieldValue(field) ?? ''}</button>
                  )}
                </div>
              ))}
            </div>
            <section className="mt-4 rounded-lg border border-black/12 p-4">
              <h2 className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Audience targeting</h2>
              <p className="mt-2 text-sm text-[var(--ra-ink,#000000)]">Locations: {draft.locations.map((item) => item.label).join(' · ') || 'None selected'}</p>
              <p className="mt-1 text-sm text-[var(--ra-ink,#000000)]">Include countries: {draft.includedCountries.join(', ') || 'None'}</p>
              <p className="mt-1 text-sm text-[var(--ra-ink,#000000)]">Exclude countries: {draft.excludedCountries.join(', ') || 'None'}</p>
              <p className="mt-1 text-sm text-[var(--ra-ink,#000000)]">Interests: {draft.interests.join(', ') || 'All interests'}</p>
            </section>
            {draft.objectiveDetails.objective === 'Get leads' && <section className="mt-4 rounded-lg border border-black/12 p-4"><h2 className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Lead form: {draft.objectiveDetails.leadForm.name || 'Unnamed form'}</h2><p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Fields: {draft.objectiveDetails.leadForm.fields.filter((field) => field.enabled).map((field) => `${field.label}${field.required ? ' (required)' : ''}`).join(', ') || 'No fields selected'}</p><p className="mt-1 break-all text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Privacy policy: {draft.objectiveDetails.leadForm.privacyPolicyUrl || 'Not set'}</p></section>}
            {draft.objectiveDetails.objective === 'Get sales' && <section className="mt-4 rounded-lg border border-black/12 p-4"><h2 className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Product details</h2><p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{draft.objectiveDetails.productName || 'Product name'} · ₹{draft.objectiveDetails.offerPrice || draft.objectiveDetails.price || '0'}{draft.objectiveDetails.offerPrice ? ` (regular ₹${draft.objectiveDetails.price})` : ''}</p></section>}
            {draft.objectiveDetails.objective === 'Build awareness' && <section className="mt-4 rounded-lg border border-black/12 p-4"><h2 className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Brand details</h2><p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{draft.objectiveDetails.brandName || 'Brand name'} · {draft.objectiveDetails.tagline || 'Tagline'} · Frequency {draft.objectiveDetails.frequency}</p></section>}
            <p className="mt-4 rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] p-3 text-sm text-[var(--ra-ink,#000000)]">
              {totalBudget === null ? `Daily cap: ₹${draft.dailyBudget.toLocaleString('en-IN')} · no end date` : `Total budget: ₹${totalBudget.toLocaleString('en-IN')} (${draft.duration} days)`}. Estimated results are a range, not a forecast.
            </p>
          </div>
          <div className="rounded-lg border border-black/12 bg-white p-4 shadow-sm sm:p-5 lg:overflow-y-auto">
            <h2 className="text-lg font-semibold text-[var(--ra-ink,#000000)]">Ad readiness</h2>
            <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Warnings are optional. Fix any errors before publishing.</p>
            <ul className="mt-4 space-y-3">
              {readiness.map((item) => (
                <li key={item.key} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] px-3 py-3">
                  <span className="flex items-center gap-2 text-sm text-[var(--ra-ink,#000000)]">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.ready ? 'bg-[var(--ra-green)]' : item.warning ? 'bg-[var(--ra-orange)]' : 'bg-black'}`} aria-hidden="true" />
                    {item.label}{!item.ready && item.warning ? ' · optional' : ''}
                  </span>
                  {!item.ready && <button type="button" onClick={() => focusReadiness(item.key)} className="min-h-9 rounded-lg border border-black/12 bg-white px-3 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Fix</button>}
                </li>
              ))}
            </ul>
            {!canPublish && <p role="alert" className="mt-3 text-sm text-black/60">Complete each required item above before publishing. Use Fix to jump to the field; the image reminder is optional.</p>}
            <div className="mt-5 flex flex-col-reverse gap-3 border-t border-black/12 pt-4 sm:flex-row sm:justify-between">
              <button type="button" onClick={() => { setTransitionDirection(-1); setReview(false); setStep(1) }} className="h-11 min-h-11 rounded-lg border border-black/12 px-5 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Back to ad</button>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button type="button" onClick={saveDraftNow} className="h-11 min-h-11 rounded-lg border border-black/12 px-5 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Save draft</button>
                <button type="button" onClick={() => setConfirming(true)} disabled={!canPublish} className="h-11 min-h-11 rounded-lg bg-[var(--ra-cta,#000000)] px-5 text-sm font-semibold text-[var(--ra-on-ink)] hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] disabled:cursor-not-allowed disabled:bg-black/20 disabled:text-black/45">Launch campaign</button>
              </div>
            </div>
          </div>
        </motion.section>
      )}
      </AnimatePresence>

      {confirming && (
        <div className="fixed inset-0 z-[120] flex items-end justify-center bg-foreground/50 p-0 sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setConfirming(false) }}>
          <section role="dialog" aria-modal="true" aria-labelledby="confirm-title" className="w-full max-w-md rounded-t-xl bg-white p-5 shadow-sm sm:rounded-lg sm:p-6">
            <h2 id="confirm-title" className="text-xl font-bold text-[var(--ra-ink,#000000)]">Publish this campaign?</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">This will submit your campaign for review. No ad will be delivered and no payment will be taken.</p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button autoFocus type="button" onClick={() => setConfirming(false)} className="h-11 min-h-11 rounded-lg border border-black/12 px-5 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Keep editing</button>
              <button type="button" onClick={() => { setConfirming(false); setPublished(true) }} className="min-h-11 rounded-lg bg-[var(--ra-cta,#000000)] px-4 text-sm font-semibold text-[var(--ra-on-ink)] hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Confirm publish</button>
            </div>
          </section>
        </div>
      )}
      {pendingObjective && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingObjective('') }}>
          <section role="dialog" aria-modal="true" aria-labelledby="objective-change-title" className="w-full max-w-md rounded-t-xl border border-black/12 bg-white p-5 shadow-sm sm:rounded-xl">
            <h2 id="objective-change-title" className="text-lg font-semibold text-[var(--ra-ink,#000000)]">Change campaign goal?</h2>
            <p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">This clears details entered for {draft.objective}. Your location, audience and budget will stay.</p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setPendingObjective('')} className="min-h-10 rounded-lg border border-black/12 px-4 text-sm font-semibold text-[var(--ra-ink,#000000)]">Keep current goal</button>
              <button type="button" onClick={() => applyObjective(pendingObjective)} className="min-h-10 rounded-lg bg-[var(--ra-cta,#000000)] px-4 text-sm font-semibold text-[var(--ra-on-ink)]">Change goal</button>
            </div>
          </section>
        </div>
      )}
      {!review && (
        <div className="mt-4 text-center">
          <button type="button" onClick={saveDraftNow} className="inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] hover:text-[var(--ra-ink,#000000)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Save draft now <ChevronDown className="h-3 w-3" aria-hidden="true" /></button>
        </div>
      )}
    </main>
  )
}

function CountryMultiSelect({ title, countries, selected, recommended, helper, onToggle }: {
  title: string
  countries: string[]
  selected: string[]
  recommended?: string
  helper: string
  onToggle: (country: string) => void
}) {
  const [query, setQuery] = useState('')
  const filteredCountries = countries.filter((country) => country.toLowerCase().includes(query.trim().toLowerCase()))
  const searchId = title === 'Include countries' ? 'include-country-search' : 'exclude-country-search'
  return <div className="min-w-0 rounded-lg border border-black/12 p-3">
    <label htmlFor={searchId} className="block text-sm font-medium text-[var(--ra-ink,#000000)]">{title}</label>
    <input id={searchId} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search countries" className="mt-2 h-10 w-full min-w-0 rounded-lg border border-black/12 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]" />
    <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto" aria-label={title}>
      {filteredCountries.map((country) => <li key={country}>
        <label className="flex min-h-9 items-center gap-2 rounded-md px-2 text-sm text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))]">
          <input type="checkbox" checked={selected.includes(country)} onChange={() => onToggle(country)} className="accent-primary" />
          <span className="min-w-0 flex-1">{country}</span>
          {country === recommended && <span className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Recommended</span>}
        </label>
      </li>)}
      {!filteredCountries.length && <li className="p-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">No country matches that search.</li>}
    </ul>
    <p className="mt-2 text-sm leading-5 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{helper}</p>
  </div>
}
