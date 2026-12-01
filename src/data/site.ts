// Datos personales de la web. Todo lo que aparece sobre ti sale de aquí:
// cabecera, portada, Sobre mí, Contacto, pie de página y metadatos SEO.

export const site = {
  name: 'Pablo Longueira Failde',
  role: 'Software Engineer',
  // Titular grande de la portada.
  tagline: 'Software Engineer',
  // Texto secundario de la portada; también es la descripción SEO por defecto.
  description: 'Arquitectura de sistemas, desarrollo de software y tecnología aplicada.',
  // Se muestra como detalle discreto (📍) en Sobre mí y Contacto.
  location: 'Galicia, España',
  email: 'pablolongueirafailde@outlook.es',

  // Párrafos de la página "Sobre mí". Admiten <strong> para destacar.
  // El nombre y la profesión ya aparecen en la cabecera de la página.
  about: [
    'Soy Software Engineer, con cuatro años y medio de experiencia en el sector tecnológico. Actualmente trabajo en <strong>Odeene como consultor externo senior para ABANCA</strong>, participando en proyectos del ámbito bancario.',
    'A lo largo de mi trayectoria he desarrollado un especial interés por la arquitectura de sistemas, el desarrollo backend y el análisis de datos. Me gusta entender cómo funcionan las cosas, resolver problemas complejos y construir soluciones completas.',
    'Fuera del ámbito profesional, disfruto del deporte, la lectura y la historia. Me gusta seguir aprendiendo y descubrir nuevas disciplinas tecnológicas.',
  ],

  // Ámbitos que interesan y se quieren seguir explorando; no son especialidades acreditadas.
  interests: [
    'Arquitectura de sistemas',
    'Backend',
    'Datos e inteligencia artificial',
    'Ciberseguridad',
    'Hardware e IoT',
    'Fintech',
  ],

  // CV en PDF. Vacío = no se muestra ningún botón. Para publicarlo, deja el
  // archivo en public/ (p. ej. public/cv-pablo-longueira-failde.pdf) y pon
  // aquí su ruta: '/cv-pablo-longueira-failde.pdf'.
  cv: '',

  // Perfiles públicos. Se muestran en Contacto y en el pie de página.
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pablo-longueira-failde-167727224/' },
    { label: 'GitHub', url: 'https://github.com/plongueira' },
  ] as { label: string; url: string }[],
};
