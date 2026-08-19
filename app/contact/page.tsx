import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/ui/PageHero'
import Checkerboard from '@/components/ui/Checkerboard'
import InquiryForm from '@/components/forms/InquiryForm'
import { locations } from '@/data/locations'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Questions, feedback, press, or partnerships — get in touch with Chick-in Waffle.',
}

const channels = [
  { label: 'General', value: 'hello@chick-in-waffle.com', href: 'mailto:hello@chick-in-waffle.com' },
  { label: 'Catering', value: 'Request a quote', href: '/catering' },
  { label: 'Careers', value: 'See open roles', href: '/careers' },
  { label: 'Order online', value: 'order.chick-in-waffle.com', href: 'https://order.chick-in-waffle.com' },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        script="say hello"
        title={
          <>
            Talk To
            <br />
            The Crew.
          </>
        }
        intro="Compliments, complaints, press, partnerships. It all lands in the same inbox and we read every one."
      />

      <Checkerboard />

      {/* Channels */}
      <section className="bg-chwf-black grain py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div
            className="stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            data-scroll
            data-scroll-offset="10%"
          >
            {channels.map((channel) => {
              const isExternal = channel.href.startsWith('http') || channel.href.startsWith('mailto')
              const content = (
                <>
                  <span className="block font-display text-xs uppercase tracking-[4px] text-chwf-yellow mb-2">
                    {channel.label}
                  </span>
                  <span className="block font-condensed uppercase tracking-widest text-chwf-cream text-sm">
                    {channel.value}
                  </span>
                </>
              )

              return isExternal ? (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="border-2 border-chwf-cream/20 p-6 hover:border-chwf-yellow transition-colors"
                >
                  {content}
                </a>
              ) : (
                <Link
                  key={channel.label}
                  href={channel.href}
                  className="border-2 border-chwf-cream/20 p-6 hover:border-chwf-yellow transition-colors"
                >
                  {content}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Form + locations */}
      <section className="bg-chwf-cream paper-grid py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-14">
          <div>
            <p className="relative z-50 font-script text-chwf-red text-4xl md:text-5xl leading-none mb-1 -rotate-2">
              drop us a line
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2rem,4.5vw,3.5rem)] leading-[0.85] mb-10">
              Send a Message
            </h2>

            <InquiryForm
              subject="Contact"
              fields={[
                { name: 'name', label: 'Name', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                {
                  name: 'topic',
                  label: 'Topic',
                  type: 'select',
                  required: true,
                  options: ['Feedback', 'Order issue', 'Press', 'Partnership', 'Something else'],
                },
                { name: 'location', label: 'Location', type: 'select', options: locations.map((l) => l.name) },
                { name: 'message', label: 'Message', type: 'textarea', required: true, full: true },
              ]}
            />
          </div>

          <div>
            <h3 className="font-display text-chwf-black uppercase text-2xl leading-none mb-6">
              Call a Spot
            </h3>
            <ul className="flex flex-col gap-3">
              {locations.map((location) => (
                <li
                  key={location.id}
                  className="border-2 border-chwf-black bg-chwf-cream px-5 py-4 shadow-[4px_4px_0_0_#0D0D0D]"
                >
                  <p className="font-display text-chwf-black uppercase text-lg leading-none">
                    {location.name}
                  </p>
                  <a
                    href={`tel:${location.phone}`}
                    className="font-sans text-sm text-chwf-red hover:underline underline-offset-4"
                  >
                    {location.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
