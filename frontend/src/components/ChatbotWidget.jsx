import React,{useState,useRef,useEffect} from 'react'
import axios from 'axios'
import {useLanguage} from '../context/LanguageContext'
import {IcChat,IcX,IcSend} from './Icons'
import {ButtonSpinner} from './LoadingSpinner'
const API=import.meta.env.VITE_API_URL||'http://localhost:5000'

export default function ChatbotWidget(){
  const{t}=useLanguage()
  const[open,setOpen]=useState(false)
  const[msgs,setMsgs]=useState([])
  const[input,setInput]=useState('')
  const[busy,setBusy]=useState(false)
  const endRef=useRef(null),inpRef=useRef(null)

  useEffect(()=>{ setMsgs([{role:'bot',text:t('chatbot.welcome'),id:0}]) },[t])
  useEffect(()=>{ endRef.current?.scrollIntoView({behavior:'smooth'}) },[msgs])
  useEffect(()=>{ if(open) setTimeout(()=>inpRef.current?.focus(),150) },[open])

  const send=async(txt)=>{
    const text=(txt||input).trim()
    if(!text||busy)return
    setMsgs(p=>[...p,{role:'user',text,id:Date.now()}])
    setInput('');setBusy(true)
    try{
      const r=await axios.post(`${API}/api/chatbot`,{message:text})
      setMsgs(p=>[...p,{role:'bot',text:r.data.response,id:Date.now()+1}])
    }catch{
      setMsgs(p=>[...p,{role:'bot',text:t('chatbot.error'),id:Date.now()+1}])
    }finally{setBusy(false)}
  }

  const sugg=t('chatbot.suggestions')||[]
  return(
    <>
      <button className="chat-fab" onClick={()=>setOpen(!open)} aria-label="Chat">
        {open?<IcX size={20}/>:<IcChat size={20}/>}
      </button>

      {open&&(
        <div className="asi" style={{position:'fixed',bottom:'5.5rem',right:'1.25rem',zIndex:99,
          width:380,maxWidth:'calc(100vw - 1.5rem)',height:530,
          display:'flex',flexDirection:'column',overflow:'hidden',
          background:'var(--bg2)',border:'1px solid var(--border2)',
          borderRadius:'16px',boxShadow:'var(--shadow-lg)'}}>

          {/* Header */}
          <div style={{padding:'14px 18px',display:'flex',alignItems:'center',gap:'12px',
            borderBottom:'1px solid var(--border)',background:'rgba(34,197,94,0.06)',flexShrink:0}}>
            <div style={{width:36,height:36,borderRadius:'10px',background:'rgba(34,197,94,0.12)',
              border:'1px solid rgba(34,197,94,0.2)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/></svg>
            </div>
            <div style={{flex:1}}>
              <p style={{fontWeight:700,fontSize:'0.9375rem',color:'var(--text)',letterSpacing:'-0.01em'}}>{t('chatbot.title')}</p>
              <div style={{display:'flex',alignItems:'center',gap:'6px',marginTop:'2px'}}>
                <span className="dot dot-green" style={{animation:'pulse 2s infinite'}}/>
                <span style={{fontSize:'0.75rem',color:'var(--text3)'}}>{t('chatbot.online')}</span>
              </div>
            </div>
            <button onClick={()=>setOpen(false)} className="btn btn-ghost btn-icon-sm" style={{flexShrink:0}}>
              <IcX size={14}/>
            </button>
          </div>

          {/* Messages */}
          <div style={{flex:1,overflowY:'auto',padding:'14px',display:'flex',flexDirection:'column',gap:'10px'}}>
            {msgs.map(m=>(
              <div key={m.id} style={{display:'flex',justifyContent:m.role==='user'?'flex-end':'flex-start',gap:'8px',alignItems:'flex-end'}}>
                {m.role==='bot'&&(
                  <div style={{width:26,height:26,borderRadius:'8px',background:'rgba(34,197,94,0.1)',
                    display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/></svg>
                  </div>
                )}
                <div style={m.role==='user'
                  ?{maxWidth:'78%',padding:'9px 13px',borderRadius:'12px 12px 3px 12px',
                    background:'var(--green)',color:'#052e10',fontFamily:'var(--font)',
                    fontSize:'0.875rem',lineHeight:1.55,whiteSpace:'pre-wrap',fontWeight:500}
                  :{maxWidth:'82%',padding:'9px 13px',borderRadius:'12px 12px 12px 3px',
                    background:'var(--surface2)',border:'1px solid var(--border)',
                    color:'var(--text)',fontFamily:'var(--font)',
                    fontSize:'0.875rem',lineHeight:1.55,whiteSpace:'pre-wrap'}
                }>{m.text}</div>
              </div>
            ))}
            {busy&&(
              <div style={{display:'flex',gap:'8px',alignItems:'flex-end'}}>
                <div style={{width:26,height:26,borderRadius:'8px',background:'rgba(34,197,94,0.1)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/></svg>
                </div>
                <div style={{padding:'9px 13px',borderRadius:'12px',background:'var(--surface2)',border:'1px solid var(--border)',display:'flex',gap:'4px',alignItems:'center'}}>
                  {[0,1,2].map(i=><span key={i} style={{width:5,height:5,borderRadius:'50%',background:'var(--text3)',display:'inline-block',animation:`pulse 1.2s ${i*0.2}s infinite`}}/>)}
                </div>
              </div>
            )}
            <div ref={endRef}/>
          </div>

          {/* Suggestions */}
          <div style={{padding:'8px 12px',display:'flex',gap:'6px',overflowX:'auto',flexShrink:0,borderTop:'1px solid var(--border)',scrollbarWidth:'none'}}>
            {sugg.map((s,i)=>(
              <button key={i} onClick={()=>send(s)} className="btn btn-ghost btn-sm" style={{flexShrink:0,fontSize:'0.75rem',padding:'5px 10px',borderRadius:'7px',whiteSpace:'nowrap'}}>
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{padding:'10px 12px',display:'flex',gap:'8px',flexShrink:0,borderTop:'1px solid var(--border)'}}>
            <input ref={inpRef} value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&!e.shiftKey&&(e.preventDefault(),send())}
              placeholder={t('chatbot.placeholder')} disabled={busy}
              className="input" style={{flex:1,borderRadius:'8px',padding:'9px 12px',fontSize:'0.875rem'}}/>
            <button onClick={()=>send()} disabled={busy||!input.trim()} className="btn btn-primary btn-icon" style={{flexShrink:0,borderRadius:'8px'}}>
              {busy?<ButtonSpinner/>:<IcSend size={15}/>}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
