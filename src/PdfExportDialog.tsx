import {useEffect,useRef,useState} from 'react';
import Modal from './Modal';
import PdfPreview from './PdfPreview';
export type PdfDocument={blob:Blob;filename:string};

export default function PdfExportDialog({title,onClose,build,buildImage}:{title:string;onClose:()=>void;build:(name:string)=>Promise<PdfDocument>;buildImage?:(name:string)=>Promise<PdfDocument>}){
 const [name,setName]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[document,setDocument]=useState<PdfDocument|null>(null),[url,setUrl]=useState(''),[imageBusy,setImageBusy]=useState(false);
 const active=useRef(true);
 useEffect(()=>{active.current=true;return()=>{active.current=false}},[]);
 useEffect(()=>{if(!document)return;const next=URL.createObjectURL(document.blob);setUrl(next);return()=>URL.revokeObjectURL(next)},[document]);
 return <Modal title={title} onClose={onClose} compact={!document} wide={!!document}>
 <h2>{document?'Previsualización de exportación':title}</h2>
 {!document?<form onSubmit={async e=>{e.preventDefault();if(!name.trim())return;setBusy(true);setError('');try{const result=await build(name.trim());if(active.current)setDocument(result)}catch{if(active.current)setError('No se pudo generar el PDF. Inténtalo nuevamente.')}finally{if(active.current)setBusy(false)}}}>
 <label className="grade-input">Nombre y apellido<input autoFocus required maxLength={70} value={name} onChange={e=>setName(e.target.value)} placeholder="Nombre Apellido"/></label>
 <button className="download-pdf" disabled={busy||!name.trim()}>{busy?'Generando…':'Previsualizar PDF'}</button>{error&&<p role="alert">{error}</p>}
 </form>:<div className="pdf-preview">
 <p>{document.filename}</p>
 <PdfPreview blob={document.blob}/>
 <div className="pdf-preview-actions">{buildImage&&<button type="button" disabled={imageBusy} onClick={async()=>{setImageBusy(true);try{const image=await buildImage(name.trim()),imageUrl=URL.createObjectURL(image.blob),link=globalThis.document.createElement('a');link.href=imageUrl;link.download=image.filename;link.click();URL.revokeObjectURL(imageUrl)}finally{setImageBusy(false)}}}>{imageBusy?'Generando…':'Descargar Imagen'}</button>}<a className="download-pdf" href={url} download={document.filename}>Descargar PDF</a><button type="button" onClick={onClose}>Cancelar</button></div>
 <small>La descarga incluye exactamente el documento de esta vista previa.</small>
 </div>}
 </Modal>;
}
