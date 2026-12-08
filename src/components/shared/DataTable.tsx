import type { ReactNode } from 'react'

export type DataTableColumn<T> = {
  key: string
  header: string
  render: (row: T) => ReactNode
}

type DataTableProps<T extends { id: string }> = {
  columns: DataTableColumn<T>[]
  rows: T[]
  label: string
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  label,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-black/[0.08] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05),0_8px_24px_rgba(15,23,42,0.035)] no-scrollbar">
      <table className="w-full min-w-[640px] text-left text-sm" aria-label={label}>
        <thead className="border-b border-black/12 bg-white text-xs font-semibold uppercase tracking-wide text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
          <tr>
            {columns.map((column) => <th key={column.key} scope="col" className="px-4 py-3">{column.header}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-black/[0.06] text-[var(--ra-ink,#000000)]">
          {rows.map((row) => (
            <tr key={row.id} className="transition-colors hover:bg-[#F6F7F6] motion-reduce:transition-none">
              {columns.map((column) => <td key={column.key} className="px-4 py-2.5">{column.render(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
