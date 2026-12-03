import React,{useState} from 'react'
import {useLanguage} from '../context/LanguageContext'
const SCHEMES=[
  {icon:'💰',name:'PM-KISAN',full:'Pradhan Mantri Kisan Samman Nidhi',benefit:'₹6,000/year in 3 installments directly to bank account',who:'All landholding farmers',apply:'pmkisan.gov.in',cat:'income'},
  {icon:'🌾',name:'PMFBY',full:'Pradhan Mantri Fasal Bima Yojana',benefit:'Crop insurance covering drought, flood, disease and pest damage',who:'Farmers with Kisan Credit Card',apply:'pmfby.gov.in',cat:'insurance'},
  {icon:'💧',name:'PMKSY',full:'Pradhan Mantri Krishi Sinchayee Yojana',benefit:'50–90% subsidy on drip/sprinkler irrigation systems',who:'Small & marginal farmers',apply:'pmksy.gov.in',cat:'irrigation'},
  {icon:'💳',name:'KCC',full:'Kisan Credit Card',benefit:'Farm loan at 4% effective interest. Up to ₹3 lakh',who:'All farmers',apply:'Any nationalized bank',cat:'credit'},
  {icon:'🧪',name:'Soil Health Card',full:'Soil Health Card Scheme',benefit:'Free soil testing & personalized fertilizer recommendations',who:'All farmers',apply:'soilhealth.dac.gov.in',cat:'soil'},
  {icon:'🏡',name:'PMFME',full:'PM Formalization of Micro Food Enterprises',benefit:'₹10 lakh credit-linked subsidy for food processing unit',who:'Individual farmers & SHGs',apply:'pmfme.mofpi.gov.in',cat:'income'},
  {icon:'🐄',name:'AHIDF',full:'Animal Husbandry Infrastructure Development Fund',benefit:'3% interest subvention on loans for dairy & animal husbandry',who:'Farmers, FPOs, MSME',apply:'dahd.nic.in',cat:'livestock'},
  {icon:'🌱',name:'PKVY',full:'Paramparagat Krishi Vikas Yojana',benefit:'₹50,000/ha over 3 years for organic farming + certification',who:'Farmer groups (50 acres)',apply:'pgsindia.net',cat:'organic'},
]
const HELPLINES=[
  {name:'Kisan Call Centre',num:'1800-180-1551',icon:'☎️'},
  {name:'PM-KISAN',num:'155261',icon:'💰'},
  {name:'PMFBY Insurance',num:'1800-200-7710',icon:'🌾'},
  {name:'Soil Health Card',num:'1800-180-1551',icon:'🧪'},
  {name:'Pashu Helpline',num:'1962',icon:'🐄'},
  {name:'Weather (IMD)',num:'1800-180-1717',icon:'🌦️'},
]
const SC_COLORS={income:'rgba(95,207,128,0.18)',insurance:'rgba(56,189,248,0.15)',irrigation:'rgba(56,189,248,0.12)',credit:'rgba(245,197,66,0.15)',soil:'rgba(167,139,250,0.15)',organic:'rgba(95,207,128,0.12)',livestock:'rgba(251,113,133,0.15)'}
const SC_BORDERS={income:'rgba(95,207,128,0.3)',insurance:'rgba(56,189,248,0.3)',irrigation:'rgba(56,189,248,0.25)',credit:'rgba(245,197,66,0.3)',soil:'rgba(167,139,250,0.3)',organic:'rgba(95,207,128,0.2)',livestock:'rgba(251,113,133,0.3)'}
const CATS=['all','income','insurance','irrigation','credit','soil','organic','livestock']

