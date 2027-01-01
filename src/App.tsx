import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { DesignSystemPage } from './pages/design-system'
import { IndexPage } from './pages/index'
import { CatalogPage } from './pages/catalog'
import { ProductPage } from './pages/product'
import { AboutPage } from './pages/about'

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/catalogo" element={<CatalogPage />} />
        <Route path="/producto/:id" element={<ProductPage />} />
        <Route path="/nosotros" element={<AboutPage />} />
        <Route path="/design-system" element={<DesignSystemPage />} />
      </Routes>
    </Router>
  )
}

export default App