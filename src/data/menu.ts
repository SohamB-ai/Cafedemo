export type MenuItem = {
  name: string
  price: string
  description: string
  tags?: string[]
}

export type MenuCategory = {
  title: string
  icon: string
  variant: 'default' | 'cream'
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    title: 'Handcrafted Coffee',
    icon: 'coffee_maker',
    variant: 'default',
    items: [
      {
        name: 'Brussels Espresso',
        price: '€3.50',
        description:
          'Our signature organic blend, roasted over open flame. Rich, dark, and intensely aromatic.',
      },
      {
        name: 'Oat Milk Cortado',
        price: '€4.20',
        description:
          'Equal parts espresso and perfectly steamed oat milk, creating a velvety texture with a touch of sweetness.',
        tags: ['Vegan'],
      },
      {
        name: 'Pour Over (Single Origin)',
        price: '€5.50',
        description:
          'Carefully brewed Ethiopian Yirgacheffe, featuring bright floral notes and a clean, tea-like finish. Ask about today\'s roast.',
      },
    ],
  },
  {
    title: 'Fresh Pastries',
    icon: 'bakery_dining',
    variant: 'cream',
    items: [
      {
        name: 'Classic Butter Croissant',
        price: '€3.00',
        description:
          'Flaky, golden, and baked fresh every morning using traditional French butter.',
      },
      {
        name: 'Almond Pain au Chocolat',
        price: '€4.50',
        description:
          'Filled with dark Belgian chocolate, topped with frangipane and toasted almonds.',
      },
    ],
  },
  {
    title: 'Savory Bites',
    icon: 'restaurant',
    variant: 'default',
    items: [
      {
        name: 'Avocado Tartine',
        price: '€9.50',
        description:
          'Smashed avocado on toasted sourdough with chili flakes, lemon zest, and microgreens.',
        tags: ['Vegan', 'Gluten-Free Available'],
      },
    ],
  },
]
