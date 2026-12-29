# Malla interactiva ICINF

La página `/malla/` presenta la malla curricular del PDF que entregó el usuario, identificado como programa UNAB11500, con periodo catálogo 202010. Los códigos, nombres, semestres y créditos SCT de las 40 asignaturas se transcribieron a `src/Malla.tsx`.

La interfaz permite marcar cursos aprobados, consultar el avance en créditos, destacar el semestre con cursos pendientes, abrir el detalle de un ramo, registrar notas con promedio ponderado por créditos SCT, copiar un resumen de avance, reiniciarlo y guardar las selecciones en `localStorage`. No consulta servicios externos.

Los prerrequisitos visibles se filtran para mostrar solo asignaturas incluidas en esta malla, dejando fuera códigos externos y equivalencias de otras carreras. Cuando el PDF presenta alternativas, se muestran los ramos de ICINF que forman parte de esas alternativas. No se representa aún toda la lógica de correquisitos como una regla completa. Confirmar las condiciones oficiales antes de planificar matrícula.

Las reseñas descriptivas del botón de información se transcribieron de las imágenes de la tabla entregadas por el usuario. Para Práctica II la imagen no deja leer una reseña, y el detalle lo indica expresamente.

La habilitación usa `src/mallaRequirements.ts`: se exigen todos los grupos de prerrequisitos, y basta una alternativa dentro de cada grupo. Se conservaron solo códigos presentes en la carrera. Los ramos sin prerrequisitos declarados permanecen habilitados, aunque pertenezcan a semestres posteriores. Las aprobaciones históricas guardadas se conservan y pueden desmarcarse; desmarcar un prerrequisito no borra aprobaciones posteriores. Los correquisitos no se convierten en prerrequisitos de aprobación.

«Compartir PDF» descarga `avance-malla-ICINF-UNAB.pdf` con el resumen y los 40 ramos en una hoja A4 horizontal, independientemente de semestres plegados, scroll o tema. jsPDF se carga al exportar. La generación se realiza localmente en el navegador.

Los ramos bloqueados abren un diálogo de prerrequisitos al pulsarlos. Los diálogos de información, notas y exportación bloquean el scroll del fondo y mantienen el foco de teclado hasta cerrarse. La aprobación se representa únicamente con el tachado. El promedio se muestra con cuatro decimales en pantalla y en el PDF.

Los encabezados de años y semestres permiten contraerlos en franjas verticales, liberando ancho para las columnas abiertas. El PDF siempre contiene la malla completa, independientemente del plegado. Al compartir se solicita nombre y apellido y se genera `Avance Nombre Apellido.pdf`, con el nombre en la cabecera.

El planificador descarga un PDF vectorial A4 horizontal. La cuadrícula usa líneas finas por día y cada media hora, y el rango se ajusta a las horas de las clases seleccionadas. Los bloques de colores tienen esquinas rectas; la cabecera ocupa una sola línea. Los topes se muestran mediante bordes rojos y las secciones sin horario quedan en la leyenda.

Ambas exportaciones solicitan nombre y apellido y pasan a una previsualización antes de ofrecer la descarga. PDF.js renderiza localmente la primera página del mismo Blob PDF que descarga el enlace. Sus módulos se cargan bajo demanda, sin servicios externos. Se puede editar el nombre y regenerar el documento o abrirlo en otra pestaña. El nombre queda en el PDF y el archivo.

Un año se pliega automáticamente al contraer sus dos semestres. Al plegarse conserva una cabecera horizontal «Año X», y al reabrirse muestra sus dos semestres. La navegación entre malla y planificador comparte estilo de enlace con flecha y selector de tema. El periodo académico del planificador aparece en el título del catálogo, por ejemplo «Asignaturas 2027-01».
