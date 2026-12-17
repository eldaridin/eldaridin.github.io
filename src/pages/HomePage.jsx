import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Section } from '../components/Section'
import { ContactIcon } from '../components/ContactIcon'
import { portfolio } from '../data/portfolio'

const github = portfolio.contact.find((item) => item.label === 'GitHub')

export function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView?.()
  }, [hash])

  return (
    <div className="page">
      <header className="hero">
        <h1 className="hero__name">{portfolio.name}</h1>
        <p className="hero__role">{portfolio.title}</p>
        <ul className="hero__contact">
          {portfolio.contact.map(({ label, value, href, external }) => (
            <li key={label}>
              <span className="contact__label">
                <ContactIcon label={label} />
                {label}
              </span>
              {href ? (
                <a
                  className="contact__value"
                  href={href}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {value}
                </a>
              ) : (
                <span className="contact__value">{value}</span>
              )}
            </li>
          ))}
        </ul>
      </header>

      <Section id="perfil" title="Perfil Profesional">
        <p>{portfolio.profile}</p>
      </Section>

      <Section id="experiencia" title="Experiencia Laboral">
        <div className="empty">
          <p>Próximamente.</p>
          <p className="empty__hint">
            Estoy preparando esta sección con los proyectos y roles más
            recientes.
          </p>
        </div>
      </Section>

      <Section id="proyectos" title="Proyectos">
        {portfolio.projects.length > 0 ? (
          <div className="projects">
            {portfolio.projects.map((project) => (
              <article className="entry project" key={project.name}>
                <div>
                  <h3>{project.name}</h3>
                  {project.description && (
                    <p className="entry__detail">{project.description}</p>
                  )}
                  {project.stack?.length > 0 && (
                    <p className="entry__org">{project.stack.join(' · ')}</p>
                  )}
                </div>
                {project.links?.length > 0 && (
                  <ul className="project__links">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        ) : (
          <article className="entry project project--template">
            <div>
              <h3>PulsoApp</h3>
              <p className="entry__detail">App móvil hecha en Kotlin (Android) para la llevar contabilidad de los gastos del mes.</p>
              <p className="entry__org">Kotlin</p>
            </div>
            <ul className="project__links">
              <li>
                <a href="https://github.com/eldaridin/PulsoApp/releases/tag/v0.1.1-alpha" target="_blank" rel="noopener noreferrer">
                  Demo
                </a>
              </li>
              <li>
                <a href="https://github.com/eldaridin/PulsoApp" target="_blank" rel="noopener noreferrer">
                  Código
                </a>
              </li>
            </ul>
          </article>
        )}
      </Section>

      <Section id="educacion" title="Educación">
        {portfolio.education.map((item) => (
          <article className="entry" key={item.title}>
            <div>
              <h3>{item.title}</h3>
              <p className="entry__org">
                {item.institution}, {item.location}
              </p>
            </div>
            <p className="entry__period">{item.period}</p>
            <p className="entry__detail">{item.detail}</p>
          </article>
        ))}
      </Section>

      <Section id="habilidades" title="Habilidades y Competencias">
        <div className="skills">
          {portfolio.skills.map((group) => (
            <article className="skills__group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="certificaciones" title="Certificaciones">
        <div className="empty">
          <p>Próximamente.</p>
          <p className="empty__hint">
            Las certificaciones se agregarán a medida que las complete.{' '}
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver actividad en GitHub
              </a>
            )}
            .
          </p>
        </div>
      </Section>
    </div>
  )
}
