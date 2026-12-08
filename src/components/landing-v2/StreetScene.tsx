'use client'

import { useEffect, useRef, useState } from 'react'

export function StreetScene() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || inView) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, { threshold: 0.3 })

    observer.observe(section)
    return () => observer.disconnect()
  }, [inView])

  return (
    <section
      ref={sectionRef}
      id="street"
      aria-label="Illustration: a street where ads reach people"
      className={`street-scene mx-auto flex min-h-svh w-full max-w-7xl items-center justify-center px-4 pt-[104px] pb-16 sm:px-6 lg:px-8${inView ? ' street-play' : ''}`}
    >
      <svg
        viewBox="0 0 680 350"
        role="img"
        aria-label="A street between two buildings, Delhi and Mumbai, with flags for Banner, Native, Popunder, Push and Social Bar strung across, people walking beneath and a tea stall in the middle"
        style={{ width: '100%', maxWidth: 'min(100%, calc(70svh * 1.943))' }}
      >
        <defs>
          <filter id="street-rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" />
          </filter>
        </defs>
        <g filter="url(#street-rough)" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path className="street-ink street-d1" pathLength="1" d="M10,320 L670,320" />
          <path className="street-ink street-d1" pathLength="1" strokeWidth="1.4" d="M30,322 l-9,10 M70,322 l-9,10 M110,322 l-9,10 M150,322 l-9,10 M190,322 l-9,10 M230,322 l-9,10 M270,322 l-9,10 M310,322 l-9,10 M350,322 l-9,10 M390,322 l-9,10 M430,322 l-9,10 M470,322 l-9,10 M510,322 l-9,10 M550,322 l-9,10 M590,322 l-9,10 M630,322 l-9,10" />
          <path className="street-ink street-d2" pathLength="1" strokeWidth="3" d="M20,320 L20,150 L100,150 L100,320 M60,150 L60,108" />
          <path className="street-ink street-d3" pathLength="1" strokeWidth="1.8" d="M34,180 h16 v22 h-16 Z M70,180 h16 v22 h-16 Z M34,216 h16 v22 h-16 Z M70,216 h16 v22 h-16 Z M52,320 L52,276 L68,276 L68,320" />
          <path className="street-ink street-d2" pathLength="1" strokeWidth="3" d="M560,320 L560,140 L660,140 L660,320 M620,140 L620,98" />
          <path className="street-ink street-d3" pathLength="1" strokeWidth="1.8" d="M574,172 h18 v24 h-18 Z M628,172 h18 v24 h-18 Z M574,208 h18 v24 h-18 Z M628,208 h18 v24 h-18 Z M566,258 L654,258 L664,282 L556,282 Z M580,258 l-4,24 M600,258 l-2,24 M620,258 l0,24 M640,258 l2,24" />
          <path className="street-ink street-d3" pathLength="1" d="M304,320 L304,262 M388,320 L388,262 M296,262 L396,262 L384,246 L308,246 Z M304,298 L388,298" />
          <path className="street-ink street-d4" pathLength="1" strokeWidth="1.8" d="M326,298 l0,-10 l14,0 l0,10 M340,292 q6,0 6,5" />
          <path className="street-ink street-d4" pathLength="1" strokeWidth="1.6" d="M60,110 Q340,200 620,100" />
          <g transform="translate(150,0)">
            <g className="street-wa">
              <circle className="street-ink street-d4" pathLength="1" cx="0" cy="270" r="9" />
              <path className="street-ink street-d4" pathLength="1" d="M0,279 L0,302 M0,284 L11,292 M0,302 L-7,320 M0,302 L8,320" />
              <rect x="10" y="286" width="7" height="11" fill="#16A34A" fillOpacity=".5" stroke="#111" strokeWidth="1.4" />
              <g className="street-rise"><circle cx="4" cy="248" r="8" fill="#16A34A" fillOpacity=".3" stroke="#111" strokeWidth="1.6" /><text x="4" y="252" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10" fontWeight="700" fill="#111" stroke="none">₹</text></g>
            </g>
          </g>
          <g transform="translate(470,0)">
            <g className="street-wc">
              <circle className="street-ink street-d4" pathLength="1" cx="0" cy="270" r="9" />
              <path className="street-ink street-d4" pathLength="1" d="M-10,266 L10,266 M-6,266 L-4,257 L4,257 L6,266 M0,279 L0,302 M0,284 L10,270 M0,302 L-7,320 M0,302 L8,320" />
              <g className="street-rise street-r2"><circle cx="-4" cy="246" r="8" fill="#16A34A" fillOpacity=".3" stroke="#111" strokeWidth="1.6" /><text x="-4" y="250" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10" fontWeight="700" fill="#111" stroke="none">₹</text></g>
            </g>
          </g>
          <path className="street-steam" d="M340,284 q-5,-8 0,-14 q5,-6 0,-12" strokeWidth="1.4" />
        </g>
        <g className="street-fadein" fontFamily="Georgia,serif" fill="#111" stroke="none">
          <text x="60" y="168" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="2">DELHI</text>
          <text x="610" y="158" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="2">MUMBAI</text>
        </g>
        <g className="street-fadein" filter="url(#street-rough)">
          <g transform="translate(116,126)"><g className="street-fl"><path d="M-34,0 L34,0 L34,30 L0,22 L-34,30 Z" fill="#fff" stroke="#111" strokeWidth="1.8" /><text x="0" y="15" textAnchor="middle" fontFamily="Georgia,serif" fontSize="11" fontWeight="700" fill="#111">Banner</text></g></g>
          <g transform="translate(228,147)"><g className="street-fl street-f2"><path d="M-34,0 L34,0 L34,30 L0,22 L-34,30 Z" fill="#16A34A" fillOpacity=".22" stroke="#111" strokeWidth="1.8" /><text x="0" y="15" textAnchor="middle" fontFamily="Georgia,serif" fontSize="11" fontWeight="700" fill="#111">Native</text></g></g>
          <g transform="translate(340,152)"><g className="street-fl street-f3"><path d="M-34,0 L34,0 L34,30 L0,22 L-34,30 Z" fill="#fff" stroke="#111" strokeWidth="1.8" /><text x="0" y="15" textAnchor="middle" fontFamily="Georgia,serif" fontSize="11" fontWeight="700" fill="#111">Popunder</text></g></g>
          <g transform="translate(452,143)"><g className="street-fl street-f4"><path d="M-34,0 L34,0 L34,30 L0,22 L-34,30 Z" fill="#fff" stroke="#111" strokeWidth="1.8" /><text x="0" y="15" textAnchor="middle" fontFamily="Georgia,serif" fontSize="11" fontWeight="700" fill="#111">Push</text></g></g>
          <g transform="translate(564,118)"><g className="street-fl street-f5"><path d="M-34,0 L34,0 L34,30 L0,22 L-34,30 Z" fill="#fff" stroke="#111" strokeWidth="1.8" /><text x="0" y="15" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10.5" fontWeight="700" fill="#111">Social Bar</text></g></g>
        </g>
      </svg>
      <style>{`
        .street-scene:not(.street-play) [class*="street-"] { animation-play-state: paused; }
        .street-scene .street-ink { stroke-dasharray: 1; stroke-dashoffset: 1; animation: street-dr 2.4s ease-out forwards; }
        .street-scene .street-d1 { animation-delay: .1s; }
        .street-scene .street-d2 { animation-delay: .5s; }
        .street-scene .street-d3 { animation-delay: .9s; }
        .street-scene .street-d4 { animation-delay: 1.3s; }
        .street-scene .street-fadein { opacity: 0; animation: street-fi 1s ease-out 1.8s forwards; }
        .street-scene .street-fl { transform-box: fill-box; transform-origin: 50% 0%; animation: street-fw 3s ease-in-out infinite; }
        .street-scene .street-f2 { animation-delay: .5s; }
        .street-scene .street-f3 { animation-delay: 1s; }
        .street-scene .street-f4 { animation-delay: 1.5s; }
        .street-scene .street-f5 { animation-delay: 2s; }
        .street-scene .street-wa { animation: street-wk 9s ease-in-out infinite alternate; }
        .street-scene .street-wc { animation: street-wk2 11s ease-in-out infinite alternate; }
        .street-scene .street-rise { animation: street-rs 3.4s ease-out infinite; opacity: 0; }
        .street-scene .street-r2 { animation-delay: 1.7s; }
        .street-scene .street-steam { animation: street-st 3s ease-in-out infinite; opacity: 0; }
        @keyframes street-dr { to { stroke-dashoffset: 0; } }
        @keyframes street-fi { to { opacity: 1; } }
        @keyframes street-fw { 0%, 100% { transform: rotate(-2.5deg); } 50% { transform: rotate(2.5deg); } }
        @keyframes street-wk { from { transform: translateX(0); } to { transform: translateX(70px); } }
        @keyframes street-wk2 { from { transform: translateX(0); } to { transform: translateX(-60px); } }
        @keyframes street-rs { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } 75% { opacity: 1; } 100% { transform: translateY(-30px); opacity: 0; } }
        @keyframes street-st { 0% { opacity: 0; transform: translateY(0); } 40% { opacity: .8; } 100% { opacity: 0; transform: translateY(-10px); } }
        @media (max-width: 639px) { .street-scene { min-height: auto; } }
        @media (prefers-reduced-motion: reduce) {
          .street-scene [class*="street-"] { animation: none !important; }
          .street-scene .street-ink { stroke-dashoffset: 0; }
          .street-scene .street-fadein { opacity: 1; }
          .street-scene .street-rise { opacity: 1; transform: none; }
          .street-scene .street-wa, .street-scene .street-wc { transform: none; }
          .street-scene .street-fl { transform: none; }
          .street-scene .street-steam { opacity: 1; }
        }
      `}</style>
    </section>
  )
}

