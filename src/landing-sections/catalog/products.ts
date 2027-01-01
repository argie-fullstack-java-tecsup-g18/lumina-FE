import type { CardProductProps } from '../../Components/CardProduct/CardProducts'
import { jarTypes } from './filterOptions'

export interface CatalogProduct extends CardProductProps {
  id: string
  jarType: string
  color: string
  description: string
}

const baseProducts: Omit<
  CatalogProduct,
  'jarType' | 'color' | 'description'
>[] = [
  {
    id: 'serenidad',
    stock: 5,
    name: 'Serenidad',
    category: 'Descanso',
    scent: 'Lavanda - Flor seca',
    weight: '200g',
    price: 49,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732677/generation/lumina/catalogo/tranparente-pulido/serenidad_kw3ptm.avif',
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
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732679/generation/lumina/catalogo/tranparente-pulido/solsticio_dewepp.avif',
  },
  {
    id: 'raices',
    stock: 8,
    name: 'Raíces',
    category: 'Mindfulness',
    scent: 'Cedro - Vetiver',
    weight: '200g',
    price: 52,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732675/generation/lumina/catalogo/tranparente-pulido/raices_wlpcmg.avif',
  },
  {
    id: 'rocio',
    stock: 1,
    name: 'Rocío',
    category: 'Amor propio',
    scent: 'Jazmín - Almizcle',
    weight: '200g',
    price: 58,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732677/generation/lumina/catalogo/tranparente-pulido/rocio_otlq7c.avif',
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
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732675/generation/lumina/catalogo/tranparente-pulido/refugio_fr1jfy.avif',
  },
  {
    id: 'enfoque',
    stock: 5,
    name: 'Enfoque',
    category: 'Mindfulness',
    scent: 'Romero - Eucalipto',
    weight: '200g',
    price: 46,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732674/generation/lumina/catalogo/tranparente-pulido/enfoque_vtv9y6.avif',
  },
  {
    id: 'horizonte',
    stock: 10,
    name: 'Horizonte',
    category: 'Bienestar',
    scent: 'Lima - Verbena',
    weight: '200g',
    price: 54,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732674/generation/lumina/catalogo/tranparente-pulido/horizonte_ievunh.avif',
  },
  {
    id: 'silencio',
    stock: 3,
    name: 'Silencio',
    category: 'Descanso',
    scent: 'Sándalo - Lavanda',
    weight: '200g',
    price: 48,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732678/generation/lumina/catalogo/tranparente-pulido/silencio_giuops.avif',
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
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732672/generation/lumina/catalogo/tranparente-pulido/nectar_tas7ds.avif',
  },
  {
    id: 'origen',
    stock: 7,
    name: 'Origen',
    category: 'Intención',
    scent: 'Salvia - Ciprés',
    weight: '200g',
    price: 56,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732676/generation/lumina/catalogo/tranparente-pulido/origen_ygzesb.avif',
  },
  {
    id: 'alegria',
    stock: 1,
    name: 'Alegría',
    category: 'Intención',
    scent: 'Bergamota - Mandarina',
    weight: '200g',
    price: 45,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732673/generation/lumina/catalogo/tranparente-pulido/alegria_rj69ql.avif',
  },
  {
    id: 'brisa-de-coco',
    stock: 6,
    name: 'Brisa de Coco',
    category: 'Descanso',
    scent: 'Coco - Ámbar',
    weight: '200g',
    price: 60,
    image:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732673/generation/lumina/catalogo/tranparente-pulido/brisa_de_coco_zfvnbd.avif',
  },
]

export const products: CatalogProduct[] = baseProducts.map((product, index) => {
  const jarType = jarTypes[index % jarTypes.length]

  return {
    ...product,
    jarType,
    color: jarType,
    description: `Vela aromática ${product.name} con notas de ${product.scent}, elaborada en pequeños lotes en un frasco de vidrio ${jarType.toLowerCase()} reutilizable.`,
  }
})

export const getProductById = (id?: string): CatalogProduct | undefined =>
  products.find((product) => product.id === id)

const priceFormatter = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
})

export const formatPrice = (price: CardProductProps['price']): string => {
  if (price === null || price === undefined) return ''
  return typeof price === 'number' ? priceFormatter.format(price) : price
}
