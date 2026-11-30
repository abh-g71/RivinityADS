import { Inter, Plus_Jakarta_Sans } from 'next/font/google'

export const interFont = Inter({
  variable: '--font-ra-inter',
  subsets: ['latin'],
})

export const plusJakartaFont = Plus_Jakarta_Sans({
  variable: '--font-ra-jakarta',
  subsets: ['latin'],
})

export const editorialFontVariables = `${interFont.variable} ${plusJakartaFont.variable}`
