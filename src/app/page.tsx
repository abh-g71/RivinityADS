import { HomePage } from '@/components/Home/HomePage'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
})

export default function Home() {
  return (
    <div className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <HomePage />
    </div>
  )
}