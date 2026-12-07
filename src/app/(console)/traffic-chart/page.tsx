'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { DataTable } from '@/components/shared/DataTable'
import type { DataTableColumn } from '@/components/shared/DataTable'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { Select } from '@/components/ui/Select'
import { advertiserAdUnits, advertiserCountries, advertiserDevices, advertiserTrafficTypes, mockAdvertiserTraffic, type TrafficSample } from '@/data/advertiser'

function TrafficBarChart({ rows }: { rows: TrafficSample[] }) {
  const values = rows.map((row) => Number(row.dailyImpressions.replaceAll(',', '')))
  const maxValue = Math.max(1, ...values)
  const chartWidth = Math.max(420, rows.length * 140)
  const chartHeight = 220
  const plotHeight = 150
  const barWidth = 56

  return (
    <div className="overflow-x-auto">
      <svg
        role="img"
        aria-label="Daily impressions by country"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-44 min-w-[420px] w-full"
      >
        <title>Daily impressions by country</title>
        <line x1="20" y1={plotHeight} x2={chartWidth - 20} y2={plotHeight} className="stroke-black/20" />
        {rows.map((row, index) => {
          const value = Number(row.dailyImpressions.replaceAll(',', ''))
          const height = Math.max(2, (value / maxValue) * (plotHeight - 22))
          const x = 56 + index * 140
          const y = plotHeight - height
          return (
            <g key={row.id}>
              <title>{`${row.country}: ${row.dailyImpressions} daily impressions`}</title>
              <rect x={x} y={y} width={barWidth} height={height} rx="8" className="fill-brand-600" />
              <text x={x + barWidth / 2} y={y - 7} textAnchor="middle" className="fill-foreground text-sm">{row.dailyImpressions}</text>
              <text x={x + barWidth / 2} y="196" textAnchor="middle" className="fill-black/60 text-sm">{row.country}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default function TrafficChartPage() {
  const [adUnit, setAdUnit] = useState('')
  const [traffic, setTraffic] = useState('')
  const [device, setDevice] = useState('')
  const [country, setCountry] = useState('')
  const [os, setOs] = useState('')

  const visibleRows = mockAdvertiserTraffic.filter((row) => !country || row.country === country)
  const illustrativeFilters = Boolean(traffic || device || os)
  const columns: DataTableColumn<TrafficSample>[] = [
    { key: 'country', header: 'Country', render: (row) => row.country },
    { key: 'impressions', header: 'Daily impressions', render: (row) => row.dailyImpressions },
    { key: 'cpm', header: 'Recommended CPM (₹)', render: (row) => row.recommendedCpm },
    {
      key: 'campaign',
      header: 'Action',
      render: (row) => (
        <Link
          href={`/campaigns/new?${new URLSearchParams({ country: row.country, adUnit }).toString()}`}
          onClick={(event) => {
            event.preventDefault()
            window.dispatchEvent(new CustomEvent('ra:open-campaign-picker', { detail: { href: `/campaigns/new?${new URLSearchParams({ country: row.country, adUnit }).toString()}` } }))
          }}
          className="font-semibold text-[var(--ra-ink,#000000)] hover:underline"
        >
          Create campaign
        </Link>
      ),
    },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-3">
      <PageHeader
        breadcrumbs={[{ label: 'Advertiser' }, { label: 'Traffic Chart' }]}
        title="Traffic Chart"
        description=""
        action={<Link href="/campaigns/new" onClick={(event) => { event.preventDefault(); window.dispatchEvent(new Event('ra:open-campaign-picker')) }} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--ra-cta,#000000)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">Create campaign</Link>}
      />

      <Card className="p-3">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <Select label="Ad unit" value={adUnit} onChange={(event) => setAdUnit(event.target.value)} options={[{ value: '', label: 'Any ad unit' }, ...advertiserAdUnits.map((value) => ({ value, label: value }))]} />
          <Select label="Traffic type" value={traffic} onChange={(event) => setTraffic(event.target.value)} options={[{ value: '', label: 'Any traffic type' }, ...advertiserTrafficTypes.map((value) => ({ value, label: value }))]} />
          <Select label="Device format" value={device} onChange={(event) => setDevice(event.target.value)} options={[{ value: '', label: 'Any device' }, ...advertiserDevices.map((value) => ({ value, label: value }))]} />
          <Select label="Country" value={country} onChange={(event) => setCountry(event.target.value)} options={[{ value: '', label: 'Any country' }, ...advertiserCountries.map((value) => ({ value, label: value }))]} />
          <Select label="OS" value={os} onChange={(event) => setOs(event.target.value)} options={[{ value: '', label: 'Any OS' }, ...['Android', 'iOS', 'Windows', 'macOS'].map((value) => ({ value, label: value }))]} />
        </div>
        <p className="mt-2 text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Only country is applied; the other filters are illustrative.</p>
      </Card>

      <section aria-label="Traffic">
        {visibleRows.length ? (
          <div className="space-y-3">
            <Card className="p-3">
              <h2 className="mb-2 text-base font-semibold text-[var(--ra-ink,#000000)]">Daily impressions by country</h2>
              <TrafficBarChart rows={visibleRows} />
            </Card>
            {illustrativeFilters && <p className="text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Non-country filter selections are not applied.</p>}
            <DataTable label="Traffic chart" columns={columns} rows={visibleRows} />
          </div>
        ) : (
          <EmptyState title="No traffic for this country" description="Choose another country to view its rows." />
        )}
      </section>
    </div>
  )
}
