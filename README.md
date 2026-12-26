# Web institucional — Administración Rafael Delgado Olivieri

Sitio de presentación de la administración de consorcios de Rafael Delgado Olivieri (CABA y Provincia de Buenos Aires · RPA CABA N° 17579 · RPAC Prov. Bs. As. N° 1866). Es una sola página, pensada para Consejos de Propietarios que evalúan pedir un presupuesto. No es un portal para propietarios ni guarda datos: el presupuesto se pide en un formulario de Google.

## Secciones

| Orden | Sección | Archivo |
|---|---|---|
| 1 | Inicio | `src/components/ParallaxHero.jsx` |
| 2 | Hoja de ruta en cuatro fases | `Roadmap`, en `src/components/WorkSchemeAndBeam.jsx` |
| 3 | Dron e ingeniería | `src/components/InspectionTower.jsx`, con los dibujos `BuildingElevation.jsx` (exterior) y `BuildingSection.jsx` (corte) |
| 4 | Informes de muestra: Obras, Unidades, Cuentas y Avisos | `src/components/SampleReports.jsx`, con los paneles de `WorkPlanDossier.jsx` y `ExecutiveDashboard.jsx` |
| 5 | Ocho reglas | `RulesCatalog`, en `src/components/WorkSchemeAndBeam.jsx` |
| 6 | Equipo, titular y garantías | `src/App.jsx` |
| 7 | Contacto y formulario | `src/App.jsx` |

## Dónde se cambia cada cosa

- **Textos, listas y cifras de muestra:** `src/data/siteData.js`.
- **Enlaces** (formulario, WhatsApp, correo, mapa): `LINKS`, en `src/data/siteData.js`.
- **Menú:** `NAV`, en `src/App.jsx`. Es el mismo para escritorio y celular.
- **Colores y tamaños de letra:** variables al comienzo de `src/styles/app.css`. El verde, el rojo y el azul se usan solo en estados e importes.
- **Calificación de Google Maps:** texto fijo en `ParallaxHero.jsx` y en Garantías (`App.jsx`). Si cambia, se actualiza a mano.
- **Imagen que aparece al compartir el enlace:** `public/og-cover.jpg`.

## Datos de muestra

Los planes de obra, las unidades, los avisos y las cifras que se ven en el sitio son **ficticios** y sirven para mostrar el formato de los reportes. No deben cargarse datos de consorcios, propietarios ni proveedores reales: este repositorio es público.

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

React 19, Vite 6, Motion para las animaciones y Lucide para los íconos. Sin cookies, analítica ni servicios externos.
