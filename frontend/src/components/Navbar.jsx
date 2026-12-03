import React,{useState,useEffect} from 'react'
import {Link,useLocation,useNavigate} from 'react-router-dom'
import {useLanguage} from '../context/LanguageContext'
import {IcHome,IcLeaf,IcMicroscope,IcCloud,IcDollar,IcGov,IcTool,IcHistory,IcGlobe,IcChevron,IcCheck} from './Icons'

const LANGS=[{code:'en',flag:'EN'},{code:'hi',flag:'HI'},{code:'ta',flag:'TA'}]
const LINKS=[
  {path:'/',    lk:'nav.home',         Icon:IcHome},
  {path:'/crop-recommendation',lk:'nav.cropRec',  Icon:IcLeaf},
  {path:'/disease-detection',  lk:'nav.diseaseDetect',Icon:IcMicroscope},
  {path:'/weather',            lk:'nav.weather',  Icon:IcCloud},
  {path:'/market',             lk:'nav.market',   Icon:IcDollar},
  {path:'/schemes',            lk:'nav.schemes',  Icon:IcGov},
  {path:'/farm-tools',         lk:'nav.farmTools',Icon:IcTool},
  {path:'/history',            lk:'nav.history',  Icon:IcHistory},
]

export default function Navbar(){
  const{t,lang,setLang}=useLanguage()
  const loc=useLocation()
  const nav = useNavigate()
  const[sc,setSc]=useState(false)
  const[mo,setMo]=useState(false)
  const[lo,setLo]=useState(false)
  useEffect(()=>{const h=()=>setSc(window.scrollY>10);window.addEventListener('scroll',h);return()=>window.removeEventListener('scroll',h)},[])
  const isA=p=>loc.pathname===p
  return(
    <nav style={{position:'fixed',top:0,left:0,right:0,zIndex:50,transition:'all 0.2s',
      background:sc?'rgba(10,31,15,0.95)':'rgba(10,31,15,0.75)',
      backdropFilter:'blur(20px)',WebkitBackdropFilter:'blur(20px)',
      borderBottom:`1px solid ${sc?'var(--border)':'transparent'}`}}>
      <div style={{maxWidth:1180,margin:'0 auto',padding:'0 1.25rem',height:60,display:'flex',alignItems:'center',gap:'8px'}}>
        {/* Logo */}
        <Link to="/" style={{display:'flex',alignItems:'center',gap:'10px',textDecoration:'none',marginRight:'8px',flexShrink:0}}>
          <div style={{width:32,height:32,borderRadius:'8px',background:'var(--green)',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#052e10" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
          </div>
          <span style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'1.1rem',color:'var(--text)',letterSpacing:'-0.03em'}}>KisanAI</span>
        </Link>

        {/* Desktop nav */}
        <div style={{display:'flex',alignItems:'center',gap:'2px',flex:1,overflowX:'auto',scrollbarWidth:'none'}} className="hidden md:flex">
          {LINKS.map(l=>(
            <Link key={l.path} to={l.path} className={`nav-link ${isA(l.path)?'active':''}`}>
              <l.Icon size={15}/><span>{t(l.lk)}</span>
            </Link>
          ))}
        </div>

        {/* Right */}
        <div style={{display:'flex',alignItems:'center',gap:'8px',marginLeft:'auto',flexShrink:0}}>
          {/* Lang */}
          <div style={{position:'relative'}}>
            <button onClick={()=>{setLo(!lo);setMo(false)}}
              style={{display:'flex',alignItems:'center',gap:'6px',padding:'6px 10px',borderRadius:'8px',background:'var(--surface)',border:'1px solid var(--border)',cursor:'pointer',fontFamily:'var(--font)',fontWeight:600,fontSize:'0.8125rem',color:'var(--text2)',transition:'all 0.15s'}}
              onMouseEnter={e=>{e.currentTarget.style.background='var(--surface2)';e.currentTarget.style.color='var(--text)'}}
              onMouseLeave={e=>{e.currentTarget.style.background='var(--surface)';e.currentTarget.style.color='var(--text2)'}}>
              <IcGlobe size={14}/>{lang?.toUpperCase()||'EN'}
              <IcChevron size={12} style={{opacity:0.5}}/>
            </button>
            {lo&&(
              <div className="ai" style={{position:'absolute',right:0,top:'calc(100% + 6px)',width:140,borderRadius:'10px',overflow:'hidden',background:'var(--bg2)',border:'1px solid var(--border2)',boxShadow:'var(--shadow)',zIndex:200}}>
                {LANGS.map(l=>(
                  <button key={l.code} onClick={()=>{console.log('Selected lang:', l.code); setLang(l.code);setLo(false)}}
                    style={{width:'100%',padding:'9px 14px',background:'none',border:'none',cursor:'pointer',fontFamily:'var(--font)',fontWeight:500,fontSize:'0.875rem',color:lang===l.code?'var(--green)':'var(--text2)',display:'flex',alignItems:'center',justifyContent:'space-between',transition:'background 0.1s'}}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--surface)'}
                    onMouseLeave={e=>e.currentTarget.style.background='none'}>
                    <span>{l.flag}</span>
                    {lang===l.code&&<IcCheck size={14} color="var(--green)"/>}
                  </button>
                ))}
                <button onClick={()=>{setLo(false); nav('/select-language')}}
                  style={{width:'100%',padding:'9px 14px',background:'none',border:'none',cursor:'pointer',fontFamily:'var(--font)',fontWeight:500,fontSize:'0.8rem',color:'var(--sky)',display:'flex',alignItems:'center',justifyContent:'center',transition:'background 0.1s',borderTop:'1px solid var(--border)',fontSize:'0.75rem'}}
                  onMouseEnter={e=>e.currentTarget.style.background='var(--surface)'}
                  onMouseLeave={e=>e.currentTarget.style.background='none'}>
                  Change Language
                </button>
              </div>
            )}
          </div>

          {/* Hamburger */}
          <button className="md:hidden" onClick={()=>{setMo(!mo);setLo(false)}}
            style={{display:'flex',flexDirection:'column',gap:'4px',padding:'8px',borderRadius:'8px',background:'var(--surface)',border:'1px solid var(--border)',cursor:'pointer'}}>
            <div style={{width:16,height:1.5,background:'var(--text2)',borderRadius:2}}/>
            <div style={{width:16,height:1.5,background:'var(--text2)',borderRadius:2}}/>
            <div style={{width:12,height:1.5,background:'var(--text2)',borderRadius:2}}/>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mo&&(
        <div className="md:hidden ai" style={{borderTop:'1px solid var(--border)',background:'rgba(10,31,15,0.98)',backdropFilter:'blur(20px)'}}>
          {LINKS.map(l=>(
            <Link key={l.path} to={l.path} onClick={()=>setMo(false)}
              style={{display:'flex',alignItems:'center',gap:'12px',padding:'12px 20px',textDecoration:'none',fontFamily:'var(--font)',fontWeight:500,fontSize:'0.9375rem',color:isA(l.path)?'var(--green)':'var(--text2)',borderBottom:'1px solid var(--border)',background:isA(l.path)?'rgba(34,197,94,0.05)':'none',transition:'all 0.1s'}}>
              <l.Icon size={16}/><span>{t(l.lk)}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
