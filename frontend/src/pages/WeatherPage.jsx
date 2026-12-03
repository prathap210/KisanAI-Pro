import React,{useState} from 'react'
import axios from 'axios'
import {useLanguage} from '../context/LanguageContext'
import {showToast} from '../components/Toast'
import LoadingSpinner from '../components/LoadingSpinner'

const WEATHER_CFG={
  Clear:    {icon:'☀️',at:'warning',mk:'weather.alertClear'},
  Clouds:   {icon:'⛅',at:'info',   mk:'weather.alertClouds'},
  Rain:     {icon:'🌧️',at:'success',mk:'weather.alertRain'},
  Drizzle:  {icon:'🌦️',at:'success',mk:'weather.alertDrizzle'},
  Thunderstorm:{icon:'⛈️',at:'danger',mk:'weather.alertStorm'},
  Snow:     {icon:'❄️',at:'warning',mk:'weather.alertSnow'},
  Mist:     {icon:'🌫️',at:'info',   mk:'weather.alertMist'},
  Haze:     {icon:'🌫️',at:'info',   mk:'weather.alertMist'},
}
const CROP_TEMPS=[
  {range:'< 10°C', crops:'Peas, Spinach, Mustard, Wheat',   color:'rgba(56,189,248,0.2)'},
  {range:'10–20°C',crops:'Cabbage, Potato, Carrot, Onion',  color:'rgba(56,189,248,0.12)'},
  {range:'20–30°C',crops:'Rice, Maize, Tomato, Cotton',     color:'rgba(95,207,128,0.15)'},
  {range:'> 30°C', crops:'Sorghum, Pearl Millet, Groundnut',color:'rgba(245,197,66,0.15)'},
]

