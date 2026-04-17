import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Collections from '@/components/Collections'
import HowItWorks from '@/components/HowItWorks'
import NewArrivals from '@/components/NewArrivals'
import BrandStory from '@/components/BrandStory'
import Footer from '@/components/Footer'
import LoadingScreen from '@/components/LoadingScreen'

export default function Home() {
  return (
    <main>
      <LoadingScreen />
      <Navbar />
      <Hero />
      <Marquee />
      <Collections />
      <HowItWorks />
      <NewArrivals />
      <BrandStory />
      <Footer />
    </main>
  )
}
