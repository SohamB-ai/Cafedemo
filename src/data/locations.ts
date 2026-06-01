export type Location = {
  id: string
  name: string
  badge?: string
  description: string
  address: string[]
  hours: string[]
  image: string
  imageFirst?: boolean
}

export const locations: Location[] = [
  {
    id: 'brussels',
    name: 'Brussels',
    badge: 'Flagship',
    description:
      'Our original location, nestled in the heart of the city. A bustling hub of activity with our full bakery and roasting operations on display.',
    address: ['Rue du Midi 45, 1000', 'Bruxelles, Belgium'],
    hours: ['Mon-Fri: 7:00 AM - 6:00 PM', 'Sat-Sun: 8:00 AM - 5:00 PM'],
    image: 'brussels',
    imageFirst: true,
  },
  {
    id: 'anderlecht',
    name: 'Anderlecht',
    description:
      'A quieter, neighborhood spot perfect for working or catching up with friends. Features an outdoor patio for sunny days.',
    address: ['Pl. De Linde 27, 1070', 'Anderlecht, Belgium'],
    hours: ['Mon-Sun: 8:00 AM - 5:00 PM'],
    image: 'anderlecht',
    imageFirst: false,
  },
  {
    id: 'machelen',
    name: 'Machelen',
    description:
      'Our newest location, featuring a modern, industrial design with an expanded menu of seasonal pastries.',
    address: ['Dorpsplein 2, 1830', 'Machelen, Belgium'],
    hours: ['Tue-Sun: 7:30 AM - 4:30 PM', 'Mon: Closed'],
    image: 'machelen',
    imageFirst: true,
  },
]

export const locationSummaries = [
  { name: 'Brussels', lines: ['Rue du Midi 45, 1000', 'Bruxelles, Belgium'] },
  { name: 'Anderlecht', lines: ['Pl. De Linde 27, 1070', 'Anderlecht, Belgium'] },
  { name: 'Machelen', lines: ['Dorpsplein 2, 1830', 'Machelen, Belgium'] },
]
