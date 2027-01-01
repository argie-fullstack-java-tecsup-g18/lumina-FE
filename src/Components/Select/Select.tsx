import {
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ReactElement,
  type ReactNode,
  type SelectHTMLAttributes,
} from 'react'
import { IconChevronDown } from '@tabler/icons-react'
import './Select.css'

export interface SelectProps
  extends Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    'value' | 'defaultValue' | 'onChange' | 'children'
  > {
  label?: string
  className?: string
  value?: string
  defaultValue?: string
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void
  children?: ReactNode
}

interface OptionElementProps {
  value?: string | number
  disabled?: boolean
  children?: ReactNode
}

interface SelectOption {
  value: string
  label: ReactNode
  disabled?: boolean
}

export const Select = ({
  label,
  className,
  id,
  children,
  value,
  defaultValue,
  onChange,
  disabled,
  name,
  'aria-label': ariaLabel,
}: SelectProps) => {
  const generatedId = useId()
  const selectId = id || generatedId
  const containerRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const options: SelectOption[] = []

  const collectOptions = (nodes: ReactNode) => {
    if (Array.isArray(nodes)) {
      nodes.forEach(collectOptions)
      return
    }

    if (!isValidElement(nodes)) return

    const element = nodes as ReactElement<OptionElementProps>
    if (element.type !== 'option') return

    const optionValue = element.props.value
    const label = element.props.children
    const normalizedValue =
      optionValue !== undefined
        ? String(optionValue)
        : typeof label === 'string' || typeof label === 'number'
          ? String(label)
          : ''

    options.push({
      value: normalizedValue,
      label,
      disabled: element.props.disabled,
    })
  }

  collectOptions(children)

  const [internalValue, setInternalValue] = useState(
    () => defaultValue ?? options[0]?.value ?? '',
  )
  const currentValue = value !== undefined ? String(value) : internalValue
  const selectedOption = options.find(
    (option) => option.value === currentValue,
  )

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleSelect = (option: SelectOption) => {
    if (option.disabled) return
    if (value === undefined) setInternalValue(option.value)
    setIsOpen(false)

    const event = {
      target: { value: option.value, name: name ?? '' },
      currentTarget: { value: option.value, name: name ?? '' },
    } as unknown as ChangeEvent<HTMLSelectElement>

    onChange?.(event)
  }

  const classes = ['select', className].filter(Boolean).join(' ')
  const triggerClasses = [
    'select__trigger',
    'peer',
    isOpen && 'select__trigger--open',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} ref={containerRef}>
      <button
        id={selectId}
        type="button"
        className={triggerClasses}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${selectId}-menu`}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setIsOpen(true)
          }
        }}
      >
        <span className="select__value">{selectedOption?.label}</span>
        <IconChevronDown
          size={18}
          stroke={1.8}
          aria-hidden="true"
          className="select__chevron"
        />
      </button>

      {label && (
        <label htmlFor={selectId} className="select__label">
          {label}
        </label>
      )}

      {isOpen && (
        <div
          id={`${selectId}-menu`}
          className="select__menu"
          role="listbox"
          aria-label={ariaLabel || label}
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === currentValue}
              disabled={option.disabled}
              className={`select__option ${
                option.value === currentValue
                  ? 'select__option--selected'
                  : ''
              }`.trim()}
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Select
