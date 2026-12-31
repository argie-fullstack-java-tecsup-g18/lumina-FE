import {
  IconLeaf,
  IconLock,
  IconTruck,
  IconSparkles,
} from '@tabler/icons-react'
import './Benefit.css'

export type BenefitIconName = 'handmade' | 'vegan' | 'secure' | 'shipping'

export interface BenefitProps {
  icon: BenefitIconName
  label: string
  className?: string
}

const BENEFIT_ICONS: Record<BenefitIconName, typeof IconSparkles> = {
  handmade: IconSparkles,
  vegan: IconLeaf,
  secure: IconLock,
  shipping: IconTruck,
}

export const Benefit = ({ icon, label, className }: BenefitProps) => {
  const IconComponent = BENEFIT_ICONS[icon]
  const classes = ['benefit', className].filter(Boolean).join(' ')

  return (
    <div className={classes}>
      <IconComponent
        size={38}
        stroke={1.6}
        aria-hidden="true"
        className="benefit__icon"
      />
      <span className="benefit__label">{label}</span>
    </div>
  )
}

export default Benefit
