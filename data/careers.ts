export type Position = {
  id: string
  title: string
  type: string
  location: string
  summary: string
}

// CLIENT TO PROVIDE: Replace with the real open roles before launch.
export const positions: Position[] = [
  {
    id: 'line-cook',
    title: 'Line Cook',
    type: 'Full-time',
    location: 'Downtown KC',
    summary: 'Hand-bread, fry, and plate on a fast line. Previous kitchen experience preferred.',
  },
  {
    id: 'shift-lead',
    title: 'Shift Lead',
    type: 'Full-time',
    location: 'Overland Park',
    summary: 'Run the floor, coach the crew, own the shift from open to close.',
  },
  {
    id: 'cashier',
    title: 'Cashier / Front of House',
    type: 'Part-time',
    location: 'Multiple locations',
    summary: 'Take orders, keep the line moving, make regulars out of first-timers.',
  },
  {
    id: 'catering-driver',
    title: 'Catering Driver',
    type: 'Part-time',
    location: 'KC Metro',
    summary: 'Deliver and set up catering orders. Clean driving record required.',
  },
]

export const perks = [
  'Free shift meal, every shift',
  'Flexible scheduling around school',
  'Paid training from day one',
  'Growth into lead and management roles',
]
