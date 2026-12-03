import React,{useState} from 'react'
import axios from 'axios'
import {useLanguage} from '../context/LanguageContext'
import LoadingSpinner,{ButtonSpinner} from '../components/LoadingSpinner'
import {showToast} from '../components/Toast'
import {saveRecord} from './HistoryPage'
import {IcBarChart,IcCheck,IcAlert} from '../components/Icons'
const API=import.meta.env.VITE_API_URL||'http://localhost:5000'
const CROPS=['Rice','Wheat','Maize','Cotton','Sugarcane','Soybean','Groundnut','Banana','Tomato','Potato','Onion','Mango']
export default function YieldProfitPage(){
  const{t}=useLanguage()
  const[yf,setYf]=useState({crop:'Rice',area:1,temperature:25,humidity:65,rainfall:150,ph:6.5})
  const[yl,setYl]=useState(false);const[yr,setYr]=useState(null)
  const[pf,setPf]=useState({yield_kg:'',price_per_kg:'',cost:''})
  const[pl,setPl]=useState(false);const[pr,setPr]=useState(null)
  const sy=async e=>{
    e.preventDefault();setYl(true);setYr(null)
    try{
      const r=await axios.post(`${API}/api/predict_yield`,yf)
      setYr(r.data)
      setPf(p=>({...p,yield_kg:r.data.total_yield_kg}))
      saveRecord('yield',`${r.data.crop} — ${r.data.total_yield_kg?.toLocaleString()} kg`,{crop:r.data.crop,confidence:null,grade:r.data.grade})
      showToast(`Yield: ${r.data.total_yield_kg?.toLocaleString()} kg`,'success')
    }catch(err){showToast(err.response?.data?.error||t('common.error'),'error')}
    finally{setYl(false)}
  }
  const sp=async e=>{
    e.preventDefault()
    const{yield_kg,price_per_kg,cost}=pf
    if(!yield_kg||!price_per_kg||!cost){showToast('Please fill all fields','warning');return}
    setPl(true);setPr(null)
    try{
      const r=await axios.post(`${API}/api/predict_profit`,{yield_kg:parseFloat(yield_kg),price_per_kg:parseFloat(price_per_kg),cost:parseFloat(cost)})
      setPr(r.data)
      showToast(`Profit: ₹${r.data.profit?.toLocaleString()}`,r.data.profit>0?'success':'warning')
    }catch(err){showToast(err.response?.data?.error||t('common.error'),'error')}
    finally{setPl(false)}
  }
  const Field=({label,children})=><div><label className="label">{label}</label><div style={{marginTop:'4px'}}>{children}</div></div>
  return(
    <div className="page">
      <div className="page-header au">
        <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'8px'}}>
          <div style={{width:40,height:40,borderRadius:'10px',background:'rgba(234,179,8,0.1)',border:'1px solid rgba(234,179,8,0.2)',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <IcBarChart size={20} color="var(--gold)"/>
          </div>
          <h1 style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'1.75rem',color:'var(--text)',letterSpacing:'-0.03em'}}>{t('yield.title')}</h1>
        </div>
        <p style={{color:'var(--text3)',fontSize:'0.9375rem',marginTop:'4px'}}>{t('yield.subtitle')}</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem',marginBottom:'1.25rem'}}>
        {/* Yield form */}
        <div className="card au d1" style={{padding:'1.75rem',borderRadius:'16px'}}>
          <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'1rem',color:'var(--text)',marginBottom:'1.25rem',letterSpacing:'-0.02em'}}>{t('yield.yieldSec')}</p>
          <form onSubmit={sy} style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
            <Field label={t('yield.cropName')}>
              <select value={yf.crop} onChange={e=>setYf(p=>({...p,crop:e.target.value}))} className="input">{CROPS.map(c=><option key={c}>{c}</option>)}</select>
            </Field>
            {[{k:'area',lk:'yield.area'},{k:'temperature',lk:'yield.temperature'},{k:'humidity',lk:'yield.humidity'},{k:'rainfall',lk:'yield.rainfall'},{k:'ph',lk:'yield.ph'}].map(f=>(
              <Field key={f.k} label={t(f.lk)}>
                <input type="number" value={yf[f.k]} onChange={e=>setYf(p=>({...p,[f.k]:parseFloat(e.target.value)||0}))} className="input"/>
              </Field>
            ))}
            <button type="submit" disabled={yl} className="btn btn-primary btn-full" style={{height:44,marginTop:'4px'}}>
              {yl?<><ButtonSpinner/>{t('yield.predicting')}</>:<><IcBarChart size={15}/>{t('yield.predictBtn')}</>}
            </button>
          </form>
        </div>
        {/* Yield result */}
        <div className="au d2">
          {yl&&<div className="card" style={{borderRadius:'16px'}}><LoadingSpinner message={t('yield.predicting')}/></div>}
          {!yl&&!yr&&<div className="card" style={{padding:'3rem 2rem',borderRadius:'16px',textAlign:'center',border:'1px dashed var(--border)'}}><div style={{width:48,height:48,borderRadius:'12px',background:'var(--surface2)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 1rem'}}><IcBarChart size={22} color="var(--text3)"/></div><p style={{fontWeight:600,color:'var(--text2)',marginBottom:'4px'}}>{t('yield.emptyYT')}</p><p style={{fontSize:'0.875rem',color:'var(--text3)'}}>{t('yield.emptyYD')}</p></div>}
          {!yl&&yr&&(
            <div className="card asi" style={{padding:'1.75rem',borderRadius:'16px',border:'1px solid rgba(234,179,8,0.2)'}}>
              <div style={{display:'flex',alignItems:'center',gap:'12px',paddingBottom:'1.25rem',borderBottom:'1px solid var(--border)',marginBottom:'1.25rem'}}>
                <div style={{width:44,height:44,borderRadius:'12px',background:'rgba(234,179,8,0.1)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><IcBarChart size={22} color="var(--gold)"/></div>
                <div><p style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'1.5rem',color:'var(--text)',letterSpacing:'-0.03em',lineHeight:1}}>{yr.crop}</p><p style={{fontSize:'0.8125rem',color:'var(--text3)',marginTop:'2px'}}>{t('yield.yieldResult')}</p></div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px',marginBottom:'1rem'}}>
                {[{l:t('yield.totalYield'),v:`${(yr.total_yield_kg||0).toLocaleString()} kg`,c:'var(--gold)'},{l:t('yield.perHa'),v:`${yr.yield_per_hectare_tonnes} t/ha`,c:'var(--text)'},{l:t('yield.grade'),v:yr.grade,c:'var(--green)'}].map(b=>(
                  <div key={b.l} style={{padding:'12px',borderRadius:'10px',background:'var(--surface)',border:'1px solid var(--border)',textAlign:'center'}}>
                    <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'0.9375rem',color:b.c,lineHeight:1}}>{b.v}</p>
                    <p style={{fontSize:'0.75rem',color:'var(--text3)',marginTop:'4px'}}>{b.l}</p>
                  </div>
                ))}
              </div>
              <p style={{fontSize:'0.8125rem',color:'var(--text3)',textAlign:'center'}}>{t('yield.autoFill')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Divider */}
      <div style={{display:'flex',alignItems:'center',gap:'12px',margin:'1rem 0'}}>
        <div className="divider" style={{flex:1}}/>
        <span style={{fontSize:'0.875rem',fontWeight:600,color:'var(--text3)',whiteSpace:'nowrap'}}>{t('yield.profitDiv')}</span>
        <div className="divider" style={{flex:1}}/>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem'}}>
        {/* Profit form */}
        <div className="card au" style={{padding:'1.75rem',borderRadius:'16px'}}>
          <form onSubmit={sp} style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
            {[{k:'yield_kg',lk:'yield.yieldKg',ph:'e.g. 5000'},{k:'price_per_kg',lk:'yield.priceKg',ph:'e.g. 25'},{k:'cost',lk:'yield.totalCost',ph:'e.g. 30000'}].map(f=>(
              <Field key={f.k} label={t(f.lk)}>
                <input type="number" min="0" step="0.01" placeholder={f.ph} value={pf[f.k]} onChange={e=>setPf(p=>({...p,[f.k]:e.target.value}))} className="input"/>
              </Field>
            ))}
            {pf.yield_kg&&pf.price_per_kg&&(
              <div style={{padding:'10px 12px',borderRadius:'8px',background:'rgba(34,197,94,0.06)',border:'1px solid rgba(34,197,94,0.15)'}}>
                <p style={{fontSize:'0.8125rem',color:'var(--green)',fontWeight:500}}>{t('yield.revPrev')}: ₹{((parseFloat(pf.yield_kg)||0)*(parseFloat(pf.price_per_kg)||0)).toLocaleString()}</p>
              </div>
            )}
            <button type="submit" disabled={pl} className="btn btn-gold btn-full" style={{height:44,marginTop:'4px'}}>
              {pl?<><ButtonSpinner/>{t('common.loading')}</>:<>{t('yield.calcProfit')}</>}
            </button>
          </form>
        </div>
        {/* Profit result */}
        <div className="au d1">
          {pl&&<div className="card" style={{borderRadius:'16px'}}><LoadingSpinner/></div>}
          {!pl&&!pr&&<div className="card" style={{padding:'3rem 2rem',borderRadius:'16px',textAlign:'center',border:'1px dashed var(--border)'}}><p style={{fontWeight:600,color:'var(--text2)',marginBottom:'4px'}}>{t('yield.emptyPT')}</p><p style={{fontSize:'0.875rem',color:'var(--text3)'}}>{t('yield.emptyPD')}</p></div>}
          {!pl&&pr&&(
            <div className="card asi" style={{padding:'1.75rem',borderRadius:'16px',border:`1px solid ${pr.profit>=0?'rgba(34,197,94,0.2)':'rgba(248,113,113,0.2)'}`}}>
              <div style={{textAlign:'center',paddingBottom:'1.25rem',borderBottom:'1px solid var(--border)',marginBottom:'1.25rem'}}>
                <p style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'2.5rem',letterSpacing:'-0.05em',color:pr.profit>=0?'var(--green)':'var(--red)',lineHeight:1}}>₹{Math.abs(pr.profit||0).toLocaleString()}</p>
                <p style={{fontSize:'0.875rem',color:'var(--text2)',marginTop:'6px',fontWeight:500}}>{pr.verdict}</p>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:'6px',marginBottom:'1.25rem'}}>
                {[{l:t('yield.revenue'),v:`₹${(pr.revenue||0).toLocaleString()}`,pos:true},{l:t('yield.costLbl'),v:`₹${(pr.total_cost||0).toLocaleString()}`,pos:false},{l:t('yield.roi'),v:`${pr.roi_percent||0}%`,pos:pr.roi_percent>=0}].map(r=>(
                  <div key={r.l} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 0',borderBottom:'1px solid var(--border)'}}>
                    <span style={{fontSize:'0.875rem',color:'var(--text3)'}}>{r.l}</span>
                    <span style={{fontFamily:'var(--font)',fontWeight:600,fontSize:'0.9375rem',color:r.pos?'var(--green)':'var(--red)'}}>{r.v}</span>
                  </div>
                ))}
              </div>
              <div style={{padding:'12px',borderRadius:'8px',background:'var(--surface)',border:'1px solid var(--border)'}}>
                <div style={{display:'flex',gap:'8px',alignItems:'flex-start'}}>
                  {pr.profit>=0?<IcCheck size={14} color="var(--green)" style={{marginTop:'1px',flexShrink:0}}/>:<IcAlert size={14} color="var(--gold)" style={{marginTop:'1px',flexShrink:0}}/>}
                  <p style={{fontSize:'0.8125rem',color:'var(--text2)',lineHeight:1.55}}>{pr.advice}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
