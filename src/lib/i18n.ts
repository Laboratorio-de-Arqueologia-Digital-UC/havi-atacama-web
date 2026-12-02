export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];

export const paginas = [
  { clave: 'inicio', ruta: '', es: 'Inicio', en: 'Home' },
  { clave: 'proyecto', ruta: 'proyecto', es: 'Proyecto', en: 'Project' },
  { clave: 'soportes', ruta: 'soportes', es: 'Soportes', en: 'Media' },
  { clave: 'metodologia', ruta: 'metodologia', es: 'Metodología', en: 'Methods' },
  { clave: 'equipo', ruta: 'equipo', es: 'Equipo', en: 'Team' },
  { clave: 'hitos', ruta: 'hitos', es: 'Hitos', en: 'Milestones' },
  { clave: 'avances', ruta: 'avances', es: 'Avances', en: 'News' },
  { clave: 'recursos', ruta: 'recursos', es: 'Recursos', en: 'Resources' },
  { clave: 'contacto', ruta: 'contacto', es: 'Contacto', en: 'Contact' },
] as const;

const ui = {
  es: {
    saltar: 'Saltar al contenido',
    menu: 'Menú',
    principal: 'Principal',
    idioma: 'Idioma',
    otroIdioma: 'English',
    realce: 'Realce DStretch',
    realceAyuda: 'Izquierda: fotografía natural. Derecha: realce con [DStretch](https://dstretch.com/).',
    imagen: 'Imagen',
    cargarMapa: 'Cargar mapa',
    cargarModelo: 'Cargar modelo 3D',
    aviso3ros: 'Se cargará contenido de',
    leerMas: 'Leer más',
    todos: 'Ver todos los avances',
    sinAvances: 'Aún no hay avances publicados.',
    sinRecursos: 'Los recursos se publicarán a medida que el proyecto avance.',
    investigacion: 'Investigación',
    gestion: 'Gestión y apoyo',
    pendiente: 'Pendiente',
    'en-curso': 'En curso',
    cumplido: 'Cumplido',
    contacto: 'Contacto',
    financiamiento: 'Financiamiento',
    publicacion: 'Publicación',
    dataset: 'Datos',
    codigo: 'Código',
    taller: 'Taller',
    presentacion: 'Presentación',
    volver: 'Volver a avances',
    proximo: 'Próximo',
    pasos: 'Cómo trabajamos',
    tresSoportes: 'Las mismas figuras, en tres soportes',
    ultimos: 'Avances',
    formTitulo: 'Escríbenos',
    formIntro: 'Tu mensaje llega directamente al equipo. Respondemos al correo que indiques.',
    formNombre: 'Nombre',
    formCorreo: 'Correo electrónico',
    formInstitucion: 'Institución',
    opcional: 'opcional',
    formMotivo: 'Motivo',
    motivo_colaboracion: 'Colaboración o investigación',
    motivo_datos: 'Consulta por datos o materiales',
    motivo_difusion: 'Prensa, difusión o invitación',
    motivo_otro: 'Otro',
    formMensaje: 'Mensaje',
    formEnviar: 'Enviar mensaje',
    formEnviando: 'Enviando…',
    formLento: 'Enviando… el servicio de correo puede tardar hasta un minuto. No cierres la página.',
    formOk: 'Mensaje enviado. Gracias, te responderemos a la brevedad.',
    formError: 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos o escribe directamente al correo de contacto.',
    formFaltan: 'Completa tu nombre, un correo válido y el mensaje.',
    formActivar: 'Mensaje recibido. El formulario aún no está activado: quien administra el sitio debe confirmar el correo de activación de FormSubmit; tu mensaje se entregará entonces.',
    formDetalle: 'Detalle',
    formAsunto: 'Mensaje desde el sitio web de HAVI Atacama',
    formAviso: 'Usamos tus datos solo para responder este mensaje. El envío pasa por el servicio FormSubmit.',
  },
  en: {
    saltar: 'Skip to content',
    formTitulo: 'Write to us',
    formIntro: 'Your message goes straight to the team. We will reply to the address you give.',
    formNombre: 'Name',
    formCorreo: 'Email',
    formInstitucion: 'Institution',
    opcional: 'optional',
    formMotivo: 'Reason',
    motivo_colaboracion: 'Collaboration or research',
    motivo_datos: 'Data or materials request',
    motivo_difusion: 'Press, outreach or invitation',
    motivo_otro: 'Other',
    formMensaje: 'Message',
    formEnviar: 'Send message',
    formEnviando: 'Sending…',
    formLento: 'Sending… the mail service can take up to a minute. Please keep this page open.',
    formOk: 'Message sent. Thank you, we will get back to you soon.',
    formError: 'The message could not be sent. Please try again in a few minutes or write directly to the contact address.',
    formFaltan: 'Please fill in your name, a valid email address and the message.',
    formActivar: 'Message received. The form is not activated yet: the site administrator must confirm the FormSubmit activation email; your message will be delivered then.',
    formDetalle: 'Detail',
    formAsunto: 'Message from the HAVI Atacama website',
    formAviso: 'We use your details only to reply to this message. Submissions go through the FormSubmit service.',
    menu: 'Menu',
    principal: 'Main',
    idioma: 'Language',
    otroIdioma: 'Español',
    realce: 'DStretch enhancement',
    realceAyuda: 'Left: natural photograph. Right: enhanced with [DStretch](https://dstretch.com/).',
    imagen: 'Image',
    cargarMapa: 'Load map',
    cargarModelo: 'Load 3D model',
    aviso3ros: 'This will load content from',
    leerMas: 'Read more',
    todos: 'See all news',
    sinAvances: 'No news has been published yet.',
    sinRecursos: 'Resources will be published as the project progresses.',
    investigacion: 'Research',
    gestion: 'Management and support',
    pendiente: 'Upcoming',
    'en-curso': 'In progress',
    cumplido: 'Done',
    contacto: 'Contact',
    financiamiento: 'Funding',
    publicacion: 'Publication',
    dataset: 'Data',
    codigo: 'Code',
    taller: 'Workshop',
    presentacion: 'Presentation',
    volver: 'Back to news',
    proximo: 'Next',
    pasos: 'How we work',
    tresSoportes: 'The same figures, on three media',
    ultimos: 'News',
  },
} as const;

