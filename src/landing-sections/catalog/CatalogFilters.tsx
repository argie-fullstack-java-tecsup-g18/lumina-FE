import { Button } from '../../Components/Button/Button'
import { Chip } from '../../Components/Chip/Chip'
import { jarTypes } from './filterOptions'
import './CatalogFilters.css'

export interface CatalogFiltersProps {
  categories: string[]
  activeCategories: string[]
  onCategoriesChange: (categories: string[]) => void
  activeJarTypes: string[]
  onJarTypesChange: (jarTypes: string[]) => void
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
  onClear,
}: CatalogFiltersProps) => {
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
          {categories.map((category) => (
            <Chip
              key={category}
              size="sm"
              active={activeCategories.includes(category)}
              onClick={() =>
                onCategoriesChange(toggleOption(activeCategories, category))
              }
            >
              {category}
            </Chip>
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
