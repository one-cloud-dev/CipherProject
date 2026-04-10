import { PageShell } from '@/components/layout/PageShell'
import { EncryptedBackground } from '@/components/background/EncryptedBackground'
import { HeroSection } from '@/components/home/HeroSection'
import { CipherGrid } from '@/components/home/CipherGrid'
import { QuickExample } from '@/components/home/QuickExample'
import { FeatureSection } from '@/components/home/FeatureSection'

export function HomePage() {
  return (
    <PageShell>
      <EncryptedBackground />
      <div className="relative z-10">
        <HeroSection />
        <CipherGrid />
        <QuickExample />
        <FeatureSection />
      </div>
    </PageShell>
  )
}
