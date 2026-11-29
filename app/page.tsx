'use client'

import CustomCursor from '@/components/CustomCursor'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import PhilosophySection from '@/components/PhilosophySection'
import CulinarySection from '@/components/CulinarySection'
import SignatureFoodSection from '@/components/SignatureFoodSection'
import MenuSection from '@/components/MenuSection'
import BeverageSection from '@/components/BeverageSection'
import SpaceSection from '@/components/SpaceSection'
import ExperienceSection from '@/components/ExperienceSection'
import WhySection from '@/components/WhySection'
import PressSection from '@/components/PressSection'
import GallerySection from '@/components/GallerySection'
import FaqSection from '@/components/FaqSection'
import ReservationSection from '@/components/ReservationSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <main>
        <HeroSection />
        <PhilosophySection />
        <CulinarySection />
        <SignatureFoodSection />
        <MenuSection />
        <BeverageSection />
        <SpaceSection />
        <ExperienceSection />
        <WhySection />
        <PressSection />
        <GallerySection />
        <FaqSection />
        <ReservationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
