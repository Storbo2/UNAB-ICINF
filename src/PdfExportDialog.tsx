import {useEffect,useRef,useState} from 'react';
import Modal from './Modal';
import PdfPreview from './PdfPreview';
export type PdfDocument={blob:Blob;filename:string};

export default function PdfExportDialog({title,onClose,build}:{title:string;onClose:()=>void;build:(name:string)=>Promise<PdfDocument>}){
 const [name,setName]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[document,setDocument]=useState<PdfDocument|null>(null),[url,setUrl]=useState('');
 const active=useRef(true);
 useEffect(()=>{active.current=true;return()=>{active.current=false}},[]);
 useEffect(()=>{if(!document)return;const next=URL.createObjectURL(document.blob);setUrl(next);return()=>URL.revokeObjectURL(next)},[document]);
 return <Modal title={title} onClose={onClose} compact={!document} wide={!!document}>
 <h2>{document?'Previsualización del PDF':title}</h2>
 {!document?<form onSubmit={async e=>{e.preventDefault();if(!name.trim())return;setBusy(true);setError('');try{const result=await build(name.trim());if(active.current)setDocument(result)}catch{if(active.current)setError('No se pudo generar el PDF. Inténtalo nuevamente.')}finally{if(active.current)setBusy(false)}}}>
 <label className="grade-input">Nombre y apellido<input autoFocus required maxLength={70} value={name} onChange={e=>setName(e.target.value)} placeholder="Nombre Apellido"/></label>
 <button className="download-pdf" disabled={busy||!name.trim()}>{busy?'Generando…':'Previsualizar PDF'}</button>{error&&<p role="alert">{error}</p>}
 </form>:<div className="pdf-preview">
 <p>{document.filename}</p>
 <PdfPreview blob={document.blob}/>
 <div className="pdf-preview-actions"><button type="button" onClick={()=>{setDocument(null);setUrl('')}}>Editar nombre</button><a href={url} target="_blank" rel="noopener noreferrer">Abrir previsualización</a><a className="download-pdf" href={url} download={document.filename}>Descargar PDF</a></div>
 <small>La descarga incluye exactamente el documento de esta vista previa.</small>
 </div>}
 </Modal>;
}
