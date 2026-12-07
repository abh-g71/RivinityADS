'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/Card'
import { DataTable } from '@/components/shared/DataTable'
import type { DataTableColumn } from '@/components/shared/DataTable'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { Select } from '@/components/ui/Select'
import { publisherAdFormats, mockPublisherStatistics, type PublisherStatisticsRow } from '@/data/publisher'
import { usePublisherData } from '@/components/shared/PublisherDataProvider'

function ImpressionsLineChart({ rows }: { rows: PublisherStatisticsRow[] }) {
  const width = 720
  const height = 240
  const padding = 32
  const maxImpressions = Math.max(1, ...rows.map((row) => row.impressions))
  const points = rows.map((row, index) => {
    const x = rows.length === 1
      ? width / 2
      : padding + index * ((width - padding * 2) / (rows.length - 1))
    const y = height - padding - (row.impressions / maxImpressions) * (height - padding * 2)
    return { x, y, row }
  })

  return (
    <div className="overflow-x-auto">
      <svg
        role="img"
        aria-label="Impressions by date"
        viewBox={`0 0 ${width} ${height}`}
        className="h-full max-h-full min-w-[560px] w-full"
      >
        <title>Impressions by date</title>
        {[0, 1, 2, 3].map((line) => {
          const y = padding + line * ((height - padding * 2) / 3)
          return <line key={line} x1={padding} y1={y} x2={width - padding} y2={y} className="stroke-black/12" />
        })}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} className="stroke-black/20" />
        {points.length > 1 && (
          <polyline
            points={points.map(({ x, y }) => `${x},${y}`).join(' ')}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            className="text-[var(--ra-ink,#000000)]"
          />
        )}
        {points.map(({ x, y, row }) => (
          <g key={row.id}>
            <title>{`${row.date}: ${row.impressions.toLocaleString('en-IN')} impressions`}</title>
            <circle cx={x} cy={y} r="5" className="fill-brand-600" />
            <text x={x} y={height - 8} textAnchor="middle" className="fill-black/60 text-sm">{row.date}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function PublisherStatisticsPage() {
  const { websites } = usePublisherData()
  const [range, setRange] = useState('7-days')
  const [website, setWebsite] = useState('')
  const [format, setFormat] = useState('')
  const rows = useMemo(
    () => {
      const start = new Date()
      if (range === '7-days') start.setDate(start.getDate() - 6)
      else if (range === '30-days') start.setDate(start.getDate() - 29)
      else start.setDate(1)
      start.setHours(0, 0, 0, 0)
      const end = new Date()
      end.setHours(23, 59, 59, 999)
      return mockPublisherStatistics.filter((row) => {
        const rowDate = new Date(`${row.date}T00:00:00`)
        return (!website || row.website === website)
          && (!format || row.format === format)
          && rowDate >= start
          && rowDate <= end
      })
    },
    [format, range, website],
  )

  const columns: DataTableColumn<PublisherStatisticsRow>[] = [
    { key: 'date', header: 'Date', render: (row) => row.date },
    { key: 'website', header: 'Website', render: (row) => row.website },
    { key: 'format', header: 'Ad unit', render: (row) => row.format },
    { key: 'impressions', header: 'Impressions', render: (row) => row.impressions.toLocaleString('en-IN') },
    { key: 'clicks', header: 'Clicks', render: (row) => row.clicks.toLocaleString('en-IN') },
    { key: 'ctr', header: 'CTR', render: (row) => row.ctr },
    { key: 'earnings', header: 'Earnings', render: (row) => row.earnings },
  ]

  return (
    <div className="mx-auto flex min-h-[calc(100svh-68px)] w-full max-w-7xl flex-col gap-3 lg:-mt-4 lg:-mb-6 lg:h-[calc(100svh-68px)] lg:min-h-0 lg:overflow-hidden">
      <PageHeader
        breadcrumbs={[{ label: 'Publisher', href: '/publisher' }, { label: 'Statistics' }]}
        title="Statistics"
        description=""
        className="mb-0 shrink-0"
        action={<Link href="/publisher/earnings" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-black/12 bg-white px-5 text-sm font-semibold text-[var(--ra-ink,#000000)] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]">View earnings</Link>}
      />

      <Card className="grid shrink-0 gap-3 p-3 sm:grid-cols-3">
        <Select
          label="Date range"
          compact
          value={range}
          onChange={(event) => setRange(event.target.value)}
          options={[
            { value: '7-days', label: 'Last 7 days' },
            { value: '30-days', label: 'Last 30 days' },
            { value: 'this-month', label: 'This month' },
          ]}
        />
        <Select
          label="Website"
          compact
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          options={[
            { value: '', label: 'All websites' },
            ...websites.map((site) => ({ value: site.domain, label: site.domain })),
          ]}
        />
        <Select
          label="Ad unit"
          compact
          value={format}
          onChange={(event) => setFormat(event.target.value)}
          options={[
            { value: '', label: 'All ad units' },
            ...publisherAdFormats.map((item) => ({ value: item, label: item })),
          ]}
        />
      </Card>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-2">
        <Card className="flex min-h-0 flex-col p-3">
          <h2 className="mb-2 shrink-0 text-base font-semibold text-[var(--ra-ink,#000000)]">Impressions over time</h2>
          <div className="min-h-0 flex-1 overflow-auto"><ImpressionsLineChart rows={rows} /></div>
          {!rows.length && (
            <p role="status" className="shrink-0 pt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
              No time-series data is configured. The chart does not infer or invent data points.
            </p>
          )}
        </Card>

        <Card className="flex min-h-0 flex-col p-0">
          <div className="min-h-0 flex-1 overflow-auto">
            {rows.length ? (
              <DataTable label="Publisher statistics" columns={columns} rows={rows} />
            ) : (
              <EmptyState
                title="No statistics available"
                description="There are no rows for this selection. Try another filter or return when data is available."
              />
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
