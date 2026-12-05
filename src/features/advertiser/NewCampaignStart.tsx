'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Bot, FileText } from 'lucide-react'
import { campaignTemplates, campaignDraftStorageKey } from '@/features/advertiser/campaignTemplates'
import { useToast } from '@/components/shared/Toast'

export function NewCampaignStart() {
  const router = useRouter()
  const toast = useToast()

  function startTemplate(templateId: string) {
    const template = campaignTemplates.find((item) => item.id === templateId)
    if (!template) return
    try {
      window.localStorage.setItem(campaignDraftStorageKey, JSON.stringify(template.draft))
      router.push(`/campaigns/new/manual?template=${templateId}`)
    } catch (error) {
      console.error('Unable to save campaign template', error)
      toast({ title: 'Could not save this draft', description: 'Check that browser storage is available and try again.', variant: 'error' })
    }
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 lg:py-4">
      
      <div className="mt-5 max-w-2xl lg:mt-4">
        <p className="text-sm font-semibold text-[var(--ra-ink,#000000)]">A simple way to get started</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ra-ink,#000000)] sm:text-4xl">How would you like to create your campaign?</h1>
        
      </div>

      <section aria-label="Campaign creation methods" className="mt-6 grid gap-4 md:grid-cols-2 lg:mt-5">
        <Link href="/campaigns/new/ai" className="group rounded-lg border border-[var(--ra-ink,#000000)] bg-white p-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]"><Bot className="h-4 w-4" aria-hidden="true" /></span>
          </div>
          <h2 className="mt-4 text-xl font-semibold text-[var(--ra-ink,#000000)]">Create with AI</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Tell the assistant what you need, then review and edit its draft.</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ra-ink,#000000)]">Start with AI <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
        </Link>
        <Link href="/campaigns/new/manual" className="group rounded-lg border border-black/12 bg-white p-5 transition-colors duration-150 hover:border-black/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]"><FileText className="h-4 w-4" aria-hidden="true" /></span>
          </div>
          <h2 className="mt-4 text-xl font-semibold text-[var(--ra-ink,#000000)]">Create manually</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Choose a goal, audience, budget, and ad in four short steps.</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ra-ink,#000000)]">Set up manually <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
        </Link>
      </section>

      <section className="mt-6 lg:mt-5" aria-labelledby="quick-start-heading">
        <h2 id="quick-start-heading" className="text-base font-semibold text-[var(--ra-ink,#000000)]">Or start with a template</h2>
        <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Each template fills in a complete editable draft. Change anything before you save.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {campaignTemplates.map((template) => (
            <button key={template.id} type="button" onClick={() => startTemplate(template.id)} className="min-h-28 rounded-lg border border-black/12 bg-white p-4 text-left transition hover:border-black/12  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">
              <span className="block font-semibold text-[var(--ra-ink,#000000)]">{template.name}</span>
              <span className="mt-1 block text-sm leading-5 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{template.description}</span>
              <span className="mt-3 block text-sm font-medium text-[var(--ra-ink,#000000)]">Use template →</span>
            </button>
          ))}
        </div>
      </section>
      <div className="mt-6 border-t border-black/12 pt-4 lg:mt-5">
        <Link href="/campaigns/new/advanced" className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] underline decoration-border underline-offset-4 hover:text-[var(--ra-ink,#000000)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">
          Advanced setup
        </Link>
        <span className="ml-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Open the full campaign form with additional settings.</span>
      </div>
    </main>
  )
}
