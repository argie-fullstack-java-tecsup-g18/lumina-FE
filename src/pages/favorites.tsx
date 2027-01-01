import { Header } from '../Components/Header/Header'
import { Footer } from '../Components/Footer/Footer'
import { FavoritesView } from '../Components/views/FavoritesView/FavoritesView'
import { PromoBar } from '../Components/PromoBar/PromoBar'

export const FavoritesPage: React.FC = () => {
  return (
    <main className="bg-ivory">
      <PromoBar />
      <Header />
      <FavoritesView />
      <Footer />
    </main>
  )
}

export default FavoritesPage
