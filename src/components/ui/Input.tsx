import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
  errorTextClassName?: 'text-sm'
  compact?: boolean
}

export function Input({ label, error, errorTextClassName = 'text-sm', compact = false, className = '', id, ...props }: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`

  return (
    <div className={`flex flex-col ${compact ? 'gap-1' : 'gap-1.5'}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-[var(--ra-ink,#000000)]">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={error ? errorId : props['aria-describedby']}
        className={`${compact ? 'h-9 py-1.5' : 'h-11'} rounded-lg border bg-white px-3 text-sm text-[var(--ra-ink,#000000)] placeholder:text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[var(--ra-soft,rgba(0,0,0,0.03))] disabled:text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] motion-reduce:transition-none ${
          error ? 'border-danger-600' : 'border-black/12'
        } ${className}`}
        {...props}
      />
      {error && <p id={errorId} className={`${errorTextClassName} text-danger-600`}>{error}</p>}
    </div>
  )
}
