import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon } from './Icon'
import { scrollToSection } from '../utils/scroll'
import { useScrollSpy } from '../hooks/useScrollSpy'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'locations', label: 'Locations' },
]

const spySections = ['home', 'menu', 'our-story', 'locations']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(spySections)

  const navigate = (id: string) => {
    scrollToSection(id)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20">
      <nav className="flex justify-between items-center h-20 max-w-container mx-auto px-margin-mobile md:px-gutter">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity text-left"
        >
          <Icon name="coffee_maker" className="text-2xl" />
          <span className="font-display text-headline-md font-medium uppercase tracking-wider">
            Brussels Brewery
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {links.map(({ id, label }) => {
            if (id === 'home') return null
            const isActive = active === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`text-label-sm uppercase tracking-widest transition-colors hover:text-primary ${
                  isActive
                    ? 'text-primary font-bold border-b-2 border-primary pb-1'
                    : 'text-on-surface-variant'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className="hidden md:block bg-primary text-paper-white text-label-sm uppercase tracking-widest px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          Order Now
        </button>

        <button
          type="button"
          className="md:hidden text-primary p-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-outline-variant/20 bg-surface"
          >
            <div className="flex flex-col gap-4 p-6">
              {links.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(id)}
                  className={`text-label-sm uppercase tracking-widest text-left ${
                    active === id ? 'text-primary font-bold' : 'text-on-surface-variant'
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                className="bg-primary text-paper-white text-label-sm uppercase tracking-widest px-6 py-3 rounded-lg w-full"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
