import { ScrollReveal } from '../components/ScrollReveal'
import { Icon } from '../components/Icon'
import { images } from '../data/images'
import { Section } from '../components/Section'
import { scrollToSection } from '../utils/scroll'

export function OurStorySection() {
  return (
    <>
      <Section id="our-story" className="py-section-gap">
        <div className="max-w-container mx-auto px-margin-mobile md:px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <ScrollReveal className="order-2 md:order-1">
              <div className="space-y-6">
                <h2 className="font-display text-display-lg text-primary">
                  Rooted in Tradition, Roasted with Passion.
                </h2>
                <p className="text-body-lg text-on-surface-variant max-w-lg">
                  Our journey began with a simple belief: coffee is more than a beverage; it&apos;s a
                  ritual. Since our founding, Brussels Brewery has been dedicated to sourcing the
                  finest organic beans and roasting them with meticulous care.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="order-1 md:order-2">
              <div className="relative h-[400px] md:h-[560px] rounded-xl overflow-hidden shadow-sm group">
                <img
                  src={images.storyHero}
                  alt="Artisanal coffee beans being roasted"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Section>

      <Section id="craft" alternate className="py-section-gap">
        <div className="max-w-container mx-auto px-margin-mobile md:px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <ScrollReveal className="md:col-span-5">
              <div className="space-y-6">
                <span className="text-label-sm text-secondary uppercase tracking-widest">The Craft</span>
                <h3 className="font-display text-headline-lg text-primary">Handmade Just For You</h3>
                <p className="text-body-md text-on-surface-variant">
                  Our organically grown coffee beans are roasted over an open flame in a one-of-a-kind,
                  brick roaster. We believe in the slow process, allowing the complex flavor profiles to
                  develop fully. There&apos;s nothing quite like a cup of Brussels Brewery coffee.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('menu')}
                  className="inline-flex items-center gap-2 border border-primary text-primary text-label-sm uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-primary hover:text-paper-white transition-colors"
                >
                  Explore Our Process
                  <Icon name="arrow_forward" className="text-lg" />
                </button>
              </div>
            </ScrollReveal>
            <div className="md:col-span-7 grid grid-cols-2 gap-4">
              <ScrollReveal delay={0.1} className="h-[280px] md:h-[300px] rounded-lg overflow-hidden shadow-sm mt-8">
                <img src={images.latteArt} alt="Barista pouring latte art" className="w-full h-full object-cover" />
              </ScrollReveal>
              <ScrollReveal delay={0.2} className="h-[280px] md:h-[300px] rounded-lg overflow-hidden shadow-sm mb-8">
                <img src={images.pastries} alt="Freshly baked pastries" className="w-full h-full object-cover" />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </Section>

      <Section id="our-space" className="py-section-gap">
        <div className="max-w-container mx-auto px-margin-mobile md:px-gutter">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h3 className="font-display text-headline-lg text-primary">Made In Brussels</h3>
            <p className="text-body-lg text-on-surface-variant">
              Welcome to Brussels Brewery, where the charm of Brussels meets the aroma of freshly brewed
              coffee. Our café is a cozy haven where friends gather, ideas spark, and every sip tells a
              story.
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <div className="relative h-[480px] md:h-[600px] rounded-xl overflow-hidden shadow-md group">
              <img
                src={images.cafeInterior}
                alt="Cozy cafe interior with warm lighting"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/60 to-transparent" />
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-md">
                <p className="font-display text-headline-md text-paper-white mb-4">
                  Come and experience the soul of Brussels in every cup and bite—we can&apos;t wait to
                  welcome you!
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('locations')}
                  className="inline-flex bg-paper-white text-primary text-label-sm uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-surface-container transition-colors"
                >
                  Find a Location
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Section>
    </>
  )
}
