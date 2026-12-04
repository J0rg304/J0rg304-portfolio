# Portfolio Profesional — Jorge Cabrera Rodríguez

Portfolio web profesional desarrollado con **Astro** y **TypeScript**, diseñado para presentar mi experiencia como Frontend Developer en **Minsait (Grupo Indra)** para **BBVA**, proyectos personales, stack técnico y formación.

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo local (`localhost:4321`) |
| `npm run check` | Ejecuta verificación de tipos con `astro check` |
| `npm test` | Ejecuta los tests unitarios con Vitest |
| `npm run build` | Genera la build estática de producción en `./dist/` |
| `npm run preview` | Sirve localmente la build generada en `./dist/` |

## Estructura principal

```text
src/
├── components/   # Secciones modulares (Hero, Experience, About, Projects, Skills, Education, Contact, CvModal)
├── data/         # Datos tipados y diccionario bilingüe ES/EN (portfolio.ts, translations.ts)
├── layouts/      # Layout principal con SEO, Schema.org y carga de tema sin parpadeo
├── pages/        # Página principal (index.astro)
├── scripts/      # Interacciones progresivas del cliente (portfolio.ts)
└── styles/       # Design tokens (dark/light) y estilos globales modulares
```

## Despliegue

El proyecto incluye configuración lista para **GitHub Pages** (`.github/workflows/deploy.yml`), **Netlify** (`netlify.toml`) y **Vercel** (`vercel.json`). Configura la variable `SITE_URL` con la URL pública final del sitio.
