import type { Metadata } from 'next'
import Image from 'next/image'
import PageHero from '@/components/ui/PageHero'
import Checkerboard from '@/components/ui/Checkerboard'
import Marquee from '@/components/home/Marquee'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    "Dennis and Sara started Chick-in Waffle with a craving and a home kitchen. This is how it became Kansas City's most addictive chicken and waffle spot.",
}

const timeline = [
  {
    year: '2019',
    title: 'A craving and a home kitchen',
    body: 'Dennis and Sara start frying tenders on weekends for friends. The waffle happens by accident and never leaves the plate.',
  },
  {
    year: '2021',
    title: 'First storefront',
    body: 'Downtown KC opens with one fryer, three sauces, and a line out the door by week two.',
  },
  {
    year: '2023',
    title: 'Eight sauces, six spots',
    body: 'The sauce lineup doubles. Locations follow. Same hand-breading, same morning prep, more people fed.',
  },
  {
    year: 'Today',
    title: 'Still no shortcuts',
    body: 'Every tender is breaded by hand every morning. Every waffle is pressed to order. That part never changes.',
  },
]

const values = [
  { title: 'Hand-breaded daily', body: "No pre-breaded freezer bags. Ever. It takes longer and it tastes like it." },
  { title: 'Sauce is a menu', body: 'Eight signature sauces made in-house, from mild honey to actually-hot.' },
  { title: 'Fast, not rushed', body: 'Speed comes from prep and practice, not from shortcuts in the fryer.' },
]

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        script="started small"
        title={
          <>
            Built
            <br />
            Different.
          </>
        }
        intro="Two people, one home kitchen, and a stubborn refusal to serve anything they wouldn't eat themselves."
      />

      <Checkerboard />

      {/* Founders */}
      <section className="bg-chwf-red py-20 md:py-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div data-scroll data-scroll-offset="15%" className="stagger">
            <p className="relative z-50 font-script text-chwf-yellow text-4xl md:text-5xl leading-none mb-2 -rotate-2">
              meet dennis &amp; sara
            </p>
            <h2 className="font-display text-chwf-cream uppercase text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.85] mb-6">
              They Cooked
              <br />
              First. Planned
              <br />
              Second.
            </h2>
            <p className="font-sans text-chwf-cream/80 text-lg leading-relaxed max-w-md mb-4">
              There was no business plan. There was a craving, a cast-iron pan, and a waffle iron that
              got borrowed and never returned.
            </p>
            <p className="font-sans text-chwf-cream/80 text-lg leading-relaxed max-w-md">
              Friends started asking for plates. Then strangers. Then a landlord called about an empty
              spot downtown, and the weekend habit turned into a Kansas City fixture.
            </p>
          </div>

          <div data-scroll data-scroll-speed="0.15" className="relative">
            <div
              className="relative aspect-[4/3] overflow-hidden sticker sticker-tilt-right reveal-scale"
              data-scroll
              data-scroll-offset="10%"
            >
              <Image
                src="/founders.jpg"
                alt="Dennis and Sara, founders of Chick-in Waffle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <span className="absolute -bottom-5 left-4 bg-chwf-yellow text-chwf-black font-display uppercase text-xs tracking-widest px-5 py-3 rounded-full border-2 border-chwf-black -rotate-3">
              Est. Kansas City
            </span>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Timeline */}
      <section className="bg-chwf-cream paper-grid py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="mb-12" data-scroll data-scroll-offset="15%">
            <p className="font-display text-xs text-chwf-red uppercase tracking-[6px] mb-3 reveal">
              The Timeline
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.85]">
              <span className="line-mask"><span>How We</span></span>
              <span className="line-mask"><span>Got Here</span></span>
            </h2>
          </div>

          <ol className="stagger grid grid-cols-1 md:grid-cols-2 gap-6" data-scroll data-scroll-offset="10%">
            {timeline.map((entry) => (
              <li
                key={entry.year}
                className="bg-chwf-cream border-2 border-chwf-black p-7 shadow-[6px_6px_0_0_#0D0D0D]"
              >
                <p className="font-display text-chwf-red uppercase text-3xl leading-none mb-2">
                  {entry.year}
                </p>
                <p className="font-display text-chwf-black uppercase text-xl leading-none mb-3">
                  {entry.title}
                </p>
                <p className="font-sans text-chwf-black/70 text-sm leading-relaxed">{entry.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="bg-chwf-yellow paper-grid py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <p className="relative z-50 font-script text-chwf-red text-4xl md:text-5xl leading-none mb-1 -rotate-2">
            the house rules
          </p>
          <h2 className="font-display text-chwf-black uppercase text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.85] mb-12">
            What We
            <br />
            Refuse To Change
          </h2>

          <div className="stagger grid grid-cols-1 md:grid-cols-3 gap-6" data-scroll data-scroll-offset="10%">
            {values.map((value, i) => (
              <div
                key={value.title}
                className="bg-chwf-cream border-2 border-chwf-black p-7 shadow-[6px_6px_0_0_#0D0D0D]"
              >
                <p className="font-display text-chwf-red text-sm tracking-widest mb-3">0{i + 1}</p>
                <p className="font-display text-chwf-black uppercase text-2xl leading-none mb-3">
                  {value.title}
                </p>
                <p className="font-sans text-chwf-black/70 text-sm leading-relaxed">{value.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <Button href="/menu" variant="pill" className="text-sm py-4 px-10">
              See the Menu
            </Button>
            <Button href="/locations" variant="pillOutline" className="text-sm py-4 px-10">
              Find a Spot
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
