import {describe,it,expect} from 'vitest';
import {scheduleRange} from '../src/schedulePdf';
import type {Activity} from '../src/types';
const course=(start:string,end:string)=>({blocks:[{day:1,start,end}]} as Activity);
describe('rango del horario exportado',()=>{
 it('recorta las horas vacías y redondea a horas completas',()=>expect(scheduleRange([course('10:20','12:00'),course('14:00','17:30')])).toEqual({start:600,end:1080}));
 it('conserva las clases nocturnas',()=>expect(scheduleRange([course('20:30','22:20')])).toEqual({start:1200,end:1380}));
 it('ofrece un rango vacío útil cuando no hay clases',()=>expect(scheduleRange([])).toEqual({start:480,end:1080}));
});
