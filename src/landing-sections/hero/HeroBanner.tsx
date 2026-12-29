import './HeroBanner.css'
import heroBackground from '../../assets/images/hero-banner.avif'
import heroLogo from '../../assets/images/rebrand-lumina-logo.avif'
import { Header } from '../../Components/Header'

// OJO NO BORRAR!!!
// const getRandomHeroImage = () => {
//   const seed = Math.floor(Math.random() * 1000)
//   return `https://picsum.photos/seed/lumina-${seed}/1920/1080`
// }

export const HeroBanner = () => {
  return (
    <section className="hero-banner">
      <Header />

      <img
        src={heroBackground}
        alt=""
        className="hero-banner__background"
      />

      <div className="hero-banner__group">
        <img
          src={heroLogo}
          alt=""
          className="hero-banner__logo"
        />

        <div className="hero-banner__content">
          <h1 className="hero-banner__title">
            Enciende la calma, ilumina tu esencia.
          </h1>
          <p className="hero-banner__text">
            Velas aromáticas artesanales  para tu bienestar.
          </p>
          <div className="hero-banner__actions">
            <a href="#descubre" className="hero-banner__cta">
              Descubre más
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
