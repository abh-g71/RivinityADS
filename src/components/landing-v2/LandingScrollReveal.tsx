'use client'

import { useEffect } from 'react'

export function LandingScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-landing-scroll-reveal]')
    if (elements.length === 0) return

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      elements.forEach((element) => element.setAttribute('data-scroll-reveal', 'visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute('data-scroll-reveal', 'visible')
          currentObserver.unobserve(entry.target)
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((element) => {
      element.setAttribute('data-scroll-reveal', 'hidden')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return null
}
