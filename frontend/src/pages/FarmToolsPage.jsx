import React,{useState} from 'react'
import {useLanguage} from '../context/LanguageContext'
const WN={'Rice':{Clay:900,Loam:1100,Sandy:1400},'Wheat':{Clay:400,Loam:450,Sandy:550},'Cotton':{Clay:600,Loam:700,Sandy:900},'Maize':{Clay:500,Loam:580,Sandy:720},'Sugarcane':{Clay:1600,Loam:1800,Sandy:2200},'Tomato':{Clay:350,Loam:420,Sandy:540},'Groundnut':{Clay:350,Loam:400,Sandy:500}}
const CAL=[
  {m:'Jan',k:'-',r:'Harvest Wheat, Mustard',z:'-'},{m:'Feb',k:'-',r:'Harvest Chickpea, Lentil',z:'Sow Watermelon'},
  {m:'Mar',k:'Prepare land',r:'Complete Harvest',z:'Sow Cucumber'},{m:'Apr',k:'Sow Cotton',r:'-',z:'Harvest Melon'},
  {m:'May',k:'Rice Nursery',r:'-',z:'Harvest Vegetables'},{m:'Jun',k:'Transplant Rice',r:'-',z:'-'},
  {m:'Jul',k:'Sow Maize, Soybean',r:'-',z:'-'},{m:'Aug',k:'Crop care',r:'-',z:'-'},
  {m:'Sep',k:'Harvest Groundnut',r:'Prepare land',z:'-'},{m:'Oct',k:'Harvest Maize',r:'Sow Wheat, Chickpea',z:'-'},
  {m:'Nov',k:'Harvest Rice',r:'Sow Wheat, Potato',z:'-'},{m:'Dec',k:'-',r:'Irrigate Wheat',z:'-'},
]
const PESTS=[
  {p:'Aphids',o:'Neem oil 2ml/L. Soap solution 5g/L. Strong water jet.',icon:'🐛'},
  {p:'Whitefly',o:'Yellow sticky traps + Neem oil 3ml/L. Avoid excess nitrogen.',icon:'🦟'},
  {p:'Stem Borer',o:'Trichogramma cards (FREE from KVK!) 50,000 eggs/acre, 3–4 times.',icon:'🐛'},
  {p:'Caterpillars',o:'NPV (nuclear polyhedrosis virus) spray. Destroy egg masses.',icon:'🐛'},
  {p:'Termites',o:'Neem cake 250 kg/ha in soil. Deep summer ploughing.',icon:'🐜'},
  {p:'Powdery Mildew',o:'Baking soda 1 tsp + neem oil 1 tsp + 1L water. Spray weekly.',icon:'🍃'},
  {p:'Fungal Disease',o:'Trichoderma viride 5g/kg seed treatment. Good drainage. Crop rotation.',icon:'🍄'},
  {p:'Mites',o:'Neem oil + garlic extract spray. Increase plant spacing.',icon:'🕷️'},
]

function IrrigCalc({t}){
  const[f,setF]=useState({crop:'Rice',soil:'Clay',area:1,rain:0})
  const[r,setR]=useState(null)
  const calc=()=>{
    const base=WN[f.crop]?.[f.soil]||600
    const total=Math.max(0,base-parseFloat(f.rain||0))
    const a=parseFloat(f.area||1)
    setR({total:Math.round(total*a),daily:Math.round((total/120)*a),drip:Math.round(total*a*0.45),flood:Math.round(total*a)})
  }
  return(
    <div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'.75rem',marginBottom:'1rem'}}>
        <div><label className="lbl">{t('tools.crop')}</label><select value={f.crop} onChange={e=>setF(p=>({...p,crop:e.target.value}))} className="inp" style={{marginTop:'.3rem'}}>{Object.keys(WN).map(c=><option key={c}>{c}</option>)}</select></div>
        <div><label className="lbl">{t('tools.soil')}</label><select value={f.soil} onChange={e=>setF(p=>({...p,soil:e.target.value}))} className="inp" style={{marginTop:'.3rem'}}>{['Clay','Loam','Sandy'].map(s=><option key={s}>{s}</option>)}</select></div>
        <div><label className="lbl">{t('tools.area')}</label><input type="number" value={f.area} onChange={e=>setF(p=>({...p,area:e.target.value}))} className="inp" style={{marginTop:'.3rem'}}/></div>
        <div><label className="lbl">{t('tools.rain')}</label><input type="number" value={f.rain} onChange={e=>setF(p=>({...p,rain:e.target.value}))} placeholder="0" className="inp" style={{marginTop:'.3rem'}}/></div>
      </div>
      <button onClick={calc} className="btn btn-p btn-full">{t('tools.calcBtn')}</button>
      {r&&<div style={{marginTop:'1rem',display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'.6rem'}}>
        {[{icon:'💧',lk:'tools.totalW',v:`${r.total.toLocaleString()} mm`,c:'rgba(56,189,248,0.15)'},{icon:'📅',lk:'tools.daily',v:`${r.daily} mm/day`,c:'rgba(95,207,128,0.15)'},{icon:'💦',lk:'tools.drip',v:`${r.drip.toLocaleString()} L`,c:'rgba(95,207,128,0.2)'},{icon:'🌊',lk:'tools.flood',v:`${r.flood.toLocaleString()} L`,c:'rgba(245,197,66,0.15)'}].map(x=>(
          <div key={x.lk} className="rbox" style={{background:x.c,border:'1px solid rgba(255,255,255,0.12)'}}>
            <div style={{fontSize:'1.3rem',marginBottom:'.3rem'}}>{x.icon}</div>
            <div style={{fontFamily:'var(--font-h)',fontWeight:700,fontSize:'.95rem',color:'#fff'}}>{x.v}</div>
            <div className="t-lbl t-muted" style={{fontSize:'.7rem',marginTop:3}}>{t(x.lk)}</div>
          </div>
        ))}
      </div>}
    </div>
  )
}

