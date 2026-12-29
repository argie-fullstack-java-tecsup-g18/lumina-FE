import React from 'react'
import { HeroBanner } from '../landing-sections/hero/HeroBanner'
import { Catalog } from '../landing-sections/catalog/Catalog'

export const IndexPage: React.FC = () => {
  return (
    <main>
      <HeroBanner />
      <Catalog />
    </main>
  )
}
