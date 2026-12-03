import React from 'react'
import {Link} from 'react-router-dom'
import {useLanguage} from '../context/LanguageContext'
import {IcLeaf,IcMicroscope,IcBarChart,IcCloud,IcDollar,IcGov,IcTool,IcChat,IcArrow,IcHistory} from '../components/Icons'

const FEATURES=[
  {Icon:IcLeaf,      tk:'home.cropT', dk:'home.cropD', path:'/crop-recommendation', accent:'var(--green)', tag:'AI Model'},
  {Icon:IcMicroscope,tk:'home.disT',  dk:'home.disD',  path:'/disease-detection',  accent:'#f87171',      tag:'CNN Vision'},
  {Icon:IcBarChart,  tk:'home.yldT',  dk:'home.yldD',  path:'/yield-profit',       accent:'var(--gold)',   tag:'Calculator'},
  {Icon:IcCloud,     tk:'home.wthT',  dk:'home.wthD',  path:'/weather',            accent:'var(--sky)',    tag:'Live'},
  {Icon:IcDollar,    tk:'home.mktT',  dk:'home.mktD',  path:'/market',             accent:'#fb923c',       tag:'Mandi'},
  {Icon:IcGov,       tk:'home.schT',  dk:'home.schD',  path:'/schemes',            accent:'#a78bfa',       tag:'Schemes'},
  {Icon:IcTool,      tk:'home.tolT',  dk:'home.tolD',  path:'/farm-tools',         accent:'#f472b6',       tag:'Tools'},
  {Icon:IcHistory,   tk:'home.histT', dk:'home.histD', path:'/history',            accent:'#34d399',       tag:'Records'},
  {Icon:IcChat,      tk:'home.cbtT',  dk:'home.cbtD',  path:null,                  accent:'#38bdf8',       tag:'AI Chat'},
]
const STATS=[
  {v:'22+',  lk:'home.stat1', sub:'crop types'},
  {v:'27',   lk:'home.stat2', sub:'diseases'},
  {v:'3',    lk:'home.stat3', sub:'languages'},
  {v:'95%',  lk:'home.stat4', sub:'accuracy'},
]

