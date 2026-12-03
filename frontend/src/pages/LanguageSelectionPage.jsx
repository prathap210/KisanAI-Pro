import React,{useState,useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import {useLanguage} from '../context/LanguageContext'
import {IcArrow,IcCheck} from '../components/Icons'
const LANGS=[
  {code:'en',label:'English',desc:'Continue in English',native:'English'},
  {code:'hi',label:'हिंदी',desc:'हिंदी में जारी रखें',native:'Hindi'},
  {code:'ta',label:'தமிழ்',desc:'தமிழில் தொடரவும்',native:'Tamil'},
]
export default function LanguageSelectionPage(){
  const{setLang,lang}=useLanguage()
  const navigate=useNavigate()
  const[sel,setSel]=useState(null)
  
  useEffect(() => {
    console.log('LanguageSelectionPage mounted, current lang:', lang)
    // If already has a language, pre-select it
    if (lang) {
      setSel(lang)
    }
  }, [lang])
  
  const handleSelect = (code) => {
    console.log('Language selected:', code)
    setSel(code)
  }
  
  const go=()=>{
    console.log('Go clicked with selection:', sel)
    if(!sel){
      console.warn('No language selected')
      return
    }
    try {
      console.log('Setting language and navigating...')
      setLang(sel)
      // Add a small delay to ensure state is updated
      setTimeout(() => {
        navigate('/')
      }, 100)
    } catch (err) {
      console.error('Navigation error:', err)
    }
  }
  
  return(
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem 1.25rem'}}>
      <div style={{width:'100%',maxWidth:440}}>
        {/* Brand */}
        <div className="au" style={{marginBottom:'3rem'}}>
          <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'2rem'}}>
            <div style={{width:44,height:44,borderRadius:'12px',background:'var(--green)',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#052e10" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
            </div>
            <div>
              <p style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'1.4rem',color:'var(--text)',letterSpacing:'-0.03em',lineHeight:1}}>KisanAI</p>
              <p style={{fontSize:'0.75rem',color:'var(--text3)',marginTop:'2px'}}>Smart Farming Platform</p>
            </div>
          </div>
          <h1 style={{fontFamily:'var(--font-serif)',fontSize:'2.4rem',color:'var(--text)',lineHeight:1.2,marginBottom:'0.75rem',fontStyle:'italic'}}>
            Choose your language
          </h1>
          <p style={{color:'var(--text2)',fontSize:'0.9375rem',lineHeight:1.6}}>
            Select the language you are most comfortable with. You can change it anytime.
          </p>
        </div>

        {/* Language options */}
        <div className="au d1" style={{display:'flex',flexDirection:'column',gap:'10px',marginBottom:'1.5rem',pointerEvents:'auto'}}>
          {LANGS.map((l,i)=>(
            <button key={l.code} 
              onClick={() => handleSelect(l.code)} 
              onTouchEnd={() => handleSelect(l.code)}
              className={`au d${i+1}`}
              style={{display:'flex',alignItems:'center',gap:'14px',padding:'16px 18px',
                borderRadius:'12px',cursor:'pointer',border:'none',textAlign:'left',width:'100%',
                transition:'all 0.15s',
                background:sel===l.code?'rgba(34,197,94,0.08)':'var(--surface)',
                outline:sel===l.code?'1.5px solid rgba(34,197,94,0.4)':'1px solid var(--border)',
                pointerEvents:'auto',
                WebkitTapHighlightColor:'transparent'}}>
              <div style={{width:44,height:44,borderRadius:'10px',display:'flex',alignItems:'center',justifyContent:'center',
                background:sel===l.code?'rgba(34,197,94,0.12)':'rgba(255,255,255,0.04)',
                flexShrink:0,transition:'all 0.15s',pointerEvents:'none'}}>
                <span style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'0.875rem',color:sel===l.code?'var(--green)':'var(--text2)'}}>{l.code.toUpperCase()}</span>
              </div>
              <div style={{flex:1,pointerEvents:'none'}}>
                <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'1rem',color:sel===l.code?'var(--text)':'var(--text)',letterSpacing:'-0.01em'}}>{l.label}</p>
                <p style={{fontSize:'0.8125rem',color:'var(--text3)',marginTop:'2px'}}>{l.desc}</p>
              </div>
              {sel===l.code&&<IcCheck size={18} color="var(--green)"/>}
            </button>
          ))}
        </div>

        <button onClick={go} 
          onTouchEnd={go}
          disabled={!sel} 
          className="btn btn-primary btn-full btn-xl au d4"
          style={{borderRadius:'12px',opacity:sel?1:0.4,pointerEvents:'auto',WebkitTapHighlightColor:'transparent'}}>
          Continue <IcArrow size={16}/>
        </button>
      </div>
    </div>
  )
}
