# Malla interactiva ICINF

La página `/malla/` presenta la malla curricular del PDF que entregó el usuario, identificado como programa UNAB11500, con periodo catálogo 202010. Los códigos, nombres, semestres y créditos SCT de las 40 asignaturas se transcribieron a `src/Malla.tsx`.

La interfaz permite marcar cursos aprobados, consultar el avance en créditos, destacar el semestre con cursos pendientes, abrir el detalle de un ramo, registrar notas con promedio ponderado por créditos SCT, copiar un resumen de avance, reiniciarlo y guardar las selecciones en `localStorage`. No consulta servicios externos.

Los requisitos/correquisitos tienen expresiones alternativas extensas en el PDF. Los textos del detalle son resúmenes orientativos en algunos cursos, no una transcripción normativa completa. Confirmar las condiciones oficiales antes de planificar matrícula.
