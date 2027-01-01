import React from 'react'
import { Catalog } from '../landing-sections/catalog/Catalog'
import { Header } from '../Components/Header/Header'
import { Footer } from '../Components/Footer/Footer'

export const CatalogPage: React.FC = () => {
  return (
    <main className="bg-ivory">
      <Header />
      <Catalog />
      <Footer />
    </main>
  )
}
