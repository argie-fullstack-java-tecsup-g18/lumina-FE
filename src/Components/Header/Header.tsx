import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  IconHeart,
  IconLogout,
  IconMenu2,
  IconShoppingCart,
  IconX,
} from '@tabler/icons-react'
import logo from '../../assets/images/rebrand-lumina-logo.avif'
import { useCart } from '../Cart/useCart'
import './Header.css'

interface HeaderNavItem {
  label: string
  to?: string
  href?: string
}

const navItems: HeaderNavItem[] = [
  { label: 'Catálogo', to: '/catalogo' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contáctanos', href: '#contacto' },
]

export interface HeaderProps {
  absolute?: boolean
  userName?: string
  onLogout?: () => void
}

export const Header = ({
  absolute = false,
  userName,
  onLogout,
}: HeaderProps) => {
  const { itemCount } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAccountOpen, setIsAccountOpen] = useState(false)
  const accountRef = useRef<HTMLDivElement>(null)
  const isAuthenticated = Boolean(userName)

  useEffect(() => {
    if (!isAccountOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountRef.current &&
        event.target instanceof Node &&
        !accountRef.current.contains(event.target)
      ) {
        setIsAccountOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsAccountOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAccountOpen])

  const closeMenu = () => setIsMenuOpen(false)

  const classes = [
    'header',
    absolute && 'header--absolute',
    isMenuOpen && 'header--menu-open',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={classes}>
      <div className="header__inner">
        <Link to="/" aria-label="Lumina, ir al inicio" className="header__logo-link">
          <img src={logo} alt="Lumina" className="header__logo-img" />
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-controls="site-menu"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <IconX size={24} stroke={1.5} aria-hidden="true" />
          ) : (
            <IconMenu2 size={24} stroke={1.5} aria-hidden="true" />
          )}
        </button>

        <div
          id="site-menu"
          className={`header__menu ${isMenuOpen ? 'header__menu--open' : ''}`}
        >
          <nav className="header__nav" aria-label="Principal">
            {navItems.map((item) =>
              item.to ? (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `header__link ${isActive ? 'header__link--active' : ''}`
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="header__link"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <div className="header__actions">
            <Link
              to="/carrito"
              className="header__action header__action--cart"
              aria-label={
                itemCount > 0
                  ? `Carrito, ${itemCount} productos`
                  : 'Carrito'
              }
              onClick={closeMenu}
            >
              <IconShoppingCart size={22} stroke={1.5} aria-hidden="true" />
              {itemCount > 0 && (
                <span className="header__cart-badge" aria-hidden="true">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link
              to="/favoritos"
              className="header__action header__action--favorites"
              aria-label="Favoritos"
              onClick={closeMenu}
            >
              <IconHeart size={22} stroke={1.5} aria-hidden="true" />
            </Link>

            {/*
            <div className="header__account" ref={accountRef}>
              <button
                type="button"
                className={`header__action header__action--account ${
                  userName ? 'header__action--account-named' : ''
                }`}
                aria-controls="site-account-menu"
                aria-expanded={isAccountOpen}
                aria-label="Cuenta"
                onClick={() => setIsAccountOpen((open) => !open)}
              >
                <IconUser size={22} stroke={1.5} aria-hidden="true" />
                {userName && (
                  <span className="header__account-name">{userName}</span>
                )}
              </button>

              {isAccountOpen && !isAuthenticated && (
                <ul id="site-account-menu" className="header__account-menu">
                  {accountLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="header__account-item"
                        onClick={() => setIsAccountOpen(false)}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            */}

            {isAuthenticated && onLogout && (
              <button
                type="button"
                className="header__action header__action--logout"
                aria-label="Cerrar sesión"
                onClick={onLogout}
              >
                <IconLogout size={22} stroke={1.5} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
