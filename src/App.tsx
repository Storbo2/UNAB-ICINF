import {useEffect,useMemo,useState} from 'react';
import {AlertTriangle,CalendarDays,ExternalLink,Search} from 'lucide-react';
import type {Activity,SemesterData} from './types';
import {conflicts} from './utils';
const days=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const blank:SemesterData={semester:'2027-1',updatedAt:'',source:'',activities:[]};
const colors=['#d7efe7','#e7e1fa','#ffe8c9','#dceafa','#f8dce3'];
export default function App(){
 const [data,setData]=useState(blank),[query,setQuery]=useState(''),[chosen,setChosen]=useState<string[]>(()=>JSON.parse(localStorage.getItem('horario-seleccion')||'[]'));
 useEffect(()=>{fetch(`${import.meta.env.BASE_URL}data/2027-1.json`).then(r=>r.ok?r.json():blank).then(setData).catch(()=>setData(blank))},[]);
 useEffect(()=>localStorage.setItem('horario-seleccion',JSON.stringify(chosen)),[chosen]);
 const selected=data.activities.filter(a=>chosen.includes(a.id)); const clashes=useMemo(()=>conflicts(selected),[selected]);
 const results=data.activities.filter(a=>`${a.courseName} ${a.courseCode} ${a.nrc} ${a.professors.join(' ')}`.toLowerCase().includes(query.toLowerCase()));
 const toggle=(id:string)=>setChosen(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
 return <main className="app"><header><div className="brand"><div className="mark"><CalendarDays/></div><div><small>UNAB · INGENIERÍA EN COMPUTACIÓN</small><h1>Planifica tu semestre</h1></div></div><span className="term">PRIMER SEMESTRE 2027</span></header>
 <section className="hero"><div><span className="eyebrow">TU PLANIFICADOR ACADÉMICO</span><h2>Tu semana, a tu manera.</h2><p>Busca secciones, arma tu horario y revisa posibles topes.</p></div><div className="updated">Datos académicos<br/><b>{data.updatedAt||'Validación pendiente'}</b></div></section>
 <div className="notice"><AlertTriangle size={18}/><span>Herramienta independiente. Confirma horarios, salas y vacantes mediante canales oficiales antes de inscribir.</span></div>
 <div className="layout"><aside><div className="title"><div><small>CATÁLOGO</small><h2>Asignaturas</h2></div><span className="count">{data.activities.length}</span></div><label className="search"><Search size={17}/><input aria-label="Buscar asignaturas" placeholder="Nombre, código, NRC o profesor" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 {data.activities.length===0?<div className="empty"><CalendarDays/><h3>Catálogo en preparación</h3><p>Los datos del PDF 2027-1 requieren validación antes de mostrarse. Consulta el informe de extracción y revisa el README para continuar.</p></div>:<div className="cards">{results.map((a,i)=><Course key={a.id} a={a} color={colors[i%colors.length]} active={chosen.includes(a.id)} toggle={()=>toggle(a.id)}/>)}</div>}</aside>
 <section className="planner"><div className="title"><div><small>VISTA SEMANAL</small><h2>Mi horario</h2></div><button className="clear" disabled={!chosen.length} onClick={()=>setChosen([])}>Limpiar</button></div>
 {clashes.length>0&&<div className="conflict" role="status"><AlertTriangle size={17}/><span><b>{clashes.length} tope{clashes.length===1?'':'s'}</b> detectado{clashes.length===1?'':'s'} entre actividades seleccionadas.</span></div>}
 <div className="calendar"><div className="calhead"><div>HORA</div>{days.map(d=><div key={d}>{d.slice(0,3).toUpperCase()}</div>)}</div>{Array.from({length:15},(_,i)=>8+i).map(hour=><div className="hourrow" key={hour}><div className="time">{String(hour).padStart(2,'0')}:00</div>{days.map((d,day)=><div className="slot" key={d+hour}>{selected.flatMap((a,idx)=>a.blocks.filter(b=>b.day===day+1&&Number(b.start.slice(0,2))===hour).map((b,k)=><div className="event" key={a.id+k} style={{background:colors[idx%colors.length]}}><b>{a.courseName}</b><span>NRC {a.nrc} · {b.start}–{b.end}</span><small>{a.room||'Sala por definir'}</small></div>))}</div>)}</div>)}</div>
 <div className="selected"><span>{selected.length} secciones seleccionadas</span>{selected.map(a=><button key={a.id} onClick={()=>toggle(a.id)}>{a.courseCode} · {a.nrc} ×</button>)}</div></section></div>
 <footer><span>Planificador comunitario y gratuito</span><a href="https://github.com/Storbo2/UNAB-ICINF-Horarios" target="_blank" rel="noreferrer">Código fuente <ExternalLink size={13}/></a></footer></main>
}
function Course({a,color,active,toggle}:{a:Activity;color:string;active:boolean;toggle:()=>void}){return <article className="course"><div className="coursehead"><i style={{background:color}}/><div><b>{a.courseName}</b><small>{a.courseCode} · Sección {a.section}</small></div><button className={active?'add active':'add'} aria-label={active?'Quitar sección':'Agregar sección'} onClick={toggle}>{active?'✓':'+'}</button></div><div className="meta"><span>NRC {a.nrc}</span><span>{a.activityType}</span><span>{a.modality}</span></div><p>{a.professors.join(' / ')||'Profesor por definir'}</p></article>}
