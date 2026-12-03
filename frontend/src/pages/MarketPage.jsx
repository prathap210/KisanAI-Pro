import React,{useState} from 'react'
import {useLanguage} from '../context/LanguageContext'
const DATA=[
  {crop:'🌾 Paddy',msp:2300,market:2450,unit:'quintal',trend:'↑',c:'rgba(95,207,128,0.15)',b:'rgba(95,207,128,0.3)'},
  {crop:'🌾 Wheat',msp:2275,market:2380,unit:'quintal',trend:'→',c:'rgba(56,189,248,0.12)',b:'rgba(56,189,248,0.25)'},
  {crop:'🌽 Maize',msp:2090,market:2200,unit:'quintal',trend:'↑',c:'rgba(245,197,66,0.15)',b:'rgba(245,197,66,0.3)'},
  {crop:'🌿 Cotton',msp:6620,market:6800,unit:'quintal',trend:'↑',c:'rgba(167,139,250,0.15)',b:'rgba(167,139,250,0.3)'},
  {crop:'🫘 Soybean',msp:4892,market:4700,unit:'quintal',trend:'↓',c:'rgba(239,68,68,0.12)',b:'rgba(239,68,68,0.25)'},
  {crop:'🥜 Groundnut',msp:6783,market:7100,unit:'quintal',trend:'↑',c:'rgba(251,113,133,0.12)',b:'rgba(251,113,133,0.25)'},
  {crop:'🫘 Chickpea',msp:5440,market:5200,unit:'quintal',trend:'↓',c:'rgba(52,211,153,0.12)',b:'rgba(52,211,153,0.25)'},
  {crop:'🌸 Mustard',msp:5950,market:6100,unit:'quintal',trend:'↑',c:'rgba(251,191,36,0.15)',b:'rgba(251,191,36,0.3)'},
  {crop:'🍅 Tomato',msp:null,market:1800,unit:'quintal',trend:'↕',c:'rgba(239,68,68,0.12)',b:'rgba(239,68,68,0.25)'},
  {crop:'🧅 Onion',msp:null,market:2200,unit:'quintal',trend:'↕',c:'rgba(245,197,66,0.12)',b:'rgba(245,197,66,0.25)'},
  {crop:'🥔 Potato',msp:null,market:1200,unit:'quintal',trend:'↓',c:'rgba(167,139,250,0.12)',b:'rgba(167,139,250,0.25)'},
  {crop:'🎋 Sugarcane',msp:null,market:3400,unit:'quintal',trend:'→',c:'rgba(95,207,128,0.12)',b:'rgba(95,207,128,0.25)'},
]
const LINKS=[{name:'Agmarknet',url:'https://agmarknet.gov.in',icon:'🏛️'},{name:'eNAM',url:'https://www.enam.gov.in',icon:'🛒'},{name:'MCX',url:'https://www.mcxindia.com',icon:'📈'},{name:'Kisan Suvidha',url:'#',icon:'📱'}]

