import './Loader.css'

export interface LoaderProps {
  rows?: number
  message?: string
  className?: string
}

export const Loader = ({
  rows = 3,
  message = 'Preparando tu carrito…',
  className,
}: LoaderProps) => {
  const classes = ['loader', className].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      role="status"
      aria-live="polite"
      aria-label={message}
    >
      <p className="loader__status">
        <span className="loader__flame" aria-hidden="true" />
        <span className="loader__msg">{message}</span>
      </p>

      <div className="loader__list">
        {Array.from({ length: rows }, (_, index) => (
          <article
            key={index}
            className="loader__row"
            aria-hidden="true"
          >
            <span className="loader__block loader__image" />

            <div className="loader__body">
              <span className="loader__block loader__line loader__line--title" />
              <span className="loader__block loader__line loader__line--sm" />
              <span className="loader__block loader__line loader__line--desc2" />
            </div>

            <div className="loader__actions">
              <span className="loader__block loader__qty" />
              <span className="loader__block loader__line loader__line--price" />
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Loader
