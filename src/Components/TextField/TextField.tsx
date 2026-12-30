import type { InputHTMLAttributes } from 'react'
import { useId } from 'react'
import './TextField.css'

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  className?: string
}

export const TextField = ({
  label,
  className,
  id,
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
    </div>
  )
}

export default TextField
