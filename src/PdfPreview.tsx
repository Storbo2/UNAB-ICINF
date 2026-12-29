import {useEffect,useRef,useState} from 'react';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

export default function PdfPreview({blob}:{blob:Blob}){
 const containerRef=useRef<HTMLDivElement>(null),canvasRef=useRef<HTMLCanvasElement>(null);
 const [width,setWidth]=useState(0),[status,setStatus]=useState<'loading'|'ready'|'error'>('loading');
 useEffect(()=>{const container=containerRef.current!;const measure=()=>setWidth(Math.floor(container.clientWidth));const observer=new ResizeObserver(measure);observer.observe(container);measure();return()=>observer.disconnect()},[]);
 useEffect(()=>{
  if(!width)return;
  let cancelled=false;let destroy:(()=>void)|undefined;
  setStatus('loading');
  void (async()=>{
   const pdfjs=await import('pdfjs-dist');if(cancelled)return;
   pdfjs.GlobalWorkerOptions.workerSrc=workerUrl;
   const data=new Uint8Array(await blob.arrayBuffer());if(cancelled)return;
   const task=pdfjs.getDocument({data,useSystemFonts:true});
   destroy=()=>{void task.destroy()};
   const pdf=await task.promise;if(cancelled)return;
   const page=await pdf.getPage(1);if(cancelled)return;
   const canvas=canvasRef.current!,base=page.getViewport({scale:1}),ratio=Math.min(window.devicePixelRatio||1,2),viewport=page.getViewport({scale:width/base.width*ratio});
   canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
   await page.render({canvas,viewport}).promise;if(!cancelled)setStatus('ready');
  })().catch(()=>{if(!cancelled)setStatus('error')});
  return()=>{cancelled=true;destroy?.()};
 },[blob,width]);
 return <div className="pdf-canvas-preview" ref={containerRef} aria-busy={status==='loading'}>
 {status==='loading'&&<p role="status">Preparando previsualización…</p>}
 {status==='error'&&<p role="alert">No se pudo mostrar la página. Puedes abrir la previsualización en otra pestaña.</p>}
 <canvas ref={canvasRef} role="img" aria-label="Previsualización de la primera página del PDF" style={{visibility:status==='ready'?'visible':'hidden'}}/>
 </div>;
}
