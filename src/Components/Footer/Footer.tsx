import { Link } from 'react-router-dom'
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTiktok,
} from '@tabler/icons-react'
import { Button } from '../Button/Button'
import logoLumina from '../../assets/images/lumina-light-logo.svg'
import footerVector from '../../assets/images/vector-footer.svg'
import './Footer.css'

export interface FooterLinkItem {
  label: string
  href: string
}

export interface FooterProps {
  logoUrl?: string
  tagline?: string
  exploreLinks?: FooterLinkItem[]
  helpLinks?: FooterLinkItem[]
  backgroundVectorUrl?: string
  copyrightText?: string
  className?: string
}

const DEFAULT_EXPLORE_LINKS: FooterLinkItem[] = [
  { label: 'Catálogo', href: '/catalogo' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Blog', href: '#blog' },
]

const DEFAULT_HELP_LINKS: FooterLinkItem[] = [
  { label: 'Contáctanos', href: '#contacto' },
  { label: 'Preguntas frecuentes', href: '#faq' },
]

const SOCIAL_LINKS = [
  { label: 'Facebook', href: '#facebook', icon: IconBrandFacebook },
  { label: 'Instagram', href: '#instagram', icon: IconBrandInstagram },
  { label: 'TikTok', href: '#tiktok', icon: IconBrandTiktok },
]

const FooterLink = ({ link }: { link: FooterLinkItem }) => {
  if (link.href.startsWith('/')) {
    return (
      <Link to={link.href} className="site-footer__link">
        {link.label}
      </Link>
    )
  }

  return (
    <a href={link.href} className="site-footer__link">
      {link.label}
    </a>
  )
}

export const Footer = ({
  logoUrl = logoLumina,
  tagline = 'Enciende la calma, ilumina tu esencia.',
  exploreLinks = DEFAULT_EXPLORE_LINKS,
  helpLinks = DEFAULT_HELP_LINKS,
  backgroundVectorUrl = footerVector,
  copyrightText = '© 2026 Lumina. Todos los derechos reservados.',
  className,
}: FooterProps) => {
  const classes = ['site-footer', className].filter(Boolean).join(' ')
  const backgroundStyle = backgroundVectorUrl
    ? { backgroundImage: `url("${backgroundVectorUrl}")` }
    : undefined

  return (
    <footer className={classes} style={backgroundStyle}>
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" aria-label="Lumina" className="site-footer__brand-link">
            <img src={logoUrl} alt="Lumina" className="site-footer__logo" />
          </Link>

          <p className="site-footer__text">{tagline}</p>

          <div className="site-footer__social">
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = social.icon

              return (
                <Button
                  key={social.label}
                  variant="text"
                  color="warm-white"
                  href={social.href}
                  aria-label={social.label}
                  className="site-footer__social-link"
                  icon={
                    <IconComponent
                      size={22}
                      stroke={1.7}
                      aria-hidden="true"
                    />
                  }
                />
              )
            })}
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="Explora">
          <h3 className="site-footer__heading">Explora</h3>
          {exploreLinks.map((link) => (
            <FooterLink key={link.label} link={link} />
          ))}
        </nav>

        <nav className="site-footer__nav" aria-label="Te ayudamos">
          <h3 className="site-footer__heading">Te ayudamos</h3>
          {helpLinks.map((link) => (
            <FooterLink key={link.label} link={link} />
          ))}
        </nav>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__copyright">{copyrightText}</p>
      </div>
    </footer>
  )
}

export default Footer
