import type { Location } from '@/data/locations'

export default function LocationCard({ location }: { location: Location }) {
  return (
    <div className="border border-white/10 p-8 hover:border-chwf-yellow/40 transition-colors">
      <p className="font-display text-chwf-yellow uppercase text-2xl mb-1">{location.name}</p>
      <p className="font-sans text-white/70 text-sm mb-1">
        {location.address}, {location.city}, {location.state} {location.zip}
      </p>
      <p className="font-sans text-white/50 text-sm mb-6">
        <a href={`tel:${location.phone}`} className="hover:text-chwf-yellow transition-colors">
          {location.phone}
        </a>
      </p>

      <div className="mb-6">
        {location.hours.map((h) => (
          <div key={h.days} className="flex justify-between gap-4 text-xs font-sans text-white/50 mb-1">
            <span>{h.days}</span>
            <span>{h.time}</span>
          </div>
        ))}
      </div>

      <a
        href={location.orderingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-display text-xs uppercase tracking-widest text-chwf-black bg-chwf-yellow px-6 py-3 hover:bg-yellow-300 transition-colors inline-block"
      >
        Order Here
      </a>
    </div>
  )
}
