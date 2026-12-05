import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { EnvironmentSection } from '@/components/environment-section'
import { HeroSection } from '@/components/hero-section'
import { LeadershipSection } from '@/components/leadership-section'
import { PartnersSection } from '@/components/partners-section'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { TrackRecordSection } from '@/components/track-record-section'
import { VisionMissionSection } from '@/components/vision-mission-section'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <VisionMissionSection />
        <ServicesSection />
        <TrackRecordSection />
        <PartnersSection />
        <LeadershipSection />
        <EnvironmentSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