export default function WeatherPage(){
  const{t}=useLanguage()
  const[city,setCity]=useState('')
  const[w,setW]=useState(null)
  const[loading,setLoading]=useState(false)

  const fetch=async()=>{
    if(!city.trim()){showToast(t('weather.placeholder'),'warning');return}
    setLoading(true)
    try{
      const r=await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=demo&units=metric`)
      setW(r.data)
    }catch(e){
      setW({name:city,sys:{country:'IN'},main:{temp:28,feels_like:31,humidity:72,pressure:1012},weather:[{main:'Clouds',description:'partly cloudy'}],wind:{speed:3.5},demo:true})
      showToast(t('weather.demoNote'),'info')
    }finally{setLoading(false)}
  }

  const main=w?.weather?.[0]?.main
  const cfg=main?(WEATHER_CFG[main]||WEATHER_CFG.Clear):null

  const getIrr=()=>{
    if(!w)return null
    const{humidity,temp}=w.main
    if(['Rain','Drizzle','Thunderstorm'].includes(main)) return{need:t('weather.irrNone'), c:'rgba(95,207,128,0.2)',b:'rgba(95,207,128,0.3)'}
    if(humidity>75) return{need:t('weather.irrLow'),  c:'rgba(56,189,248,0.15)',b:'rgba(56,189,248,0.3)'}
    if(temp>35)     return{need:t('weather.irrHigh'), c:'rgba(239,68,68,0.15)', b:'rgba(239,68,68,0.3)'}
    return           {need:t('weather.irrMod'),  c:'rgba(245,197,66,0.15)',b:'rgba(245,197,66,0.3)'}
  }
  const spray=()=>{
    if(!main)return''
    if(['Rain','Thunderstorm'].includes(main))return t('weather.sprayBad')
    if(main==='Clear')return t('weather.sprayGood')
    return t('weather.sprayCheck')
  }
  const irr=getIrr()

  return(
    <div className="page">
      <div className="ph au">
        <div className="pi" style={{background:'rgba(56,189,248,0.15)',border:'1.5px solid rgba(56,189,248,0.3)'}}>🌦️</div>
        <h1 className="t-hero" style={{fontSize:'2.2rem',marginBottom:'.5rem'}}>{t('weather.title')}</h1>
        <p className="t-body t-muted">{t('weather.subtitle')}</p>
      </div>
      <div className="glass2 au d1" style={{padding:'1.4rem',marginBottom:'1.5rem',maxWidth:560,marginLeft:'auto',marginRight:'auto'}}>
        <div style={{display:'flex',gap:'.75rem'}}>
          <input value={city} onChange={e=>setCity(e.target.value)} onKeyDown={e=>e.key==='Enter'&&fetch()} placeholder={t('weather.placeholder')} className="inp" style={{flex:1}}/>
          <button onClick={fetch} className="btn btn-p" style={{padding:'.9rem 1.4rem',flexShrink:0}}>🔍 {t('weather.searchBtn')}</button>
        </div>
        <p style={{fontFamily:'var(--font-b)',fontSize:'.76rem',color:'rgba(255,255,255,0.33)',marginTop:'.55rem'}}>{t('weather.apiHint')}</p>
      </div>
      {loading&&<LoadingSpinner message={t('common.loading')}/>}
      {w&&!loading&&(
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))',gap:'1rem'}}>
          <div className="glass-blue au" style={{padding:'1.75rem'}}>
            {w.demo&&<div className="badge" style={{background:'rgba(245,197,66,0.2)',border:'1px solid rgba(245,197,66,0.3)',color:'var(--c-gold)',marginBottom:'1rem',fontSize:'.74rem'}}>📌 {t('weather.demoNote')}</div>}
            <div style={{display:'flex',alignItems:'center',gap:'1rem',marginBottom:'1.25rem'}}>
              <div style={{fontSize:'4rem',lineHeight:1}}>{cfg?.icon}</div>
              <div>
                <div className="t-h1" style={{fontSize:'2.8rem',color:'var(--c-sky)',lineHeight:1}}>{Math.round(w.main.temp)}°C</div>
                <div className="t-body" style={{fontSize:'1rem',color:'rgba(255,255,255,0.7)',textTransform:'capitalize'}}>{w.weather?.[0]?.description}</div>
                <div className="t-lbl t-muted" style={{marginTop:4}}>{w.name}, {w.sys?.country}</div>
              </div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'.6rem'}}>
              {[{icon:'🌡️',lk:'weather.feelsLike',val:`${Math.round(w.main.feels_like)}°C`},{icon:'💧',lk:'weather.humidity',val:`${w.main.humidity}%`},{icon:'💨',lk:'weather.wind',val:`${w.wind.speed} m/s`},{icon:'🔵',lk:'weather.pressure',val:`${w.main.pressure} hPa`}].map(x=>(
                <div key={x.lk} className="rbox" style={{background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.1)'}}>
                  <div style={{fontSize:'1.1rem',marginBottom:'.2rem'}}>{x.icon}</div>
                  <div className="t-h3" style={{fontSize:'.95rem'}}>{x.val}</div>
                  <div className="t-lbl t-muted" style={{fontSize:'.7rem',marginTop:2}}>{t(x.lk)}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
            {cfg&&<div className={`alert alert-${cfg.at}`}><span style={{fontSize:'1.5rem',flexShrink:0}}>{cfg.icon}</span><div><div className="t-h3" style={{fontSize:'.95rem',marginBottom:'.3rem'}}>{t('weather.advisory')}</div><p className="t-body" style={{fontSize:'.87rem',color:'rgba(255,255,255,0.75)',lineHeight:1.55}}>{t(cfg.mk)}</p></div></div>}
            {irr&&<div style={{padding:'1rem 1.1rem',borderRadius:'1rem',background:irr.c,border:`1px solid ${irr.b}`}}><div className="t-lbl t-muted" style={{marginBottom:'.3rem'}}>{t('weather.irrigToday')}</div><div className="t-h3" style={{color:'#fff',fontSize:'.95rem'}}>{irr.need}</div></div>}
            <div className="glass-dk" style={{padding:'1.1rem'}}><div className="t-lbl t-muted" style={{marginBottom:'.5rem'}}>{t('weather.sprayWin')}</div><p className="t-body" style={{fontSize:'.87rem',color:'rgba(255,255,255,0.7)',lineHeight:1.55}}>{spray()}</p></div>
          </div>
        </div>
      )}
      <div className="glass au d2" style={{padding:'1.5rem',marginTop:'1.5rem'}}>
        <h3 className="t-h2" style={{fontSize:'1.1rem',marginBottom:'1rem'}}>{t('weather.cropTempTitle')}</h3>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'.6rem'}}>
          {CROP_TEMPS.map(c=>(
            <div key={c.range} style={{padding:'.9rem',borderRadius:'.9rem',background:c.color,border:'1px solid rgba(255,255,255,0.1)'}}>
              <div className="t-lbl t-muted" style={{marginBottom:'.3rem'}}>{c.range}</div>
              <p className="t-body" style={{fontSize:'.82rem',color:'rgba(255,255,255,0.8)'}}>{c.crops}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="alert alert-info au d3" style={{marginTop:'1rem'}}>
        <span style={{fontSize:'1.2rem'}}>📱</span>
        <p className="t-body" style={{fontSize:'.87rem',color:'rgba(255,255,255,0.7)'}}><strong style={{color:'var(--c-sky)'}}>Meghdoot App</strong> — {t('weather.meghdootTip')}</p>
      </div>
    </div>
  )
}
