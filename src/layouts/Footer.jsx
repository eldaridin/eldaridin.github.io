import { portfolio } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>
          © {new Date().getFullYear()} {portfolio.shortName}
        </p>
        <p>Santiago, Chile</p>
      </div>
    </footer>
  )
}
