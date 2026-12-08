'use client'

import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { InkAdvertiserSketch, InkAiSparkSketch } from '@/components/EditorialInkArt'
import { advertiserCountries } from '@/data/advertiser'

const manualSteps = ['Mode', 'Campaign', 'Ad Group', 'Ad Creative', 'Review'] as const
const objectives = ['Views', 'Clicks', 'Conversions']
const fieldClass = 'h-9 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200'
const budgetTypes = ['Daily', 'Campaign Total'] as const

type CampaignForm = {
  campaignName: string
  objective: string
  budgetType: 'Daily' | 'Campaign Total'
  budget: string
  country: string
  region: string
  adGroupName: string
  contextHints: string[]
  maxBid: string
  adTitle: string
  adCopy: string
  landingUrl: string
  imageUrl: string
  imageData: string
}

const emptyForm: CampaignForm = {
  campaignName: '', objective: '', budgetType: 'Daily', budget: '', country: '', region: '',
  adGroupName: '', contextHints: [], maxBid: '', adTitle: '', adCopy: '', landingUrl: '', imageUrl: '', imageData: '',
}

export function GuidedCampaignWizard({ initialCountry = '', onClose, embedded = false }: { initialCountry?: string; onClose?: () => void; embedded?: boolean }) {
  const router = useRouter()
  const pathname = usePathname()
  const [form, setForm] = useState<CampaignForm>(() => ({ ...emptyForm, country: advertiserCountries.includes(initialCountry) ? initialCountry : '' }))
  const [step, setStep] = useState(0)
  const [mode, setMode] = useState<'ai' | 'manual' | ''>('')
  const [aiWebsite, setAiWebsite] = useState('')
  const [aiPromotion, setAiPromotion] = useState('')
  const [aiBudget, setAiBudget] = useState('')
  const [aiGenerated, setAiGenerated] = useState(false)
  const [hintDraft, setHintDraft] = useState('')
  const [error, setError] = useState('')
  const [launched, setLaunched] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const closeFlow = useCallback(() => {
    if (onClose) {
      onClose()
      return
    }
    const historyIndex = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (pathname === '/campaigns/new' && historyIndex > 0) router.back()
    else router.push('/dashboard')
  }, [onClose, pathname, router])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      closeFlow()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [closeFlow])

  useEffect(() => {
    const restart = () => {
      setStep(0)
      setMode('')
      setAiGenerated(false)
      setError('')
      setLaunched(false)
    }
    window.addEventListener('ra:restart-guided-campaign', restart)
    return () => window.removeEventListener('ra:restart-guided-campaign', restart)
  }, [])

  function update<K extends keyof CampaignForm>(key: K, value: CampaignForm[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function validate(index: number) {
    if (mode === 'manual' && index === 1 && (!form.campaignName.trim() || !form.objective || !form.budget || Number(form.budget) <= 0 || !form.country)) {
      return 'Add a campaign name, objective, valid budget, and country to continue.'
    }
    if (mode === 'manual' && index === 2 && !form.adGroupName.trim()) return 'Add an ad group name to continue.'
    if (mode === 'manual' && index === 3) {
      if (!form.adTitle.trim() || !form.adCopy.trim() || !form.landingUrl.trim()) return 'Add an ad title, ad copy, and landing page URL to continue.'
      try {
        const url = new URL(form.landingUrl)
        if (!['http:', 'https:'].includes(url.protocol)) return 'Enter a valid landing page URL.'
      } catch {
        return 'Enter a valid landing page URL.'
      }
    }
    return ''
  }

  function continueStep() {
    const validation = validate(step)
    if (validation) {
      setError(validation)
      return
    }
    setError('')
    setStep((current) => Math.min(mode === 'ai' ? 2 : 4, current + 1))
  }

  function generateWithAI() {
    if (!aiWebsite.trim() || !aiPromotion.trim() || !aiBudget || Number(aiBudget) <= 0) {
      setError('Add a website URL, promotion description, and daily budget.')
      return
    }
    try {
      const url = new URL(aiWebsite)
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error('invalid')
    } catch {
      setError('Enter a valid website URL.')
      return
    }
    const topic = aiPromotion.trim().replace(/\s+/g, ' ').split(/[.!?]/)[0].split(' ').slice(0, 5).join(' ')
    const intent = /sale|shop|buy|order|price|product/i.test(aiPromotion) ? 'Ready-to-buy shoppers' : /learn|course|guide|service|consult/i.test(aiPromotion) ? 'People comparing solutions' : 'People interested in ' + topic
    const objective = /sale|shop|buy|order|price|product/i.test(aiPromotion) ? 'Conversions' : /learn|guide|visit|read/i.test(aiPromotion) ? 'Clicks' : 'Views'
    const title = `${topic} made simple`.slice(0, 50)
    const copy = `Discover ${topic}. Explore the details and find the right fit for you.`.slice(0, 100)
    setForm((current) => ({
      ...current,
      campaignName: `${topic} ${objective} Campaign`,
      objective,
      budgetType: 'Daily',
      budget: aiBudget,
      country: current.country || 'India',
      adGroupName: `${topic} audience`,
      contextHints: [topic, intent],
      adTitle: title,
      adCopy: copy,
      landingUrl: aiWebsite,
    }))
    setAiGenerated(true)
    setError('')
    setStep(2)
  }

  function addHint() {
    const hint = hintDraft.trim()
    if (hint && !form.contextHints.includes(hint)) update('contextHints', [...form.contextHints, hint])
    setHintDraft('')
  }

  function handleImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        update('imageData', reader.result)
        update('imageUrl', '')
        setError('')
      }
    }
    reader.readAsDataURL(file)
  }

  function launch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (mode === 'ai' && step === 2 && aiGenerated) {
      setLaunched(true)
      return
    }
    if (mode !== 'manual' || step !== 4) return
    const validation = validate(3)
    if (validation) {
      setError(validation)
      setStep(3)
      return
    }
    setError('')
    setLaunched(true)
  }

  const previewImage = form.imageData || form.imageUrl
  const progressSteps = mode === 'ai' ? ['Mode', 'AI Builder', 'Preview'] : manualSteps
  const closeButton = <button type="button" onClick={closeFlow} className="h-9 rounded-lg px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">Close</button>

  return (
    <div className={`${embedded ? 'absolute inset-0 z-[60] bg-white' : 'fixed inset-0 z-[120] bg-slate-950/45'} flex items-center justify-center p-3 sm:p-5`} onMouseDown={(event) => { if (event.target === event.currentTarget) closeFlow() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="guided-campaign-title" className={`flex w-full max-w-2xl flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl ${embedded ? 'max-h-full' : 'max-h-[88svh]'}`}>
        <header className="shrink-0 border-b border-slate-100 px-4 pb-3 pt-3 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <div><p className="text-xs font-medium uppercase tracking-wide text-slate-500">Campaign setup</p><h1 id="guided-campaign-title" className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">{launched ? 'Campaign ready' : 'Create campaign'}</h1></div>
            {closeButton}
          </div>
          {!launched && <nav aria-label="Campaign setup steps" className="mt-3">
            <div className="mb-2 h-1 overflow-hidden rounded-full bg-slate-100" aria-hidden="true"><div className="h-full rounded-full bg-slate-900 transition-all duration-300" style={{ width: `${((step + 1) / progressSteps.length) * 100}%` }} /></div>
            <ol className={`grid gap-1 ${progressSteps.length === 3 ? 'grid-cols-3' : 'grid-cols-5'}`}>{progressSteps.map((label, index) => <li key={label}><button type="button" onClick={() => { if (index < step) { setStep(index); setError('') } }} disabled={index >= step} aria-current={step === index ? 'step' : undefined} className={`min-h-8 w-full rounded-md px-1.5 text-left text-[11px] font-semibold transition-colors sm:text-xs ${step === index ? 'bg-slate-900 text-white' : index < step ? 'text-slate-600 hover:bg-slate-100' : 'cursor-not-allowed text-slate-300'}`}><span className="mr-1">{index + 1}.</span>{label}</button></li>)}</ol>
          </nav>}
        </header>

        {launched ? <div className="min-h-0 flex-1 p-5 sm:p-6"><p className="text-sm text-slate-600">This prototype marked the campaign as launched. No ad platform delivery was triggered.</p><h2 className="mt-2 text-xl font-semibold text-slate-900">{form.campaignName}</h2></div> : <form onSubmit={launch} noValidate className="flex min-h-0 flex-1 flex-col justify-between">
          <div key={step} className="min-h-0 flex-1 px-4 py-3 transition-all duration-300 ease-out motion-safe:animate-[campaign-step-in_300ms_ease-out] sm:px-5">
            {step === 0 && <section className="space-y-3" aria-labelledby="mode-step-title">
              <div><h2 id="mode-step-title" className="text-lg font-semibold tracking-tight text-slate-900">How would you like to create your campaign?</h2><p className="mt-1 text-sm text-slate-600">Choose a starting point. You can review every detail before launch.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">{([{ value: 'ai', title: 'Create with AI', description: 'Generate a campaign draft from your website and offer.' }, { value: 'manual', title: 'Create manually', description: 'Set each campaign detail yourself.' }] as const).map((option) => <button type="button" key={option.value} onClick={() => { setMode(option.value); setError(''); setAiGenerated(false); setStep(1) }} className="relative min-h-28 overflow-hidden rounded-xl border border-slate-200 p-4 text-left transition-all duration-200 hover:border-slate-500 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"><span className="relative z-10 block max-w-[75%] text-base font-semibold text-slate-900">{option.title}</span><span className="relative z-10 mt-1 block max-w-[75%] text-sm text-slate-600">{option.description}</span>{option.value === 'ai' ? <InkAiSparkSketch className="pointer-events-none absolute bottom-1 right-2 h-16 w-20 opacity-80" /> : <InkAdvertiserSketch className="pointer-events-none absolute bottom-1 right-2 h-16 w-20 opacity-80" />}</button>)}</div>
            </section>}

            {step === 1 && mode === 'ai' && <section className="space-y-3" aria-labelledby="ai-builder-title">
              <div><h2 id="ai-builder-title" className="text-lg font-semibold tracking-tight text-slate-900">AI Campaign Builder</h2><p className="text-sm text-slate-600">Share your site, offer, and daily budget to draft a campaign.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1 text-sm font-medium text-slate-800 sm:col-span-2">Website URL<input className={fieldClass} type="url" value={aiWebsite} onChange={(event) => setAiWebsite(event.target.value)} placeholder="https://example.com" /></label>
                <label className="block space-y-1 text-sm font-medium text-slate-800 sm:col-span-2">What are you promoting? (1–2 lines)<textarea className="min-h-[72px] w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200" value={aiPromotion} onChange={(event) => setAiPromotion(event.target.value)} placeholder="Describe your product, service, or offer" /></label>
                <label className="block space-y-1 text-sm font-medium text-slate-800">Daily Budget (₹)<input className={fieldClass} type="number" min="1" value={aiBudget} onChange={(event) => setAiBudget(event.target.value)} placeholder="500" /></label>
              </div>
            </section>}

            {step === 1 && mode === 'manual' && <section className="space-y-3" aria-labelledby="campaign-step-title">
              <div><h2 id="campaign-step-title" className="text-lg font-semibold tracking-tight text-slate-900">Campaign</h2><p className="text-sm text-slate-600">Set the objective, budget, and target region.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1 text-sm font-medium text-slate-800 sm:col-span-2">Campaign name<input className={fieldClass} value={form.campaignName} onChange={(event) => update('campaignName', event.target.value)} placeholder="e.g. Summer launch" /></label>
                <fieldset className="space-y-1 sm:col-span-2"><legend className="text-sm font-medium text-slate-800">Objective</legend><div className="grid grid-cols-3 gap-2">{objectives.map((objective) => <button key={objective} type="button" aria-pressed={form.objective === objective} onClick={() => update('objective', objective)} className={`h-10 rounded-lg border px-2 text-sm font-semibold transition-colors ${form.objective === objective ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{objective}</button>)}</div></fieldset>
                <label className="block space-y-1 text-sm font-medium text-slate-800">Budget (₹ INR)<span className="relative block"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">₹</span><input className={`${fieldClass} pl-8`} type="number" min="1" value={form.budget} onChange={(event) => update('budget', event.target.value)} placeholder="5000" /></span></label>
                <fieldset className="space-y-1"><legend className="text-sm font-medium text-slate-800">Budget type</legend><div className="grid h-9 grid-cols-2 rounded-lg border border-slate-200 p-0.5">{budgetTypes.map((type) => <button type="button" key={type} aria-pressed={form.budgetType === type} onClick={() => update('budgetType', type)} className={`rounded-md px-2 text-xs font-semibold transition-colors ${form.budgetType === type ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{type}</button>)}</div></fieldset>
                <label className="block space-y-1 text-sm font-medium text-slate-800">Country<select className={fieldClass} value={form.country} onChange={(event) => update('country', event.target.value)}><option value="">Choose a country</option>{advertiserCountries.map((country) => <option key={country} value={country}>{country}</option>)}</select></label>
                <label className="block space-y-1 text-sm font-medium text-slate-800">Region / state<input className={fieldClass} value={form.region} onChange={(event) => update('region', event.target.value)} placeholder="e.g. Maharashtra" /></label>
              </div>
            </section>}

            {step === 2 && mode === 'ai' && aiGenerated && <section className="space-y-3" aria-labelledby="ai-preview-title">
              <div><h2 id="ai-preview-title" className="text-lg font-semibold tracking-tight text-slate-900">Generated campaign preview</h2><p className="text-sm text-slate-600">Review the draft and launch it or edit the details manually.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <ReviewSection title="Campaign" values={[[`Name`, form.campaignName], ['Objective', form.objective], ['Daily budget', `₹${form.budget}`], ['Website', form.landingUrl]]} onEdit={() => setStep(1)} />
                <ReviewSection title="Audience" values={[[`Ad group`, form.adGroupName], ['Context hints', form.contextHints.join(', ')], ['Target region', [form.region, form.country].filter(Boolean).join(', ')]]} onEdit={() => setStep(1)} />
                <section className="rounded-lg border border-slate-200 px-3 py-2 sm:col-span-2"><h3 className="text-sm font-semibold text-slate-900">Ad creative</h3><p className="mt-2 text-sm font-semibold text-slate-800">{form.adTitle} <span className="text-xs font-normal text-slate-500">{form.adTitle.length}/50</span></p><p className="mt-1 text-sm text-slate-600">{form.adCopy} <span className="text-xs text-slate-500">{form.adCopy.length}/100</span></p></section>
              </div>
            </section>}

            {step === 2 && mode === 'manual' && <section className="space-y-3" aria-labelledby="ad-group-step-title">
              <div><h2 id="ad-group-step-title" className="text-lg font-semibold tracking-tight text-slate-900">Ad Group &amp; Context</h2><p className="text-sm text-slate-600">Name the group and describe the audience intent.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1 text-sm font-medium text-slate-800">Ad group name<input className={fieldClass} value={form.adGroupName} onChange={(event) => update('adGroupName', event.target.value)} placeholder="e.g. Weekend shoppers" /></label>
                <label className="block space-y-1 text-sm font-medium text-slate-800">Max Bid / Target CPC (₹)<input className={fieldClass} type="number" min="0" step="0.01" value={form.maxBid} onChange={(event) => update('maxBid', event.target.value)} placeholder="Optional bid limit" /></label>
                <div className="space-y-1.5 sm:col-span-2"><label htmlFor="context-hints" className="text-sm font-medium text-slate-800">Context Hints</label><div className="flex gap-2"><input id="context-hints" className={fieldClass} value={hintDraft} onChange={(event) => setHintDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addHint() } }} placeholder="Add an audience intent" /><Button type="button" variant="outline" className="h-9 rounded-lg px-4 font-semibold" onClick={addHint}>Add</Button></div><div className="flex min-h-7 flex-wrap gap-2">{form.contextHints.map((hint) => <button type="button" key={hint} onClick={() => update('contextHints', form.contextHints.filter((item) => item !== hint))} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">{hint}<span className="ml-2 text-slate-400" aria-label={`Remove ${hint}`}>×</span></button>)}</div><p className="text-xs text-slate-500">Example: buying intent, outdoor fitness, or new parents.</p></div>
                <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600 sm:col-span-2"><span className="font-medium text-slate-900">Target region:</span> {[form.region, form.country].filter(Boolean).join(', ') || 'Choose in Campaign step'}</p>
              </div>
            </section>}

            {step === 3 && mode === 'manual' && <section className="space-y-3" aria-labelledby="creative-step-title">
              <div><h2 id="creative-step-title" className="text-lg font-semibold tracking-tight text-slate-900">Ad Creative</h2><p className="text-sm text-slate-600">Edit the message and preview it live.</p></div>
              <div className="grid items-start gap-3 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <label className="block space-y-1 text-sm font-medium text-slate-800">Ad Title <span className="float-right text-xs font-normal text-slate-500">{form.adTitle.length}/50</span><input className={fieldClass} maxLength={50} value={form.adTitle} onChange={(event) => update('adTitle', event.target.value)} placeholder="A short headline" /></label>
                  <label className="block space-y-1 text-sm font-medium text-slate-800">Ad Copy <span className="float-right text-xs font-normal text-slate-500">{form.adCopy.length}/100</span><textarea className="min-h-[68px] w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200" maxLength={100} value={form.adCopy} onChange={(event) => update('adCopy', event.target.value)} placeholder="Describe the offer" /></label>
                  <label className="block space-y-1 text-sm font-medium text-slate-800">Landing URL<input className={fieldClass} type="url" value={form.landingUrl} onChange={(event) => update('landingUrl', event.target.value)} placeholder="https://example.com" /></label>
                  <label className="block space-y-1 text-sm font-medium text-slate-800">Image URL<input className={fieldClass} type="url" value={form.imageUrl} onChange={(event) => { update('imageUrl', event.target.value); update('imageData', '') }} placeholder="https://example.com/image.jpg" /></label>
                  <div className="flex items-center gap-2"><input ref={fileRef} id="creative-upload" type="file" accept="image/*" onChange={handleImage} className="block min-w-0 flex-1 text-xs text-slate-500 file:mr-2 file:h-8 file:rounded-lg file:border file:border-slate-200 file:bg-white file:px-3 file:text-xs file:font-semibold" /><span className="sr-only">Or upload an image</span></div>
                </div>
                <aside aria-label="Live ad preview" className="rounded-xl border border-slate-200 bg-slate-50 p-2.5"><p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Live preview</p><div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">{previewImage ? <div className="relative aspect-video max-h-32 bg-slate-100"><Image src={previewImage} alt="Ad creative preview" fill unoptimized className="object-cover" /></div> : <div className="flex aspect-video max-h-32 items-center justify-center bg-slate-100 text-xs text-slate-400">Image preview</div>}<div className="space-y-1.5 p-3"><p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Sponsored</p><h3 className="line-clamp-2 text-sm font-semibold text-slate-900">{form.adTitle || 'Your ad title'}</h3><p className="line-clamp-3 break-words text-xs text-slate-600">{form.adCopy || 'Your ad copy will appear here.'}</p><span className="inline-flex h-7 items-center rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white">Learn more</span></div></div></aside>
              </div>
            </section>}

            {step === 4 && mode === 'manual' && <section className="space-y-3" aria-labelledby="review-step-title">
              <div><h2 id="review-step-title" className="text-lg font-semibold tracking-tight text-slate-900">Review &amp; Launch</h2><p className="text-sm text-slate-600">Confirm your campaign details before launch.</p></div>
              <ReviewSection title="Campaign" values={[[`Name`, form.campaignName], ['Objective', form.objective], ['Budget', `₹${form.budget} ${form.budgetType}`], ['Region', [form.region, form.country].filter(Boolean).join(', ')], ['Setup mode', 'Create manually']]} onEdit={() => setStep(1)} />
              <ReviewSection title="Ad Group & Context" values={[[`Name`, form.adGroupName], ['Context Hints', form.contextHints.join(', ')], ['Max Bid', form.maxBid ? `₹${form.maxBid}` : 'Not set']]} onEdit={() => setStep(2)} />
              <ReviewSection title="Ad Creative" values={[[`Title`, form.adTitle], ['Ad Copy', form.adCopy], ['Landing URL', form.landingUrl], ['Image', form.imageData ? 'Uploaded image' : form.imageUrl || 'Not set']]} onEdit={() => setStep(3)} />
            </section>}
            {error && <p role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}
          </div>

          <footer className="sticky bottom-0 flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3 sm:px-5">
            <Button type="button" variant="outline" onClick={() => { setError(''); if (step === 0) closeFlow(); else setStep((current) => Math.max(0, current - 1)) }} className="h-11 rounded-lg px-5 font-semibold">{step === 0 ? 'Close' : 'Back'}</Button>
            {mode === 'ai' && step === 1 && <Button type="button" onClick={generateWithAI} className="h-11 rounded-lg px-5 font-semibold">Generate with AI</Button>}
            {mode === 'ai' && step === 2 && aiGenerated && <div className="flex gap-2"><Button type="button" variant="outline" onClick={() => { setMode('manual'); setStep(1) }} className="h-11 rounded-lg px-5 font-semibold">Edit details</Button><Button type="button" onClick={() => setLaunched(true)} className="h-11 rounded-lg px-5 font-semibold">Launch Campaign</Button></div>}
            {mode === 'manual' && step > 0 && step < 4 && <Button type="button" onClick={continueStep} className="h-11 rounded-lg px-5 font-semibold">Continue</Button>}
            {mode === 'manual' && step === 4 && <Button type="submit" className="h-11 rounded-lg px-5 font-semibold">Launch Campaign</Button>}
          </footer>
        </form>}
        {launched && <footer className="flex shrink-0 justify-end gap-2 border-t border-slate-100 px-4 py-3 sm:px-5"><Button type="button" variant="outline" className="h-11 rounded-lg px-5 font-semibold" onClick={closeFlow}>Close</Button><Button type="button" className="h-11 rounded-lg px-5 font-semibold" onClick={() => { if (onClose) onClose(); router.push('/campaigns') }}>Back to campaigns</Button></footer>}
      </section>
    </div>
  )
}

function ReviewSection({ title, values, onEdit }: { title: string; values: [string, string][]; onEdit: () => void }) {
  return <section className="rounded-lg border border-slate-200 px-3 py-2"><div className="mb-1 flex items-center justify-between gap-2"><h3 className="text-sm font-semibold text-slate-900">{title}</h3><button type="button" onClick={onEdit} className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100">Edit</button></div><dl className="grid grid-cols-2 gap-x-3 gap-y-1">{values.map(([label, value]) => <div key={label} className="min-w-0"><dt className="text-[10px] font-medium text-slate-500">{label}</dt><dd className="truncate text-xs text-slate-900">{value || 'Not set'}</dd></div>)}</dl></section>
}
