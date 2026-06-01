import { ScrollReveal } from '../components/ScrollReveal'
import { MenuItemRow } from '../components/MenuItemRow'
import { Icon } from '../components/Icon'
import { menuCategories } from '../data/menu'
import { Section } from '../components/Section'

export function MenuSection() {
  return (
    <Section id="menu" alternate className="py-section-gap">
      <div className="max-w-container mx-auto px-margin-mobile md:px-gutter pt-8 pb-4 text-center">
        <ScrollReveal direction="scale">
          <h2 className="font-display text-display-lg text-primary mb-6">Our Curated Menu</h2>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Discover our selection of handcrafted beverages and artisanal treats, thoughtfully
            prepared with locally sourced ingredients.
          </p>
        </ScrollReveal>
      </div>

      <div className="max-w-container mx-auto px-margin-mobile md:px-gutter pb-8 space-y-8">
        {menuCategories.map((category, ci) => (
          <ScrollReveal key={category.title} delay={ci * 0.1}>
            <div
              className={`lg:mx-auto lg:max-w-4xl rounded-xl p-8 md:p-12 shadow-warm border relative overflow-hidden ${
                category.variant === 'cream'
                  ? 'bg-paper-white/60 border-cream-latte/50'
                  : 'bg-paper-white/80 border-surface-variant'
              }`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <Icon name={category.icon} className="text-[160px] text-primary" filled />
              </div>
              <h3 className="font-display text-headline-lg text-primary mb-8 border-b border-toasted-tan/30 pb-4 relative z-10">
                {category.title}
              </h3>
              <div className="flex flex-col gap-8 relative z-10">
                {category.items.map((item) => (
                  <MenuItemRow key={item.name} {...item} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  )
}
