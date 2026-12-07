import type { ReactNode } from 'react'
import { FileText } from 'lucide-react'
import { Card } from '@/components/ui/Card'

type EmptyStateProps = {
  title: string
  description: string
  action?: ReactNode
  illustration?: ReactNode
}

export function EmptyState({ title, description, action, illustration }: EmptyStateProps) {
  return (
    <Card className="px-6 py-8">
      {illustration && <div className="mx-auto mb-3 flex justify-center">{illustration}</div>}
      {!illustration && <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ra-soft,rgba(0,0,0,0.03))] text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]" aria-hidden="true">
        <FileText className="h-5 w-5" />
      </div>}
      <h3 className="text-lg font-semibold text-[var(--ra-ink,#000000)]">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </Card>
  )
}
