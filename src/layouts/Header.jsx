import { Link } from 'react-router-dom'
import { portfolio } from '../data/portfolio'
import { ThemeToggle } from '../components/ThemeToggle'

const location = portfolio.contact.find((item) => item.label === 'Ubicación')
const email = portfolio.contact.find((item) => item.label === 'Email')

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <span className="brand__mark" aria-hidden="true">
          DR
        </span>
        <span className="brand__text">
          <span className="brand__name">{portfolio.shortName}</span>
          <span className="brand__role">{portfolio.title}</span>
        </span>
      </Link>
      <ThemeToggle />
      <nav className="site-nav" aria-label="Navegación principal">
        <ul>
          {portfolio.sections.map((section) => (
            <li key={section.id}>
              <Link to={`/#${section.id}`}>{section.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="site-header__meta">
        <p>{location?.value}</p>
        {email && <a href={email.href}>{email.value}</a>}
      </div>
    </header>
  )
}
