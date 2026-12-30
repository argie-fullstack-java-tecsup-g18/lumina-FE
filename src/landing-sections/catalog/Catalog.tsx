import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { IconArrowRight, IconSearch } from '@tabler/icons-react'
import { Button } from '../../Components/Button/Button'
import { Select } from '../../Components/Select/Select'
import { TextField } from '../../Components/TextField/TextField'
import { CardProduct } from '../../Components/CardProduct/CardProducts'
import type { CardProductProps } from '../../Components/CardProduct/CardProducts'
import { EmptyCatalog } from '../../Components/EmptyCatalog/EmptyCatalog'
import { MarketingCard } from '../../Components/MarketingCard/MarketingCard'
import luminaLogo from '../../assets/images/rebrand-lumina-logo.avif'
import luminaJars from '../../assets/images/lumina-jars.avif'
import { CatalogFilters } from './CatalogFilters'
import { categories, jarTypes, sortOptions } from './filterOptions'
import type { SortOption } from './filterOptions'
import './Catalog.css'

interface CatalogProduct extends CardProductProps {
  id: string
  jarType: string
}

const baseProducts: Omit<CatalogProduct, 'jarType'>[] = [
  {
    id: 'serenidad',
    stock: 5,
    name: 'Serenidad',
    category: 'Descanso',
    scent: 'Lavanda - Flor seca',
    weight: '200g',
    price: 49,
    image: 'https://picsum.photos/seed/lumina-serenidad/600/750',
    tag: 'Más vendida',
  },
  {
    id: 'solsticio',
    stock: 12,
    name: 'Solsticio',
    category: 'Bienestar',
    scent: 'Bergamota - Té verde',
    weight: '200g',
    price: 55,
    image: 'https://picsum.photos/seed/lumina-solsticio/600/750',
  },
  {
    id: 'raices',
    stock: 8,
    name: 'Raíces',
    category: 'Mindfulness',
    scent: 'Cedro - Vetiver',
    weight: '200g',
    price: 52,
    image: 'https://picsum.photos/seed/lumina-raices/600/750',
  },
  {
    id: 'rocio',
    stock: 1,
    name: 'Rocío',
    category: 'Amor propio',
    scent: 'Jazmín - Almizcle',
    weight: '200g',
    price: 58,
    image: 'https://picsum.photos/seed/lumina-rocio/600/750',
    tag: 'Nueva',
  },
  {
    id: 'refugio',
    stock: 20,
    name: 'Refugio',
    category: 'Descanso',
    scent: 'Vainilla - Miel',
    weight: '200g',
    price: 62,
    image: 'https://picsum.photos/seed/lumina-refugio/600/750',
  },
  {
    id: 'enfoque',
    stock: 5,
    name: 'Enfoque',
    category: 'Mindfulness',
    scent: 'Romero - Eucalipto',
    weight: '200g',
    price: 46,
    image: 'https://picsum.photos/seed/lumina-enfoque/600/750',
  },
  {
    id: 'horizonte',
    stock: 10,
    name: 'Horizonte',
    category: 'Bienestar',
    scent: 'Lima - Verbena',
    weight: '200g',
    price: 54,
    image: 'https://picsum.photos/seed/lumina-horizonte/600/750',
  },
  {
    id: 'silencio',
    stock: 3,
    name: 'Silencio',
    category: 'Descanso',
    scent: 'Sándalo - Lavanda',
    weight: '200g',
    price: 48,
    image: 'https://picsum.photos/seed/lumina-silencio/600/750',
    tag: 'Edición limitada',
  },
  {
    id: 'nectar',
    stock: 15,
    name: 'Néctar',
    category: 'Amor propio',
    scent: 'Azahar - Ámbar',
    weight: '200g',
    price: 50,
    image: 'https://picsum.photos/seed/lumina-nectar/600/750',
  },
  {
    id: 'origen',
    stock: 7,
    name: 'Origen',
    category: 'Intención',
    scent: 'Salvia - Ciprés',
    weight: '200g',
    price: 56,
    image: 'https://picsum.photos/seed/lumina-origen/600/750',
  },
  {
    id: 'alegria',
    stock: 1,
    name: 'Alegría',
    category: 'Intención',
    scent: 'Bergamota - Mandarina',
    weight: '200g',
    price: 45,
    image: 'https://picsum.photos/seed/lumina-alegria/600/750',
  },
  {
    id: 'brisa-de-coco',
    stock: 6,
    name: 'Brisa de Coco',
    category: 'Descanso',
    scent: 'Coco - Ámbar',
    weight: '200g',
    price: 60,
    image: 'https://picsum.photos/seed/lumina-brisa-de-coco/600/750',
  },
]

const products: CatalogProduct[] = baseProducts.map((product, index) => ({
  ...product,
  jarType: jarTypes[index % jarTypes.length],
}))

const getPrice = (price: CardProductProps['price']): number =>
  typeof price === 'number' ? price : 0