function CostCalc({t}){
  const[costs,setCosts]=useState({seed:2000,fertilizer:4000,pesticide:1500,labour:5000,irrigation:1200,transport:800})
  const[rev,setRev]=useState({yield_kg:5000,price:22})
  const tc=Object.values(costs).reduce((a,b)=>a+(parseFloat(b)||0),0)
  const tr=(parseFloat(rev.yield_kg)||0)*(parseFloat(rev.price)||0)
  const profit=tr-tc
  const roi=tc>0?((profit/tc)*100).toFixed(1):0
  const be=tr>0?((tc/tr)*(parseFloat(rev.yield_kg)||0)).toFixed(0):0
  const CK=[{k:'seed',lk:'tools.seed'},{k:'fertilizer',lk:'tools.fert'},{k:'pesticide',lk:'tools.pest'},{k:'labour',lk:'tools.labour'},{k:'irrigation',lk:'tools.irrig'},{k:'transport',lk:'tools.trans'}]
  return(
    <div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'.6rem',marginBottom:'1rem'}}>
        {CK.map(f=><div key={f.k}><label className="lbl">{t(f.lk)}</label><input type="number" value={costs[f.k]} onChange={e=>setCosts(p=>({...p,[f.k]:e.target.value}))} className="inp" style={{marginTop:'.3rem'}}/></div>)}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'.6rem',marginBottom:'1rem'}}>
        <div><label className="lbl">{t('tools.yield')}</label><input type="number" value={rev.yield_kg} onChange={e=>setRev(p=>({...p,yield_kg:e.target.value}))} className="inp" style={{marginTop:'.3rem'}}/></div>
        <div><label className="lbl">{t('tools.price')}</label><input type="number" value={rev.price} onChange={e=>setRev(p=>({...p,price:e.target.value}))} className="inp" style={{marginTop:'.3rem'}}/></div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'.6rem'}}>
        {[{icon:'🏷️',lk:'tools.totalC',v:`₹${tc.toLocaleString()}`,c:'rgba(239,68,68,0.2)'},{icon:'💵',lk:'tools.rev',v:`₹${tr.toLocaleString()}`,c:'rgba(56,189,248,0.15)'},{icon:'📊',lk:'tools.profit',v:`₹${profit.toLocaleString()}`,c:profit>=0?'rgba(95,207,128,0.2)':'rgba(239,68,68,0.2)'},{icon:'📈',lk:'tools.roi',v:`${roi}%`,c:'rgba(245,197,66,0.15)'},{icon:'⚖️',lk:'tools.breakeven',v:`${parseInt(be).toLocaleString()} kg`,c:'rgba(167,139,250,0.15)'},{icon:'🎯',lk:'tools.verdict',v:profit>=0?t('tools.profitable'):t('tools.loss'),c:profit>=0?'rgba(95,207,128,0.2)':'rgba(239,68,68,0.2)'}].map(x=>(
          <div key={x.lk} className="rbox" style={{background:x.c,border:'1px solid rgba(255,255,255,0.1)'}}>
            <div style={{fontSize:'1.2rem',marginBottom:'.25rem'}}>{x.icon}</div>
            <div style={{fontFamily:'var(--font-h)',fontWeight:700,fontSize:'.9rem',color:'#fff'}}>{x.v}</div>
            <div className="t-lbl t-muted" style={{fontSize:'.68rem',marginTop:2}}>{t(x.lk)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CropCal({t}){
  const now=new Date().getMonth()
  return(
    <div style={{overflowX:'auto'}}>
      <table style={{width:'100%',borderCollapse:'separate',borderSpacing:'0 4px',minWidth:480}}>
        <thead><tr>{[t('tools.month'),t('tools.kharif'),t('tools.rabi'),t('tools.zaid')].map(h=><th key={h} style={{fontFamily:'var(--font-h)',fontWeight:700,fontSize:'.78rem',color:'rgba(255,255,255,0.5)',padding:'.5rem .75rem',textAlign:'left',textTransform:'uppercase',letterSpacing:'.05em'}}>{h}</th>)}</tr></thead>
        <tbody>{CAL.map((r,i)=>(
          <tr key={r.m}>{[r.m,r.k,r.r,r.z].map((cell,j)=>(
            <td key={j} style={{padding:'.6rem .75rem',background:i===now?'rgba(95,207,128,0.15)':'rgba(255,255,255,0.04)',borderTop:i===now?'1px solid rgba(95,207,128,0.3)':'1px solid transparent',borderBottom:i===now?'1px solid rgba(95,207,128,0.3)':'1px solid transparent',fontFamily:j===0?'var(--font-h)':'var(--font-b)',fontWeight:j===0?700:400,fontSize:'.83rem',color:j===0?(i===now?'var(--c-lime)':'#fff'):'rgba(255,255,255,0.7)',borderRadius:j===0?'.6rem 0 0 .6rem':j===3?'0 .6rem .6rem 0':0}}>
              {cell==='-'?<span style={{color:'rgba(255,255,255,0.2)'}}>—</span>:cell}
            </td>
          ))}</tr>
        ))}</tbody>
      </table>
      <p style={{fontFamily:'var(--font-b)',fontSize:'.78rem',color:'rgba(255,255,255,0.35)',marginTop:'.75rem'}}>{t('tools.curMonth')}</p>
    </div>
  )
}

function OrganicPest({t}){
  return(
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))',gap:'.6rem'}}>
      {PESTS.map(p=>(
        <div key={p.p} style={{padding:'1rem',borderRadius:'1rem',background:'rgba(95,207,128,0.08)',border:'1px solid rgba(95,207,128,0.18)'}}>
          <div style={{display:'flex',alignItems:'center',gap:'.5rem',marginBottom:'.5rem'}}>
            <span style={{fontSize:'1.3rem'}}>{p.icon}</span>
            <span style={{fontFamily:'var(--font-h)',fontWeight:700,fontSize:'.9rem',color:'var(--c-pale)'}}>{p.p}</span>
          </div>
          <p style={{fontFamily:'var(--font-b)',fontSize:'.82rem',color:'rgba(255,255,255,0.7)',lineHeight:1.55}}>{p.o}</p>
        </div>
      ))}
    </div>
  )
}

export default function FarmToolsPage(){
  const{t}=useLanguage()
  const[active,setActive]=useState('irrig')
  const TOOLS=[
    {id:'irrig',lk:'tools.irrigTab',icon:'💧',C:IrrigCalc},
    {id:'cost', lk:'tools.costTab', icon:'💵',C:CostCalc},
    {id:'cal',  lk:'tools.calTab',  icon:'📅',C:CropCal},
    {id:'pest', lk:'tools.pestTab', icon:'🌿',C:OrganicPest},
  ]
  const ActiveC=TOOLS.find(x=>x.id===active)?.C
  return(
    <div className="page">
      <div className="ph au">
        <div className="pi" style={{background:'rgba(251,113,133,0.18)',border:'1.5px solid rgba(251,113,133,0.35)'}}>🛠️</div>
        <h1 className="t-hero" style={{fontSize:'2.2rem',marginBottom:'.5rem'}}>{t('tools.title')}</h1>
        <p className="t-body t-muted">{t('tools.subtitle')}</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(155px,1fr))',gap:'.6rem',marginBottom:'1.5rem'}} className="au d1">
        {TOOLS.map(tool=>(
          <button key={tool.id} onClick={()=>setActive(tool.id)} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'.5rem',padding:'1rem .75rem',borderRadius:'1.1rem',cursor:'pointer',border:'none',transition:'all .2s',background:active===tool.id?'rgba(95,207,128,0.2)':'rgba(255,255,255,0.06)',outline:active===tool.id?'1.5px solid rgba(95,207,128,0.45)':'1px solid rgba(255,255,255,0.1)'}}>
            <span style={{fontSize:'1.75rem'}}>{tool.icon}</span>
            <span style={{fontFamily:'var(--font-h)',fontWeight:700,fontSize:'.82rem',color:active===tool.id?'var(--c-lime)':'rgba(255,255,255,0.75)',textAlign:'center',lineHeight:1.3}}>{t(tool.lk)}</span>
          </button>
        ))}
      </div>
      <div className="glass2 au" style={{padding:'1.75rem'}}>
        <h2 className="t-h2" style={{fontSize:'1.2rem',marginBottom:'1.25rem'}}>{TOOLS.find(x=>x.id===active)?.icon} {t(TOOLS.find(x=>x.id===active)?.lk||'')}</h2>
        {ActiveC&&<ActiveC t={t}/>}
      </div>
      <div className="alert alert-success au" style={{marginTop:'1.25rem'}}>
        <span style={{fontSize:'1.3rem'}}>🎓</span>
        <div>
          <div className="t-h3" style={{fontSize:'.9rem',marginBottom:'.3rem'}}>{t('tools.kvkTitle')}</div>
          <p className="t-body t-muted" style={{fontSize:'.83rem',lineHeight:1.5}}>{t('tools.kvkDesc')} <strong style={{color:'var(--c-lime)'}}>icar.org.in</strong></p>
        </div>
      </div>
    </div>
  )
}
