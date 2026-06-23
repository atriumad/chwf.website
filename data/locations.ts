export type Location = {
  id: string
  name: string
  address: string
  city: string
  state: string
  zip: string
  phone: string
  hours: { days: string; time: string }[]
  orderingUrl: string
  lat: number
  lng: number
}

// CLIENT TO PROVIDE: Update addresses, phones, hours, and ordering URLs with real values before launch.
export const locations: Location[] = [
  {
    id: 'downtown-kc',
    name: 'Downtown KC',
    address: '123 Main St',
    city: 'Kansas City',
    state: 'MO',
    zip: '64105',
    phone: '(816) 555-0101',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 39.0997,
    lng: -94.5786,
  },
  {
    id: 'overland-park',
    name: 'Overland Park',
    address: '456 College Blvd',
    city: 'Overland Park',
    state: 'KS',
    zip: '66210',
    phone: '(913) 555-0102',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 38.9822,
    lng: -94.6708,
  },
  {
    id: 'liberty',
    name: 'Liberty',
    address: '789 S Stewart Rd',
    city: 'Liberty',
    state: 'MO',
    zip: '64068',
    phone: '(816) 555-0103',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 39.2467,
    lng: -94.4191,
  },
  {
    id: 'lees-summit',
    name: "Lee's Summit",
    address: '321 NE Colbern Rd',
    city: "Lee's Summit",
    state: 'MO',
    zip: '64086',
    phone: '(816) 555-0104',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 38.9108,
    lng: -94.3549,
  },
  {
    id: 'north-kc',
    name: 'North KC',
    address: '654 Armour Rd',
    city: 'North Kansas City',
    state: 'MO',
    zip: '64116',
    phone: '(816) 555-0105',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 39.1331,
    lng: -94.5716,
  },
  {
    id: 'olathe',
    name: 'Olathe',
    address: '987 W 151st St',
    city: 'Olathe',
    state: 'KS',
    zip: '66062',
    phone: '(913) 555-0106',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 38.8814,
    lng: -94.8196,
  },
]
