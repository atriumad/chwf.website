import type { Metadata } from 'next'
import { locations } from '@/data/locations'
import LocationCard from '@/components/locations/LocationCard'

export const metadata: Metadata = {
  title: 'Locations',
  description: '6 Chick-in Waffle locations across the Kansas City metro area.',
}

export default function LocationsPage() {
  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          Find Us
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none">
          6 Spots.<br />0 Excuses.
        </h1>
      </div>

      {/* Map embed */}
      <div className="w-full h-80 bg-white/5 mb-1">
        <iframe
          src="https://maps.google.com/maps?q=chick+in+waffle+kansas+city&output=embed"
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Chick-in Waffle locations map"
          className="border-0"
        />
      </div>

      {/* Location cards */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((loc) => (
            <LocationCard key={loc.id} location={loc} />
          ))}
        </div>
      </div>
    </div>
  )
}
