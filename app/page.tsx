import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Plans } from "@/components/plans"
import { HowItWorks } from "@/components/how-it-works"
import { Benefits } from "@/components/benefits"
import { TrainingCTA } from "@/components/training-cta"
import { Location } from "@/components/location"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Plans />
        <HowItWorks />
        <Benefits />
        <TrainingCTA />
        <Location />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
