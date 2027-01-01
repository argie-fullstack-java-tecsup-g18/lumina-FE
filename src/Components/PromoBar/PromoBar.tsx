import './PromoBar.css'

export interface PromoBarProps {
  text?: string
  className?: string
}

export const PromoBar = ({
  text = '10 % de descuento en tu próxima compra utilizando el código: LUMINA26',
  className,
}: PromoBarProps) => {
  const classes = ['promo-bar', className].filter(Boolean).join(' ')

  return <div className={classes}>{text}</div>
}

export default PromoBar
