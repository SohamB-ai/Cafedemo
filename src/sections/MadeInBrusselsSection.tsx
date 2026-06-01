import { ScrollReveal } from '../components/ScrollReveal'
import { Icon } from '../components/Icon'
import { images } from '../data/images'
import { scrollToSection } from '../utils/scroll'
import { Section } from '../components/Section'

export function MadeInBrusselsSection() {
  return (
    <Section id="about" alternate className="py-section-gap">
      <div className="max-w-container mx-auto px-margin-mobile md:px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal className="md:order-1 order-2">
            <div className="flex flex-col items-start gap-6">
              <h2 className="font-display text-headline-lg text-primary">Made In Brussels</h2>
              <p className="text-body-md text-on-surface-variant">
                Welcome to Brussels Brewery, where the charm of Brussels meets the aroma of freshly
                brewed coffee. Our café is a cozy haven where friends gather, ideas spark, and every
                sip tells a story.
              </p>
              <p className="text-body-md text-on-surface-variant">
                Come and experience the soul of Brussels in every cup and bite—we can&apos;t wait to
                welcome you!
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('our-story')}
                className="mt-2 border border-primary text-primary text-label-sm uppercase tracking-widest px-6 py-2.5 rounded-lg hover:bg-primary hover:text-paper-white transition-all flex items-center gap-2 group"
              >
                Learn more
                <Icon name="arrow_right_alt" className="text-sm group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" className="md:order-2 order-1">
            <div className="relative rounded-xl overflow-hidden shadow-lg aspect-video group">
              <img
                src={images.brussels}
                alt="Warm evening view into a cozy cafe interior"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </Section>
  )
}
