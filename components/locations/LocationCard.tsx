import type { Location } from '@/data/locations'

export default function LocationCard({ location }: { location: Location }) {
  return (
    <div className="bg-chwf-cream border-2 border-chwf-black p-7 shadow-[6px_6px_0_0_#0D0D0D] transition-transform duration-300 hover:-translate-y-1">
      <p className="font-display text-chwf-black uppercase text-2xl leading-none mb-1">
        {location.name}
      </p>
      <p className="font-sans text-chwf-black/70 text-sm">
        {location.address}, {location.city}, {location.state} {location.zip}
      </p>
      <a
        href={`tel:${location.phone}`}
        className="font-sans text-sm text-chwf-red hover:underline underline-offset-4"
      >
        {location.phone}
      </a>

      <div className="my-6 border-t-2 border-chwf-black/10 pt-4">
        {location.hours.map((h) => (
          <div
            key={h.days}
            className="flex justify-between gap-4 font-condensed uppercase tracking-widest text-xs text-chwf-black/70 mb-1"
          >
            <span>{h.days}</span>
            <span>{h.time}</span>
          </div>
        ))}
      </div>

      <a
        href={location.orderingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex font-display text-xs uppercase tracking-widest text-chwf-black bg-chwf-yellow rounded-full border-2 border-chwf-black px-7 py-3 shadow-[4px_4px_0_0_#0D0D0D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#0D0D0D]"
      >
        Order Here →
      </a>
    </div>
  )
}
