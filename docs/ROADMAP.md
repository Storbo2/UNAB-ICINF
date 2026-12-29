# Hoja de ruta

## Estado al 28-12-2026

- [x] Diagnóstico: repositorio, Excel de referencia y PDF 2027-1 revisados.
- [x] Base React/TypeScript, selector, vista semanal y lógica de topes por intervalo.
- [x] Esqueleto de despliegue GitHub Pages y esquema JSON inicial.
- [x] Modo demo con datos sintéticos, bloques de duración variable y controles básicos de compartir/copiar.
- [ ] Extracción reconciliada del PDF 2027-1. Una corrida exploratoria leyó siete páginas y produjo 113 actividades, 30 códigos de asignatura y 234 bloques; detectó dos NRC sin bloques y varias filas sueltas/fragmentos. Esos conteos no se han reconciliado y no se incorporaron al catálogo.
- [ ] Generador de horarios, relaciones NRC, preferencias y múltiples propuestas.
- [ ] Compartir URL y exportar imagen/PDF/ICS con fechas verificadas.
- [ ] Pruebas completas, accesibilidad WCAG AA y revisión móvil integral.
- [x] Primera demo pública desplegada y verificada en GitHub Pages; usa datos ficticios.

## Criterio para publicar datos

Reconciliar cantidades de NRC, actividades y bloques con cada página del PDF. Mantener las filas incompletas en el informe; no inventar valores ni declarar exitosa una extracción solo por generar JSON válido.

## Hallazgos del primer intento

La extracción tabular conserva varios registros cuyo texto cruza páginas, pero todavía deja fragmentos de NRC, título o profesor y no distingue con certeza una actividad virtual sin bloques de una fila horaria perdida. Se restauró el JSON de producción a vacío. Hace falta reconstrucción por coordenadas y una prueba con fixture multipágina antes de usar los datos públicamente.
