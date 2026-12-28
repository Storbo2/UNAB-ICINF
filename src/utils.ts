import type {Activity} from './types';
export function overlaps(a:{day:number;start:string;end:string},b:{day:number;start:string;end:string}){return a.day===b.day&&a.start<b.end&&b.start<a.end}
export function conflicts(items:Activity[]){const out:{a:Activity;b:Activity;day:number;start:string;end:string}[]=[];for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++)for(const a of items[i].blocks)for(const b of items[j].blocks)if(overlaps(a,b))out.push({a:items[i],b:items[j],day:a.day,start:a.start>b.start?a.start:b.start,end:a.end<b.end?a.end:b.end});return out}
