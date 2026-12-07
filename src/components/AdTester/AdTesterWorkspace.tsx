'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Copy, FileImage, ImagePlus, Monitor, Smartphone, Video, X } from 'lucide-react'
import { ctaOptions, sampleCreatives } from './sample-data'
import type { AdFormat, Creative, MediaAsset, PreviewMode, VariantKey } from './types'

const initialCreatives: Record<VariantKey, Creative> = {
  A: sampleCreatives[0].creative,
  B: sampleCreatives[1].creative,
}

const inputIds = {
  brand: 'creative-brand',
  headline: 'creative-headline',
  description: 'creative-description',
  cta: 'creative-cta',
  destinationUrl: 'creative-url',
  media: 'creative-media',
} as const

function aspectRatio(width: number, height: number) {
  return height ? (width / height).toFixed(2) : '0.00'
}

function dimensionsLabel(media: MediaAsset) {
  if (!media.width || !media.height) return 'Reading media dimensions…'
  return `${media.width.toLocaleString()} × ${media.height.toLocaleString()} · ${aspectRatio(media.width, media.height)}:1`
}

function PillTabs<T extends string>({ label, items, value, onChange }: { label: string; items: readonly T[]; value: T; onChange: (next: T) => void }) {
  return <div role="group" aria-label={label} className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-black/12 bg-white p-0.5">
    {items.map((item) => <button key={item} type="button" aria-pressed={value === item} onClick={() => onChange(item)} className={`h-9 rounded-lg px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 ${value === item ? 'bg-white text-black shadow-[0_1px_2px_rgba(0,0,0,0.08)]' : 'text-black/60 hover:text-black'}`}>{item}</button>)}
  </div>
}

