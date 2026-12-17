export const portfolio = {
  name: 'Darío Antonio Rojas Monsalvez',
  shortName: 'Darío Rojas',
  title: 'Desarrollador Fullstack | Ingeniero en informática',
  contact: [
    {
      label: 'Email',
      value: 'dario.rojas.monsalvez@gmail.com',
      href: 'mailto:dario.rojas.monsalvez@gmail.com',
    },
    {
      label: 'Teléfono',
      value: '+56 9 51613438',
      href: 'tel:+56951613438',
    },
    {
      label: 'Ubicación',
      value: 'Santiago, Chile',
    },
    {
      label: 'GitHub',
      value: 'github.com/eldaridin',
      href: 'https://github.com/eldaridin',
      external: true,
    },
  ],
  sections: [
    { id: 'perfil', label: 'Perfil' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'educacion', label: 'Educación' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'certificaciones', label: 'Certificaciones' },
  ],
  profile:
    'Desarrollador Fullstack, formándose como Ingeniero en informática, especializado en el desarrollo de software. Específicamente, en la creación de aplicaciones web y móviles, con experiencia en el desarrollo de soluciones escalables y eficientes. Apasionado por la tecnología y la innovación, siempre buscando aprender y aplicar nuevas herramientas y metodologías para mejorar la calidad del software.',
  projects: [
    {
      name: 'PulsoApp',
      description: 'App móvil hecha en Kotlin (Android) para la llevar contabilidad de los gastos del mes.',
      stack: ['Kotlin'],
      links: [
        { label: 'Demo', href: 'https://github.com/eldaridin/PulsoApp/releases/tag/v0.1.1-alpha' },
        { label: 'Código', href: 'https://github.com/eldaridin/PulsoApp' },
      ],
    },
  ],
  education: [
    {
      title: 'Ingeniería en informática',
      institution: 'Instituto profesional DuocUC',
      location: 'San Joaquín',
      period: '(En curso) 2025 – 2029',
      detail: 'Desarrollo de software | Ciberseguridad',
    },
  ],
  skills: [
    {
      title: 'Técnicas / Profesionales',
      items: [
        'Amplio conocimiento en Back-end con Spring Boot y ApIs REST',
        'Solido entendimiento en Java, Python y manejo de bases de datos SQL/NoSQL',
        'Experiencia en gestión de proyectos de software, con dominio en metodología SCRUM',
        'Análisis de Datos con Python',
      ],
    },
    {
      title: 'Habilidades Blandas',
      items: ['Liderazgo', 'Comunicación', 'Resolución de Problemas', 'Trabajo en Equipo'],
    },
    {
      title: 'Idiomas',
      items: ['Español (Nativo)', 'Inglés (Avanzado / C1)'],
    },
  ],
}
