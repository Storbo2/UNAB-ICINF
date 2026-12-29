import {describe,it,expect} from 'vitest';
import {conflicts,layoutDay,overlaps} from '../src/utils';
import type {Activity} from '../src/types';
describe('interval conflicts',()=>{
 it('finds partial and total overlap',()=>{expect(overlaps({day:1,start:'09:00',end:'10:30'},{day:1,start:'10:00',end:'11:00'})).toBe(true);expect(overlaps({day:1,start:'09:00',end:'11:00'},{day:1,start:'09:00',end:'11:00'})).toBe(true)});
 it('allows consecutive and different day blocks',()=>{expect(overlaps({day:1,start:'09:00',end:'10:00'},{day:1,start:'10:00',end:'11:00'})).toBe(false);expect(overlaps({day:1,start:'09:00',end:'10:00'},{day:2,start:'09:30',end:'10:30'})).toBe(false)});
 it('reports every pair in a three way overlap and assigns separate lanes',()=>{const activity=(id:string,start:string,end:string):Activity=>({id,nrc:id,courseCode:id,courseName:id,section:'1',activityType:'Teoría',professors:[],modality:'Virtual',room:null,blocks:[{day:1,start,end}],linkedNrcs:[],vacancies:null});const items=[activity('A','10:00','12:00'),activity('B','10:30','11:30'),activity('C','11:00','13:00')];expect(conflicts(items)).toHaveLength(3);expect(layoutDay(items,1).map(x=>x.lane)).toEqual([0,1,2]);expect(layoutDay(items,1).every(x=>x.lanes===3)).toBe(true)});
});
