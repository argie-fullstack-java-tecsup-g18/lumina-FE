import { useNavigate } from 'react-router-dom'
import {
  IconArrowRight,
  IconCircleCheck,
  IconHeartFilled,
  IconX,
} from '@tabler/icons-react'
import { Button } from '../Button/Button'
import type { ToastData } from './ToastContext'
import './Toast.css'

export interface ToastProps {
  toast: ToastData | null
  isVisible: boolean
  onClose: () => void
}

export const Toast = ({ toast, isVisible, onClose }: ToastProps) => {
  const navigate = useNavigate()

  if (!toast) return null

  const classes = ['toast', `toast--${toast.variant}`, isVisible && 'toast--visible']
    .filter(Boolean)
    .join(' ')

  const handleCtaClick = () => {
    onClose()
    navigate(toast.ctaHref)
  }

  return (
    <div className={classes} role="status" aria-live="polite" aria-atomic="true">
      <div className="toast__header">
        <span className="toast__icon" aria-hidden="true">
          {toast.variant === 'cart' ? (
            <IconCircleCheck size={22} stroke={1.8} />
          ) : (
            <IconHeartFilled size={20} />
          )}
        </span>
        <strong className="toast__title">{toast.title}</strong>
        <Button
          variant="text"
          color="espresso"
          className="toast__close"
          icon={<IconX size={20} stroke={1.8} aria-hidden="true" />}
          aria-label="Cerrar notificación"
          onClick={onClose}
        />
      </div>

      <div className="toast__content">
        <img
          src={toast.product.imageUrl}
          alt={toast.product.imageAlt || toast.product.name}
          className="toast__image"
        />
        <div className="toast__info">
          <strong className="toast__name">{toast.product.name}</strong>
          <p className="toast__message">{toast.message}</p>
        </div>
      </div>

      <Button
        variant="filled"
        color="caramel"
        className="toast__cta"
        icon={<IconArrowRight size={18} stroke={1.8} aria-hidden="true" />}
        iconPosition="right"
        onClick={handleCtaClick}
      >
        {toast.ctaLabel}
      </Button>
    </div>
  )
}

export default Toast
