# Portfolio Profesional — Jorge Cabrera Rodríguez

Portfolio web profesional desarrollado con **Astro** y **TypeScript**, orientado a presentar mi experiencia como Frontend Developer en **Minsait (Grupo Indra)** para **BBVA**, proyectos personales, stack técnico y formación.

- **Web en producción (GitHub Pages):** https://j0rg304.github.io/J0rg304-portfolio/
- **Repositorio:** https://github.com/J0rg304/J0rg304-portfolio

## Instalación y desarrollo local

```sh
git clone https://github.com/J0rg304/J0rg304-portfolio.git
cd J0rg304-portfolio
npm install
npm run dev
```

Abre `http://localhost:4321/` en tu navegador.

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo local (`localhost:4321`) |
| `npm run check` | Ejecuta verificación de tipos con `tsc --noEmit` |
| `npm test` | Ejecuta los tests unitarios de integridad y traducciones (`node --test`) |
| `npm run build` | Genera la build estática de producción en `./dist/` |
| `npm run test:build` | Valida el HTML, metadatos SEO, enlaces y artefactos generados en `./dist/` |
| `npm run preview` | Sirve localmente la build generada en `./dist/` |

## Estructura principal

```text
src/
├── components/   # Secciones modulares (Hero, Experience, About, Projects, Skills, Education, Contact, CvModal)
├── data/         # Datos tipados y diccionario bilingüe ES/EN (portfolio.ts, translations.ts)
├── layouts/      # Layout principal con SEO, Schema.org y carga de tema sin parpadeo
├── pages/        # Página principal (index.astro) y endpoints SEO (sitemap.xml.ts, robots.txt.ts)
├── scripts/      # Interacciones progresivas del cliente (portfolio.ts)
└── styles/       # Design tokens (dark/light) y estilos globales modulares
```

## Despliegue automático (CI/CD)

Cada `push` a la rama `main` ejecuta automáticamente el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Instala dependencias con `npm ci`.
2. Ejecuta `npm run check` y `npm test`.
3. Compila la web con `SITE_URL=https://j0rg304.github.io` y `BASE_PATH=/J0rg304-portfolio`.
4. Valida la salida estática con `npm run test:build`.
5. Publica `./dist/` en **GitHub Pages**.

También incluye configuración compatible para **Netlify** (`netlify.toml`) y **Vercel** (`vercel.json`).
