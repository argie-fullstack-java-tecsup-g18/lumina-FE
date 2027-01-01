import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Header } from '../Components/Header/Header'
import { Footer } from '../Components/Footer/Footer'
import { ProductDetail } from '../Components/ProductDetail/ProductDetail'
import { useCart } from '../Components/Cart/useCart'
import { useFavorites } from '../Components/Favorites/useFavorites'
import { PromoBar } from '../Components/PromoBar/PromoBar'
import { formatPrice, getProductById } from '../landing-sections/catalog/products'

export const ProductPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const product = getProductById(id)

  if (!product) {
    return <Navigate to="/catalogo" replace />
  }

  return (
    <main className="bg-ivory">
      <PromoBar />
      <Header />
      <ProductDetail
        product={{
          id: product.id,
          name: product.name,
          category: product.category ?? '',
          aroma: product.scent ?? '',
          weight: product.weight ?? '',
          color: product.color,
          description: product.description,
          priceFormatted: formatPrice(product.price),
          imageUrl: product.image,
          imageAlt: product.imageAlt ?? product.name,
        }}
        onBack={() => navigate('/catalogo')}
        isFavorite={isFavorite(product.id)}
        onToggleFavorite={toggleFavorite}
        onAddToCart={() => addItem(product)}
      />
      <Footer />
    </main>
  )
}

export default ProductPage
