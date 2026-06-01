import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Icon } from '../components/Icon'
import { images } from '../data/images'
import { scrollToSection } from '../utils/scroll'

const headlineLines = ['Brewed To Perfection,', 'Served With Love']

const ease = [0.22, 1, 0.36, 1] as const

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.25 },
  },
}

const lineReveal = {
  hidden: { opacity: 0, y: '110%' },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
}

function FloatingOrb({
  className,
  duration,
  delay = 0,
}: {
  className: string
  duration: number
  delay?: number
}) {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none ${className}`}
      animate={{
        y: [0, -24, 0],
        x: [0, 12, 0],
        scale: [1, 1.08, 1],
        opacity: [0.35, 0.55, 0.35],
      }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.45], [0, 100])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.4, 0.85])

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden scroll-mt-0 bg-cream-latte"
    >
      {/* Warm sand base + image layer */}
      <motion.div
        className="absolute inset-0 z-0"
        style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease }}
      >
        <motion.img
          src={images.hero}
          alt="Ceramic cup of espresso in warm morning light"
          className="w-full h-full object-cover opacity-55 mix-blend-multiply"
          initial={reduceMotion ? false : { scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-cream-latte/40 via-transparent to-warm-sand/60"
          style={reduceMotion ? undefined : { opacity: overlayOpacity }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream-latte/70 via-transparent to-warm-sand/30" />
      </motion.div>

      {!reduceMotion && (
        <>
          <FloatingOrb
            className="top-[18%] right-[8%] w-48 h-48 bg-cream-latte/50 blur-3xl"
            duration={7}
          />
          <FloatingOrb
            className="bottom-[28%] left-[5%] w-56 h-56 bg-primary/10 blur-3xl"
            duration={9}
            delay={1}
          />
          <FloatingOrb
            className="top-[40%] left-[40%] w-32 h-32 bg-paper-white/40 blur-2xl"
            duration={6}
            delay={0.5}
          />
        </>
      )}

      <motion.div
        className="max-w-container mx-auto px-margin-mobile md:px-gutter relative z-10 w-full py-24 md:py-32"
        style={reduceMotion ? undefined : { opacity: contentOpacity, y: contentY }}
      >
        <motion.div
          className="flex flex-col items-start gap-6 max-w-2xl"
          variants={reduceMotion ? undefined : container}
          initial="hidden"
          animate="show"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block text-label-sm text-secondary uppercase tracking-[0.2em]"
          >
            Brussels Brewery
          </motion.span>

          <motion.h1
            className="font-display text-[clamp(2.5rem,6vw,4rem)] text-primary leading-[1.08]"
            variants={container}
          >
            {headlineLines.map((line) => (
              <span key={line} className="block overflow-hidden py-0.5">
                <motion.span className="block" variants={lineReveal}>
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="text-body-lg text-on-surface-variant max-w-md"
            variants={fadeUp}
          >
            Indulge in handcrafted coffee, freshly baked pastries, and a welcoming atmosphere
            designed to inspire and unwind.
          </motion.p>

          <motion.div className="flex flex-wrap gap-4 mt-2" variants={fadeUp}>
            <motion.button
              type="button"
              className="bg-primary text-paper-white text-label-sm uppercase tracking-widest px-8 py-3 rounded-lg shadow-lg shadow-primary/20"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              animate={reduceMotion ? {} : { boxShadow: ['0 4px 20px rgba(55,22,8,0.15)', '0 8px 28px rgba(55,22,8,0.25)', '0 4px 20px rgba(55,22,8,0.15)'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              Order Online
            </motion.button>
            <motion.button
              type="button"
              onClick={() => scrollToSection('locations')}
              className="border-2 border-primary/80 text-primary text-label-sm uppercase tracking-widest px-8 py-3 rounded-lg bg-paper-white/50 backdrop-blur-md"
              whileHover={{ scale: 1.04, y: -3, backgroundColor: 'rgba(255,255,255,0.95)' }}
              whileTap={{ scale: 0.97 }}
            >
              Find a Location
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('handmade')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-primary hover:text-primary/80 transition-colors"
        aria-label="Scroll to next section"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7, ease }}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] font-semibold">Discover</span>
        <motion.div
          animate={reduceMotion ? {} : { y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon name="keyboard_arrow_down" className="text-3xl" />
        </motion.div>
      </motion.button>
    </section>
  )
}
