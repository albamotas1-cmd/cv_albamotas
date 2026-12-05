# Alba Motas Ventura · Portfolio y CV digital

Sitio estático (HTML + CSS + JavaScript + imágenes) listo para publicarse en **GitHub Pages**.
No tiene dependencias: no hace falta `npm install`.

## Estructura

```
alba-motas-portfolio/
├── package.json              scripts: build, check, start, preview, clean
├── .github/workflows/
│   └── deploy.yml            despliegue automático en GitHub Pages
├── scripts/
│   ├── build.mjs             copia src/ a dist/ (y añade .nojekyll)
│   ├── check.mjs             comprueba imágenes y rutas antes de desplegar
│   ├── serve.mjs             servidor local de previsualización
│   └── clean.mjs             borra dist/
└── src/
    ├── index.html            toda la web (estilos y scripts incluidos)
    ├── .nojekyll
    └── assets/img/           imágenes del retrato y de los proyectos
```

Todas las rutas son **relativas** (`assets/img/...`) y la navegación usa enlaces `#`,
así que funciona igual en `https://USUARIO.github.io/REPOSITORIO/` que en un dominio propio.

## Requisitos

Solo para compilar y previsualizar en tu ordenador: [Node.js](https://nodejs.org) 18 o superior.
Para desplegar con GitHub Actions no necesitas instalar nada en local.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm start` | Sirve `src/` en http://localhost:8080 |
| `npm run check` | Verifica que todas las imágenes existen y que no hay rutas absolutas |
| `npm run build` | Compila el sitio en `dist/` |
| `npm run preview` | Comprueba, compila y sirve `dist/` en local |
| `npm run clean` | Borra `dist/` |

Para simular la subruta de un repositorio de GitHub Pages:
`npm run build && node scripts/serve.mjs dist 8080 /nombre-del-repositorio`
y abre http://localhost:8080/nombre-del-repositorio/

## Publicar en GitHub Pages (recomendado: GitHub Actions)

1. Crea un repositorio en GitHub (por ejemplo `portfolio`), vacío y sin README.
2. En la carpeta del proyecto:
   ```bash
   git init
   git add .
   git commit -m "Portfolio de Alba Motas"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/portfolio.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. El workflow `Desplegar en GitHub Pages` se ejecuta con cada `push` a `main`
   (también puedes lanzarlo a mano desde la pestaña **Actions**).
5. Cuando termine, la web estará en `https://TU_USUARIO.github.io/portfolio/`.

Si el repositorio se llama `TU_USUARIO.github.io`, la web quedará directamente en
`https://TU_USUARIO.github.io/`.

### Alternativa manual (sin Actions)

```bash
npm run build
```
y publica el contenido de `dist/` en una rama `gh-pages` (Settings → Pages →
Source: *Deploy from a branch* → `gh-pages` / `/ (root)`).

### Dominio propio

En **Settings → Pages → Custom domain** escribe tu dominio y configura los registros DNS que
indica GitHub. No hay que cambiar nada en el código.

## Qué editar

Todo está en `src/index.html`. Al principio del `<script>` hay dos bloques:

- `const CONFIG = { cv, linkedin, email, phone, portrait }`
- `const PROJECTS = [ ... ]` (portadas de los tres proyectos)

**Añadir el CV en PDF:** copia el archivo a `src/assets/cv/CV-Alba-Motas.pdf` y pon
`cv: "assets/cv/CV-Alba-Motas.pdf"` en `CONFIG`. Mientras `cv` esté vacío, el botón
«Descarregar CV» muestra el aviso de que estará disponible pronto.

**Cambiar una imagen:** sustituye el archivo de `src/assets/img/` por otro con el mismo nombre,
o cambia la ruta en el `index.html`. Usa siempre rutas relativas, sin `/` inicial.

**Textos:** están en el objeto `T` (catalán `ca`, castellano `es` e inglés `en`).

Después de cualquier cambio: `npm run check`, haz `git commit` y `git push`.

## Notas

- **Fuentes:** Manrope e Inter se cargan desde Google Fonts (hace falta conexión a internet
  para verlas; sin ella el navegador usa una fuente de respaldo). Si prefieres alojarlas en el
  propio sitio, descarga los archivos `.woff2` a `src/assets/fonts/` y declara `@font-face`.
- **Idioma:** la web recuerda el idioma elegido (CA / ES / EN) en el navegador.
- **Casos de estudio:** se abren con enlaces directos `#vincobiosis`, `#milan` y `#websays`.
- **Modo oscuro:** la web adapta los colores si el dispositivo usa modo oscuro.
