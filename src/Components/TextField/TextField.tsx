import type { InputHTMLAttributes } from 'react'
import { useId } from 'react'
import './TextField.css'

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  className?: string
  onClear?: () => void
}

export const TextField = ({
  label,
  className,
  id,
  onClear,
  ...props
}: TextFieldProps) => {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <div className={`textfield ${className || ''}`.trim()}>
      <input id={inputId} className="textfield__input peer" {...props} />
      {label && (
        <label htmlFor={inputId} className="textfield__label">
          {label}
        </label>
      )}
      {onClear && (
        <button
          type="button"
          className="textfield__clear"
          onClick={onClear}
          aria-label="Limpiar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default TextField
