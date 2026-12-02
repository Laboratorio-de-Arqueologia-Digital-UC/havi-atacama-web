import { Marked } from 'marked';

// Texto enriquecido: todo campo de texto del sitio acepta Markdown
// (negritas, cursivas y enlaces). El editor Pages CMS lo escribe por nosotros.

const marked = new Marked({ gfm: true, breaks: false });

// Los enlaces a otros sitios llevan rel="noopener" y la clase "externo"
// (para el ícono); los internos quedan tal cual.
marked.use({
  renderer: {
    link({ href, title, tokens }) {
      const texto = this.parser.parseInline(tokens);
      // Una imagen enlazada (p. ej., el distintivo de la licencia) no lleva la flecha de enlace externo.
      const soloImagen = /^\s*<img\b[^>]*>\s*$/.test(texto);
      const externo = /^https?:\/\//.test(href) && !soloImagen;
      const t = title ? ` title="${title}"` : '';
      return externo
        ? `<a href="${href}"${t} class="externo" rel="noopener">${texto}</a>`
        : `<a href="${href}"${t}${soloImagen && /^https?:/.test(href) ? ' rel="noopener"' : ''}>${texto}</a>`;
    },
  },
});

/** Párrafos, listas y subtítulos: cuerpos de página, biografías, descripciones largas. */
export function md(texto: string | undefined): string {
  if (!texto) return '';
  return marked.parse(texto, { async: false }) as string;
}

/** Una línea con formato (sin párrafo envolvente): bajadas, resúmenes, pies de foto. */
export function mdInline(texto: string | undefined): string {
  if (!texto) return '';
  return marked.parseInline(texto.trim(), { async: false }) as string;
}

/** Texto sin formato, para etiquetas <meta> y atributos. */
export function textoPlano(texto: string | undefined): string {
  if (!texto) return '';
  return mdInline(texto)
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}