export default function HomePage(){
  const{t}=useLanguage()
  return(
    <div style={{position:'relative',zIndex:1}}>
      {/* Hero */}
      <section style={{maxWidth:1180,margin:'0 auto',padding:'5.5rem 1.25rem 3rem',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'3rem',alignItems:'center'}}>
        <div className="au">
          <div style={{display:'inline-flex',alignItems:'center',gap:'8px',padding:'5px 12px',borderRadius:'8px',background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.18)',marginBottom:'1.5rem'}}>
            <span className="dot dot-green" style={{animation:'pulse 2s infinite'}}/>
            <span style={{fontSize:'0.8125rem',fontWeight:600,color:'var(--green-pale)'}}>AI-Powered Smart Farming</span>
          </div>
          <h1 style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'clamp(2.2rem,4.5vw,3.5rem)',lineHeight:1.1,letterSpacing:'-0.04em',marginBottom:'1.25rem',color:'var(--text)'}}>
            {t('home.title')}
          </h1>
          <p style={{color:'var(--text2)',fontSize:'1.0625rem',lineHeight:1.7,maxWidth:480,marginBottom:'2rem'}}>
            {t('home.subtitle')}
          </p>
          <div style={{display:'flex',gap:'12px',flexWrap:'wrap'}}>
            <Link to="/crop-recommendation" className="btn btn-primary btn-lg" style={{textDecoration:'none'}}>
              {t('home.start')} <IcArrow size={16}/>
            </Link>
            <Link to="/disease-detection" className="btn btn-secondary btn-lg" style={{textDecoration:'none'}}>
              {t('home.detect')}
            </Link>
          </div>
        </div>

        {/* Stats grid */}
        <div className="au d2" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}}>
          {STATS.map((s,i)=>(
            <div key={s.lk} className={`card d${i+1}`} style={{padding:'1.5rem',borderRadius:'14px'}}>
              <p style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'2.4rem',color:'var(--green)',letterSpacing:'-0.04em',lineHeight:1}}>{s.v}</p>
              <p style={{fontSize:'0.875rem',fontWeight:600,color:'var(--text)',marginTop:'4px'}}>{t(s.lk)}</p>
              <p style={{fontSize:'0.75rem',color:'var(--text3)',marginTop:'2px'}}>{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div style={{maxWidth:1180,margin:'0 auto',padding:'0 1.25rem'}}><div className="divider"/></div>

      {/* Features */}
      <section style={{maxWidth:1180,margin:'0 auto',padding:'3rem 1.25rem'}}>
        <div style={{marginBottom:'2rem'}}>
          <h2 style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'1.6rem',color:'var(--text)',letterSpacing:'-0.03em',marginBottom:'6px'}}>{t('home.featTitle')}</h2>
          <p style={{color:'var(--text3)',fontSize:'0.9375rem'}}>{t('home.featSub')}</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:'10px'}}>
          {FEATURES.map((f,i)=>{
            const card=(
              <div className={`card card-hover au d${i%4+1}`} style={{padding:'1.5rem',cursor:f.path?'pointer':'default',position:'relative',overflow:'hidden'}}>
                <div style={{position:'absolute',top:0,left:0,right:0,height:'2px',background:`linear-gradient(90deg,${f.accent}88,transparent)`}}/>
                <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:'12px'}}>
                  <div style={{width:40,height:40,borderRadius:'10px',background:`${f.accent}18`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                    <f.Icon size={18} color={f.accent}/>
                  </div>
                  <span className="tag tag-dim">{f.tag}</span>
                </div>
                <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'1rem',color:'var(--text)',letterSpacing:'-0.02em',marginBottom:'6px'}}>{t(f.tk)}</p>
                <p style={{fontSize:'0.8125rem',color:'var(--text3)',lineHeight:1.55}}>{t(f.dk)}</p>
                {f.path&&<div style={{display:'flex',alignItems:'center',gap:'4px',marginTop:'14px',fontSize:'0.8125rem',fontWeight:600,color:f.accent}}>{t('home.openF')}<IcArrow size={12} color={f.accent}/></div>}
              </div>
            )
            return f.path?<Link key={f.tk} to={f.path} style={{textDecoration:'none'}}>{card}</Link>:<div key={f.tk}>{card}</div>
          })}
        </div>
      </section>

      {/* How it works */}
      <section style={{maxWidth:1180,margin:'0 auto',padding:'0 1.25rem 4rem'}}>
        <div className="card" style={{padding:'2.5rem',borderRadius:'20px'}}>
          <h2 style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'1.5rem',color:'var(--text)',letterSpacing:'-0.03em',marginBottom:'2rem'}}>{t('home.howTitle')}</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'2rem',position:'relative'}}>
            {[
              {n:'01',tk:'home.s1t',dk:'home.s1d'},
              {n:'02',tk:'home.s2t',dk:'home.s2d'},
              {n:'03',tk:'home.s3t',dk:'home.s3d'},
            ].map((s,i)=>(
              <div key={s.n} className={`au d${i+1}`}>
                <p style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'1.75rem',color:'rgba(34,197,94,0.2)',letterSpacing:'-0.05em',marginBottom:'12px'}}>{s.n}</p>
                <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'1rem',color:'var(--text)',marginBottom:'6px',letterSpacing:'-0.02em'}}>{t(s.tk)}</p>
                <p style={{fontSize:'0.875rem',color:'var(--text3)',lineHeight:1.6}}>{t(s.dk)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{borderTop:'1px solid var(--border)',padding:'1.5rem 1.25rem',maxWidth:1180,margin:'0 auto'}}>
        <p style={{fontSize:'0.8125rem',color:'var(--text3)'}}>{t('home.footer')}</p>
      </footer>
    </div>
  )
}
