const phrases = [
  'No Shortcuts',
  'Hand-Breaded Daily',
  'Just Real Food',
  '8 Signature Sauces',
  'Waffly Good Chicken',
  'Order Ahead',
]

/** Black ticker band that rolls between color-blocked sections. */
export default function Marquee() {
  const loop = [...phrases, ...phrases, ...phrases]

  return (
    <section className="bg-chwf-black py-3 overflow-hidden border-y-2 border-chwf-black" aria-hidden="true">
      <div className="ticker-track items-center">
        {loop.map((phrase, i) => (
          <span key={`${phrase}-${i}`} className="flex items-center flex-shrink-0">
            <span className="font-display text-chwf-cream uppercase text-sm md:text-base tracking-[3px] whitespace-nowrap px-6">
              {phrase}
            </span>
            <span className="w-2 h-2 rounded-full bg-chwf-yellow flex-shrink-0" />
          </span>
        ))}
      </div>
    </section>
  )
}