export type ClaveUI = keyof (typeof ui)['es'];

export function t(lang: Idioma, clave: ClaveUI): string {
  return ui[lang][clave];
}

/** Campo bilingüe: obj[`${campo}_es`] u obj[`${campo}_en`]. */
export function campo(obj: Record<string, unknown>, nombre: string, lang: Idioma): string {
  return (obj[`${nombre}_${lang}`] as string) ?? '';
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function ruta(lang: Idioma, ...partes: string[]): string {
  const resto = partes.filter(Boolean).join('/');
  return `${base}/${lang}/${resto ? resto + '/' : ''}`;
}

export function fecha(d: Date, lang: Idioma, opciones: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  return d.toLocaleDateString(lang === 'es' ? 'es-CL' : 'en-GB', { ...opciones, timeZone: 'UTC' });
}

export function mes(aaaamm: string, lang: Idioma) {
  const [a, m] = aaaamm.split('-').map(Number);
  return fecha(new Date(Date.UTC(a, m - 1, 1)), lang, { month: 'short', year: 'numeric' });
}

/** Texto alternativo de una foto del equipo: el que se escribió en el editor o, si falta, "Retrato de …". */
export function altFoto(p: { nombre: string; foto_alt_es?: string; foto_alt_en?: string }, lang: Idioma): string {
  const escrito = lang === 'es' ? p.foto_alt_es : p.foto_alt_en;
  if (escrito) return escrito;
  return lang === 'es' ? `Retrato de ${p.nombre}` : `Portrait of ${p.nombre}`;
}
