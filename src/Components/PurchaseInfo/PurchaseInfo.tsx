import './PurchaseInfo.css'

export interface PurchaseStep {
  id: number
  text: string
}

export interface PurchaseInfoProps {
  title?: string
  subtitle?: string
  steps?: PurchaseStep[]
  imageAlt?: string
}

const defaultSteps: PurchaseStep[] = [
  { id: 1, text: 'Elige un producto del catálogo' },
  { id: 2, text: 'Agrégalo al carrito' },
  { id: 3, text: 'Completa tu pedido haciendo clic en "Finalizar compra"' },
]

export const PurchaseInfo = ({
  title = 'Información de Compra',
  subtitle = 'Cómo comprar en Lumina en 3 simples pasos:',
  steps = defaultSteps,
  imageAlt = '',
}: PurchaseInfoProps) => {
  return (
    <section className="purchase-info">
      <div
        className="purchase-info__bg"
        role={imageAlt ? 'img' : undefined}
        aria-label={imageAlt || undefined}
        aria-hidden={!imageAlt}
      />

      <div className="purchase-info__inner">
        <div className="purchase-info__content">
          <div className="purchase-info__header">
            <h2 className="purchase-info__title">{title}</h2>
            <p className="purchase-info__subtitle">{subtitle}</p>
          </div>

          <ol className="purchase-info__steps">
            {steps.map((step, index) => (
              <li key={step.id} className="purchase-info__step">
                <span className="purchase-info__step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="purchase-info__step-text">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}