export default function SchemesPage(){
  const{t}=useLanguage()
  const[cat,setCat]=useState('all')
  const[search,setSearch]=useState('')
  const filtered=SCHEMES.filter(s=>(cat==='all'||s.cat===cat)&&(s.name.toLowerCase().includes(search.toLowerCase())||s.full.toLowerCase().includes(search.toLowerCase())))
  return(
    <div className="page">
      <div className="ph au">
        <div className="pi" style={{background:'rgba(167,139,250,0.18)',border:'1.5px solid rgba(167,139,250,0.35)'}}>🏛️</div>
        <h1 className="t-hero" style={{fontSize:'2.2rem',marginBottom:'.5rem'}}>{t('schemes.title')}</h1>
        <p className="t-body t-muted">{t('schemes.subtitle')}</p>
      </div>
      <div style={{display:'flex',gap:'.75rem',marginBottom:'1.25rem',flexWrap:'wrap'}} className="au d1">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t('schemes.searchPH')} className="inp" style={{flex:1,minWidth:200}}/>
        <div style={{display:'flex',gap:'.4rem',flexWrap:'wrap'}}>
          {CATS.map(c=>(
            <button key={c} onClick={()=>setCat(c)} style={{padding:'.5rem .9rem',borderRadius:50,border:'none',cursor:'pointer',fontFamily:'var(--font-h)',fontWeight:600,fontSize:'.8rem',transition:'all .2s',background:cat===c?'rgba(95,207,128,0.25)':'rgba(255,255,255,0.08)',color:cat===c?'var(--c-lime)':'rgba(255,255,255,0.6)',outline:cat===c?'1px solid rgba(95,207,128,0.4)':'none'}}>
              {t(`schemes.${c}`)}
            </button>
          ))}
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(285px,1fr))',gap:'.9rem',marginBottom:'2.5rem'}}>
        {filtered.map((s,i)=>(
          <div key={s.name} className={`au d${i%3+1}`} style={{padding:'1.3rem',borderRadius:'1.25rem',background:SC_COLORS[s.cat]||'rgba(255,255,255,0.08)',border:`1px solid ${SC_BORDERS[s.cat]||'rgba(255,255,255,0.15)'}`,backdropFilter:'blur(14px)'}}>
            <div style={{display:'flex',alignItems:'flex-start',gap:'.75rem',marginBottom:'.85rem'}}>
              <div style={{fontSize:'2rem',flexShrink:0}}>{s.icon}</div>
              <div style={{flex:1}}>
                <div className="t-h3" style={{fontSize:'1rem',marginBottom:'.2rem'}}>{s.name}</div>
                <p className="t-body t-muted" style={{fontSize:'.78rem',lineHeight:1.4}}>{s.full}</p>
              </div>
            </div>
            <div style={{background:'rgba(255,255,255,0.06)',borderRadius:'.75rem',padding:'.75rem',marginBottom:'.75rem'}}>
              <div className="t-lbl" style={{color:'rgba(255,255,255,0.5)',marginBottom:'.25rem',fontSize:'.68rem'}}>{t('schemes.benefit')}</div>
              <p className="t-body" style={{fontSize:'.85rem',color:'rgba(255,255,255,0.88)',lineHeight:1.5}}>{s.benefit}</p>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'.5rem'}}>
              <div style={{fontSize:'.79rem',color:'rgba(255,255,255,0.55)',fontFamily:'var(--font-b)'}}>👤 {s.who}</div>
              <a href={s.apply.startsWith('http')?s.apply:`https://${s.apply}`} target="_blank" rel="noreferrer" style={{display:'inline-flex',alignItems:'center',gap:'.3rem',padding:'.4rem .85rem',borderRadius:50,background:'rgba(255,255,255,0.14)',border:'1px solid rgba(255,255,255,0.2)',color:'rgba(255,255,255,0.9)',fontFamily:'var(--font-h)',fontWeight:600,fontSize:'.75rem',textDecoration:'none'}}>
                {t('schemes.apply')} {s.apply}
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="glass au" style={{padding:'1.5rem'}}>
        <h2 className="t-h2" style={{fontSize:'1.2rem',marginBottom:'1rem'}}>{t('schemes.helpTitle')}</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))',gap:'.6rem'}}>
          {HELPLINES.map(h=>(
            <div key={h.name} style={{display:'flex',alignItems:'center',gap:'.75rem',padding:'.85rem 1rem',borderRadius:'.9rem',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.1)'}}>
              <span style={{fontSize:'1.4rem'}}>{h.icon}</span>
              <div>
                <div style={{fontFamily:'var(--font-h)',fontWeight:700,fontSize:'.9rem',color:'#fff'}}>{h.num}</div>
                <div style={{fontFamily:'var(--font-b)',fontSize:'.75rem',color:'rgba(255,255,255,0.5)'}}>{h.name}</div>
                <div style={{fontFamily:'var(--font-b)',fontSize:'.7rem',color:'rgba(255,255,255,0.33)',marginTop:1}}>{t('schemes.free247')}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
