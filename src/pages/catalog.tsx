import React from 'react'
import { Catalog } from '../landing-sections/catalog/Catalog'
import { Header } from '../Components/Header/Header'

export const CatalogPage: React.FC = () => {
  return (
    <main className="bg-ivory">
      <Header />
      <Catalog />
    </main>
  )
}
