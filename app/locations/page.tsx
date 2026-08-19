import type { Metadata } from 'next'
import { locations } from '@/data/locations'
import LocationCard from '@/components/locations/LocationCard'
import LocationsMap from '@/components/locations/LocationsMap'
import PageHero from '@/components/ui/PageHero'
import Checkerboard from '@/components/ui/Checkerboard'
import Marquee from '@/components/home/Marquee'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Locations',
  description: '6 Chick-in Waffle locations across the Kansas City metro area.',
}

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Find Us"
        script="always close by"
        title={
          <>
            6 Spots.
            <br />
            0 Excuses.
          </>
        }
        intro="Six kitchens across the Kansas City metro, all frying the same way since day one."
      />

      <Checkerboard />

      {/* Map */}
      <LocationsMap locations={locations} />

      <section className="bg-chwf-yellow paper-grid py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div
            className="stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-scroll
            data-scroll-offset="10%"
          >
            {locations.map((loc) => (
              <LocationCard key={loc.id} location={loc} />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-14">
            <Button href="/catering" variant="pillOutline" className="text-sm py-4 px-10">
              Catering
            </Button>
            <Button
              href="https://order.chick-in-waffle.com"
              external
              variant="pill"
              className="text-sm py-4 px-10"
            >
              Order Online
            </Button>
          </div>
        </div>
      </section>

      <Marquee />
    </>
  )
}
