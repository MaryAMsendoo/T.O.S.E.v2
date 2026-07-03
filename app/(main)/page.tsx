import AnalyticsSection from '@/components/sections/AnalyticsSection'
import FeaturesSection from '@/components/sections/Featuressection'
import HeroSection from '@/components/sections/HeroSection'
import PartnersSection from '@/components/sections/Partnerssection'
import PaymentSection from '@/components/sections/PaymentSection'
import ServicesSection from '@/components/sections/serviceSection'
import Testimonialssection from '@/components/sections/TestimonialSection'


export default function page() {
  return (
    <>
      <HeroSection />
      <PartnersSection />
      <FeaturesSection />
      <AnalyticsSection />
      <ServicesSection />
      <Testimonialssection />
      <PaymentSection />
    </>
  )
}
