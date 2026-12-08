import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h1 className="not-found__code">404</h1>
      <p>
        No encontramos esta página. Puede que el enlace esté roto o que el
        contenido se haya movido.
      </p>
      <Link className="button" to="/">
        Volver al inicio
      </Link>
    </section>
  )
}
