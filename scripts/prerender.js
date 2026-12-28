import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';

/**
 * Dopo la build scrive una pagina HTML completa per ogni lingua, più la
 * sitemap: i motori di ricerca leggono i testi senza eseguire JavaScript.
 */
export default function prerender() {
  let config;
  return {
    name: 'prerender',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const out = join(config.root, config.build.outDir);
      const template = await readFile(join(out, 'index.html'), 'utf8');
      const server = await createServer({
        root: config.root,
        appType: 'custom',
        logLevel: 'error',
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
      });
      try {
        const { pages, sitemap } = await server.ssrLoadModule('/src/prerender.jsx');
        const swap = (html, mark, value) => {
          if (!html.includes(mark)) throw new Error(`index.html: manca ${mark}`);
          return html.replace(mark, () => value);
        };
        for (const page of pages()) {
          let html = swap(template, '<html lang="it">', `<html lang="${page.lang}">`);
          html = swap(html, '<title>Matias Negro</title>', page.head);
          html = swap(html, '<div id="root"></div>', `<div id="root">${page.body}</div>`);
          await mkdir(join(out, page.path), { recursive: true });
          await writeFile(join(out, page.path, 'index.html'), html);
        }
        await writeFile(join(out, 'sitemap.xml'), sitemap());
      } finally {
        await server.close();
      }
    },
  };
}
