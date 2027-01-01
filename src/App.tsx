import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastProvider } from './Components/Toast/ToastProvider'
import { CartProvider } from './Components/Cart/CartProvider'
import { FavoritesProvider } from './Components/Favorites/FavoritesProvider'
import { DesignSystemPage } from './pages/design-system'
import { IndexPage } from './pages/index'
import { CatalogPage } from './pages/catalog'
import { CartPage } from './pages/cart'
import { FavoritesPage } from './pages/favorites'
import { ProductPage } from './pages/product'
import { AboutPage } from './pages/about'

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <ToastProvider>
        <CartProvider>
          <FavoritesProvider>
            <Routes>
              <Route path="/" element={<IndexPage />} />
              <Route path="/catalogo" element={<CatalogPage />} />
              <Route path="/carrito" element={<CartPage />} />
              <Route path="/favoritos" element={<FavoritesPage />} />
              <Route path="/producto/:id" element={<ProductPage />} />
              <Route path="/nosotros" element={<AboutPage />} />
              <Route path="/design-system" element={<DesignSystemPage />} />
            </Routes>
          </FavoritesProvider>
        </CartProvider>
      </ToastProvider>
    </Router>
  )
}

export default App