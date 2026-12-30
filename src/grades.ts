export function normalizeGrade(value:unknown):number|null{
 const raw=String(value??'').trim().replace(',','.');
 if(!raw)return null;
 const parsed=/^\d{2}$/.test(raw)&&Number(raw)>=40&&Number(raw)<=70?Number(raw)/10:Number(raw);
 if(!Number.isFinite(parsed)||parsed<4||parsed>7)return null;
 return Math.round(parsed*10)/10;
}
export function normalizeGrades(value:unknown):Record<string,string>{
 if(!value||typeof value!=='object'||Array.isArray(value))return {};
 return Object.fromEntries(Object.entries(value).flatMap(([code,raw])=>{const grade=normalizeGrade(raw);return grade===null?[]:[[code,grade.toFixed(1)]]}));
}
export function weightedGradeAverage<T extends {code:string;credits:number}>(courses:T[],grades:Record<string,string>):number|null{
 const graded=courses.flatMap(course=>{const grade=normalizeGrade(grades[course.code]);return grade===null?[]:[{course,gradeTenths:Math.round(grade*10)}]});
 if(!graded.length)return null;
 const totalCredits=graded.reduce((sum,{course})=>sum+course.credits,0);
 return graded.reduce((sum,{course,gradeTenths})=>sum+gradeTenths*course.credits,0)/(10*totalCredits);
}
