# UNAB ICINF Horarios

Planificador web gratuito e independiente para organizar secciones universitarias. Está pensado para GitHub Pages: sin backend, cuentas, bases de datos, claves ni analítica. La selección del estudiante queda en su navegador.

## Estado actual

Incluye una base Vite/React/TypeScript, una vista semanal de siete días, búsqueda, selección persistida en `localStorage`, detección de topes mediante intervalos, modelo JSON y workflow de GitHub Pages. El catálogo 2027-1 está cargado desde el PDF de programación académica: 113 NRC, 30 códigos de asignatura y 237 bloques horarios. Dos secciones aparecen sin bloques en la fuente y se muestran como “Sin horario definido”. Se asignó el semestre de malla a 105 secciones por código/asignatura; seis asignaturas no tienen correspondencia nominal directa con la malla y quedan sin semestre asignado. Confirma horarios, salas y vacantes con los canales oficiales antes de inscribir.

## Probar la demo pública

Abre [el modo demo](https://storbo2.github.io/UNAB-ICINF-Horarios/?demo=1) para probar selección, topes, bloques de distinta duración, secciones sin horario, enlaces compartidos y los temas claro/oscuro. El modo demo usa datos ficticios. La programación real de 2027-1 se carga al abrir el sitio principal; el modo demo usa NRC y horarios ficticios.

## Desarrollo local

Requiere Node.js 22 o superior y Python 3 para el extractor.

```sh
npm ci
npm run dev
npm run build
npm test
python -m unittest discover -s tests -p 'test_*.py'
python scripts/validate_data.py
```

## Extraer programación

```sh
python -m pip install -r requirements.txt
python scripts/extract_schedules.py --input documento.pdf --semester 2027-1
```

Se crean `public/data/2027-1.json` y `public/data/2027-1.report.json`. El extractor tabular sigue siendo experimental y requiere una revisión de resultados al ejecutarlo de nuevo. El catálogo actual fue revisado contra el PDF de 2027-1; conserva las secciones sin horario y no completa sus bloques por inferencia. Antes de reutilizar el extractor para otro semestre, hay que reconciliar cada registro contra su documento fuente.

## Modelo y despliegue

Las actividades contienen NRC, código, nombre, sección, tipo, profesores, modalidad, salas, bloques, NRC ligados y vacantes. Las horas usan `HH:mm`; los días van de 1 (lunes) a 7 (domingo). Consulta `schemas/semester.schema.json`.

El workflow compila y publica al hacer push a `main`. En GitHub configura **Settings → Pages → Build and deployment → Source → GitHub Actions**. Vite usa `/UNAB-ICINF-Horarios/` en Actions. La publicación no se considera verificada hasta revisar el resultado en GitHub Pages.

Para probar la interfaz antes de validar datos reales, añade `?demo=1` a la URL. Esa vista usa horarios y NRC ficticios, muestra un conflicto intencional y ofrece seleccionar, quitar, limpiar y compartir el horario. No confundas el contenido de demo con información de la universidad.

## Aviso

Esta es una herramienta comunitaria y no representa a la Universidad Andrés Bello. Verifica horarios, salas y vacantes por canales oficiales antes de inscribir.

Revisa el progreso y las fases pendientes en [`docs/ROADMAP.md`](docs/ROADMAP.md).
