import type { SelectHTMLAttributes } from 'react'
import { useId } from 'react'
import './Select.css'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  className?: string
}

export const Select = ({
  label,
  className,
  id,
  children,
  ...props
}: SelectProps) => {
  const generatedId = useId()
  const selectId = id || generatedId

  return (
    <div className={`select ${className || ''}`.trim()}>
      <select id={selectId} className="select__select peer" {...props}>
        {children}
      </select>
      {label && (
        <label htmlFor={selectId} className="select__label">
          {label}
        </label>
      )}
    </div>
  )
}

export default Select
