import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import Checkerboard from '@/components/ui/Checkerboard'
import Marquee from '@/components/home/Marquee'
import InquiryForm from '@/components/forms/InquiryForm'
import { cateringPackages } from '@/data/catering'

export const metadata: Metadata = {
  title: 'Catering',
  description:
    'Chick-in Waffle catering across the Kansas City metro — tailgates, offices, block parties. Hand-breaded tenders by the tray.',
}

export default function CateringPage() {
  return (
    <>
      <PageHero
        eyebrow="Catering"
        script="feed the whole room"
        title={
          <>
            Trays Of
            <br />
            The Good Stuff.
          </>
        }
        intro="Tailgates, offices, weddings, block parties. Same hand-breaded tenders, just a lot more of them."
      />

      <Checkerboard />

      {/* Packages */}
      <section className="bg-chwf-red py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="text-center mb-12" data-scroll data-scroll-offset="15%">
            <p className="relative z-50 font-script text-chwf-yellow text-4xl md:text-5xl leading-none mb-1 reveal">
              pick your spread
            </p>
            <h2 className="font-display text-chwf-cream uppercase text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.85]">
              <span className="line-mask"><span>Packages</span></span>
            </h2>
          </div>

          <div
            className="stagger grid grid-cols-1 md:grid-cols-3 gap-6"
            data-scroll
            data-scroll-offset="10%"
          >
            {cateringPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-chwf-cream border-2 border-chwf-black p-7 shadow-[8px_8px_0_0_#0D0D0D] flex flex-col"
              >
                <p className="font-display text-chwf-black uppercase text-3xl leading-none mb-1">
                  {pkg.name}
                </p>
                <p className="font-condensed uppercase tracking-widest text-xs text-chwf-red mb-5">
                  {pkg.serves} · {pkg.price}
                </p>
                <ul className="flex flex-col gap-2 mb-6 flex-1">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-chwf-red mt-2 flex-shrink-0" />
                      <span className="font-sans text-chwf-black/75 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#catering-form"
                  className="font-display text-xs uppercase tracking-widest text-center text-chwf-black bg-chwf-yellow rounded-full border-2 border-chwf-black px-8 py-4 shadow-[4px_4px_0_0_#0D0D0D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#0D0D0D]"
                >
                  Request this
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* How it works */}
      <section className="bg-chwf-cream paper-grid py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <h2 className="font-display text-chwf-black uppercase text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.85] mb-12">
            How It Works
          </h2>

          <ol className="stagger grid grid-cols-1 md:grid-cols-3 gap-6" data-scroll data-scroll-offset="10%">
            {[
              { step: '01', title: 'Send the details', body: 'Date, headcount, address. Two minutes on the form below.' },
              { step: '02', title: 'We build the menu', body: 'You get a quote and a spread that fits the room within one business day.' },
              { step: '03', title: 'We show up hot', body: 'Delivery and setup across the KC metro. Chafing trays included on large orders.' },
            ].map((entry) => (
              <li
                key={entry.step}
                className="bg-chwf-cream border-2 border-chwf-black p-7 shadow-[6px_6px_0_0_#0D0D0D]"
              >
                <p className="font-display text-chwf-red text-sm tracking-widest mb-3">{entry.step}</p>
                <p className="font-display text-chwf-black uppercase text-2xl leading-none mb-3">
                  {entry.title}
                </p>
                <p className="font-sans text-chwf-black/70 text-sm leading-relaxed">{entry.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Form */}
      <section id="catering-form" className="bg-chwf-yellow paper-grid py-20 md:py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-20">
          <p className="relative z-50 font-script text-chwf-red text-4xl md:text-5xl leading-none mb-1 -rotate-2">
            let&apos;s talk
          </p>
          <h2 className="font-display text-chwf-black uppercase text-[clamp(2.25rem,5vw,4rem)] leading-[0.85] mb-10">
            Request Catering
          </h2>

          <InquiryForm
            subject="Catering"
            submitLabel="Request a quote"
            fields={[
              { name: 'name', label: 'Name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'Phone', type: 'tel' },
              { name: 'date', label: 'Event date', type: 'date', required: true },
              { name: 'guests', label: 'Guest count', type: 'number', required: true },
              {
                name: 'package',
                label: 'Package',
                type: 'select',
                options: [...cateringPackages.map((p) => p.name), 'Not sure yet'],
              },
              {
                name: 'details',
                label: 'Details',
                type: 'textarea',
                full: true,
                placeholder: 'Where is it, what time, and anything we should know?',
              },
            ]}
          />
        </div>
      </section>
    </>
  )
}
