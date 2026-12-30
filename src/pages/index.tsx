import React from 'react'
import { useNavigate } from 'react-router-dom'
import { HeroBanner } from '../landing-sections/hero/HeroBanner'
import { Catalog } from '../landing-sections/catalog/Catalog'
import { CollectionBanner } from '../Components/CollectionBanner/CollectionBanner'
import { PurchaseInfo } from '../Components/PurchaseInfo/PurchaseInfo'

export const IndexPage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <main>
      <HeroBanner />
      <CollectionBanner
        overline="Nueva colección"
        title={
          <>
            Frasco
            <br />
            Ambar Pulido
          </>
        }
        description="Nuevas velas aromáticas en frasco ámbar pulido, pensadas para acompañar mañanas lentas, pausas y noches en casa."
        ctaLabel="Descubrir colección"
        onCtaClick={() => navigate('/catalogo')}
        image="https://picsum.photos/seed/lumina-ambar-pulido/1200/800"
        imageAlt="Vela aromática Lumina Umbral de Luna en frasco ámbar pulido"
      />
      <Catalog />
      <PurchaseInfo
        imageAlt="Velas aromáticas de Lumina encendidas sobre piedra"
      />
    </main>
  )
}