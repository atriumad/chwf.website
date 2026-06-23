import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import MenuHighlight from '@/components/home/MenuHighlight'
import AppDownload from '@/components/home/AppDownload'
import StoryTease from '@/components/home/StoryTease'
import LocationsStrip from '@/components/home/LocationsStrip'
import SocialFeed from '@/components/home/SocialFeed'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <MenuHighlight />
      <AppDownload />
      <StoryTease />
      <LocationsStrip />
      <SocialFeed />
    </>
  )
}
