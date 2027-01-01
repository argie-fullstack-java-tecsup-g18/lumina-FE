import React from 'react'
import { Header } from '../Components/Header/Header'
import { AboutUs } from '../Components/AboutUs/AboutUs'
import { Footer } from '../Components/Footer/Footer'
import { PromoBar } from '../Components/PromoBar/PromoBar'

export const AboutPage: React.FC = () => {
  return (
    <main className="bg-ivory">
      <PromoBar />
      <Header />
      <AboutUs />
      <Footer />
    </main>
  )
}

export default AboutPage
