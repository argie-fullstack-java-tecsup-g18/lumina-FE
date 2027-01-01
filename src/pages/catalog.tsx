import React from 'react'
import { Catalog } from '../landing-sections/catalog/Catalog'
import { Header } from '../Components/Header/Header'
import { Footer } from '../Components/Footer/Footer'
import { PromoBar } from '../Components/PromoBar/PromoBar'

export const CatalogPage: React.FC = () => {
  return (
    <main className="bg-ivory">
      <PromoBar />
      <Header />
      <Catalog />
      <Footer />
    </main>
  )
}
