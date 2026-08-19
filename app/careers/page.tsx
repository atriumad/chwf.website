import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import Checkerboard from '@/components/ui/Checkerboard'
import InquiryForm from '@/components/forms/InquiryForm'
import { positions, perks } from '@/data/careers'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join the Chick-in Waffle crew. Open roles across the Kansas City metro.',
}

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        script="come work the line"
        title={
          <>
            Hot Line.
            <br />
            Good People.
          </>
        }
        intro="We hire for hustle and train the rest. If you like fast kitchens and regulars who know your name, keep reading."
      />

      <Checkerboard />

      {/* Perks */}
      <section className="bg-chwf-black grain py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <ul
            className="stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            data-scroll
            data-scroll-offset="10%"
          >
            {perks.map((perk) => (
              <li
                key={perk}
                className="font-condensed uppercase tracking-widest text-sm text-chwf-cream border-2 border-chwf-cream/25 rounded-full px-6 py-4 text-center"
              >
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Open roles */}
      <section className="bg-chwf-cream paper-grid py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="mb-12" data-scroll data-scroll-offset="15%">
            <p className="font-display text-xs text-chwf-red uppercase tracking-[6px] mb-3 reveal">
              Open Roles
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.85]">
              <span className="line-mask"><span>Now Hiring</span></span>
            </h2>
          </div>

          <ul className="stagger flex flex-col gap-4" data-scroll data-scroll-offset="10%">
            {positions.map((position) => (
              <li
                key={position.id}
                className="bg-chwf-cream border-2 border-chwf-black p-6 md:p-8 shadow-[6px_6px_0_0_#0D0D0D] flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
              >
                <div className="md:w-1/3">
                  <p className="font-display text-chwf-black uppercase text-2xl md:text-3xl leading-none">
                    {position.title}
                  </p>
                  <p className="font-condensed uppercase tracking-widest text-xs text-chwf-red mt-2">
                    {position.type} · {position.location}
                  </p>
                </div>
                <p className="font-sans text-chwf-black/70 text-sm leading-relaxed md:flex-1">
                  {position.summary}
                </p>
                <a
                  href="#apply"
                  className="font-display text-xs uppercase tracking-widest text-chwf-black bg-chwf-yellow rounded-full border-2 border-chwf-black px-8 py-4 shadow-[4px_4px_0_0_#0D0D0D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#0D0D0D] text-center whitespace-nowrap"
                >
                  Apply →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="bg-chwf-yellow paper-grid py-20 md:py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-20">
          <p className="relative z-50 font-script text-chwf-red text-4xl md:text-5xl leading-none mb-1 -rotate-2">
            tell us about you
          </p>
          <h2 className="font-display text-chwf-black uppercase text-[clamp(2.25rem,5vw,4rem)] leading-[0.85] mb-10">
            Apply Here
          </h2>

          <InquiryForm
            subject="Careers"
            submitLabel="Send application"
            fields={[
              { name: 'name', label: 'Full name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'Phone', type: 'tel' },
              {
                name: 'role',
                label: 'Role',
                type: 'select',
                required: true,
                options: positions.map((p) => p.title),
              },
              {
                name: 'experience',
                label: 'Experience',
                type: 'textarea',
                full: true,
                placeholder: 'Where have you worked, and what shifts can you cover?',
              },
            ]}
          />
        </div>
      </section>
    </>
  )
}
