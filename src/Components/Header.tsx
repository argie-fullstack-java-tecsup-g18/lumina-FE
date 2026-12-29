import logo from '../assets/images/rebrand-lumina-logo.avif'

const navLinks = [
  { href: '#descubre', label: 'Descubre' },
  { href: '#coleccion', label: 'Colección' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

export const Header = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-6 xl:px-24">
      <a href="#" aria-label="Lumina">
        <img src={logo} alt="Lumina" className="h-8 w-auto object-contain" />
      </a>

      <nav className="hidden items-center gap-8 md:flex">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-button text-espresso transition-colors hover:text-caramel"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
