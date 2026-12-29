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
const normalizedCourseName = (value:string) => normalize(value).replace('gestion de transformacion digital','gestion de la transformacion digital');
const semesterByName = new Map<string,number>(curriculumRows.map(([name,semester])=>[normalizedCourseName(name),semester]));
const curriculumCountBySemester = new Map<number,number>();
const curriculumNamesBySemester = new Map<number,string[]>();
for (const [name,semester] of curriculumRows) {
  curriculumCountBySemester.set(semester,(curriculumCountBySemester.get(semester)??0)+1);
  const names=curriculumNamesBySemester.get(semester)??[];
  names.push(name);
  curriculumNamesBySemester.set(semester,names);
}

export function curriculumSemester(activity:Activity):number|null {
  return activity.curriculumSemester ?? semesterByName.get(normalizedCourseName(activity.courseName)) ?? null;
}

export type CatalogGroup = {key:string;label:string;activities:Activity[];curriculumCount?:number;offeredCount?:number;unavailableCourses?:string[]};
export function groupCatalog(activities:Activity[],mode:'semester'|'year'):CatalogGroup[] {
  const groups = new Map<string,CatalogGroup>();
  if (mode==='semester') for (let semester=1;semester<=8;semester++) {
    const key=`semester-${semester}`;
    groups.set(key,{key,label:`Semestre ${semester}`,activities:[],curriculumCount:curriculumCountBySemester.get(semester),unavailableCourses:[]});
  }
  for (const activity of activities) {
    const semester = curriculumSemester(activity);
    const key = activity.outsideProgram ? 'outside-program' : semester === null ? 'unassigned' : mode === 'semester' ? `semester-${semester}` : `year-${Math.ceil(semester/2)}`;
    const label = activity.outsideProgram ? 'Asignaturas fuera de la carrera' : semester === null ? 'Sin semestre asignado' : mode === 'semester' ? `Semestre ${semester}` : `Año ${Math.ceil(semester/2)}`;
    const group = groups.get(key) ?? {key,label,activities:[],curriculumCount:undefined,unavailableCourses:undefined};
    group.activities.push(activity);
    groups.set(key,group);
  }
  if (mode==='semester') for (let semester=1;semester<=8;semester++) {
    const group=groups.get(`semester-${semester}`)!;
    const offered=new Set(group.activities.map(activity=>normalizedCourseName(activity.courseName)));
    group.offeredCount=offered.size;
    group.unavailableCourses=(curriculumNamesBySemester.get(semester)??[]).filter(name=>!offered.has(normalizedCourseName(name)));
  }
  return [...groups.values()].sort((a,b)=>{
    if (a.key==='outside-program') return 1;
    if (b.key==='outside-program') return -1;
    if (a.key==='unassigned') return 1;
    if (b.key==='unassigned') return -1;
    return Number(a.key.split('-')[1])-Number(b.key.split('-')[1]);
  });
}
