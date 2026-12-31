import { useEffect, useRef, useState } from 'react'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { CategoryCard } from '../../Components/CategoryCard/CategoryCard'
import { Button } from '../../Components/Button/Button'
import './Categories.css'

const categories = [
  {
    title: 'Bienestar',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732679/generation/lumina/catalogo/tranparente-pulido/solsticio_dewepp.avif',
  },
  {
    title: 'Descanso',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732677/generation/lumina/catalogo/tranparente-pulido/serenidad_kw3ptm.avif',
  },
  {
    title: 'Mindfulness',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732675/generation/lumina/catalogo/tranparente-pulido/raices_wlpcmg.avif',
  },
  {
    title: 'Amor propio',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732677/generation/lumina/catalogo/tranparente-pulido/rocio_otlq7c.avif',
  },
  {
    title: 'Intención',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732676/generation/lumina/catalogo/tranparente-pulido/origen_ygzesb.avif',
  },
]

export const Categories = () => {
  const gridRef = useRef<HTMLDivElement>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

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
              href="/catalogo"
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
