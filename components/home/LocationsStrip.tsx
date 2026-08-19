import { locations } from '@/data/locations'
import Button from '@/components/ui/Button'

export default function LocationsStrip() {
  return (
    <section className="bg-chwf-yellow paper-grid py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div
          className="flex flex-col md:flex-row justify-between items-end mb-12"
          data-scroll
          data-scroll-offset="15%"
        >
          <div>
            <p className="font-display text-xs text-chwf-black/50 uppercase tracking-[6px] mb-3 reveal">
              Find Us
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.85]">
              <span className="line-mask"><span>6 Spots.</span></span>
              <span className="line-mask"><span>0 Excuses.</span></span>
            </h2>
            <p className="relative z-50 font-script text-chwf-red text-3xl md:text-4xl leading-none mt-2 -rotate-2">
              always close by
            </p>
          </div>
          <Button href="/locations" variant="pill" className="mt-6 md:mt-0 text-sm py-4 px-8">
            All Locations
          </Button>
        </div>

        <div
          className="grid grid-cols-2 md:grid-cols-3 gap-4 stagger"
          data-scroll
          data-scroll-offset="10%"
        >
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="bg-chwf-cream border-2 border-chwf-black p-6 shadow-[5px_5px_0_0_#0D0D0D] transition-transform duration-300 hover:-translate-y-1"
            >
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
