# Web institucional — Administración Rafael Delgado Olivieri

Sitio de presentación de la administración de consorcios de Rafael Delgado Olivieri (Ciudad de Buenos Aires · RPA CABA N° 17579). Es una sola página, pensada para Consejos de Propietarios que evalúan pedir un presupuesto. No es un portal para propietarios ni guarda datos: el presupuesto se pide en un formulario de Google.

## Secciones

| Orden | Sección | Archivo |
|---|---|---|
| 1 | Inicio | `src/components/ParallaxHero.jsx` |
| 2 | Cómo trabajamos, en cuatro pasos | `HowWeWork`, en `src/components/Method.jsx` |
| 3 | Qué revisamos en el edificio | `src/components/Inspection.jsx`, con el dibujo `BuildingSection.jsx` |
| 4 | Informes de muestra: Cuentas, Obras y Unidades | `src/components/SampleReports.jsx`, con los tableros de `Boards.jsx` |
| 5 | Seis compromisos | `Commitments`, en `src/components/Method.jsx` |
| 6 | Equipo, profesionales y condiciones | `src/App.jsx` |
| 7 | Contacto y formulario | `src/App.jsx` |

## Dónde se cambia cada cosa

- **Textos, listas y cifras de muestra:** `src/data/siteData.js`.
- **Enlaces** (formulario, WhatsApp, correo, mapa): `LINKS`, en `src/data/siteData.js`.
- **Menú:** `NAV`, en `src/App.jsx`. Es el mismo para escritorio y celular.
- **Colores y tamaños de letra:** variables al comienzo de `src/styles/app.css`. Los colores de los informes (azul, rojo, ocre, verde y bronce) se usan solo ahí.
- **Calificación de Google Maps:** texto fijo en `ParallaxHero.jsx` y en Condiciones (`TERMS`, en `siteData.js`). Si cambia, se actualiza a mano.
- **Opiniones de Google Maps:** `TESTIMONIALS`, en `siteData.js`. Se copian tal cual y pasan en un carrusel (`Reviews.jsx`), que aparece a partir de tres.
- **Datos del negocio para Google:** bloque `ld+json` de `index.html`. Si cambian el teléfono, la dirección o el horario, actualizarlos también ahí.
- **Texto de respaldo si la página no carga:** dentro de `#root`, en `index.html`. Repite el teléfono, el correo, la oficina y el enlace al formulario.
- **Ícono de la pestaña:** `public/favicon.png`, hecho con el emblema.
- **Imagen que aparece al compartir el enlace:** `public/og-cover.jpg`.

## Datos de muestra

Los tableros de cuentas, las obras y las unidades que se ven en el sitio son **ficticios**. Copian el formato de los informes que entrega la administración (tablero mensual, evolución histórica y estado del plan de trabajo): si ese formato cambia, hay que actualizar `Boards.jsx`. Los saldos y los porcentajes se calculan solos a partir de `ACCOUNTS_SAMPLE`. No deben cargarse datos de consorcios, propietarios ni proveedores reales: este repositorio es público.

## Uso en la computadora

Requiere Node 22 o posterior.

```bash
npm ci                # instalar dependencias
npm run dev           # ver el sitio mientras se edita
npm run build         # compilar en dist/
npm run preview       # ver la versión compilada
npm run build:single  # compilar todo en un único archivo: dist-single/index.html
```

## Publicación

Cada cambio que llega a la rama `main` se publica solo en GitHub Pages (`.github/workflows/deploy-pages.yml`).

## Tecnología

React 19, Vite 6, Motion para las animaciones y Lucide para los íconos.

El único servicio externo es **Google Analytics 4**, con `gtag.js` directo en `index.html` (ID `G-GRYEXCBLD6`, sin Google Tag Manager). Usa cookies propias (`_ga`) para contar visitas. Mide solo en `delgadoolivieri.com.ar`: las copias locales no suman. El pie de la página lo avisa: si se saca Analytics, hay que sacar también esa línea.

Además de las visitas, registra estos clics (`src/track.js`), con el parámetro `ubicacion`:

| Evento | Botón | `ubicacion` |
|---|---|---|
| `clic_presupuesto` | Pedí tu presupuesto / Abrir el formulario | `portada`, `encabezado`, `contacto`, `barra_movil` |
| `clic_whatsapp` | WhatsApp | `encabezado`, `contacto`, `barra_movil` |
| `clic_telefono` | Teléfono | `contacto` |
| `clic_copiar_enlace` | Copiar enlace para el Consejo | `contacto` |
