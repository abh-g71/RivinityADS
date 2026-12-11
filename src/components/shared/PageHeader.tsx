import type { ReactNode } from 'react'

export type PageCrumb = { label: string; href?: string }

type PageHeaderProps = {
  breadcrumbs?: PageCrumb[]
  title: string
  description?: string
  action?: ReactNode
  className?: string
  titleOnly?: boolean
}

export function PageHeader({ title, action, className = '' }: PageHeaderProps) {
  return (
    <header className={`mb-3 flex flex-wrap items-center justify-between gap-3 ${className}`}>
      <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1 className="text-xl font-semibold tracking-tight text-[var(--ra-ink,#000000)]">{title}</h1>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  )
}
