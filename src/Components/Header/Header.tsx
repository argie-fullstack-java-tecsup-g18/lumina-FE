import logo from '../../assets/images/rebrand-lumina-logo.avif'
import { Link } from 'react-router-dom'
import './Header.css'

const navLinks = [
  { to: '/catalogo', label: 'Catálogo' },
  { to: '#nosotros', label: 'Nosotros' },
  { to: '#contacto', label: 'Contacto' },
]

export const Header = ({ absolute = false }: { absolute?: boolean }) => {
  return (
    <header className={`header ${absolute ? 'header--absolute' : ''}`}>
      <Link to="/" aria-label="Lumina" className="header__logo-link">
        <img src={logo} alt="Lumina" className="header__logo-img" />
      </Link>

      <nav className="header__nav">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="header__link"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
