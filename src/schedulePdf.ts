import {jsPDF} from 'jspdf';
import type {Activity} from './types';
import {conflicts,layoutDay} from './utils';

type BlockSettings={color?:string;showTime?:boolean;showNrc?:boolean;showProfessor?:boolean;showRoom?:boolean;showModality?:boolean};
const minutes=(time:string)=>Number(time.slice(0,2))*60+Number(time.slice(3));
export function scheduleRange(items:Activity[]){
 const blocks=items.flatMap(a=>a.blocks);
 if(!blocks.length)return {start:480,end:1080};
 return {start:Math.floor(Math.min(...blocks.map(b=>minutes(b.start)))/60)*60,end:Math.ceil(Math.max(...blocks.map(b=>minutes(b.end)))/60)*60};
}
export function exportSchedulePdf(items:Activity[],semester:string,colorFor:(activity:Activity)=>string,settings:Record<string,BlockSettings>,name:string){
 const doc=new jsPDF({orientation:'landscape',format:'a4',unit:'mm'}),days=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
 const range=scheduleRange(items),clashes=conflicts(items),legendRows=Math.ceil(items.length/2),legendHeight=legendRows*4.5;
 const x=8,y=28,width=281,timeWidth=14,dayWidth=(width-timeWidth)/7,height=Math.max(80,163-legendHeight),scale=height/(range.end-range.start);
 doc.setProperties({title:`Horario ${name} · ${semester}`});doc.setTextColor(30,42,58);doc.setFont('helvetica','bold');doc.setFontSize(15);
 doc.text(`VISTA SEMANAL · Mi horario · ${semester}`,x,11);doc.setFontSize(10);doc.text(name,x,16);
 doc.setFont('helvetica','normal');doc.setFontSize(9);
 doc.text(clashes.length?`${clashes.length} tope(s) de horario · Bordes rojos: actividades en conflicto`:'Planificador de Ingeniería en Computación e Informática',x,20);
 doc.setFillColor(241,243,246);doc.rect(x,y-5,width,5,'F');doc.setDrawColor(165,175,186);doc.setLineWidth(.15);
 for(let day=0;day<7;day++){
  const dx=x+timeWidth+day*dayWidth;doc.setTextColor(30,42,58);doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text(days[day],dx+dayWidth/2,y-1.3,{align:'center'});
 }
 doc.setDrawColor(175,183,193);doc.setLineWidth(.15);doc.rect(x,y,width,height);doc.rect(x,y-5,width,5);
 for(let i=0;i<=7;i++){const dx=x+timeWidth+i*dayWidth;doc.line(dx,y-5,dx,y+height)}
 for(let t=range.start;t<=range.end;t+=30){
  const ty=y+(t-range.start)*scale;doc.setDrawColor(t%60===0?180:213);doc.setLineWidth(t%60===0?.15:.1);doc.line(x,ty,x+width,ty);
  if(t%60===0){doc.setTextColor(70,82,99);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.text(`${String(Math.floor(t/60)).padStart(2,'0')}:00`,x+1,ty+(t===range.end?-1:3.2))}
 }
 for(let day=1;day<=7;day++)for(const {activity,block,lane,lanes} of layoutDay(items,day)){
  const siblings=activity.blocks.filter(b=>b.day===day),prefs=settings[`${activity.id}-${siblings.indexOf(block)}`]||{};
  const dx=x+timeWidth+(day-1)*dayWidth+lane*dayWidth/lanes+.4,dy=y+(minutes(block.start)-range.start)*scale+.3;
  const w=dayWidth/lanes-.8,h=Math.max((minutes(block.end)-minutes(block.start))*scale-.6,2),color=prefs.color||colorFor(activity);
  const isConflict=clashes.some(c=>c.day===day&&(c.a.id===activity.id||c.b.id===activity.id)&&c.start<block.end&&c.end>block.start);
  doc.setFillColor(color);doc.setDrawColor(isConflict?'#aa2337':'#8795a7');doc.setLineWidth(isConflict?.4:.15);doc.rect(dx,dy,w,h,'FD');
  const hex=color.replace('#',''),rgb=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)),luminance=.299*rgb[0]+.587*rgb[1]+.114*rgb[2];doc.setTextColor(luminance<135?255:20);
  const info=[activity.courseName,...((prefs.showNrc??true)?[`NRC ${activity.nrc}`]:[]),...((prefs.showTime??true)?[`${block.start}-${block.end}`]:[]),...(prefs.showRoom?[block.room||activity.room||'Sala por definir']:[]),...(prefs.showProfessor?activity.professors:[]),...(prefs.showModality?[activity.modality]:[])];
  let font=10,lines:string[]=[];
  for(;font>=7;font-=.5){doc.setFontSize(font);lines=info.flatMap(t=>doc.splitTextToSize(t,w-2));if(lines.length*font*.3528*1.05<=h-2)break}
  if(font<7){doc.setFontSize(8);doc.text(`NRC ${activity.nrc}`,dx+1,dy+Math.min(h-0.5,3));}
  else doc.text(lines,dx+1,dy+font*.3528,{lineHeightFactor:1.05});
 }
 doc.setTextColor(40,52,68);doc.setFont('helvetica','normal');doc.setFontSize(7.5);
 items.forEach((a,i)=>{const legend=`NRC ${a.nrc} · ${a.courseName}${!a.blocks.length?' · Sin horario definido':''}`;const lx=x+(i%2)*142,ly=y+height+5+Math.floor(i/2)*4.5;doc.text(doc.splitTextToSize(legend,139),lx,ly)});
 if(!items.length){doc.setFontSize(13);doc.text('Sin asignaturas seleccionadas',x+timeWidth+4,y+10)}
 const safeName=name.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'').trim()||'ICINF';
 return {blob:doc.output('blob'),filename:`Horario ${safeName} ${semester}.pdf`};
}
