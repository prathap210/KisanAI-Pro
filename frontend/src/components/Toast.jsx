import React,{useState,useEffect} from 'react'
const L=[]
export function showToast(msg,type='info',dur=4000){const id=Date.now();L.forEach(f=>f({id,msg,type,dur}))}
export default function Toast(){
  const[toasts,set]=useState([])
  useEffect(()=>{
    const h=t=>{set(p=>[...p,t]);setTimeout(()=>set(p=>p.filter(x=>x.id!==t.id)),t.dur)}
    L.push(h);return()=>{const i=L.indexOf(h);if(i>-1)L.splice(i,1)}
  },[])
  if(!toasts.length)return null
  const cfg={
    success:{icon:'✓', bg:'rgba(34,197,94,0.1)',   b:'rgba(34,197,94,0.25)',   c:'#86efac'},
    error:  {icon:'✕', bg:'rgba(239,68,68,0.1)',   b:'rgba(239,68,68,0.25)',   c:'#fca5a5'},
    warning:{icon:'!', bg:'rgba(234,179,8,0.1)',   b:'rgba(234,179,8,0.25)',   c:'#fde047'},
    info:   {icon:'i', bg:'rgba(56,189,248,0.08)', b:'rgba(56,189,248,0.2)',   c:'#7dd3fc'},
  }
  return(
    <div style={{position:'fixed',bottom:'5.5rem',right:'1.25rem',zIndex:9999,display:'flex',flexDirection:'column',gap:'.5rem',maxWidth:320}}>
      {toasts.map(t=>{const c=cfg[t.type]||cfg.info;return(
        <div key={t.id} className="au" style={{display:'flex',alignItems:'center',gap:'10px',padding:'12px 16px',borderRadius:'10px',background:c.bg,backdropFilter:'blur(16px)',border:`1px solid ${c.b}`}}>
          <span style={{width:20,height:20,borderRadius:'50%',background:c.b,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.7rem',fontWeight:700,color:c.c,flexShrink:0}}>{c.icon}</span>
          <p style={{fontFamily:'var(--font)',fontWeight:500,fontSize:'0.875rem',color:'var(--text)',lineHeight:1.4}}>{t.msg}</p>
        </div>
      )})}
    </div>
  )
}
