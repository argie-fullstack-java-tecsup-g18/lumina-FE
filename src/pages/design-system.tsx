import React, { useState } from 'react'
import {
  IconArrowRight,
  IconHeart,
  IconHeartFilled,
  IconPlus,
  IconSearch,
} from '@tabler/icons-react'
import { Button } from '../Components/Button/Button'
import { Chip } from '../Components/Chip/Chip'
import { CategoryCard } from '../Components/CategoryCard/CategoryCard'

const filters = [
  'Todos',
  'Descanso',
  'Bienestar',
  'Mindfulness',
  'Amor propio',
  'Intención',
]

const categorySamples = [
  {
    title: 'Descanso',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732677/generation/lumina/catalogo/tranparente-pulido/serenidad_kw3ptm.avif',
  },
  {
    title: 'Bienestar',
    imageUrl:
      'https://res.cloudinary.com/dvvwfb2tr/image/upload/v1798732679/generation/lumina/catalogo/tranparente-pulido/solsticio_dewepp.avif',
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
]

export const DesignSystemPage: React.FC = () => {
  const [isLiked, setIsLiked] = useState(false)
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  return (
    <div className="space-y-6">

      <section className='mx-auto max-w-7xl space-y-12 my-10 pb-6'>
        <header className="mb-10">
          <span className="inline-block rounded bg-espresso px-3 py-1 caption font-semibold text-warm-white text-left">
            Paleta de colores
          </span>
          <h1 className="mt-3 font-fraunces text-3xl font-semibold text-espresso text-left">
            Muestrario de colores
          </h1>
        </header>

        <div className="mb-8 flex flex-wrap gap-2">
          <div className="w-[150px] h-[150px] rounded bg-espresso flex flex-col items-start justify-start px-4 text-sm text-white text-left">
            <span>#271C16</span>
            <span className="mt-2 text-white espresso text-left">Espresso</span>
          </div>
          <div className="w-[150px] h-[150px] rounded bg-charcoal flex flex-col items-start justify-start px-4 text-sm text-white text-left">
            <span>#33302D</span>
            <span className="mt-2 text-white charcoal text-left">Carbón</span>
          </div>
          <div className="w-[150px] h-[150px] rounded bg-taupe flex flex-col items-start justify-start px-4 text-sm text-white text-left">
            <span>#867565</span>
            <span className="mt-2 text-white taupe text-left">Topo</span>
          </div>
          <div className="w-[150px] h-[150px] rounded bg-greige flex flex-col items-start justify-start px-4 text-sm text-black text-left">
            <span>#D6CEC3</span>
            <span className="mt-2 text-charcoal greige text-left">Beige grisáceo</span>
          </div>
          <div className="w-[150px] h-[150px] rounded bg-linen flex flex-col items-start justify-start px-4 text-sm text-black text-left">
            <span>#F1EDE4</span>
            <span className="mt-2 text-charcoal linen text-left">Lino</span>
          </div>
          <div className="w-[150px] h-[150px] rounded bg-ivory flex flex-col items-start justify-start px-4 text-sm text-black text-left">
            <span>#F5F2EB</span>
            <span className="mt-2 text-charcoal ivory text-left">Marfil</span>
          </div>
          <div className="w-[150px] h-[150px] rounded bg-caramel flex flex-col items-start justify-start px-4 text-sm text-white text-left">
            <span>#AD784E</span>
            <span className="mt-2 text-white caramel text-left">Caramelo</span>
          </div>
          <div className="w-[150px] h-[150px] rounded bg-warm-gray flex flex-col items-start justify-start px-4 text-sm text-white text-left">
            <span>#6F6D6C</span>
            <span className="mt-2 text-white warm-gray text-left">Gris cálido</span>
          </div>
          <div className="w-[150px] h-[150px] rounded bg-warm-white flex flex-col items-start justify-start px-4 text-sm text-black text-left">
            <span>#F7F6F4</span>
            <span className="mt-2 text-charcoal warm-white text-left">Blanco cálido</span>
          </div>
        </div>

      </section>

      <section className='mx-auto max-w-7xl space-y-12 my-10 pb-6'>
        <header className="mb-10">
          <span className="inline-block rounded bg-espresso px-3 py-1 caption font-semibold text-warm-white text-left">
            Headers · Fraunces
          </span>
          <h1 className="mt-3 font-fraunces text-3xl font-semibold text-espresso text-left">
            Muestrario de Encabezados
          </h1>
        </header>

        <div className="rounded-2xl border border-charcoal/40 bg-warm-white p-6 text-left">
          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">H1 · 900 · Mobile 36px / Tablet 768px 46px / Desktop 54px · LH 1.2</span>
            <h1 className="mt-1 text-espresso !text-left">Encabezado H1 Principal</h1>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">H2 · 900 · Mobile 32px / Tablet 768px 40px / Desktop 48px · LH 1.2</span>
            <h2 className="mt-1 text-espresso !text-left">Encabezado H2 de Sección</h2>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">H3 · 700 · Mobile 28px / Tablet 768px 34px / Desktop 38px · LH 1.3</span>
            <h3 className="mt-1 text-espresso !text-left">Encabezado H3 Subtítulo</h3>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">H4 · 700 · Mobile 24px / Tablet 768px 26px / Desktop 28px · LH 1.3</span>
            <h4 className="mt-1 text-espresso !text-left">Encabezado H4 Tarjeta</h4>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">H5 · 700 · Mobile 18px / Tablet 768px 19px / Desktop 20px · LH 1.3</span>
            <h5 className="mt-1 text-espresso !text-left">Encabezado H5 Menor</h5>
          </div>

          <div>
            <span className="caption text-caramel font-medium !text-left">H6 · 400 · Mobile 16px / Tablet 768px 17px / Desktop 18px · LH 1.3</span>
            <h6 className="mt-1 text-espresso !text-left">Encabezado H6 Etiqueta</h6>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl space-y-12 my-10 pb-6'>
        <header className="mb-10">
          <span className="inline-block rounded bg-espresso px-3 py-1 caption font-semibold text-warm-white text-left">
            Textos · Plus Jakarta Sans
          </span>
          <h1 className="mt-3 font-fraunces text-3xl font-semibold text-espresso text-left">
            Muestrario de Subtítulos y Cuerpo
          </h1>
        </header>

        <div className="rounded-2xl border border-charcoal/40 bg-warm-white p-6 text-left">
          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Subtitle Main · 700 · 18px (1.125rem) · LH 1.5</span>
            <p className="mt-1 subtitle-main text-espresso !text-left">Subtítulo principal</p>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Subtitle 1 · 700 · 16px (1rem) · LH 1.5</span>
            <p className="mt-1 subtitle-1 text-espresso !text-left">Subtítulo 1 · Sección</p>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Subtitle 2 · 600 · 16px (1rem) · LH 1.5</span>
            <p className="mt-1 subtitle-2 text-espresso !text-left">Subtítulo 2 · Subsección</p>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Subtitle 3 · 600 · 14px (0.875rem) · LH 1.5</span>
            <p className="mt-1 subtitle-3 text-espresso !text-left">Subtítulo 3 · Etiqueta de grupo</p>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Body 1 · 400 · 16px (1rem) · LH 1.5</span>
            <p className="mt-1 body-1 text-espresso !text-left">Texto de cuerpo 1 para párrafos principales.</p>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Body 2 · 400 · 14px (0.875rem) · LH 1.5</span>
            <p className="mt-1 body-2 text-espresso !text-left">Texto de cuerpo 2 para párrafos secundarios.</p>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Button · 600 · 16px (1rem) · LH 1.5</span>
            <p className="mt-1 text-button text-espresso !text-left">Texto de botón</p>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Caption · 400 · 12px (0.75rem) · LH 1.5</span>
            <p className="mt-1 caption text-espresso !text-left">Texto de leyenda o caption</p>
          </div>

          <div>
            <span className="caption text-caramel font-medium !text-left">Overline · 500 · 12px (0.75rem) · LH 1.5 · Uppercase · LS 0.08em</span>
            <p className="mt-1 overline text-espresso !text-left">Texto de overline</p>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl space-y-12 my-10 pb-6'>
        <header className="mb-10">
          <span className="inline-block rounded bg-espresso px-3 py-1 caption font-semibold text-warm-white text-left">
            Botones
          </span>
          <h1 className="mt-3 font-fraunces text-3xl font-semibold text-espresso text-left">
            Muestrario de Botones
          </h1>
        </header>

        <div className="rounded-2xl border border-charcoal/40 bg-warm-white p-6 text-left">
          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Filled · Color Espresso · rounded-xs</span>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button>Botón primario</Button>
              <Button
                icon={<IconPlus aria-hidden="true" />}
              >
                Agregar
              </Button>
              <Button
                icon={<IconArrowRight aria-hidden="true" />}
                iconPosition="right"
              >
                Continuar
              </Button>
              <Button disabled>
                Deshabilitado
              </Button>
            </div>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Filled · Color Caramel · rounded-xs</span>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button color="caramel">Botón secundario</Button>
              <Button
                color="caramel"
                icon={<IconHeartFilled aria-hidden="true" />}
              >
                Favorito
              </Button>
              <Button
                color="caramel"
                icon={<IconArrowRight aria-hidden="true" />}
                iconPosition="right"
              >
                Ver colección
              </Button>
              <Button color="caramel" disabled>
                Deshabilitado
              </Button>
            </div>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Outlined · Color Espresso · rounded-xs</span>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button variant="outlined">
                Botón outlined
              </Button>
              <Button
                variant="outlined"
                icon={<IconHeartFilled aria-hidden="true" />}
              >
                Favorito
              </Button>
              <Button
                variant="outlined"
                icon={<IconArrowRight aria-hidden="true" />}
                iconPosition="right"
              >
                Ver colección
              </Button>
              <Button variant="outlined" disabled>
                Deshabilitado
              </Button>
            </div>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Outlined · Color Caramel · rounded-xs</span>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button variant="outlined" color="caramel">
                Botón outlined
              </Button>
              <Button
                variant="outlined"
                color="caramel"
                icon={<IconHeartFilled aria-hidden="true" />}
              >
                Favorito
              </Button>
              <Button
                variant="outlined"
                color="caramel"
                icon={<IconArrowRight aria-hidden="true" />}
                iconPosition="right"
              >
                Ver colección
              </Button>
              <Button variant="outlined" color="caramel" disabled>
                Deshabilitado
              </Button>
            </div>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Solo icono · Filled Espresso, Filled Caramel, Outlined Espresso y Outlined Caramel</span>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button
                icon={<IconPlus aria-hidden="true" />}
                aria-label="Agregar"
              />
              <Button
                color="caramel"
                icon={<IconHeartFilled aria-hidden="true" />}
                aria-label="Favorito"
              />
              <Button
                variant="outlined"
                icon={<IconSearch aria-hidden="true" />}
                aria-label="Buscar"
              />
              <Button
                variant="outlined"
                icon={<IconHeart aria-hidden="true" />}
                aria-label="Favorito"
              />
              <Button
                variant="outlined"
                color="caramel"
                icon={<IconHeartFilled aria-hidden="true" />}
                aria-label="Favorito"
              />
              <Button
                variant="outlined"
                color="caramel"
                icon={<IconHeart aria-hidden="true" />}
                aria-label="Favorito"
              />
              <Button
                icon={<IconSearch aria-hidden="true" />}
                aria-label="Buscar"
                disabled
              />
              <Button
                variant="outlined"
                color={isLiked ? 'caramel' : undefined}
                icon={
                  isLiked ? (
                    <IconHeartFilled aria-hidden="true" />
                  ) : (
                    <IconHeart aria-hidden="true" />
                  )
                }
                aria-label={isLiked ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                aria-pressed={isLiked}
                onClick={() => setIsLiked((liked) => !liked)}
              />
            </div>
          </div>

          <div>
            <span className="caption text-caramel font-medium !text-left">
              Text · Sin min-width, fondo transparente · warm-white, espresso y caramel
            </span>
            <div className="mt-3 flex flex-wrap items-center gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="text"
                  color="espresso"
                  icon={<IconArrowRight aria-hidden="true" />}
                  iconPosition="right"
                >
                  Botón texto
                </Button>
                <Button
                  variant="text"
                  color="caramel"
                  icon={<IconArrowRight aria-hidden="true" />}
                  iconPosition="right"
                >
                  Botón texto
                </Button>
              </div>
              <span className="inline-flex items-center rounded-xs bg-espresso px-3">
                <Button
                  variant="text"
                  color="warm-white"
                  icon={<IconArrowRight aria-hidden="true" />}
                  iconPosition="right"
                >
                  Botón texto
                </Button>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl space-y-12 my-10 pb-6'>
        <header className="mb-10">
          <span className="inline-block rounded bg-espresso px-3 py-1 caption font-semibold text-warm-white text-left">
            Chips
          </span>
          <h1 className="mt-3 font-fraunces text-3xl font-semibold text-espresso text-left">
            Muestrario de Chips
          </h1>
        </header>

        <div className="rounded-2xl border border-charcoal/40 bg-warm-white p-6 text-left">
          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Estados · Default y activo</span>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Chip>Descanso</Chip>
              <Chip active>Descanso</Chip>
              <Chip disabled>Deshabilitado</Chip>
            </div>
          </div>

          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">Tamaños · sm 12px / md 14px / lg 16px (regular)</span>
            <div className="mt-3 flex flex-wrap items-center gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <Chip size="sm">Descanso</Chip>
                <Chip size="sm" active>Descanso</Chip>
              </div>
              <span className="h-6 w-px bg-charcoal/20" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-3">
                <Chip size="md">Descanso</Chip>
                <Chip size="md" active>Descanso</Chip>
              </div>
              <span className="h-6 w-px bg-charcoal/20" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-3">
                <Chip size="lg">Descanso</Chip>
                <Chip size="lg" active>Descanso</Chip>
              </div>
            </div>
          </div>

          <div>
            <span className="caption text-caramel font-medium !text-left">Filtros · Selección interactiva</span>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {filters.map((filter) => (
                <Chip
                  key={filter}
                  active={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl space-y-12 my-10 pb-6'>
        <header className="mb-10">
          <span className="inline-block rounded bg-espresso px-3 py-1 caption font-semibold text-warm-white text-left">
            Categorías
          </span>
          <h1 className="mt-3 font-fraunces text-3xl font-semibold text-espresso text-left">
            Muestrario de CategoryCard
          </h1>
        </header>

        <div className="rounded-2xl border border-charcoal/40 bg-warm-white p-6 text-left">
          <div className="border-b border-charcoal/40 pb-5">
            <span className="caption text-caramel font-medium !text-left">
              Variante botón · onSelect
            </span>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categorySamples.map((category) => (
                <CategoryCard
                  key={category.title}
                  title={category.title}
                  imageUrl={category.imageUrl}
                  onSelect={setSelectedCategory}
                />
              ))}
            </div>
            <p className="caption mt-5 text-charcoal">
              Categoría seleccionada:{' '}
              <span className="font-semibold text-caramel">
                {selectedCategory ?? 'ninguna'}
              </span>
            </p>
          </div>

          <div className="pt-5">
            <span className="caption text-caramel font-medium !text-left">
              Variante enlace · href
            </span>
            <div className="mt-5 max-w-[180px]">
              <CategoryCard
                title="Catálogo completo"
                imageUrl={categorySamples[0].imageUrl}
                href="/catalogo"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}