import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { DesignSystemPage } from './pages/design-system'
import { IndexPage } from './pages/index'

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/design-system" element={<DesignSystemPage />} />
      </Routes>
    </Router>
  )
}

export default App