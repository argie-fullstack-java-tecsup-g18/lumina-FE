import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { IconArrowRight, IconSearch } from '@tabler/icons-react'
import { Button } from '../../Components/Button/Button'
import { Select } from '../../Components/Select/Select'
import { TextField } from '../../Components/TextField/TextField'
import { CardProduct } from '../../Components/CardProduct/CardProducts'
import type { CardProductProps } from '../../Components/CardProduct/CardProducts'
import { EmptyCatalog } from '../../Components/EmptyCatalog/EmptyCatalog'
import { MarketingCard } from '../../Components/MarketingCard/MarketingCard'
import { Pagination } from '../../Components/Pagination/Pagination'
import { useCart } from '../../Components/Cart/useCart'
import { useFavorites } from '../../Components/Favorites/useFavorites'
import luminaLogo from '../../assets/images/rebrand-lumina-logo.avif'
import luminaJars from '../../assets/images/lumina-jars.avif'
import { CatalogFilters } from './CatalogFilters'
import { categories, jarTypes, sortOptions } from './filterOptions'
import type { SortOption } from './filterOptions'
import { products } from './products'
import './Catalog.css'

const getPrice = (price: CardProductProps['price']): number =>
  typeof price === 'number' ? price : 0

const CATALOG_PAGE_SIZE = 12
const LANDING_PAGE_SIZE = 6

export const Catalog = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const productsRef = useRef<HTMLDivElement>(null)
  const isCatalogPage = location.pathname === '/catalogo'
  const [activeCategories, setActiveCategories] = useState<string[]>(() => {
    const category = new URLSearchParams(location.search).get('categoria')
    return category && categories.includes(category) ? [category] : []
  })
  const [activeJarTypes, setActiveJarTypes] = useState<string[]>(() => {
    const jarType = new URLSearchParams(location.search).get('frasco')
    return jarType && jarTypes.includes(jarType) ? [jarType] : []
  })
  const [sortBy, setSortBy] = useState<SortOption>('none')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    if (isCatalogPage) {
      window.scrollTo(0, 0)
    }
  }, [isCatalogPage])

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

  const pageSize = isCatalogPage ? CATALOG_PAGE_SIZE : LANDING_PAGE_SIZE
  const totalPages = isCatalogPage
    ? Math.max(1, Math.ceil(sortedProducts.length / pageSize))
    : 1
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const paginatedProducts = isCatalogPage
    ? sortedProducts.slice(
        (safeCurrentPage - 1) * pageSize,
        safeCurrentPage * pageSize,
      )
    : sortedProducts.slice(0, pageSize)

  const handleCategoriesChange = (value: string[]) => {
    setActiveCategories(value)
    setCurrentPage(1)
  }

  const handleJarTypesChange = (value: string[]) => {
    setActiveJarTypes(value)
    setCurrentPage(1)
  }

  const handleSortChange = (value: SortOption) => {
    setSortBy(value)
    setCurrentPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleClearFilters = () => {
    setActiveCategories([])
    setActiveJarTypes([])
    setSortBy('none')
    setSearchQuery('')
    setCurrentPage(1)
  }

  return (
    <section id="catalog" className="catalog">
      <div className="catalog__inner">
        <header className="catalog__header">
          <span className="catalog__overline">Catálogo</span>
          <h2 className="page-title">Velas que acompañan tu calma</h2>
          <p className="catalog__text">
            Aromas artesanales elaborados en pequeños lotes para iluminar
            cada rincón de tu hogar.
          </p>
        </header>

        <div className="catalog__layout">
          <aside className="catalog__sidebar" aria-label="Filtros del catálogo">
            <CatalogFilters
              categories={categories}
              activeCategories={activeCategories}
              onCategoriesChange={handleCategoriesChange}
              activeJarTypes={activeJarTypes}
              onJarTypesChange={handleJarTypesChange}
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

          <div className="catalog__products" ref={productsRef}>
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
                  onChange={(event) =>
                    handleSortChange(event.target.value as SortOption)
                  }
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
                    onChange={(event) => handleSearchChange(event.target.value)}
                    onClear={() => handleSearchChange('')}
                    aria-label="Buscar velas"
                    className="catalog__field--search"
                  />

                  <Button
                    color="caramel"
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
                paginatedProducts.map((product) => (
                  <CardProduct
                    key={product.id}
                    id={product.id}
                    image={product.image}
                    imageAlt={product.name}
                    name={product.name}
                    category={product.category}
                    scent={product.scent}
                    weight={product.weight}
                    stock={product.stock}
                    price={product.price}
                    tag={product.tag}
                    onSelect={(id) => navigate(`/producto/${id}`)}
                    onAddToCart={() => addItem(product)}
                    isFavorite={isFavorite(product.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))
              )}
            </div>

            {isCatalogPage ? (
              sortedProducts.length >= CATALOG_PAGE_SIZE && (
                <Pagination
                  currentPage={safeCurrentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  className="catalog__pagination"
                />
              )
            ) : (
              <div className="catalog__bottom">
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
              </div>
            )}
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