function CreativeEditor({
  creative,
  variant,
  variants,
  onVariantChange,
  onCreativeChange,
  onUpload,
  onRemoveMedia,
  onDimensions,
  onDuplicate,
}: {
  creative: Creative
  variant: VariantKey
  variants: Record<VariantKey, Creative>
  onVariantChange: (next: VariantKey) => void
  onCreativeChange: (key: keyof Creative, value: string) => void
  onUpload: (event: ChangeEvent<HTMLInputElement>) => void
  onRemoveMedia: () => void
  onDimensions: (width: number, height: number) => void
  onDuplicate: () => void
}) {
  const [dragging, setDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const media = creative.media

  return <section aria-labelledby="editor-title" className="rounded-xl border border-black/12 bg-white p-4">
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div><p className="text-xs font-medium text-black/45">Creative setup</p><h2 id="editor-title" className="mt-0.5 mb-2 text-lg font-bold tracking-tight text-black">Edit your ad</h2></div>
      <button type="button" onClick={onDuplicate} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-black/12 px-3 text-xs font-semibold text-black hover:bg-white"><Copy size={14} /> Duplicate A → B</button>
    </div>
    <div className="mt-1 flex items-center gap-2 border-b border-black/12" role="tablist" aria-label="Creative variants">
      {(['A', 'B'] as const).map((key) => <button key={key} role="tab" aria-selected={variant === key} type="button" onClick={() => onVariantChange(key)} className={`h-9 rounded-lg px-3 text-xs font-semibold ${variant === key ? 'bg-black text-white' : 'text-black/55 hover:bg-black/5 hover:text-black'}`}>Variant {key}<span className="ml-1.5 text-inherit opacity-60">{variants[key].brand || 'Untitled'}</span></button>)}
    </div>

    <div className="mt-1 space-y-1.5">
      <label className="block text-sm font-medium text-black" htmlFor={inputIds.brand}>Brand / Advertiser Name
        <input id={inputIds.brand} value={creative.brand} onChange={(event) => onCreativeChange('brand', event.target.value)} className="mt-1 min-h-9 w-full rounded-md border border-black/20 bg-white px-3 py-1.5 text-sm font-normal text-black outline-none placeholder:text-black/45 focus:border-black focus:ring-1 focus:ring-black" placeholder="Your brand name" />
      </label>
      <label className="block text-sm font-medium text-black" htmlFor={inputIds.headline}>Headline <span className="float-right font-normal tabular-nums text-black/45">{creative.headline.length} / 50 recommended</span>
        <input id={inputIds.headline} maxLength={90} value={creative.headline} onChange={(event) => onCreativeChange('headline', event.target.value)} className="mt-1 min-h-9 w-full rounded-md border border-black/20 bg-white px-3 py-1.5 text-sm font-normal text-black outline-none placeholder:text-black/45 focus:border-black focus:ring-1 focus:ring-black" placeholder="Write a clear, specific headline" />
      </label>
      <label className="block text-sm font-medium text-black" htmlFor={inputIds.description}>Description <span className="float-right font-normal tabular-nums text-black/45">{creative.description.length} / 120</span>
        <textarea id={inputIds.description} rows={2} maxLength={240} value={creative.description} onChange={(event) => onCreativeChange('description', event.target.value)} className="mt-1 min-h-0 w-full resize-y rounded-md border border-black/20 bg-white px-3 py-1.5 text-sm font-normal leading-relaxed text-black outline-none placeholder:text-black/45 focus:border-black focus:ring-1 focus:ring-black" placeholder="Explain the value in one or two sentences" />
      </label>
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="block text-sm font-medium text-black" htmlFor={inputIds.cta}>Call to Action
          <select id={inputIds.cta} value={creative.cta} onChange={(event) => onCreativeChange('cta', event.target.value)} className="mt-1 min-h-9 w-full rounded-md border border-black/20 bg-white px-3 py-1.5 text-sm font-normal text-black outline-none focus:border-black focus:ring-1 focus:ring-black"><option value="">Choose an action</option>{ctaOptions.map((cta) => <option key={cta} value={cta}>{cta}</option>)}</select>
        </label>
        <label className="block text-sm font-medium text-black" htmlFor={inputIds.destinationUrl}>Destination URL
          <input id={inputIds.destinationUrl} type="url" inputMode="url" value={creative.destinationUrl} onChange={(event) => onCreativeChange('destinationUrl', event.target.value)} className="mt-1 min-h-9 w-full rounded-md border border-black/20 bg-white px-3 py-1.5 text-sm font-normal text-black outline-none placeholder:text-black/45 focus:border-black focus:ring-1 focus:ring-black" placeholder="https://example.com/offer" />
        </label>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-3"><span className="text-sm font-medium text-black">Creative Media</span>{media && <button type="button" onClick={onRemoveMedia} className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-black/60 hover:text-black"><X size={15} /> Remove media</button>}</div>
        <input ref={fileInputRef} id={inputIds.media} type="file" accept="image/*,video/mp4,video/webm" className="sr-only" onChange={onUpload} />
        <div onDragEnter={(event) => { event.preventDefault(); setDragging(true) }} onDragOver={(event) => event.preventDefault()} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false) }} onDrop={(event) => { event.preventDefault(); setDragging(false); const file = event.dataTransfer.files[0]; if (file && (file.type.startsWith('image/') || file.type === 'video/mp4' || file.type === 'video/webm') && fileInputRef.current) { const transfer = new DataTransfer(); transfer.items.add(file); fileInputRef.current.files = transfer.files; fileInputRef.current.dispatchEvent(new Event('change', { bubbles: true })) } }} className={`rounded-lg border border-dashed p-3 transition-colors ${dragging ? 'border-black bg-white' : 'border-black/12 bg-white'}`}>
          {media ? <div className="flex flex-wrap items-center gap-3">
            <MediaThumbnail creative={creative} onDimensions={onDimensions} className="h-20 w-28 shrink-0 overflow-hidden rounded-md border border-black/12" />
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-black">{media.name.replace(/\s+sample$/i, '')}</p><p className="mt-1 text-sm tabular-nums text-black/60">{dimensionsLabel(media)}</p><p className="mt-1 text-sm text-black/45">{media.mimeType.startsWith('video/') ? 'Video' : 'Image'} media</p></div>
          </div> : <button type="button" onClick={() => fileInputRef.current?.click()} className="flex min-h-14 w-full flex-col items-center justify-center gap-1 text-center text-sm text-black/60"><span><span className="font-medium text-black">Choose a file</span> or drop it here</span><span>Images, MP4, or WebM</span></button>}
          {media && <button type="button" onClick={() => fileInputRef.current?.click()} className="mt-2 inline-flex min-h-9 items-center gap-2 rounded-lg border border-black/12 bg-white px-3 text-xs font-semibold text-black hover:bg-white"><ImagePlus size={14} /> Replace media</button>}
        </div>
      </div>
    </div>
  </section>
}

