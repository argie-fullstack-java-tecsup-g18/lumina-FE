import { CardProduct } from '../../Components/CardProduct/CardProducts'
import type { CardProductProps } from '../../Components/CardProduct/CardProducts'
import './Catalog.css'

interface CatalogProduct extends CardProductProps {
  id: string
}

const products: CatalogProduct[] = [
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

export const Catalog = () => {
  return (
    <section id="coleccion" className="catalog">
      <div className="catalog__inner">
        <header className="catalog__header">
          <span className="catalog__overline">Catálogo</span>
          <h2 className="catalog__title">
            Velas que acompañan tu calma
          </h2>
          <p className="catalog__text">
            Aromas artesanales elaborados en pequeños lotes para iluminar
            cada rincón de tu hogar.
          </p>
        </header>

        <div className="catalog__grid">
          {products.map((product) => (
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
          ))}
        </div>
      </div>
    </section>
  )
}
