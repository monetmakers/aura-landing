'use client'

import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Features } from '@/components/Features'
import { HowItWorks } from '@/components/HowItWorks'
import { SocialProof } from '@/components/SocialProof'
import { Pricing } from '@/components/Pricing'
import { FAQ } from '@/components/FAQ'
import { CTAFooter } from '@/components/CTAFooter'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <SocialProof />
      <Pricing />
      <FAQ />
      <CTAFooter />
      <Footer />
    </main>
  )
}
