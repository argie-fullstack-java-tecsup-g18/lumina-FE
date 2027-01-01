import { Header } from '../Components/Header/Header'
import { Footer } from '../Components/Footer/Footer'
import { CartView } from '../Components/views/CartView/CartView'
import { PromoBar } from '../Components/PromoBar/PromoBar'

export const CartPage: React.FC = () => {
  return (
    <main className="bg-ivory">
      <PromoBar />
      <Header />
      <CartView />
      <Footer />
    </main>
  )
}

export default CartPage
