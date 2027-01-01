import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../Button/Button'
import { TextField } from '../TextField/TextField'
import './SummaryOrder.css'

export interface SummaryOrderProps {
  cantidad: number
  subtotal: number | string
  cuponAplicado?: string
  discountTotal: number | string
  taxTotal: number | string
  total: number | string
  onApplyCoupon?: (code: string) => void
  onCheckout?: () => void
  catalogUrl?: string
}

const formatPrice = (price: number | string): string => {
  if (price === null || price === undefined) return ''
  const num = typeof price === 'string' ? parseFloat(price) : price
  if (Number.isNaN(num)) return String(price)
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
  }).format(num)
}

export const SummaryOrder = ({
  cantidad,
  subtotal,
  cuponAplicado,
  discountTotal,
  taxTotal,
  total,
  onApplyCoupon,
  onCheckout,
  catalogUrl = '/catalogo',
}: SummaryOrderProps) => {
  const navigate = useNavigate()
  const [couponCode, setCouponCode] = useState('')
  const [couponError, setCouponError] = useState('')

  const handleApplyCoupon = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!couponCode.trim()) {
      setCouponError('Ingresa un código de cupón válido')
      return
    }
    setCouponError('')
    onApplyCoupon?.(couponCode.trim())
  }

  const handleCheckout = () => {
    if (cantidad > 0) {
      onCheckout?.()
    }
  }

  const hasDiscount = Boolean(
    cuponAplicado && Number(discountTotal) > 0,
  )

  return (
    <div className="summary-order">
      <h2 className="summary-order__title">Resumen de la compra</h2>

      <div className="summary-order__row">
        <span className="summary-order__label">
          Subtotal ({cantidad} producto{cantidad !== 1 ? 's' : ''})
        </span>
        <span className="summary-order__value">{formatPrice(subtotal)}</span>
      </div>

      {hasDiscount && (
        <div className="summary-order__row">
          <span className="summary-order__label summary-order__label--discount">
            Cupón {cuponAplicado} (-10 %)
          </span>
          <span className="summary-order__value">
            - {formatPrice(discountTotal)}
          </span>
        </div>
      )}

      <div className="summary-order__row">
        <span className="summary-order__label">IVA</span>
        <span className="summary-order__value">{formatPrice(taxTotal)}</span>
      </div>

      <hr className="summary-order__divider" />

      <div className="summary-order__total">
        <span className="summary-order__total-label">Total</span>
        <span className="summary-order__total-value">
          {formatPrice(total)}
        </span>
      </div>

      <hr className="summary-order__divider" />

      <div className="summary-order__coupon">
        <form className="summary-order__coupon-form" onSubmit={handleApplyCoupon}>
          <label htmlFor="coupon-input" className="summary-order__coupon-label">
            <i className="fa-solid fa-ticket" aria-hidden="true"></i>
            <span>Ingresar cupón de descuento</span>
          </label>

          <div className="summary-order__coupon-controls">
            <TextField
              id="coupon-input"
              type="text"
              placeholder="Ingresa tu código"
              value={couponCode}
              className="summary-order__coupon-input"
              aria-invalid={Boolean(couponError)}
              aria-describedby={couponError ? 'coupon-error' : undefined}
              onChange={(event) => {
                setCouponCode(event.target.value)
                if (couponError) setCouponError('')
              }}
            />
            <Button
              type="submit"
              color="caramel"
              className="summary-order__apply"
              disabled={!couponCode.trim()}
            >
              Aplicar
            </Button>
          </div>

          {couponError && (
            <p
              id="coupon-error"
              className="summary-order__coupon-error"
              aria-live="polite"
            >
              {couponError}
            </p>
          )}
        </form>
      </div>

      <Button
        variant="filled"
        color="espresso"
        className="summary-order__checkout"
        disabled={cantidad <= 0}
        onClick={handleCheckout}
      >
        Finalizar compra
      </Button>

      <Button
        variant="outlined"
        color="espresso"
        className="summary-order__continue"
        onClick={() => navigate(catalogUrl)}
      >
        Seguir comprando
      </Button>
    </div>
  )
}

export default SummaryOrder
