import Link from 'next/link'
import { locations } from '@/data/locations'
import Button from '@/components/ui/Button'

export default function LocationsStrip() {
  return (
    <section className="bg-chwf-yellow py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <p className="font-display text-xs text-chwf-black/50 uppercase tracking-[6px] mb-3">
              Find Us
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2.5rem,5vw,5rem)] leading-none">
              6 Spots.<br />0 Excuses.
            </h2>
          </div>
          <Button href="/locations" variant="danger" className="mt-6 md:mt-0 text-sm">
            All Locations
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {locations.map((loc) => (
            <div key={loc.id} className="bg-chwf-black/10 p-6">
              <p className="font-display text-chwf-black uppercase text-xl mb-1">{loc.name}</p>
              <p className="font-sans text-chwf-black/70 text-sm mb-3">
                {loc.address}, {loc.city}
              </p>
              <a
                href={loc.orderingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs uppercase tracking-widest text-chwf-red hover:text-chwf-black transition-colors"
              >
                Order Here →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
