# UNAB ICINF Horarios

Planificador web gratuito e independiente para organizar secciones universitarias. Está pensado para GitHub Pages: sin backend, cuentas, bases de datos, claves ni analítica. La selección del estudiante queda en su navegador.

## Estado actual

Incluye una base Vite/React/TypeScript, una vista semanal de siete días, búsqueda, selección persistida en `localStorage`, detección de topes mediante intervalos, modelo JSON y workflow de GitHub Pages. El PDF de 2027-1 tiene siete páginas y contiene registros que continúan en páginas siguientes. Por eso el catálogo se mantiene vacío hasta reconciliar el resultado del extractor; no se presentan datos académicos como validados antes de comprobarlos.

## Desarrollo local

Requiere Node.js 22 o superior y Python 3 para el extractor.

```sh
npm ci
npm run dev
npm run build
```

## Extraer programación

```sh
python -m pip install pdfplumber
python scripts/extract_schedules.py --input documento.pdf --semester 2027-1
```

Se crean `public/data/2027-1.json` y `public/data/2027-1.report.json`. El extractor tabular actual es experimental: en una primera corrida sobre el PDF 2027-1 encontró siete páginas, 113 actividades, 30 códigos y 234 bloques, pero también detectó filas sueltas y dos NRC sin bloques. Esos resultados no se incluyeron en el catálogo. Antes de usarlo para otro semestre, hay que reforzar la reconstrucción por coordenadas y reconciliar cada registro contra el documento.

## Modelo y despliegue

Las actividades contienen NRC, código, nombre, sección, tipo, profesores, modalidad, salas, bloques, NRC ligados y vacantes. Las horas usan `HH:mm`; los días van de 1 (lunes) a 7 (domingo). Consulta `schemas/semester.schema.json`.

El workflow compila y publica al hacer push a `main`. En GitHub configura **Settings → Pages → Build and deployment → Source → GitHub Actions**. Vite usa `/UNAB-ICINF-Horarios/` en Actions. La publicación no se considera verificada hasta revisar el resultado en GitHub Pages.

## Aviso

Esta es una herramienta comunitaria y no representa a la Universidad Andrés Bello. Verifica horarios, salas y vacantes por canales oficiales antes de inscribir.

Revisa el progreso y las fases pendientes en [`docs/ROADMAP.md`](docs/ROADMAP.md).