function MediaThumbnail({ creative, onDimensions, className = '' }: { creative: Creative; onDimensions: (width: number, height: number) => void; className?: string }) {
  const media = creative.media
  if (!media) return <div className={`grid place-items-center bg-black/8 ${className}`}><FileImage size={22} className="text-black/45" /></div>
  if (media.sample) return <SampleArtwork brand={creative.brand} className={className} />
  if (media.mimeType.startsWith('video/')) return <video src={media.src} className={`max-h-full bg-[#000000] object-contain ${className}`} muted playsInline onLoadedMetadata={(event) => onDimensions(event.currentTarget.videoWidth, event.currentTarget.videoHeight)} />
  return <Image src={media.src} alt={`${creative.brand} creative`} width={media.width ?? 600} height={media.height ?? 314} unoptimized className={`max-h-full bg-black/8 object-contain ${className}`} onLoad={(event) => onDimensions(event.currentTarget.naturalWidth, event.currentTarget.naturalHeight)} />
}

function SampleArtwork({ brand, className = '' }: { brand: string; className?: string }) {
  const isSaaS = brand.toLowerCase().includes('ledger')
  return <div aria-label={`${brand} artwork`} className={`relative isolate overflow-hidden bg-[#000000] ${className}`}>
    <div className={`absolute -right-1/4 top-1/4 h-3/4 w-3/4 rotate-12 border ${isSaaS ? 'border-[var(--ra-green)]/70 bg-[var(--ra-green)]/20' : 'border-[var(--ra-green)]/70 bg-[var(--ra-green)]/25'}`} />
    <div className="absolute bottom-0 left-0 top-0 w-[40%] bg-white" />
    <div className="absolute left-3 top-3 flex size-9 items-center justify-center border border-white text-sm font-semibold text-white">{isSaaS ? 'L' : 'N'}</div>
    <div className="absolute bottom-3 left-3"><p className="text-sm font-medium text-white">{isSaaS ? 'Clear books.' : 'Daily care.'}</p><p className="mt-1 text-sm text-white">{isSaaS ? 'One view.' : 'Made simple.'}</p></div>
  </div>
}

function PublisherChrome({ children, mode }: { children: React.ReactNode; mode: PreviewMode }) {
  return <div className={`mx-auto flex max-h-full w-full flex-col overflow-hidden rounded-lg border border-black/12 bg-white ${mode === 'Mobile' ? 'max-w-[390px]' : 'max-w-[900px]'}`}>
    <div className="flex h-11 items-center gap-2 border-b border-black/12 px-4"><span className="size-2.5 rounded-full bg-black/20" /><span className="size-2.5 rounded-full bg-black/20" /><span className="size-2.5 rounded-full bg-black/20" /><span className="ml-3 min-w-0 flex-1 truncate rounded border border-black/12 bg-white px-3 py-1 text-sm text-black/60">dailyledger.in / business</span></div>
    {children}
  </div>
}

function NativeAd({ creative, mode, onDimensions }: { creative: Creative; mode: PreviewMode; onDimensions: (width: number, height: number) => void }) {
  return <PublisherChrome mode={mode}><article className="p-4"><p className="text-xs font-semibold uppercase tracking-wide text-black">The Daily Ledger <span className="font-normal text-black/45">/ Business</span></p><h3 className="mt-2 text-lg font-semibold tracking-tight text-black">A closer look at the choices shaping everyday business</h3><p className="mt-1 text-xs leading-relaxed text-black/60">Independent teams are finding practical ways to work with less friction and more clarity.</p><div className="mt-3 max-w-2xl border border-black/12 bg-white p-2"><div className="flex items-center gap-2"><MediaThumbnail creative={creative} onDimensions={onDimensions} className="aspect-[1.91/1] max-h-20 w-2/5 shrink-0 rounded-sm object-contain" /><div className="min-w-0"><span className="inline-flex rounded border border-black/12 px-2 py-1 text-xs font-medium text-black/60">Sponsored</span><p className="mt-1 text-xs font-medium text-black/60">{creative.brand || 'Your brand'}</p><p className="mt-1 line-clamp-2 text-sm font-semibold text-black">{creative.headline || 'Your headline appears here'}</p><p className="mt-1 line-clamp-2 text-xs leading-relaxed text-black/60">{creative.description || 'Your description will appear here.'}</p><PreviewButton creative={creative} /></div></div></div><div className="mt-3 space-y-2" aria-hidden="true"><div className="h-2 rounded-full bg-black/8" /><div className="h-2 w-11/12 rounded-full bg-black/8" /><div className="h-2 w-4/5 rounded-full bg-black/8" /></div></article></PublisherChrome>
}

