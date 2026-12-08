'use client'

import { useMemo, useState } from 'react'
import { DataTable } from '@/components/shared/DataTable'
import { SegmentedControl } from '@/components/shared/SegmentedControl'
import type { DataTableColumn } from '@/components/shared/DataTable'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { Card } from '@/components/ui/Card'
import { mockDailyEarnings, mockWebsiteEarnings, mockPublisherDashboardSites, type EarningsRow } from '@/data/publisher'
import Link from 'next/link'

type EarningsView = 'daily' | 'website'

export default function PublisherEarningsPage() {
  const [range, setRange] = useState('7-days')
  const [view, setView] = useState<EarningsView>('daily')
  const rows = useMemo(() => {
    const source = view === 'daily' ? mockDailyEarnings : mockWebsiteEarnings
    if (view === 'website') return source
    const start = new Date()
    if (range === '7-days') start.setDate(start.getDate() - 6)
    else if (range === '30-days') start.setDate(start.getDate() - 29)
    else start.setDate(1)
    start.setHours(0, 0, 0, 0)
    const end = new Date()
    end.setHours(23, 59, 59, 999)
    return source.filter((row) => {
      const rowDate = new Date(`${row.date}T00:00:00`)
      return rowDate >= start && rowDate <= end
    })
  }, [range, view])

  const columns: DataTableColumn<EarningsRow>[] = [
    { key: 'date', header: view === 'daily' ? 'Date' : 'Website', render: (row) => row.date },
    { key: 'impressions', header: 'Impressions', render: (row) => row.impressions },
    { key: 'clicks', header: 'Clicks', render: (row) => row.clicks },
    { key: 'ctr', header: 'CTR', render: (row) => row.ctr },
    { key: 'earnings', header: 'Earnings', render: (row) => row.earnings },
  ]

  const totalEarnings = mockPublisherDashboardSites.reduce((total, site) => total + site.earnings, 0)
  const totalImpressions = mockPublisherDashboardSites.reduce((total, site) => total + site.impressions, 0)
  const ecpm = totalImpressions ? totalEarnings / totalImpressions * 1000 : 0
  const inr = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`

  return (
    <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col gap-3 py-3">
      <PageHeader
        breadcrumbs={[{ label: 'Publisher', href: '/publisher' }, { label: 'Earnings' }]}
        title="Earnings"
        description=""
        className="mb-0 shrink-0"
        action={<Link href="/publisher/statistics" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-black/12 bg-white px-5 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">View statistics</Link>}
      />

      <div className="grid shrink-0 grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'Total earnings', value: inr(totalEarnings) },
          { label: 'This month', value: inr(totalEarnings) },
          { label: 'Pending payout', value: inr(totalEarnings) },
          { label: 'eCPM', value: `₹${ecpm.toFixed(2)}` },
        ].map((item) => (
          <Card key={item.label} className="p-3">
            <p className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{item.label}</p>
            <p className="mt-1 truncate text-xl font-semibold tabular-nums text-[var(--ra-ink,#000000)]">{item.value}</p>
          </Card>
        ))}
      </div>

      <div className="flex shrink-0 flex-wrap items-end justify-between gap-3">
        <SegmentedControl label="Date range" items={[{ value: '7-days', label: '7 days' }, { value: '30-days', label: '30 days' }, { value: 'this-month', label: 'This month' }]} value={range} onChange={setRange} />
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3">
        <SegmentedControl label="Earnings breakdown" items={[{ value: 'daily', label: 'Daily' }, { value: 'website', label: 'By Website' }]} value={view} onChange={setView} />
        <div id="earnings-panel">
          <Card className="p-0">
              {rows.length ? (
                <DataTable label={`${view === 'daily' ? 'Daily' : 'Website'} earnings`} columns={columns} rows={rows} />
              ) : (
                <EmptyState
                  title="No earnings for this period"
                  description="Earnings will appear here when data is available."
                />
              )}
          </Card>
        </div>
      </div>
    </div>
  )
}
