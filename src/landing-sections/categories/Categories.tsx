import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { CategoryCard } from '../../Components/CategoryCard/CategoryCard'
import { Button } from '../../Components/Button/Button'
import './Categories.css'

const categories = [
  {
    title: 'Bienestar',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798748164/generation/lumina/catalogo/categories/bienestar_mhndli.avif',
  },
  {
    title: 'Descanso',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798748169/generation/lumina/catalogo/categories/descanso_ewkaw6.avif',
  },
  {
    title: 'Mindfulness',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798748173/generation/lumina/catalogo/categories/mindfulness_hwjqza.avif',
  },
  {
    title: 'Amor propio',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798748166/generation/lumina/catalogo/categories/amor-propio_xcu1lq.avif',
  },
  {
    title: 'Intención',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798748171/generation/lumina/catalogo/categories/intencion_o3v1rl.avif',
  },
]

export const Categories = () => {
  const navigate = useNavigate()
  const gridRef = useRef<HTMLDivElement>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const handleSelect = (title: string) => {
    const params = new URLSearchParams({ categoria: title })
    navigate(`/catalogo?${params.toString()}`)
  }

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const updateScrollState = () => {
      setCanScrollPrev(grid.scrollLeft > 0)
      setCanScrollNext(
        grid.scrollLeft + grid.clientWidth < grid.scrollWidth - 1,
      )
    }

    updateScrollState()
    grid.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      grid.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  const scrollCategories = (direction: 1 | -1) => {
    const grid = gridRef.current
    if (!grid) return

    const card = grid.querySelector<HTMLElement>('.categories__card')
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0
    const amount = (card?.offsetWidth ?? 180) + gap

    grid.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section className="categories">
      <h2 className="categories__title">TU RITUAL POR CATEGORÍA</h2>

      <div className="categories__carousel">
        <Button
          color="caramel"
          icon={<IconChevronLeft size={20} aria-hidden="true" />}
          aria-label="Categoría anterior"
          className="categories__nav categories__nav--prev"
          disabled={!canScrollPrev}
          onClick={() => scrollCategories(-1)}
        />

        <div className="categories__grid" ref={gridRef}>
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              title={category.title}
              imageUrl={category.imageUrl}
              onSelect={handleSelect}
              tone="dark"
              className="categories__card"
            />
          ))}
        </div>

        <Button
          color="caramel"
          icon={<IconChevronRight size={20} aria-hidden="true" />}
          aria-label="Categoría siguiente"
          className="categories__nav categories__nav--next"
          disabled={!canScrollNext}
          onClick={() => scrollCategories(1)}
        />
      </div>
    </section>
  )
}

export default Categories