function PreviewButton({ creative }: { creative: Creative }) {
  return <span className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-md bg-[#000000] px-3 text-sm font-semibold text-white">{creative.cta || 'Choose action'} <ArrowRight size={15} /></span>
}

function DisplayAds({ creative, mode, onDimensions }: { creative: Creative; mode: PreviewMode; onDimensions: (width: number, height: number) => void }) {
  const compact = mode === 'Mobile'
  const placement = (shape: 'rectangle' | 'leaderboard') => <div className={`relative flex overflow-hidden border border-black/12 bg-white p-3 ${shape === 'rectangle' ? 'h-[250px] w-[300px] max-w-full flex-col' : compact ? 'h-[100px] w-[320px] max-w-full items-center gap-3' : 'h-[90px] w-[728px] max-w-full items-center gap-4'}`}>
    <MediaThumbnail creative={creative} onDimensions={onDimensions} className={`${shape === 'rectangle' ? 'h-24 w-full' : 'h-full w-24 shrink-0'} rounded-sm`} />
    <div className="min-w-0 flex-1"><p className="text-sm font-medium text-black/60">{creative.brand || 'Your brand'} · Sponsored</p><p className="mt-1 line-clamp-2 text-base font-semibold text-black">{creative.headline || 'Your headline appears here'}</p>{shape === 'leaderboard' && !compact && <p className="mt-1 line-clamp-1 text-sm text-black/60">{creative.description || 'Your description appears here.'}</p>}</div>
    <PreviewButton creative={creative} />
  </div>

  return <PublisherChrome mode={mode}><div className="p-5 sm:p-7"><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-semibold uppercase tracking-wide text-black">The Daily Ledger</p><p className="mt-1 text-sm text-black/60">Today’s business briefing</p></div><span className="rounded border border-black/12 px-3 py-1.5 text-sm text-black/60">Search</span></div><div className="mt-5 grid gap-4 xl:grid-cols-[300px_minmax(0,1fr)]"><div><p className="mb-2 text-sm font-medium text-black/60">300 × 250 medium rectangle</p>{placement('rectangle')}</div><div className="min-w-0"><p className="mb-2 text-sm font-medium text-black/60">{compact ? '320 × 100 mobile banner' : '728 × 90 leaderboard'}</p>{placement('leaderboard')}<div className="mt-5 space-y-2" aria-hidden="true"><div className="h-2 rounded-full bg-black/8" /><div className="h-2 w-10/12 rounded-full bg-black/8" /></div></div></div></div></PublisherChrome>
}

function VideoAd({ creative, mode, onDimensions }: { creative: Creative; mode: PreviewMode; onDimensions: (width: number, height: number) => void }) {
  const media = creative.media
  const hasVideo = media && !media.sample && media.mimeType.startsWith('video/')
  return <PublisherChrome mode={mode}><div className="p-4"><p className="mb-2 text-xs font-semibold uppercase tracking-wide text-black">Sponsored video · {creative.brand || 'Your brand'}</p><div className="relative mx-auto aspect-video max-h-[min(42svh,360px)] w-full overflow-hidden bg-[#000000]">
    {hasVideo ? <video src={media.src} className="h-full w-full object-contain" controls playsInline onLoadedMetadata={(event) => onDimensions(event.currentTarget.videoWidth, event.currentTarget.videoHeight)} /> : <><MediaThumbnail creative={creative} onDimensions={onDimensions} className="absolute inset-0 h-full w-full opacity-40" /><div className="absolute inset-0 grid place-items-center"><span className="grid size-16 place-items-center rounded-full border border-white bg-white text-[#000000]"><Video size={24} /></span></div><span className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-sm font-medium tabular-nums text-white">0:15</span></>}
    <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-black/60 p-4 text-white"><div><p className="text-base font-semibold">{creative.headline || 'Your headline appears here'}</p><p className="mt-1 text-sm text-white">{creative.description || 'Your description appears here.'}</p></div><PreviewButton creative={creative} /></div>
  </div></div></PublisherChrome>
}

function SinglePreview({ creative, format, mode, onDimensions }: { creative: Creative; format: Exclude<AdFormat, 'All Formats'>; mode: PreviewMode; onDimensions: (width: number, height: number) => void }) {
  if (format === 'Native') return <NativeAd creative={creative} mode={mode} onDimensions={onDimensions} />
  if (format === 'Display') return <DisplayAds creative={creative} mode={mode} onDimensions={onDimensions} />
  return <VideoAd creative={creative} mode={mode} onDimensions={onDimensions} />
}

function AllFormatPreview({ creative, mode, onDimensions }: { creative: Creative; mode: PreviewMode; onDimensions: (width: number, height: number) => void }) {
  const formats: Exclude<AdFormat, 'All Formats'>[] = ['Native', 'Display', 'Video']
  return <div className="grid gap-3 xl:grid-cols-2">{formats.map((format) => <section key={format} className="min-w-0 overflow-hidden rounded-lg border border-black/12 bg-white"><h3 className="border-b border-black/12 px-3 py-2 text-sm font-semibold text-black">{format} placement</h3><div className="max-h-[min(48svh,420px)] overflow-auto"><SinglePreview creative={creative} format={format} mode={mode} onDimensions={onDimensions} /></div></section>)}</div>
}

export function AdTesterWorkspace() {
  const [variants, setVariants] = useState<Record<VariantKey, Creative>>(initialCreatives)
  const [activeVariant, setActiveVariant] = useState<VariantKey>('A')
  const [format, setFormat] = useState<AdFormat>('Native')
  const [mode, setMode] = useState<PreviewMode>('Desktop')
  const [compare, setCompare] = useState(false)
  const [sampleIndex, setSampleIndex] = useState(0)
  const objectUrls = useRef(new Set<string>())
  const activeCreative = variants[activeVariant]
  const launchFormat = format === 'All Formats' ? 'Native' : format
  const launchHref = useMemo(() => {
    const params = new URLSearchParams({
      headline: activeCreative.headline,
      description: activeCreative.description,
      destinationUrl: activeCreative.destinationUrl,
      cta: activeCreative.cta,
      format: launchFormat,
      brand: activeCreative.brand,
    })
    return `/campaigns/new?${params.toString()}`
  }, [activeCreative, launchFormat])

  useEffect(() => () => {
    objectUrls.current.forEach((url) => URL.revokeObjectURL(url))
    objectUrls.current.clear()
  }, [])

  useEffect(() => {
    const activeUrls = new Set(Object.values(variants).flatMap((creative) => creative.media && !creative.media.sample ? [creative.media.src] : []))
    objectUrls.current.forEach((url) => {
      if (!activeUrls.has(url)) {
        URL.revokeObjectURL(url)
        objectUrls.current.delete(url)
      }
    })
  }, [variants])

  const updateActive = useCallback((key: keyof Creative, value: string) => {
    setVariants((current) => ({ ...current, [activeVariant]: { ...current[activeVariant], [key]: value } }))
  }, [activeVariant])

  const addMedia = useCallback((file: File) => {
    const src = URL.createObjectURL(file)
    objectUrls.current.add(src)
    setVariants((current) => {
      const next = { ...current, [activeVariant]: { ...current[activeVariant], media: { src, name: file.name, mimeType: file.type, width: null, height: null, sample: false, file } } }
      return next
    })
  }, [activeVariant])

  const onUpload = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) addMedia(file)
    event.target.value = ''
  }, [addMedia])

  const removeMedia = useCallback(() => {
    setVariants((current) => {
      const next = { ...current, [activeVariant]: { ...current[activeVariant], media: null } }
      return next
    })
  }, [activeVariant])

  const updateDimensions = useCallback((key: VariantKey, width: number, height: number) => {
    if (!width || !height) return
    setVariants((current) => {
      const media = current[key].media
      if (!media || media.sample || media.width === width && media.height === height) return current
      return { ...current, [key]: { ...current[key], media: { ...media, width, height } } }
    })
  }, [])

  const duplicateAtoB = useCallback(() => {
    const source = variants.A
    let media = source.media
    if (media && !media.sample && media.file) {
      const src = URL.createObjectURL(media.file)
      objectUrls.current.add(src)
      media = { ...media, src }
    }
    setVariants((current) => ({ ...current, B: { ...source, media } }))
    setActiveVariant('B')
  }, [variants.A])

  const loadSample = (index: number) => {
    setSampleIndex(index)
    const sample = sampleCreatives[index].creative
    setVariants((current) => ({ ...current, [activeVariant]: { ...sample, media: sample.media ? { ...sample.media } : null } }))
  }

  const renderPreview = (key: VariantKey) => <SinglePreview creative={variants[key]} format={launchFormat} mode={mode} onDimensions={(width, height) => updateDimensions(key, width, height)} />

  return <div className="-my-3 flex min-h-[calc(100svh-68px)] w-full max-w-[1440px] flex-1 flex-col text-black lg:-my-4 lg:h-[calc(100svh-68px)] lg:min-h-0">
    <header className="flex min-h-12 shrink-0 items-center justify-between gap-2 border-b border-black/12 bg-white px-4 py-1">
      <div className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-1 gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-3">
        <div className="flex min-w-0 items-center gap-2"><Link href="/dashboard" className="inline-flex min-h-9 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-black hover:text-black/60"><ArrowLeft size={17} /> Back to Dashboard</Link><span aria-hidden="true" className="h-6 w-px shrink-0 bg-black/12" /><h1 className="truncate text-lg font-bold tracking-tight text-black">Ad Tester</h1></div>
        <div className="ml-auto flex max-w-full shrink-0 items-center gap-2"><label className="sr-only" htmlFor="sample-select">Load a creative</label><select id="sample-select" value={sampleIndex} onChange={(event) => loadSample(Number(event.target.value))} className="h-9 max-w-[130px] rounded-md border border-black/20 bg-white px-2 text-sm font-medium text-black sm:max-w-none sm:px-3"><option value={0}>Nila Botanics</option><option value={1}>LedgerLeaf</option></select><Link aria-label="Launch with this creative" href={launchHref} className="inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg bg-[#000000] px-3 text-xs font-semibold text-white hover:bg-black"><span className="sm:hidden">Launch</span><span className="hidden sm:inline">Launch with this creative</span><ArrowRight size={14} /></Link></div>
      </div>
    </header>

    <main className="mx-auto grid w-full min-w-0 max-w-[1440px] flex-1 grid-cols-1 gap-3 p-3 lg:min-h-0 lg:grid-cols-12 lg:p-4">
      <div className="min-w-0 lg:col-span-5 lg:min-h-0 lg:overflow-y-auto"><CreativeEditor creative={activeCreative} variant={activeVariant} variants={variants} onVariantChange={setActiveVariant} onCreativeChange={updateActive} onUpload={onUpload} onRemoveMedia={removeMedia} onDimensions={(width, height) => updateDimensions(activeVariant, width, height)} onDuplicate={duplicateAtoB} /></div>
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-7 lg:min-h-0 lg:overflow-y-auto">
        <section aria-label="Preview controls" className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-black/12 bg-white p-3">
          <div className="flex flex-wrap items-center gap-2"><PillTabs label="Placement format" items={['Native', 'Display', 'Video', 'All Formats'] as const} value={format} onChange={setFormat} /><div className="hidden h-8 w-px bg-black/12 sm:block" /><PillTabs label="Preview size" items={['Desktop', 'Mobile'] as const} value={mode} onChange={setMode} /></div>
          <button type="button" aria-pressed={compare} onClick={() => setCompare((current) => !current)} className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold ${compare ? 'border-black bg-black text-white' : 'border-black/20 bg-white text-black hover:bg-white'}`}><Monitor size={14} /><Smartphone size={14} /> Compare A vs B</button>
        </section>

        <section aria-labelledby="preview-title" className="min-w-0 flex-1 rounded-xl border border-black/12 bg-white p-3">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><p className="text-xs font-medium text-black/45">Publisher context</p><h2 id="preview-title" className="mt-0.5 text-base font-bold tracking-tight text-black">Live placement preview</h2></div><span className="inline-flex min-h-8 items-center gap-2 rounded-md border border-black/12 px-2 text-xs text-black/60">{mode === 'Desktop' ? <Monitor size={14} /> : <Smartphone size={14} />}{mode} · {format}</span></div>
          {compare ? <div className="grid min-w-0 gap-5 xl:grid-cols-2"><div className="min-w-0"><h3 className="mb-3 text-base font-semibold text-black">Variant A</h3>{format === 'All Formats' ? <AllFormatPreview creative={variants.A} mode={mode} onDimensions={(w, h) => updateDimensions('A', w, h)} /> : renderPreview('A')}</div><div className="min-w-0"><h3 className="mb-3 text-base font-semibold text-black">Variant B</h3>{format === 'All Formats' ? <AllFormatPreview creative={variants.B} mode={mode} onDimensions={(w, h) => updateDimensions('B', w, h)} /> : renderPreview('B')}</div></div>
            : format === 'All Formats' ? <AllFormatPreview creative={activeCreative} mode={mode} onDimensions={(w, h) => updateDimensions(activeVariant, w, h)} /> : renderPreview(activeVariant)}
        </section>

      </div>
    </main>
  </div>
}
