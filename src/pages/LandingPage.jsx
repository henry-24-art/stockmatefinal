import React from 'react'
import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'
import Stats from '../components/landing/Stats'
import Features from '../components/landing/Features'
import HowItWorks from '../components/landing/HowItWorks'
import BusinessTypes from '../components/landing/BusinessTypes'
import BarModule from '../components/landing/BarModule'
import AdminMerchantShowcase from '../components/landing/AdminMerchantShowcase'
import Pricing from '../components/landing/Pricing'
import Testimonials from '../components/landing/Testimonials'
import CTA from '../components/landing/CTA'
import Footer from '../components/landing/Footer'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-navy-900 text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <BusinessTypes />
      <BarModule />
      <AdminMerchantShowcase />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}

export default LandingPage
