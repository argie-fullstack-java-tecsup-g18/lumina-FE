import React from 'react'
import { useNavigate } from 'react-router-dom'
import { HeroBanner } from '../landing-sections/hero/HeroBanner'
import { Catalog } from '../landing-sections/catalog/Catalog'
import { Categories } from '../landing-sections/categories/Categories'
import { CollectionBanner } from '../Components/CollectionBanner/CollectionBanner'
import { BenefitsBar } from '../Components/BenefitsBar/BenefitsBar'
import { PurchaseInfo } from '../Components/PurchaseInfo/PurchaseInfo'
import { AboutUs } from '../Components/AboutUs/AboutUs'
import { Footer } from '../Components/Footer/Footer'
import { PromoBar } from '../Components/PromoBar/PromoBar'

export const IndexPage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <main>
      <PromoBar />
      <HeroBanner />
      <Categories />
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
        onCtaClick={() => {
          const params = new URLSearchParams({ frasco: 'Ámbar pulido' })
          navigate(`/catalogo?${params.toString()}`)
        }}
        image="https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798737407/generation/lumina/catalogo/suen%CC%83o-de-cedro_szyjic.avif"
        imageAlt="Vela aromática Lumina Umbral de Luna en frasco ámbar pulido"
      />
      <BenefitsBar />
      <Catalog />
      <AboutUs />
      <PurchaseInfo
        imageAlt="Velas aromáticas de Lumina encendidas sobre piedra"
      />
      <Footer />
    </main>
  )
}