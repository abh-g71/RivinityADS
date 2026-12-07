import type { ReactNode, SVGProps } from 'react'

type SketchProps = SVGProps<SVGSVGElement> & { title?: string }

function Sketch({ title, children, ...props }: SketchProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      stroke="#111827"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  )
}

export function InkAiSparkSketch(props: SketchProps) {
  return (
    <Sketch title="Fountain pen drawing an advertisement card" {...props}>
      {/* Ad card silhouette and printed layout */}
      <path d="M31 23h101l16 15v78H31z" strokeWidth="2.2" />
      <path d="M132 23v17h16M40 34h79M40 42h43" strokeWidth="1.1" />
      <path d="M42 55h77v34H42z" strokeWidth="1.4" />
      <path d="M48 81c8-12 14-15 22-9 5-7 10-10 17-8 8 2 14 8 24 7" strokeWidth="1.2" />
      <path d="M49 95h60m-60 6h47m-47 6h54" strokeWidth="1.1" />
      {/* Fine cross-hatching under the card */}
      <path d="m38 120 20-8m-9 8 20-8m-9 8 20-8m-9 8 20-8m-9 8 20-8m-9 8 20-8" strokeWidth="0.7" />
      {/* Oversized nib drawing across the card */}
      <path d="m102 108 35-65 20-22-5 30-35 65-15 10z" strokeWidth="2.5" />
      <path d="m137 43 15 8m-50 57 13 8m6-18 13 7m-7-18 14 7m-7-18 14 7m-7-18 14 7" strokeWidth="1" />
      <path d="m102 108 16 8-13 10-3-18Z" strokeWidth="1.4" />
      <circle cx="125" cy="72" r="2.2" strokeWidth="1.3" />
      <path d="m155 17 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" strokeWidth="1.3" />
      <path d="m20 72 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" strokeWidth="1" />
    </Sketch>
  )
}

export function InkAdvertiserSketch(props: SketchProps) {
  return (
    <Sketch title="Folded newspaper beside a classic megaphone" {...props}>
      {/* Folded broadsheet */}
      <path d="M17 46 91 29l13 67-73 20-14-70Z" strokeWidth="2.2" />
      <path d="m91 29 19 12 14 68-20-13M17 46l19 13 68-16" strokeWidth="1.3" />
      <path d="m36 59 8 48m8-52 8 48m8-52 8 48m8-52 8 48" strokeWidth="0.8" />
      <path d="m41 68 40-11m-38 17 30-8m-29 14 38-10m-37 17 27-7m-26 14 36-10" strokeWidth="1.1" />
      <path d="m39 56 39-11m-36 6 25-7" strokeWidth="2" />
      <path d="m25 50 12 9m-8 2 12 8m-9 2 12 8m-9 2 12 8m-9 2 12 8" strokeWidth="0.75" />
      {/* Classic megaphone */}
      <path d="m81 77 52-27c5-3 11 1 10 7l-4 37c-1 6-8 8-12 4L91 76" strokeWidth="2.7" />
      <path d="m83 77-6 13c-2 5 1 10 6 11l13 3 7-21" strokeWidth="2" />
      <path d="m93 84 8 27 12-4-8-28" strokeWidth="2.4" />
      <path d="m108 70 26-14m-23 21 29-2m-29 10 26 11" strokeWidth="1.1" />
      <path d="m143 47 7-5m-6 46 9 3m-6-24h11" strokeWidth="1.2" />
      {/* Shadow hatching */}
      <path d="m28 122 16-5m-5 7 17-5m-5 7 17-5m28 0 9-3m0 5 9-3m0 5 9-3" strokeWidth="0.8" />
      <path d="M14 126h151" strokeWidth="1" />
    </Sketch>
  )
}

export function InkEmptyStateSketch(props: SketchProps) {
  return (
    <Sketch title="Magnifying glass resting over a blank ruled ledger" {...props}>
      {/* Open ledger sheet */}
      <path d="M19 20h104c7 0 12 5 12 12v83H30c-6 0-11-5-11-11V20Z" strokeWidth="2.1" />
      <path d="M30 20v95m0-88h94m-94 16h94m-94 16h94m-94 16h94m-94 16h94m-94 16h94" strokeWidth="0.85" />
      <path d="M40 35h15m-15 16h15m-15 16h15m-15 16h15m-15 16h15" strokeWidth="0.8" />
      <path d="M63 35h47m-47 16h47m-47 16h47m-47 16h47m-47 16h47" strokeWidth="0.6" strokeDasharray="1 3" />
      <path d="M19 116c6 5 12 7 18 7h103" strokeWidth="1.1" />
      {/* Resting magnifying glass */}
      <circle cx="106" cy="69" r="23" fill="white" strokeWidth="2.6" />
      <circle cx="106" cy="69" r="17" strokeWidth="0.9" />
      <path d="m122 86 30 31c4 4 10-2 6-6l-29-31" strokeWidth="3" />
      <path d="m129 91 20 21m-14-27 7 7" strokeWidth="0.9" />
      {/* Fine cross-hatched cast shadow */}
      <path d="m81 100 13-9m-10 13 14-10m-10 14 14-10m-10 14 14-10m-10 14 14-10m-10 14 14-10m-5-24 11-8m-8 12 10-7" strokeWidth="0.75" />
      <path d="m139 123 5-4m1 7 5-4m2 7 5-4m-41 2 5-4m3 7 5-4" strokeWidth="0.8" />
      <path d="M16 129h151" strokeWidth="1" />
    </Sketch>
  )
}
