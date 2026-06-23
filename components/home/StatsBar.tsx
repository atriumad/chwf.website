export default function StatsBar() {
  const stats = [
    { value: '500K+', label: 'Happy Customers' },
    { value: '1M+', label: 'Waffles Served' },
    { value: '6', label: 'KC Locations' },
  ]

  return (
    <section className="bg-chwf-yellow py-12">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-3 divide-x divide-chwf-black/20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-6">
              <p className="font-display text-chwf-black text-[clamp(2.5rem,6vw,5rem)] uppercase leading-none">
                {stat.value}
              </p>
              <p className="font-condensed text-chwf-black/70 text-sm uppercase tracking-widest mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
