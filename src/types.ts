export type Activity={id:string;nrc:string;courseCode:string;courseName:string;section:string;activityType:string;professors:string[];modality:string;room:string|null;blocks:{day:number;start:string;end:string;room?:string|null}[];linkedNrcs:string[];vacancies:number|null};
export type SemesterData={semester:string;updatedAt:string;source:string;activities:Activity[]};
