import { Button } from '../../Components/Button/Button'
import { Chip } from '../../Components/Chip/Chip'
import { jarTypes, sortOptions } from './filterOptions'
import type { SortOption } from './filterOptions'
import './CatalogFilters.css'

export interface CatalogFiltersProps {
  categories: string[]
  activeCategories: string[]
  onCategoriesChange: (categories: string[]) => void
  activeJarTypes: string[]
  onJarTypesChange: (jarTypes: string[]) => void
  sortBy: SortOption
  onSortChange: (sortBy: SortOption) => void
  onClear: () => void
}

const toggleOption = (selected: string[], value: string): string[] =>
  selected.includes(value)
    ? selected.filter((item) => item !== value)
    : [...selected, value]

export const CatalogFilters = ({
  categories,
  activeCategories,
  onCategoriesChange,
  activeJarTypes,
  onJarTypesChange,
  sortBy,
  onSortChange,
  onClear,
}: CatalogFiltersProps) => {
  const isAllCategories = activeCategories.length === 0

  return (
    <div className="catalog-filters">
      <div className="catalog-filters__group">
        <h5 className="catalog-filters__title">Tipo de frasco</h5>
        <div className="catalog-filters__list">
          {jarTypes.map((jarType) => (
            <Chip
              key={jarType}
              size="sm"
              active={activeJarTypes.includes(jarType)}
              onClick={() =>
                onJarTypesChange(toggleOption(activeJarTypes, jarType))
              }
            >
              {jarType}
            </Chip>
          ))}
        </div>
      </div>

      <div className="catalog-filters__group">
        <h5 className="catalog-filters__title">Categorías</h5>
        <div className="catalog-filters__list">
          {categories.map((category) => {
            const isAll = category === 'Todos'
            const isActive = isAll
              ? isAllCategories
              : activeCategories.includes(category)

            return (
              <Chip
                key={category}
                size="sm"
                active={isActive}
                onClick={() =>
                  onCategoriesChange(
                    isAll
                      ? []
                      : toggleOption(activeCategories, category),
                  )
                }
              >
                {category}
              </Chip>
            )
          })}
        </div>
      </div>

      <div className="catalog-filters__group">
        <h5 className="catalog-filters__title">Ordenar</h5>
        <div className="catalog-filters__radios">
          {sortOptions.map((option) => (
            <label key={option.value} className="catalog-filters__radio">
              <input
                type="radio"
                name="sort"
                value={option.value}
                checked={sortBy === option.value}
                onChange={(event) =>
                  onSortChange(event.target.value as SortOption)
                }
                className="catalog-filters__radio-input"
              />
              <span className="catalog-filters__radio-circle" />
              <span className="catalog-filters__radio-label">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Button variant="secondary" className="w-full" onClick={onClear}>
        Limpiar filtros
      </Button>
    </div>
  )
}

export default CatalogFilters
