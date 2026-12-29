import type {Activity} from './types';

const curriculumRows = [
  ['Introducción a la Ingeniería',1], ['Introducción a la Programación',1], ['Física General',1], ['Introducción a las Matemáticas',1],
  ['Base de Datos',2], ['Física Experimental',2], ['Cálculo Diferencial',2], ['Taller de Innovación y Emprendimiento I',2], ['Habilidades Comunicativas',2],
  ['Cálculo Integral',3], ['Mecánica',3], ['Compliance & Accountability',3], ['Taller de Innovación y Emprendimiento II',3], ['Inglés I',3],
  ['Métodos Cuantitativos',4], ['Tecnologías Disruptivas',4], ['Algoritmos y Estructura de Datos',4], ['Práctica I',4], ['Inglés II',4],
  ['Minería de Datos',5], ['Disrupción Empresarial',5], ['Conectividad y Soluciones Móviles',5], ['Paradigmas de Programación',5], ['Inglés III',5],
  ['Gestión de la Transformación Digital',6], ['Desafío Tecnológico',6], ['Ingeniería de Software I',6], ['Desarrollo Web y Móvil',6], ['Taller de Innovación y Emprendimiento III',6], ['Inglés IV',6],
  ['Portafolio de Proyectos',7], ['Tópico de Especialidad I',7], ['Tópico de Especialidad II',7], ['Ingeniería de Software II',7], ['Infraestructura TI',7], ['Responsabilidad Social',7],
  ['Seminario de Licenciatura en Ingeniería',8], ['Proyecto de Título',8], ['Ciberseguridad',8], ['Práctica II',8]
] as const;

const normalize = (value:string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const semesterByName = new Map<string,number>(curriculumRows.map(([name,semester])=>[normalize(name),semester]));
semesterByName.set(normalize('Gestión de Transformación Digital'),6);

export function curriculumSemester(activity:Activity):number|null {
  return activity.curriculumSemester ?? semesterByName.get(normalize(activity.courseName)) ?? null;
}

export type CatalogGroup = {key:string;label:string;activities:Activity[]};
export function groupCatalog(activities:Activity[],mode:'semester'|'year'):CatalogGroup[] {
  const groups = new Map<string,CatalogGroup>();
  for (const activity of activities) {
    const semester = curriculumSemester(activity);
    const key = activity.outsideProgram ? 'outside-program' : semester === null ? 'unassigned' : mode === 'semester' ? `semester-${semester}` : `year-${Math.ceil(semester/2)}`;
    const label = activity.outsideProgram ? 'Asignaturas fuera de la carrera' : semester === null ? 'Sin semestre asignado' : mode === 'semester' ? `Semestre ${semester}` : `Año ${Math.ceil(semester/2)}`;
    const group = groups.get(key) ?? {key,label,activities:[]};
    group.activities.push(activity);
    groups.set(key,group);
  }
  return [...groups.values()].sort((a,b)=>{
    if (a.key==='outside-program') return 1;
    if (b.key==='outside-program') return -1;
    if (a.key==='unassigned') return 1;
    if (b.key==='unassigned') return -1;
    return Number(a.key.split('-')[1])-Number(b.key.split('-')[1]);
  });
}
