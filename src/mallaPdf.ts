import {jsPDF} from 'jspdf';
import {prerequisitesMet} from './mallaRequirements';
type PdfCourse={code:string;name:string;semester:number;credits:number;area:string};
function rgb(hex:string):[number,number,number]{return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)) as [number,number,number]}
export function exportMallaPdf(courses:PdfCourse[],numbers:Map<string,number>,requirements:Record<string,string[][]>,colors:Record<string,string>,approved:string[],grades:Record<string,string>,name:string){
 const doc=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});
 const total=courses.reduce((s,c)=>s+c.credits,0),earned=courses.filter(c=>approved.includes(c.code)).reduce((s,c)=>s+c.credits,0);
 const graded=courses.filter(c=>Number(grades[c.code])>=4&&Number(grades[c.code])<=7);
 const average=graded.length?(graded.reduce((s,c)=>s+Number(grades[c.code])*c.credits,0)/graded.reduce((s,c)=>s+c.credits,0)).toFixed(4):'Sin notas';
 doc.setProperties({title:`Avance ${name}`,subject:'Malla curricular y avance personal'});
 doc.setTextColor(32,45,66);doc.setFont('helvetica','bold');doc.setFontSize(14);
 doc.text(`Avance ${name}`,8,10);doc.setFontSize(8);doc.text('Ingeniería en Computación e Informática · UNAB',8,14);
 doc.setFont('helvetica','normal');doc.setFontSize(9);
 doc.text(`${earned} / ${total} créditos  |  ${approved.length} / ${courses.length} asignaturas aprobadas  |  Promedio ponderado: ${average}`,8,19);
 doc.setFillColor(219,229,222);doc.rect(8,23,281,3,'F');doc.setFillColor(0,142,124);doc.rect(8,23,281*earned/total,3,'F');
 doc.setFontSize(7);doc.text('Tachado: aprobada · Atenuado: prerrequisitos pendientes · Círculos: números de prerrequisitos',8,31);
 const gap=1.5,col=(281-7*gap)/8;
 for(let sem=1;sem<=8;sem++){
  const x=8+(sem-1)*(col+gap);
  if(sem%2===1){doc.setFillColor(48,52,61);doc.rect(x,35,col*2+gap,6,'F');doc.setTextColor(255);doc.setFont('helvetica','bold');doc.setFontSize(9);doc.text(`Año ${Math.ceil(sem/2)}`,x+col+gap/2,39.2,{align:'center'})}
  doc.setFillColor(75,83,96);doc.rect(x,42,col,5,'F');doc.setTextColor(255);doc.setFontSize(8);doc.text(`Semestre ${sem}`,x+col/2,45.5,{align:'center'});
  courses.filter(c=>c.semester===sem).forEach((c,index)=>{
   const y=49+index*25,passed=approved.includes(c.code),blocked=!passed&&!prerequisitesMet(requirements[c.code]||[],approved);
   const fill=rgb(colors[c.area]).map(v=>Math.round(v+(255-v)*(blocked?.77:.3))) as [number,number,number];
   doc.setFillColor(...fill);doc.setDrawColor(160,170,184);doc.setLineWidth(.15);doc.rect(x,y,col,24,'FD');
   doc.setTextColor(blocked?105:32,blocked?112:45,blocked?123:66);doc.setFontSize(6.5);doc.setFont('helvetica','bold');doc.text(`${numbers.get(c.code)} · ${c.code}`,x+1.5,y+3.2);
   doc.setFontSize(7);const lines=doc.splitTextToSize(c.name,col-3);doc.text(lines,x+1.5,y+7,{lineHeightFactor:1.05});
   let offset=x+2.8;
   (requirements[c.code]||[]).flat().forEach(code=>{
    const req=courses.find(course=>course.code===code)!;
    doc.setFillColor(...rgb(colors[req.area]));doc.setDrawColor(140);doc.circle(offset,y+18.2,1.6,'FD');doc.setTextColor(32,45,66);doc.setFontSize(5.7);doc.text(String(numbers.get(code)),offset,y+18.8,{align:'center'});offset+=4;
   });
   doc.setFont('helvetica','normal');doc.setFontSize(6);doc.setTextColor(50,65,85);doc.text(`${c.credits} SCT${grades[c.code]?` · Nota ${Number(grades[c.code]).toFixed(1).replace('.',',')}`:''}`,x+1.5,y+22);
   if(passed){doc.setDrawColor(165,31,50);doc.setLineWidth(.8);doc.line(x+1,y+16,x+col-1,y+5)}
  });
 }
 doc.setFontSize(7);doc.setTextColor(85);doc.text('Comunidad ICINF · Avance guardado en este dispositivo',8,205);
 const safeName=name.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'').trim()||'ICINF';
 return {blob:doc.output('blob'),filename:`Avance ${safeName}.pdf`};
}
