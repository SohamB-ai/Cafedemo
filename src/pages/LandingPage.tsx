import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { HeroSection } from '../sections/HeroSection'
import { HandmadeSection } from '../sections/HandmadeSection'
import { MadeInBrusselsSection } from '../sections/MadeInBrusselsSection'
import { GallerySection } from '../sections/GallerySection'
import { MenuSection } from '../sections/MenuSection'
import { OurStorySection } from '../sections/OurStorySection'
import { LocationsSection } from '../sections/LocationsSection'

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HandmadeSection />
        <MadeInBrusselsSection />
        <GallerySection />
        <MenuSection />
        <OurStorySection />
        <LocationsSection />
      </main>
      <Footer />
    </>
  )
}
