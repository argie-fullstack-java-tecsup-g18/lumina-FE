import { Benefit } from '../Benefit/Benefit'
import type { BenefitIconName } from '../Benefit/Benefit'
import './BenefitsBar.css'

export interface BenefitItem {
  id: string
  icon: BenefitIconName
  label: string
}

export interface BenefitsBarProps {
  items?: BenefitItem[]
  className?: string
}

const DEFAULT_BENEFITS: BenefitItem[] = [
  { id: 'handmade', icon: 'handmade', label: 'Hecho a mano' },
  { id: 'vegan', icon: 'vegan', label: 'Cera vegana' },
  { id: 'shipping', icon: 'shipping', label: 'Envío rápido' },
  { id: 'secure', icon: 'secure', label: 'Pago seguro' },
]

export const BenefitsBar = ({
  items = DEFAULT_BENEFITS,
  className,
}: BenefitsBarProps) => {
  const classes = ['benefits-bar', className].filter(Boolean).join(' ')

  return (
    <section className={classes} aria-label="Beneficios de Lumina">
      <div className="benefits-bar__inner">
        <ul className="benefits-bar__list">
          {items.map((item) => (
            <li key={item.id} className="benefits-bar__item">
              <Benefit icon={item.icon} label={item.label} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default BenefitsBar
