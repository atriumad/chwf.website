import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import Marquee from '@/components/home/Marquee'
import MenuHighlight from '@/components/home/MenuHighlight'
import AppDownload from '@/components/home/AppDownload'
import StoryTease from '@/components/home/StoryTease'
import LocationsStrip from '@/components/home/LocationsStrip'
import SocialFeed from '@/components/home/SocialFeed'
import Checkerboard from '@/components/ui/Checkerboard'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <Checkerboard />
      <MenuHighlight />
      <Marquee />
      <StoryTease />
      <AppDownload />
      <LocationsStrip />
      <Checkerboard color="var(--color-chwf-yellow)" background="var(--color-chwf-black)" />
      <SocialFeed />
    </>
  )
}
