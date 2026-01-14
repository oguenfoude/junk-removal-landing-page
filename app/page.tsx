"use client"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { HowItWorks } from "@/components/how-it-works"
import { ServicesGrid } from "@/components/services-grid"
import { SocialProof } from "@/components/social-proof"
import { PricingSection } from "@/components/pricing-section"
import { TrustIndicators } from "@/components/trust-indicators"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { MobileBottomCTA } from "@/components/mobile-bottom-cta"
import { UrgencyBanner } from "@/components/urgency-banner"

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-white pb-20 md:pb-0">
        <HeroSection />
        <TrustIndicators />
        <HowItWorks />
        <ServicesGrid />
        <SocialProof />
        <PricingSection />
        <UrgencyBanner />
        <FAQSection />
      </main>
      <Footer />
      <MobileBottomCTA />
    </>
  )
}
