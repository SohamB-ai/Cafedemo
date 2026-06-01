import { ScrollReveal } from './ScrollReveal'
import { Icon } from './Icon'
import { scrollToSection } from '../utils/scroll'

export function Footer() {
  return (
    <footer className="bg-espresso-deep text-paper-white pt-section-gap pb-8">
      <div className="max-w-container mx-auto px-margin-mobile md:px-gutter">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('home')}
                className="flex items-center gap-2 hover:opacity-90 transition-opacity text-left text-paper-white"
              >
                <Icon name="coffee_maker" className="text-3xl" />
                <span className="font-display text-headline-md uppercase tracking-wider">
                  Brussels Brewery
                </span>
              </button>
              <p className="text-toasted-tan text-body-md text-sm">
                Brewed To Perfection, Served With Love
              </p>
              <div className="flex gap-4 mt-2">
                {['camera_alt', 'share', 'language'].map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    aria-label={icon}
                    className="text-toasted-tan hover:text-paper-white hover:-translate-y-0.5 transition-all"
                  >
                    <Icon name={icon} />
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col gap-4">
              <h4 className="text-label-sm uppercase tracking-widest">
                Join our newsletter to receive exclusive updates, and news!
              </h4>
              <form
                className="flex w-full max-w-md mt-2 group focus-within:ring-2 ring-toasted-tan/50 rounded-md transition-shadow"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="bg-transparent border border-outline text-paper-white font-body text-body-md px-4 py-2 rounded-l-md focus:outline-none focus:border-toasted-tan w-full"
                />
                <button
                  type="submit"
                  className="bg-cream-latte text-espresso-deep text-label-sm uppercase tracking-widest px-6 py-2 rounded-r-md hover:bg-paper-white transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-outline/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-toasted-tan text-sm">© 2024 Brussels Brewery. All Rights Reserved.</p>
            <div className="flex gap-6">
              {['Privacy', 'Terms', 'Cookies'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-toasted-tan hover:text-paper-white text-sm transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}
