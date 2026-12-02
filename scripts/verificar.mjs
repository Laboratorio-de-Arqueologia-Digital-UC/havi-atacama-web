// Revisión automática del sitio compilado (se ejecuta después de `astro build`).
// Si encuentra un problema, la compilación falla y el sitio publicado no cambia.
//
// 1. Toda imagen <img> debe tener texto alternativo (alt) no vacío, salvo las
//    decorativas declaradas como tales (alt="" y aria-hidden="true"), como los íconos de licencia.
// 2. No debe quedar Markdown sin convertir a la vista, como "[texto](https://…)".

import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const raiz = process.argv[2] ?? 'dist';

async function* html(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) yield* html(ruta);
    else if (e.name.endsWith('.html')) yield ruta;
  }
}

const problemas = [];
let imagenes = 0;

for await (const archivo of html(raiz)) {
  const texto = await readFile(archivo, 'utf8');
  const donde = relative(raiz, archivo);

  for (const [etiqueta] of texto.matchAll(/<img\b[^>]*>/gi)) {
    imagenes++;
    const alt = etiqueta.match(/\salt=(?:"([^"]*)"|'([^']*)')/i);
    const valor = alt ? (alt[1] ?? alt[2]).trim() : null;
    const decorativa = /\saria-hidden="true"|\srole="(presentation|none)"/i.test(etiqueta) && alt && valor === '';
    if (!valor && !decorativa) {
      const src = etiqueta.match(/\ssrc="([^"]+)"/i)?.[1] ?? '(sin src)';
      problemas.push(`${donde}: imagen sin texto alternativo: ${src}`);
    }
  }

  // Markdown sin convertir en el texto visible (se ignoran scripts, estilos y atributos).
  const visible = texto
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ');
  for (const [m] of visible.matchAll(/\[[^\]\n]{1,120}\]\((?:https?:|mailto:|\/)[^)\s]*\)/g)) {
    problemas.push(`${donde}: enlace en Markdown que no se convirtió: ${m}`);
  }
}

if (problemas.length) {
  console.error(`\nRevisión del sitio: ${problemas.length} problema(s)\n`);
  for (const p of problemas) console.error('  - ' + p);
  console.error('\nCorrige el contenido en el editor y vuelve a guardar.\n');
  process.exit(1);
}
console.log(`Revisión del sitio: ${imagenes} imágenes con texto alternativo y sin Markdown pendiente.`);
