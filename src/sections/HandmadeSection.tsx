import { motion, useReducedMotion } from 'framer-motion'
import { ScrollReveal } from '../components/ScrollReveal'
import { Icon } from '../components/Icon'
import { images } from '../data/images'
import { scrollToSection } from '../utils/scroll'

export function HandmadeSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="handmade" className="bg-espresso-deep py-section-gap text-paper-white scroll-mt-20">
      <div className="max-w-container mx-auto px-margin-mobile md:px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <motion.div
              className="relative rounded-xl overflow-hidden shadow-2xl aspect-[4/3]"
              animate={reduceMotion ? {} : { y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={images.handmade}
                alt="Organic coffee beans and ceramic takeaway cups"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </ScrollReveal>
          <ScrollReveal delay={0.15} direction="right">
            <div className="flex flex-col items-start gap-6">
              <h2 className="font-display text-headline-lg text-cream-latte">Handmade Just For You</h2>
              <p className="text-body-md text-surface-variant opacity-90">
                Our organically grown coffee beans are roasted over an open flame in a one-of-a-kind,
                brick roaster. There&apos;s nothing quite like a cup of Brussels Brewery coffee.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('menu')}
                className="mt-2 border border-cream-latte text-cream-latte text-label-sm uppercase tracking-widest px-6 py-2.5 rounded-lg hover:bg-cream-latte hover:text-espresso-deep transition-all flex items-center gap-2 group"
              >
                View our menu
                <Icon name="arrow_right_alt" className="text-sm group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
