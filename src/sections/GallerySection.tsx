import { ScrollReveal } from '../components/ScrollReveal'
import { Icon } from '../components/Icon'
import { images } from '../data/images'
import { Section } from '../components/Section'

export function GallerySection() {
  return (
    <Section id="gallery" className="py-16 bg-surface">
      <div className="max-w-container mx-auto px-margin-mobile md:px-gutter">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-12">
            {[
              { icon: 'photo_camera', title: '#BrusselsCoffee', sub: '@BrusselsBrewery' },
              { icon: 'thumb_up', title: 'Follow Us', sub: 'BrusselsBrewery' },
            ].map(({ icon, title, sub }, i) => (
              <div key={title} className="flex items-center gap-4">
                {i > 0 && <div className="hidden md:block w-px h-12 bg-outline/30 -ml-6 mr-6" />}
                <div className="flex items-center gap-4 cursor-pointer group hover:-translate-y-1 transition-transform">
                  <Icon name={icon} className="text-4xl text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="text-label-sm text-primary uppercase tracking-widest">{title}</div>
                    <div className="text-body-md text-on-surface-variant text-sm">{sub}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {images.gallery.map((src, i) => (
            <ScrollReveal key={src} delay={i * 0.07} direction="scale" className="aspect-square overflow-hidden group">
              <img
                src={src}
                alt={`Cafe gallery ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
