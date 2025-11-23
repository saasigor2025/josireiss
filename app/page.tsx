import Header from "@/components/header"
import Hero from "@/components/hero"
import PainSection from "@/components/pain-section"
import SolutionsSection from "@/components/solutions-section"
import BenefitsSection from "@/components/benefits-section"
import WorkshopGallery from "@/components/workshop-gallery"
import AboutSection from "@/components/about-section"
import CTASection from "@/components/cta-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <PainSection />
      <SolutionsSection />
      <BenefitsSection />
      <WorkshopGallery />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  )
}
