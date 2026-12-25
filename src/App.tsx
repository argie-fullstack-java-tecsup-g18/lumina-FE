import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { DesignSystemPage } from './pages/design-system'

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route path="/" element={<DesignSystemPage />} />
        <Route path="/design-system" element={<DesignSystemPage />} />
      </Routes>
    </Router>
  )
}

export default App