export type CateringPackage = {
  id: string
  name: string
  serves: string
  price: string
  includes: string[]
}

// CLIENT TO PROVIDE: Confirm package contents, headcounts, and pricing before launch.
export const cateringPackages: CateringPackage[] = [
  {
    id: 'tailgate',
    name: 'The Tailgate',
    serves: '10–15 people',
    price: 'from $145',
    includes: ['40 hand-breaded tenders', '2 gallons of sauce', 'Waffle bites', 'Paper goods'],
  },
  {
    id: 'boardroom',
    name: 'The Boardroom',
    serves: '20–30 people',
    price: 'from $290',
    includes: ['80 tenders', 'Loaded fries trays', 'All 8 signature sauces', 'Setup included'],
  },
  {
    id: 'block-party',
    name: 'The Block Party',
    serves: '50+ people',
    price: "let's talk",
    includes: ['Custom menu build', 'On-site staff', 'Chafing setup', 'Delivery across KC metro'],
  },
]
