import React,{useState} from 'react'
import axios from 'axios'
import {useLanguage} from '../context/LanguageContext'
import LoadingSpinner,{ButtonSpinner} from '../components/LoadingSpinner'
import {showToast} from '../components/Toast'
import {saveRecord} from './HistoryPage'
import {IcLeaf,IcCheck} from '../components/Icons'
const API=import.meta.env.VITE_API_URL||'http://localhost:5000'
const FIELDS=[
  {k:'N',  lk:'crop.nitrogen',   min:0,  max:200,step:1,  def:90  },
  {k:'P',  lk:'crop.phosphorus', min:0,  max:200,step:1,  def:42  },
  {k:'K',  lk:'crop.potassium',  min:0,  max:250,step:1,  def:43  },
  {k:'temperature',lk:'crop.temperature',min:0,max:55,step:.1,def:25},
  {k:'humidity',   lk:'crop.humidity',   min:10,max:100,step:.1,def:82},
  {k:'ph',         lk:'crop.ph',         min:3, max:10, step:.1,def:6.5},
  {k:'rainfall',   lk:'crop.rainfall',   min:0, max:400,step:1, def:203},
]
export default function CropRecommendationPage(){
  const{t}=useLanguage()
  const[form,setForm]=useState(Object.fromEntries(FIELDS.map(f=>[f.k,f.def])))
  const[loading,setLoading]=useState(false)
  const[result,setResult]=useState(null)
  const set=(k,v)=>setForm(p=>({...p,[k]:parseFloat(v)||0}))
  const submit=async(e)=>{
    e.preventDefault();setLoading(true);setResult(null)
    try{
      const r=await axios.post(`${API}/api/predict_crop`,form)
      setResult(r.data)
      saveRecord('crop',r.data.crop,{confidence:r.data.confidence,season:r.data.season})
      showToast(`Recommended: ${r.data.crop}`,'success')
    }catch(err){showToast(err.response?.data?.error||t('common.error'),'error')}
    finally{setLoading(false)}
  }
  return(
    <div className="page">
      <div className="page-header au">
        <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'8px'}}>
          <div style={{width:40,height:40,borderRadius:'10px',background:'rgba(34,197,94,0.12)',border:'1px solid rgba(34,197,94,0.2)',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <IcLeaf size={20} color="var(--green)"/>
          </div>
          <div>
            <h1 style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'1.75rem',color:'var(--text)',letterSpacing:'-0.03em',lineHeight:1}}>{t('crop.title')}</h1>
          </div>
        </div>
        <p style={{color:'var(--text3)',fontSize:'0.9375rem',marginTop:'4px'}}>{t('crop.subtitle')}</p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem',alignItems:'start'}}>
        {/* Form */}
        <div className="card au d1" style={{padding:'1.75rem',borderRadius:'16px'}}>
          <form onSubmit={submit}>
            <div style={{display:'flex',flexDirection:'column',gap:'1.1rem',marginBottom:'1.5rem'}}>
              {FIELDS.map(f=>(
                <div key={f.k}>
                  <label className="label">{t(f.lk)}</label>
                  <div style={{display:'flex',alignItems:'center',gap:'12px',marginTop:'4px'}}>
                    <input type="range" min={f.min} max={f.max} step={f.step}
                      value={form[f.k]} onChange={e=>set(f.k,e.target.value)}
                      style={{flex:1}}/>
                    <input type="number" min={f.min} max={f.max} step={f.step}
                      value={form[f.k]} onChange={e=>set(f.k,e.target.value)}
                      className="input" style={{width:80,textAlign:'center',padding:'7px 10px',fontSize:'0.875rem'}}/>
                  </div>
                </div>
              ))}
            </div>
            <div style={{display:'flex',gap:'8px'}}>
              <button type="submit" disabled={loading} className="btn btn-primary btn-full" style={{flex:1,height:44}}>
                {loading?<><ButtonSpinner/>{t('crop.predicting')}</>:<><IcLeaf size={15}/>{t('crop.predict')}</>}
              </button>
              <button type="button" onClick={()=>{setForm(Object.fromEntries(FIELDS.map(f=>[f.k,f.def])));setResult(null)}}
                className="btn btn-ghost" style={{height:44,width:44,padding:0,borderRadius:'10px',flexShrink:0}}>
                ↺
              </button>
            </div>
          </form>
        </div>

        {/* Result */}
        <div className="au d2">
          {loading&&<div className="card" style={{borderRadius:'16px'}}><LoadingSpinner message={t('crop.predicting')}/></div>}
          {!loading&&!result&&(
            <div className="card" style={{padding:'3rem 2rem',borderRadius:'16px',textAlign:'center',border:'1px dashed rgba(34,197,94,0.2)'}}>
              <div style={{width:52,height:52,borderRadius:'14px',background:'var(--surface2)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 1rem'}}><IcLeaf size={24} color="var(--text3)"/></div>
              <p style={{fontWeight:600,color:'var(--text2)',marginBottom:'4px'}}>{t('crop.emptyTitle')}</p>
              <p style={{fontSize:'0.875rem',color:'var(--text3)'}}>{t('crop.emptyDesc')}</p>
            </div>
          )}
          {!loading&&result&&(
            <div className="card asi" style={{padding:'1.75rem',borderRadius:'16px',border:'1px solid rgba(34,197,94,0.2)'}}>
              <div style={{display:'flex',alignItems:'center',gap:'12px',paddingBottom:'1.25rem',borderBottom:'1px solid var(--border)',marginBottom:'1.25rem'}}>
                <div style={{width:52,height:52,borderRadius:'14px',background:'rgba(34,197,94,0.1)',border:'1px solid rgba(34,197,94,0.2)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  <IcLeaf size={24} color="var(--green)"/>
                </div>
                <div>
                  <p style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'1.5rem',color:'var(--text)',letterSpacing:'-0.03em',lineHeight:1}}>{result.crop}</p>
                  <p style={{fontSize:'0.8125rem',color:'var(--text3)',marginTop:'3px'}}>{t('crop.result')}</p>
                </div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'8px',marginBottom:'1.25rem'}}>
                {[
                  {label:t('crop.confidence'),value:`${result.confidence}%`,color:result.confidence>85?'var(--green)':'var(--gold)'},
                  {label:t('crop.season'),    value:result.season,          color:'var(--text)'},
                  {label:t('crop.water'),     value:result.water_requirement,color:'var(--sky)'},
                ].map(b=>(
                  <div key={b.label} style={{padding:'12px',borderRadius:'10px',background:'var(--surface)',border:'1px solid var(--border)',textAlign:'center'}}>
                    <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'0.9375rem',color:b.color,lineHeight:1}}>{b.value}</p>
                    <p style={{fontSize:'0.75rem',color:'var(--text3)',marginTop:'4px'}}>{b.label}</p>
                  </div>
                ))}
              </div>
              <div style={{padding:'12px',borderRadius:'10px',background:'rgba(34,197,94,0.06)',border:'1px solid rgba(34,197,94,0.15)'}}>
                <div style={{display:'flex',gap:'8px',alignItems:'flex-start'}}>
                  <IcCheck size={15} color="var(--green)" style={{marginTop:'1px',flexShrink:0}}/>
                  <p style={{fontSize:'0.875rem',color:'var(--text2)',lineHeight:1.55}}>{result.message}</p>
                </div>
              </div>
              <button onClick={()=>setResult(null)} className="btn btn-ghost btn-full" style={{marginTop:'12px',height:40}}>
                {t('crop.tryAgain')}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="card au d3" style={{padding:'1.25rem 1.5rem',borderRadius:'14px',marginTop:'1.25rem'}}>
        <p style={{fontWeight:600,color:'var(--text)',fontSize:'0.875rem',marginBottom:'8px'}}>{t('crop.tipsTitle')}</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'8px'}}>
          {[t('crop.tip1'),t('crop.tip2'),t('crop.tip3')].map((tip,i)=>(
            <p key={i} style={{fontSize:'0.8125rem',color:'var(--text3)',lineHeight:1.55}}>{tip}</p>
          ))}
        </div>
      </div>
    </div>
  )
}
