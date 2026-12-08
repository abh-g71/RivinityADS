'use client'

import { useMemo, useState } from 'react'
import { Copy, Pencil, Plus, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { PageHeader } from '@/components/shared/PageHeader'
import { DataTable } from '@/components/shared/DataTable'
import type { DataTableColumn } from '@/components/shared/DataTable'
import { StatCard } from '@/components/shared/StatCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { useLocalStorageJson } from '@/components/shared/useLocalStorageJson'
import { useToast } from '@/components/shared/Toast'

type EmailCampaign = {
  id: string
  name: string
  subject: string
  audience: string
  message: string
  status: 'Draft' | 'Scheduled' | 'Sent' | 'Paused'
  openRate: number
  clickRate: number
  updatedAt: string
}

const STORAGE_KEY = 'rivinityads.email-marketing-campaigns.v1'
const initialCampaigns: EmailCampaign[] = [
  { id: 'welcome-series', name: 'Welcome series', subject: 'Welcome to RivinityADS', audience: 'New advertisers', message: 'Thanks for joining RivinityADS. Explore your dashboard and create your first campaign when you are ready.', status: 'Sent', openRate: 42.8, clickRate: 8.4, updatedAt: 'Nov 24, 2026' },
  { id: 'november-update', name: 'November product update', subject: 'A few updates for your campaigns', audience: 'Active advertisers', message: 'See what is new in your campaign workspace and find practical ways to review your results.', status: 'Scheduled', openRate: 36.2, clickRate: 5.7, updatedAt: 'Nov 22, 2026' },
  { id: 'holiday-planning', name: 'Holiday planning tips', subject: 'Plan your seasonal campaign', audience: 'All advertisers', message: 'Use these planning notes to prepare a clear campaign brief for the holiday season.', status: 'Draft', openRate: 0, clickRate: 0, updatedAt: 'Nov 20, 2026' },
]

const isEmailCampaignList = (value: unknown): value is EmailCampaign[] => Array.isArray(value) && value.every((item) =>
  item !== null && typeof item === 'object'
  && 'id' in item && typeof item.id === 'string'
  && 'name' in item && typeof item.name === 'string'
  && 'subject' in item && typeof item.subject === 'string'
  && 'audience' in item && typeof item.audience === 'string'
  && 'message' in item && typeof item.message === 'string'
  && 'status' in item && ['Draft', 'Scheduled', 'Sent', 'Paused'].includes(String(item.status))
  && 'openRate' in item && typeof item.openRate === 'number'
  && 'clickRate' in item && typeof item.clickRate === 'number'
  && 'updatedAt' in item && typeof item.updatedAt === 'string',
)

type EmailForm = Pick<EmailCampaign, 'name' | 'subject' | 'audience' | 'message'>
const emptyForm: EmailForm = { name: '', subject: '', audience: '', message: '' }

function statusTone(status: EmailCampaign['status']) {
  if (status === 'Sent') return 'success' as const
  if (status === 'Scheduled') return 'brand' as const
  if (status === 'Paused') return 'warning' as const
  return 'neutral' as const
}

export default function EmailMarketingPage() {
  const { value: campaigns, setValue: saveCampaigns } = useLocalStorageJson(STORAGE_KEY, initialCampaigns, isEmailCampaignList)
  const toast = useToast()
  const [form, setForm] = useState<EmailForm>(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [errors, setErrors] = useState<Partial<Record<keyof EmailForm, string>>>({})
  const [storageError, setStorageError] = useState(false)

  const metrics = useMemo(() => {
    const measured = campaigns.filter((campaign) => campaign.status === 'Sent')
    const average = (key: 'openRate' | 'clickRate') => measured.length
      ? `${(measured.reduce((sum, campaign) => sum + campaign[key], 0) / measured.length).toFixed(1)}%`
      : '—'
    return { count: campaigns.length, drafts: campaigns.filter((campaign) => campaign.status === 'Draft').length, openRate: average('openRate'), clickRate: average('clickRate') }
  }, [campaigns])

  const persist = (next: EmailCampaign[]) => {
    try {
      saveCampaigns(next)
      setStorageError(false)
      return true
    } catch {
      setStorageError(true)
      toast({ title: 'Could not save changes', description: 'Browser storage is unavailable. Your changes were not saved.', variant: 'error' })
      return false
    }
  }

  const updateField = (field: keyof EmailForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const beginNew = () => {
    setEditingId(null)
    setForm(emptyForm)
    setErrors({})
  }

  const editCampaign = (campaign: EmailCampaign) => {
    setEditingId(campaign.id)
    setForm({ name: campaign.name, subject: campaign.subject, audience: campaign.audience, message: campaign.message })
    setErrors({})
    document.getElementById('email-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const saveDraft = () => {
    const nextErrors: Partial<Record<keyof EmailForm, string>> = {}
    for (const field of Object.keys(emptyForm) as (keyof EmailForm)[]) {
      if (!form[field].trim()) nextErrors[field] = 'This field is required.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const existing = campaigns.find((campaign) => campaign.id === editingId)
    const campaign: EmailCampaign = {
      id: editingId ?? `email-${Date.now()}`,
      ...form,
      status: 'Draft',
      openRate: existing?.openRate ?? 0,
      clickRate: existing?.clickRate ?? 0,
      updatedAt: new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date()),
    }
    const next = editingId
      ? campaigns.map((item) => item.id === editingId ? campaign : item)
      : [campaign, ...campaigns]
    if (persist(next)) {
      toast({ title: editingId ? 'Draft updated' : 'Draft saved', description: 'This example campaign is saved on this device.' , variant: 'success' })
      beginNew()
    }
  }

  const duplicateCampaign = (campaign: EmailCampaign) => {
    const duplicate = { ...campaign, id: `email-${Date.now()}`, name: `${campaign.name} copy`, status: 'Draft' as const, openRate: 0, clickRate: 0, updatedAt: new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date()) }
    persist([duplicate, ...campaigns])
    toast({ title: 'Campaign duplicated', description: 'A copy was added as a draft.', variant: 'success' })
  }

  const deleteCampaign = (campaign: EmailCampaign) => {
    if (persist(campaigns.filter((item) => item.id !== campaign.id))) {
      if (editingId === campaign.id) beginNew()
      toast({ title: 'Campaign deleted', description: 'The example campaign was removed.', variant: 'success' })
    }
  }

  const columns: DataTableColumn<EmailCampaign>[] = [
    { key: 'name', header: 'Campaign', render: (row) => <div className="min-w-36"><p className="font-medium">{row.name}</p><p className="mt-1 text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{row.subject}</p></div> },
    { key: 'audience', header: 'Audience', render: (row) => row.audience },
    { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone(row.status)}>{row.status}</Badge> },
    { key: 'open-rate', header: 'Open rate', render: (row) => row.status === 'Sent' ? `${row.openRate.toFixed(1)}%` : '—' },
    { key: 'click-rate', header: 'Click rate', render: (row) => row.status === 'Sent' ? `${row.clickRate.toFixed(1)}%` : '—' },
    { key: 'updated', header: 'Last updated', render: (row) => row.updatedAt },
    { key: 'actions', header: 'Actions', render: (row) => <div className="flex items-center gap-1"><Button type="button" variant="ghost" className="h-9 px-2" aria-label={`Edit ${row.name}`} onClick={() => editCampaign(row)}><Pencil className="h-4 w-4" /></Button><Button type="button" variant="ghost" className="h-9 px-2" aria-label={`Duplicate ${row.name}`} onClick={() => duplicateCampaign(row)}><Copy className="h-4 w-4" /></Button><Button type="button" variant="ghost" className="h-9 px-2" aria-label={`Delete ${row.name}`} onClick={() => deleteCampaign(row)}><Trash2 className="h-4 w-4" /></Button></div> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/dashboard' }, { label: 'Email marketing' }]}
        title="Email marketing"
        description="Plan and review email campaigns. Sending is not connected yet."
        action={<Button type="button" onClick={beginNew}><Plus className="h-4 w-4" aria-hidden="true" />New email</Button>}
      />

      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="brand">Example data</Badge>
        <p className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Campaigns and performance shown here are sample data. No emails are sent.</p>
      </div>

      <section aria-label="Email campaign summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Campaigns" value={String(metrics.count)} detail="Example campaign list" />
        <StatCard label="Drafts" value={String(metrics.drafts)} detail="Ready for review" />
        <StatCard label="Average open rate" value={metrics.openRate} detail="Sent sample campaigns" />
        <StatCard label="Average click rate" value={metrics.clickRate} detail="Sent sample campaigns" />
      </section>

      <section aria-labelledby="campaign-list-title" className="space-y-3">
        <div><h2 id="campaign-list-title" className="text-lg font-semibold">Email campaigns</h2><p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Review, edit, duplicate or remove example campaigns.</p></div>
        {campaigns.length ? <>
          <div className="hidden md:block"><DataTable label="Email campaigns" columns={columns} rows={campaigns} /></div>
          <div className="space-y-3 md:hidden">{campaigns.map((campaign) => <Card key={campaign.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="font-semibold">{campaign.name}</h3><p className="mt-1 break-words text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{campaign.subject}</p></div><Badge tone={statusTone(campaign.status)}>{campaign.status}</Badge></div>
            <p className="text-sm">Audience: {campaign.audience}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]"><span>Open: {campaign.status === 'Sent' ? `${campaign.openRate.toFixed(1)}%` : '—'}</span><span>Click: {campaign.status === 'Sent' ? `${campaign.clickRate.toFixed(1)}%` : '—'}</span></div>
            <p className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Updated {campaign.updatedAt}</p>
            <div className="flex flex-wrap gap-2"><Button type="button" variant="outline" className="h-10 px-3" onClick={() => editCampaign(campaign)}><Pencil className="h-4 w-4" />Edit</Button><Button type="button" variant="outline" className="h-10 px-3" onClick={() => duplicateCampaign(campaign)}><Copy className="h-4 w-4" />Duplicate</Button><Button type="button" variant="outline" className="h-10 px-3" onClick={() => deleteCampaign(campaign)}><Trash2 className="h-4 w-4" />Delete</Button></div>
          </Card>)}</div>
        </> : <EmptyState title="No email campaigns yet" description="Create an email draft to see it in your campaign list." action={<Button type="button" onClick={beginNew}><Plus className="h-4 w-4" />New email</Button>} />}
      </section>

      <section id="email-editor" aria-labelledby="email-editor-title" className="scroll-mt-6">
        <Card className="p-4 sm:p-6">
          <div className="mb-5"><h2 id="email-editor-title" className="text-lg font-semibold">{editingId ? 'Edit email draft' : 'New email'}</h2><p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Create a draft and preview its message. Sending is not connected yet.</p></div>
          {storageError && <p role="alert" className="mb-4 text-sm text-danger-600">Browser storage is unavailable. Changes may not be saved.</p>}
          <div className="grid gap-6 lg:grid-cols-2">
            <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); saveDraft() }} noValidate>
              <Input label="Campaign name" value={form.name} onChange={(event) => updateField('name', event.target.value)} error={errors.name} required maxLength={100} placeholder="e.g. Product update" />
              <Input label="Subject" value={form.subject} onChange={(event) => updateField('subject', event.target.value)} error={errors.subject} required maxLength={160} placeholder="Write an email subject" />
              <Input label="Audience" value={form.audience} onChange={(event) => updateField('audience', event.target.value)} error={errors.audience} required maxLength={120} placeholder="e.g. Active advertisers" />
              <div className="flex flex-col gap-1.5"><label htmlFor="email-message" className="text-sm font-medium">Message</label><textarea id="email-message" required maxLength={5000} value={form.message} onChange={(event) => updateField('message', event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'email-message-error' : undefined} placeholder="Write your email message" className={`min-h-40 w-full resize-y rounded-lg border bg-white px-3 py-2.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 ${errors.message ? 'border-danger-600' : 'border-black/12'}`} />{errors.message && <p id="email-message-error" className="text-sm text-danger-600" role="alert">{errors.message}</p>}</div>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap"><Button type="submit">Save draft</Button><Button type="button" variant="outline" disabled aria-describedby="email-send-note">Send email</Button>{editingId && <Button type="button" variant="ghost" onClick={beginNew}>Cancel edit</Button>}</div>
              <p id="email-send-note" className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Sending is not connected yet. Saving creates a local draft only.</p>
            </form>
            <div className="min-w-0">
              <h3 className="mb-2 text-sm font-semibold">Live preview</h3>
              <Card className="min-h-64 overflow-hidden p-4 sm:p-5"><div className="border-b border-black/12 pb-3"><p className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">To: {form.audience.trim() || 'Audience'}</p><p className="mt-2 break-words font-semibold">{form.subject.trim() || 'Email subject'}</p></div><p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6">{form.message.trim() || 'Your message preview will appear here as you write.'}</p><p className="mt-6 border-t border-black/12 pt-3 text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Sent by {form.name.trim() || 'Campaign name'} · Example preview</p></Card>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}
