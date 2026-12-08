import { GuidedCampaignWizard } from '@/features/advertiser/GuidedCampaignWizard'

export default async function NewCampaignPage({ searchParams }: { searchParams: Promise<{ country?: string }> }) {
  const params = await searchParams
  return <GuidedCampaignWizard initialCountry={params.country ?? ''} embedded />
}
