import React from 'react'
import { Header } from '../Components/Header/Header'
import { AboutUs } from '../Components/AboutUs/AboutUs'
import { Footer } from '../Components/Footer/Footer'

export const AboutPage: React.FC = () => {
  return (
    <main className="bg-warm-white">
      <Header />
      <AboutUs />
      <Footer />
    </main>
  )
}

export default AboutPage
