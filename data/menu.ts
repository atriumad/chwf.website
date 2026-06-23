export type MenuItem = {
  id: string
  name: string
  description: string
  image: string
  price?: string
}

export type MenuCategory = {
  id: string
  slug: string
  name: string
  description: string
  image: string
  items: MenuItem[]
}

// CLIENT TO PROVIDE: Update all menu items, descriptions, prices, and image paths with real content before launch.
export const menuCategories: MenuCategory[] = [
  {
    id: 'loaded-fries',
    slug: 'loaded-fries',
    name: 'Loaded Fries',
    description: '8 signature sauces. Pick your weapon.',
    image: '/menu/loaded-fries.jpg',
    items: [
      {
        id: 'classic-loaded',
        name: 'Classic Loaded Fries',
        description: 'Crispy fries topped with your choice of our 8 house sauces, cheese, and jalapeños.',
        image: '/menu/loaded-fries-classic.jpg',
        price: '$8.99',
      },
      {
        id: 'buffalo-loaded',
        name: 'Buffalo Loaded Fries',
        description: 'Tossed in our signature buffalo sauce with ranch drizzle.',
        image: '/menu/loaded-fries-buffalo.jpg',
        price: '$9.49',
      },
    ],
  },
  {
    id: 'tender-combo',
    slug: 'tender-combo',
    name: 'Tender Combo',
    description: 'Hand-breaded every time. No shortcuts.',
    image: '/menu/tender-combo.jpg',
    items: [
      {
        id: '3-piece-tender',
        name: '3 Piece Tender Combo',
        description: 'Three hand-breaded tenders with your choice of sauce + side.',
        image: '/menu/tender-3pc.jpg',
        price: '$12.99',
      },
      {
        id: '5-piece-tender',
        name: '5 Piece Tender Combo',
        description: 'Five hand-breaded tenders with two sauces + side.',
        image: '/menu/tender-5pc.jpg',
        price: '$16.99',
      },
    ],
  },
  {
    id: 'chick-in-waffles',
    slug: 'chick-in-waffles',
    name: 'Chick-in Waffles',
    description: 'The original. The reason we exist.',
    image: '/menu/chick-in-waffle.jpg',
    items: [
      {
        id: 'classic-chwf',
        name: 'Classic Chick-in Waffle',
        description: 'Hand-breaded tender on a golden waffle with maple syrup and butter.',
        image: '/menu/chwf-classic.jpg',
        price: '$13.99',
      },
      {
        id: 'loaded-chwf',
        name: 'Loaded Chick-in Waffle',
        description: 'Two tenders on a loaded waffle with signature sauce, slaw, and pickles.',
        image: '/menu/chwf-loaded.jpg',
        price: '$15.99',
      },
    ],
  },
  {
    id: 'buns-and-wraps',
    slug: 'buns-and-wraps',
    name: 'Buns & Wraps',
    description: '7+ ways to hold your chicken.',
    image: '/menu/buns-wraps.jpg',
    items: [
      {
        id: 'classic-sandwich',
        name: 'Classic Sandwich',
        description: 'Crispy or spicy tender on a brioche bun with house sauce and pickles.',
        image: '/menu/sandwich-classic.jpg',
        price: '$10.99',
      },
      {
        id: 'buffalo-wrap',
        name: 'Buffalo Wrap',
        description: 'Tender strips, buffalo sauce, romaine, tomato, and ranch in a flour tortilla.',
        image: '/menu/wrap-buffalo.jpg',
        price: '$11.49',
      },
    ],
  },
  {
    id: 'sweet-stuff',
    slug: 'sweet-stuff',
    name: 'Sweet Stuff',
    description: 'Desserts. Loaded waffles. Trouble.',
    image: '/menu/sweet-stuff.jpg',
    items: [
      {
        id: 'sweet-loaded-waffle',
        name: 'Sweet Loaded Waffle',
        description: 'Golden waffle with Nutella, strawberries, whipped cream, and powdered sugar.',
        image: '/menu/sweet-waffle.jpg',
        price: '$9.99',
      },
      {
        id: 'churro-bites',
        name: 'Churro Bites',
        description: 'Crispy churro bites dusted with cinnamon sugar, served with dipping sauce.',
        image: '/menu/churro-bites.jpg',
        price: '$5.99',
      },
    ],
  },
]
