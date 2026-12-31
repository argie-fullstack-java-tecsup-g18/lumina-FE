import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { Button } from '../Button/Button'
import './Pagination.css'

export interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  siblingCount?: number
  className?: string
}

type PaginationItem = number | 'ellipsis-left' | 'ellipsis-right'

const getPaginationItems = (
  currentPage: number,
  totalPages: number,
  siblingCount: number,
): PaginationItem[] => {
  if (totalPages <= 1) return [1]

  const totalNumbers = siblingCount * 2 + 3
  if (totalPages <= totalNumbers + 2) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const leftSibling = Math.max(currentPage - siblingCount, 2)
  const rightSibling = Math.min(currentPage + siblingCount, totalPages - 1)

  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < totalPages - 1

  const items: PaginationItem[] = [1]

  if (showLeftEllipsis) {
    items.push('ellipsis-left')
  }

  for (let page = leftSibling; page <= rightSibling; page += 1) {
    items.push(page)
  }

  if (showRightEllipsis) {
    items.push('ellipsis-right')
  }

  items.push(totalPages)
  return items
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className,
}: PaginationProps) => {
  if (totalPages <= 1) return null

  const items = getPaginationItems(currentPage, totalPages, siblingCount)
  const isFirst = currentPage <= 1
  const isLast = currentPage >= totalPages
  const classes = ['pagination', className].filter(Boolean).join(' ')

  return (
    <nav className={classes} aria-label="Paginación del catálogo">
      <Button
        variant="text"
        color="caramel"
        icon={<IconChevronLeft size={20} aria-hidden="true" />}
        aria-label="Página anterior"
        className="pagination__arrow pagination__arrow--prev"
        disabled={isFirst}
        onClick={() => onPageChange(currentPage - 1)}
      />

      <ul className="pagination__list">
        {items.map((item) => {
          if (item === 'ellipsis-left' || item === 'ellipsis-right') {
            return (
              <li key={item} className="pagination__item">
                <span className="pagination__ellipsis" aria-hidden="true">
                  …
                </span>
              </li>
            )
          }

          const isActive = item === currentPage
          const pageClasses = [
            'pagination__page',
            isActive && 'pagination__page--active',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <li key={item} className="pagination__item">
              <Button
                variant={isActive ? 'filled' : 'text'}
                color={isActive ? 'caramel' : 'espresso'}
                className={pageClasses}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onPageChange(item)}
              >
                {item}
              </Button>
            </li>
          )
        })}
      </ul>

      <Button
        variant="text"
        color="caramel"
        icon={<IconChevronRight size={20} aria-hidden="true" />}
        aria-label="Página siguiente"
        className="pagination__arrow pagination__arrow--next"
        disabled={isLast}
        onClick={() => onPageChange(currentPage + 1)}
      />
    </nav>
  )
}

export default Pagination
