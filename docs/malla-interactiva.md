# Malla interactiva ICINF

La página `/malla/` presenta la malla curricular del PDF que entregó el usuario, identificado como programa UNAB11500, con periodo catálogo 202010. Los códigos, nombres, semestres y créditos SCT de las 40 asignaturas se transcribieron a `src/Malla.tsx`.

La interfaz permite marcar cursos aprobados, consultar el avance en créditos, destacar el semestre con cursos pendientes, abrir el detalle de un ramo, registrar notas con promedio ponderado por créditos SCT, copiar un resumen de avance, reiniciarlo y guardar las selecciones en `localStorage`. No consulta servicios externos.

Los prerrequisitos visibles se filtran para mostrar solo asignaturas incluidas en esta malla, dejando fuera códigos externos y equivalencias de otras carreras. Cuando el PDF presenta alternativas, se muestran los ramos de ICINF que forman parte de esas alternativas. No se representa aún toda la lógica de correquisitos como una regla completa. Confirmar las condiciones oficiales antes de planificar matrícula.

Las reseñas descriptivas del botón de información se transcribieron de las imágenes de la tabla entregadas por el usuario. Para Práctica II la imagen no deja leer una reseña, y el detalle lo indica expresamente.

La habilitación usa `src/mallaRequirements.ts`: se exigen todos los grupos de prerrequisitos, y basta una alternativa dentro de cada grupo. Se conservaron solo códigos presentes en la carrera. Los ramos sin prerrequisitos declarados permanecen habilitados, aunque pertenezcan a semestres posteriores. Las aprobaciones históricas guardadas se conservan y pueden desmarcarse; desmarcar un prerrequisito no borra aprobaciones posteriores. Los correquisitos no se convierten en prerrequisitos de aprobación.

«Compartir PDF» descarga `avance-malla-ICINF-UNAB.pdf` con el resumen y los 40 ramos en una hoja A4 horizontal, independientemente de semestres plegados, scroll o tema. jsPDF se carga al exportar. La generación se realiza localmente en el navegador.
