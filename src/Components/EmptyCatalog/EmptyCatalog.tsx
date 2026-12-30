import { Button } from '../Button/Button'
import velaIllustration from '../../assets/images/ilustracion-vela.avif'
import './EmptyCatalog.css'

export interface EmptyCatalogProps {
  onReset?: () => void
}

export const EmptyCatalog = ({ onReset }: EmptyCatalogProps) => {
  return (
    <div className="empty-catalog" role="status" aria-live="polite">
      <div className="empty-catalog__icon" aria-hidden="true">
        <img src={velaIllustration} alt="Vela" />
      </div>

      <div className="empty-catalog__content">
        <h3 className="empty-catalog__title">
          No encontramos velas con esa búsqueda
        </h3>
        <p className="empty-catalog__text">
          Prueba con otro aroma o explora nuestras colecciones.
        </p>
      </div>

      {onReset && (
        <Button variant="primary" onClick={onReset}>
          Restablecer filtros
        </Button>
      )}
    </div>
  )
}

export default EmptyCatalog
