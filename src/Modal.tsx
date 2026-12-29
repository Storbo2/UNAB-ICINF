import {useEffect,useRef} from 'react';
import type {ReactNode} from 'react';

export default function Modal({title,onClose,children,compact=false,wide=false}:{title:string;onClose:()=>void;children:ReactNode;compact?:boolean;wide?:boolean}){
 const dialogRef=useRef<HTMLDialogElement>(null),closeRef=useRef(onClose);closeRef.current=onClose;
 useEffect(()=>{
  const dialog=dialogRef.current!;const focus=document.activeElement as HTMLElement|null;
  const y=window.scrollY;const previous={position:document.body.style.position,top:document.body.style.top,width:document.body.style.width,overflow:document.body.style.overflow};
  document.body.style.position='fixed';document.body.style.top=`-${y}px`;document.body.style.width='100%';document.body.style.overflow='hidden';dialog.showModal();dialog.querySelector<HTMLElement>('[autofocus]')?.focus({preventScroll:true});
  return()=>{dialog.close();Object.assign(document.body.style,previous);window.scrollTo(0,y);focus?.focus({preventScroll:true})};
 },[]);
 return <dialog ref={dialogRef} className={`course-modal${compact?' compact-modal':wide?' wide-modal':''}`} aria-label={title} onKeyDown={e=>{if(e.key!=='Tab')return;const controls=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]'));const first=controls[0],last=controls.at(-1);if(!first){e.preventDefault();return}if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}} onCancel={e=>{e.preventDefault();closeRef.current()}} onClick={e=>{if(e.target===e.currentTarget){const box=e.currentTarget.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)closeRef.current()}}}>
 <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar">×</button>{children}</dialog>;
}
