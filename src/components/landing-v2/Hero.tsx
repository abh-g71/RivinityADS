import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { HeroContent } from '@/components/landing-v2/HeroContent'

export function Hero() {
  const hasHeroPhoto = existsSync(
    join(process.cwd(), 'public', 'images', 'hero-photo.jpg'),
  )

  return <HeroContent hasHeroPhoto={hasHeroPhoto} />
}
