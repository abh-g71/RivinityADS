'use client'

import Link from 'next/link'
import { useMemo, useState, type FormEvent } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { useToast } from '@/components/shared/Toast'
import {
  createMockAdCode,
  mockVerificationCode,
  publisherAdFormats,
  publisherWebsiteCategories,
  type PublisherWebsite,
} from '@/data/publisher'
import { usePublisherData } from '@/components/shared/PublisherDataProvider'

const domainPattern = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i

export default function PublisherWebsitesPage() {
  const { websites, addWebsite, markWebsiteVerified } = usePublisherData()
  const [domain, setDomain] = useState('')
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const [touched, setTouched] = useState({ domain: false, category: false })
  const [selectedWebsiteId, setSelectedWebsiteId] = useState(
    websites.find((website) => website.status === 'Pending')?.id ?? '',
  )
  const [tipsVisible, setTipsVisible] = useState(true)
  const [activeCode, setActiveCode] = useState<{ key: string; code: string } | null>(null)
  const [copyMessages, setCopyMessages] = useState<Record<string, string>>({})
  const toast = useToast()

  const normalizedDomain = domain.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '')
  const domainError = !normalizedDomain
    ? 'Enter a domain.'
    : !domainPattern.test(normalizedDomain)
      ? 'Enter a valid domain, such as example.com.'
      : websites.some((website) => website.domain === normalizedDomain.toLowerCase())
        ? 'This domain has already been added.'
        : undefined
  const categoryError = category ? undefined : 'Choose a category.'
  const selectedWebsite = websites.find((website) => website.id === selectedWebsiteId)
  const filteredWebsites = useMemo(
    () => websites.filter((website) => website.domain.toLowerCase().includes(query.trim().toLowerCase())),
    [query, websites],
  )

  function handleAddWebsite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTouched({ domain: true, category: true })
    if (domainError || categoryError) return

    const newWebsite: PublisherWebsite = {
      id: `website-${Date.now()}`,
      domain: normalizedDomain.toLowerCase(),
      status: 'Pending',
      addedDate: new Date().toISOString().slice(0, 10),
      category,
    }
    addWebsite(newWebsite)
    setSelectedWebsiteId(newWebsite.id)
    setDomain('')
    setCategory('')
    setTouched({ domain: false, category: false })
    toast({ title: 'Website added', description: 'Ownership remains pending until you complete verification.', variant: 'success' })
  }

  function verifySelectedWebsite() {
    if (!selectedWebsite) return
    if (selectedWebsite.status === 'Verified') {
      toast({ title: 'Website already verified', description: 'This is only a local prototype status.' })
      return
    }
    // Real website ownership verification and publisher permissions must be enforced by the backend.
    markWebsiteVerified(selectedWebsite.id)
    toast({ title: 'Verification complete', description: 'No website was contacted or checked.', variant: 'success' })
  }

  async function copyAdCode(key: string, code: string) {
    try {
      await navigator.clipboard.writeText(code)
      setCopyMessages((current) => ({ ...current, [key]: 'Copied to clipboard.' }))
      toast({ title: 'Ad code copied', description: 'The reserved .example code does not serve ads.', variant: 'success' })
    } catch (error) {
      console.error('Unable to copy mock ad code', error)
      setCopyMessages((current) => ({ ...current, [key]: 'Clipboard unavailable. Select and copy the code manually.' }))
      toast({ title: 'Could not copy ad code', description: 'Select and copy the displayed code manually.', variant: 'error' })
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100svh-68px)] w-full max-w-7xl flex-col gap-3 lg:-mt-4 lg:-mb-6 lg:h-[calc(100svh-68px)] lg:min-h-0 lg:overflow-hidden">
      <PageHeader
        breadcrumbs={[{ label: 'Publisher', href: '/publisher' }, { label: 'Websites' }]}
        title="Websites"
        description="Add a site and preview ownership verification and ad unit code."
        className="mb-0 shrink-0"
        action={<Link href="#add-website" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--ra-cta,#000000)] px-5 text-sm font-semibold text-white hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Add website</Link>}
      />

      {tipsVisible && (
        <Card className="shrink-0 p-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--ra-ink,#000000)]">Three steps to prepare a site</h2>
              <ol className="mt-1 grid gap-x-3 gap-y-1 text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] sm:grid-cols-3">
                <li><span className="mr-1 font-semibold text-[var(--ra-ink,#000000)]">1.</span>Add and categorize your website.</li>
                <li><span className="mr-1 font-semibold text-[var(--ra-ink,#000000)]">2.</span>Complete the ownership check.</li>
                <li><span className="mr-1 font-semibold text-[var(--ra-ink,#000000)]">3.</span>Create placements and copy code.</li>
              </ol>
            </div>
            <Button
              type="button"
              variant="ghost"
              className="h-9 shrink-0 px-3 py-1 text-xs"
              onClick={() => {
                setTipsVisible(false)
                toast({ title: 'Setup tips dismissed' })
              }}
              aria-label="Dismiss setup tips"
            >
              Dismiss
            </Button>
          </div>
        </Card>
      )}

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
        <section aria-label="Your websites" className="flex min-h-0 min-w-0 flex-col gap-3">
          <Input
            id="website-search"
            label="Search websites"
            type="search"
            compact
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by domain"
          />
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
            {filteredWebsites.length ? filteredWebsites.map((website) => (
              <Card key={website.id} className="p-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="break-all font-semibold text-[var(--ra-ink,#000000)]">{website.domain}</h2>
                    <p className="mt-1 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{website.category} · Added {website.addedDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone={website.status === 'Verified' ? 'success' : 'warning'}>{website.status}</Badge>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSelectedWebsiteId(website.id)}
                      aria-label={`Select ${website.domain} for verification`}
                    >
                      {website.status === 'Verified' ? 'View verification' : 'Verify ownership'}
                    </Button>
                  </div>
                </div>
                <details className="mt-3 rounded-lg border border-black/12 p-3">
                  <summary className="cursor-pointer font-medium text-[var(--ra-ink,#000000)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">
                    Ad units for {website.domain}
                  </summary>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {publisherAdFormats.map((format) => {
                      const key = `${website.id}-${format}`
                      const code = createMockAdCode(key)
                      const codeIsActive = activeCode?.key === key
                      return (
                        <section key={format} className="min-w-0 rounded-lg bg-[var(--ra-soft,rgba(0,0,0,0.03))] p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-medium text-[var(--ra-ink,#000000)]">{format}</h3>
                            <div className="flex gap-2">
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                  setActiveCode({ key, code })
                                  toast({ title: 'Ad code ready', description: 'This code uses a reserved .example endpoint.' })
                                }}
                              >
                                Get code
                              </Button>
                              <Button
                                type="button"
                                variant="outline"
                                disabled={!codeIsActive}
                                onClick={() => copyAdCode(key, code)}
                              >
                                Copy
                              </Button>
                            </div>
                          </div>
                          {codeIsActive && (
                            <div className="mt-3">
                              <pre className="overflow-x-auto rounded-lg bg-dark-card p-3 text-sm text-white"><code>{activeCode.code}</code></pre>
                              {copyMessages[key] && <p role="status" className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{copyMessages[key]}</p>}
                              <p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Preview only; no ads are delivered.</p>
                            </div>
                          )}
                        </section>
                      )
                    })}
                  </div>
                </details>
              </Card>
            )) : (
              <EmptyState
                title={websites.length ? 'No matching websites' : 'No websites yet'}
                description={websites.length ? 'Try another domain search.' : 'Add a website to begin the publisher setup.'}
              />
            )}
          </div>
        </section>

        <aside aria-label="Website setup" className="grid min-h-0 gap-3 lg:grid-rows-2">
        <Card id="add-website" className="min-h-0 overflow-y-auto p-3">
          <h2 className="text-base font-semibold text-[var(--ra-ink,#000000)]">Add a website</h2>
          <form className="mt-3 space-y-3" onSubmit={handleAddWebsite} noValidate>
            <Input
              id="publisher-domain"
              label="Domain"
              compact
              name="domain"
              placeholder="example.com"
              autoComplete="url"
              value={domain}
              onChange={(event) => setDomain(event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, domain: true }))}
              error={touched.domain ? domainError : undefined}
            />
            <Select
              id="publisher-category"
              label="Category"
              compact
              name="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, category: true }))}
              error={touched.category ? categoryError : undefined}
              options={[
                { value: '', label: 'Choose a category' },
                ...publisherWebsiteCategories.map((option) => ({ value: option, label: option })),
              ]}
            />
            <Button type="submit">Add website</Button>
          </form>
        </Card>

        <Card id="verify-website" className="min-h-0 overflow-y-auto p-3">
          <h2 className="text-base font-semibold text-[var(--ra-ink,#000000)]">Verify ownership</h2>
          {selectedWebsite ? (
            <>
              <p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
                Add this verification tag to <span className="font-medium text-[var(--ra-ink,#000000)]">{selectedWebsite.domain}</span>:
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-dark-card p-3 text-sm text-white">
                <code>{mockVerificationCode}</code>
              </pre>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Button type="button" onClick={verifySelectedWebsite} disabled={selectedWebsite.status === 'Verified'}>
                  {selectedWebsite.status === 'Verified' ? 'Verified' : 'Verify'}
                </Button>
                <p className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
                  {selectedWebsite.status === 'Verified' ? 'Verification complete.' : 'No site check is performed.'}
                </p>
              </div>
            </>
          ) : (
            <EmptyState title="No website selected" description="Add a website or select one above to preview its verification instructions." />
          )}
        </Card>
        </aside>
      </div>
    </div>
  )
}
