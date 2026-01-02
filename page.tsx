import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ComplaintForm } from "@/components/complaint-form"
import { TrackComplaint } from "@/components/track-complaint"
import { FounderSection } from "@/components/founder-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ComplaintForm />
        <TrackComplaint />
        <FounderSection />
      </main>
      <Footer />
    </div>
  )
}