export const Catalog = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [activeCategories, setActiveCategories] = useState<string[]>([])
  const [activeJarTypes, setActiveJarTypes] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<SortOption>('none')
  const [searchQuery, setSearchQuery] = useState('')

useEffect(() => {
    if (location.pathname === '/catalogo') {
      window.scrollTo(0, 0)
    }
  }, [location.pathname])

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const visibleProducts = products
    .filter(
      (product) =>
        activeCategories.length === 0 ||
        (product.category !== undefined &&
          activeCategories.includes(product.category)),
    )
    .filter(
      (product) =>
        activeJarTypes.length === 0 ||
        activeJarTypes.includes(product.jarType),
    )
    .filter((product) => {
      if (normalizedQuery === '') return true
      return [product.name, product.scent, product.category].some((value) =>
        value?.toLowerCase().includes(normalizedQuery),
      )
    })

  const sortedProducts =
    sortBy === 'none'
      ? [...visibleProducts]
      : [...visibleProducts].sort((a, b) => {
        switch (sortBy) {
          case 'za':
            return b.name.localeCompare(a.name, 'es')
          case 'price_asc':
            return getPrice(a.price) - getPrice(b.price)
          case 'price_desc':
            return getPrice(b.price) - getPrice(a.price)
          default:
            return a.name.localeCompare(b.name, 'es')
        }
      })

  const handleClearFilters = () => {
    setActiveCategories([])
    setActiveJarTypes([])
    setSortBy('none')
    setSearchQuery('')
  }

  return (
    <section id="coleccion" className="catalog">
      <div className="catalog__inner">
        <header className="catalog__header">
          <div className="flex flex-col gap-3 max-w-2xl text-left">
            <span className="catalog__overline">Catálogo</span>
            <h2 className="catalog__title">
              Velas que acompañan tu calma
            </h2>
            <p className="catalog__text">
              Aromas artesanales elaborados en pequeños lotes para iluminar
              cada rincón de tu hogar.
            </p>
          </div>
          {location.pathname !== '/catalogo' && (
            <Button
              className="catalog__all-btn"
              icon={<IconArrowRight aria-hidden="true" />}
              iconPosition="right"
              onClick={() => {
                navigate('/catalogo')
              }}
            >
              Explorar todo el catálogo
            </Button>
          )}
        </header>

        <div className="catalog__layout">
          <aside className="catalog__sidebar" aria-label="Filtros del catálogo">
            <CatalogFilters
              categories={categories}
              activeCategories={activeCategories}
              onCategoriesChange={setActiveCategories}
              activeJarTypes={activeJarTypes}
              onJarTypesChange={setActiveJarTypes}
              onClear={handleClearFilters}
            />

            <MarketingCard
              className="!hidden lg:!flex"
              logo={
                <img
                  src={luminaLogo}
                  alt="Lumina"
                  className="marketing-card__logo-image"
                />
              }
              title={
                <>
                  Compromiso
                  <br />
                  sostenible
                </>
              }
              description="Nuestros frascos de vidrio son 100% reutilizables como macetas, porta objetos o lapiceros una vez terminada la cera."
              image={luminaJars}
              imageAlt="Frascos de vidrio reutilizados de Lumina"
            />
          </aside>

          <div className="catalog__products">
            <div className="catalog__toolbar">
              <form
                className="catalog__search"
                role="search"
                onSubmit={(event) => event.preventDefault()}
              >
                <Select
                  id="catalog-sort"
                  label="Ordenar por"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortOption)}
                  className="catalog__field--select"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>

                <div className="catalog__search-actions">
                  <TextField
                    id="catalog-search-input"
                    type="search"
                    label="Buscar velas..."
                    placeholder=" "
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    onClear={() => setSearchQuery('')}
                    aria-label="Buscar velas"
                    className="catalog__field--search"
                  />

                  <Button
                    variant="secondary"
                    type="submit"
                    icon={<IconSearch aria-hidden="true" />}
                    aria-label="Buscar"
                    className="catalog__search-btn"
                  />
                </div>
              </form>
            </div>

            <div className="catalog__grid">
              {sortedProducts.length === 0 ? (
                <EmptyCatalog onReset={handleClearFilters} />
              ) : (
                sortedProducts.map((product) => (
                  <CardProduct
                    key={product.id}
                    image={product.image}
                    imageAlt={product.name}
                    name={product.name}
                    category={product.category}
                    scent={product.scent}
                    weight={product.weight}
                    stock={product.stock}
                    price={product.price}
                    tag={product.tag}
                  />
                ))
              )}
            </div>
          </div>

          <MarketingCard
            className="lg:!hidden"
            logo={
              <img
                src={luminaLogo}
                alt="Lumina"
                className="marketing-card__logo-image"
              />
            }
            title={
              <>
                Compromiso
                <br />
                sostenible
              </>
            }
            description="Nuestros frascos de vidrio son 100% reutilizables como macetas, porta objetos o lapiceros una vez terminada la cera."
            image={luminaJars}
            imageAlt="Frascos de vidrio reutilizados de Lumina"
          />
        </div>
      </div>
    </section>
  )
}