export default function MarketPage(){
  const{t}=useLanguage()
  const[search,setSearch]=useState('')
  const[filter,setFilter]=useState('all')
  const filtered=DATA.filter(d=>d.crop.toLowerCase().includes(search.toLowerCase())&&(filter==='all'||(filter==='above'&&d.market>=(d.msp||0))||(filter==='below'&&d.market<(d.msp||99999))))
  return(
    <div className="page">
      <div className="ph au">
        <div className="pi" style={{background:'rgba(245,197,66,0.18)',border:'1.5px solid rgba(245,197,66,0.35)'}}>💰</div>
        <h1 className="t-hero" style={{fontSize:'2.2rem',marginBottom:'.5rem'}}>{t('market.title')}</h1>
        <p className="t-body t-muted">{t('market.subtitle')}</p>
      </div>
      <div style={{display:'flex',gap:'.75rem',marginBottom:'1.25rem',flexWrap:'wrap'}} className="au d1">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t('market.searchPH')} className="inp" style={{flex:1,minWidth:200}}/>
        <div className="tabs" style={{flexShrink:0}}>
          {[{id:'all',lk:'market.all'},{id:'above',lk:'market.above'},{id:'below',lk:'market.below'}].map(f=>(
            <button key={f.id} className={`tab ${filter===f.id?'active':''}`} onClick={()=>setFilter(f.id)}>{t(f.lk)}</button>
          ))}
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(230px,1fr))',gap:'.75rem',marginBottom:'2rem'}}>
        {filtered.map((d,i)=>(
          <div key={d.crop} className={`au d${i%4+1}`} style={{padding:'1.1rem 1.2rem',borderRadius:'1.1rem',background:d.c,border:`1px solid ${d.b}`,backdropFilter:'blur(12px)'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'.75rem'}}>
              <div className="t-h3" style={{fontSize:'.95rem'}}>{d.crop}</div>
              <span style={{fontSize:'1.2rem',fontWeight:800,color:d.trend==='↑'?'var(--c-lime)':d.trend==='↓'?'var(--c-red)':'var(--c-gold)'}}>{d.trend}</span>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'.5rem'}}>
              <div><div className="t-lbl t-muted" style={{fontSize:'.68rem'}}>{t('market.mspLbl')}</div><div style={{fontFamily:'var(--font-h)',fontWeight:700,fontSize:'1rem',color:d.msp?'var(--c-pale)':'rgba(255,255,255,0.3)'}}>{d.msp?`₹${d.msp.toLocaleString()}`:t('market.noMsp')}</div></div>
              <div><div className="t-lbl t-muted" style={{fontSize:'.68rem'}}>{t('market.mktLbl')}</div><div style={{fontFamily:'var(--font-h)',fontWeight:700,fontSize:'1rem',color:d.msp&&d.market>=d.msp?'var(--c-lime)':d.msp?'var(--c-red)':'var(--c-gold)'}}>₹{d.market.toLocaleString()}</div></div>
            </div>
            <div className="t-lbl t-muted" style={{fontSize:'.67rem',marginTop:'.5rem'}}>{t('market.per')} {d.unit}</div>
          </div>
        ))}
      </div>
      <h2 className="t-h2 au" style={{fontSize:'1.25rem',marginBottom:'1rem'}}>{t('market.tipsTitle')}</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:'.75rem',marginBottom:'2rem'}}>
        {[{ik:'⏰',tk:'market.t1t',dk:'market.t1'},{ik:'📦',tk:'market.t2t',dk:'market.t2'},{ik:'🛒',tk:'market.t3t',dk:'market.t3'},{ik:'👥',tk:'market.t4t',dk:'market.t4'}].map((tip,i)=>(
          <div key={tip.tk} className={`glass au d${i+1}`} style={{padding:'1.1rem 1.2rem'}}>
            <div style={{fontSize:'1.75rem',marginBottom:'.5rem'}}>{tip.ik}</div>
            <div className="t-h3" style={{fontSize:'.95rem',marginBottom:'.4rem'}}>{t(tip.tk)}</div>
            <p className="t-body t-muted" style={{fontSize:'.82rem',lineHeight:1.55}}>{t(tip.dk)}</p>
          </div>
        ))}
      </div>
      <div className="glass-gold au" style={{padding:'1.25rem 1.5rem'}}>
        <h3 className="t-h3" style={{color:'var(--c-gold)',marginBottom:'.75rem',fontSize:'.95rem'}}>{t('market.linksTitle')}</h3>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'.5rem'}}>
          {LINKS.map(l=><a key={l.name} href={l.url} target="_blank" rel="noreferrer" style={{display:'flex',alignItems:'center',gap:'.5rem',padding:'.65rem .9rem',borderRadius:'.85rem',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.1)',color:'rgba(255,255,255,0.8)',fontFamily:'var(--font-h)',fontWeight:600,fontSize:'.82rem',textDecoration:'none'}}><span>{l.icon}</span><span>{l.name}</span></a>)}
        </div>
      </div>
    </div>
  )
}
