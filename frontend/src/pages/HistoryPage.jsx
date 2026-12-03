import React,{useState,useEffect} from 'react'
import {useLanguage} from '../context/LanguageContext'
import {IcTrash,IcDownload,IcSearch,IcLeaf,IcMicroscope,IcBarChart,IcCheck,IcAlert} from '../components/Icons'
import {showToast} from '../components/Toast'

const STORAGE_KEY = 'kisanai_history'

export function saveRecord(type, result, details={}) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    const record = {
      id: Date.now(),
      type,   // 'crop' | 'disease' | 'yield'
      result,
      details,
      timestamp: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 200)))
  } catch {}
}

const TYPE_CONFIG = {
  crop:    { label:'Crop Rec',      Icon:IcLeaf,        accent:'var(--green)',  tagCls:'tag-green'  },
  disease: { label:'Disease Scan',  Icon:IcMicroscope,  accent:'#f87171',       tagCls:'tag-red'    },
  yield:   { label:'Yield Calc',    Icon:IcBarChart,    accent:'var(--gold)',   tagCls:'tag-gold'   },
}

function StatCard({ value, label, accent }) {
  return (
    <div className="card" style={{padding:'1.25rem',textAlign:'center',borderRadius:'12px'}}>
      <p style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'2rem',color:accent||'var(--green)',letterSpacing:'-0.04em',lineHeight:1}}>{value}</p>
      <p style={{fontSize:'0.8125rem',color:'var(--text3)',marginTop:'4px',fontWeight:500}}>{label}</p>
    </div>
  )
}

export default function HistoryPage() {
  const {t} = useLanguage()
  const [records, setRecords] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      setRecords(saved)
    } catch { setRecords([]) }
  }, [])

  const filtered = records.filter(r => {
    const matchFilter = filter === 'all' || r.type === filter
    const matchSearch = !search || r.result.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  const clearAll = () => {
    if (!window.confirm(t('hist.confirmClear'))) return
    localStorage.removeItem(STORAGE_KEY)
    setRecords([])
    showToast('History cleared', 'info')
  }

  const deleteOne = (id) => {
    const next = records.filter(r => r.id !== id)
    setRecords(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  const exportCSV = () => {
    const rows = [['Date','Type','Result','Confidence','Details']]
    filtered.forEach(r => {
      rows.push([
        new Date(r.timestamp).toLocaleDateString(),
        r.type,
        r.result,
        r.details.confidence ? `${r.details.confidence}%` : '-',
        Object.entries(r.details).map(([k,v])=>`${k}:${v}`).join(' | ')
      ])
    })
    const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv'}))
    a.download = `kisanai_history_${new Date().toISOString().slice(0,10)}.csv`
    a.click()
    showToast('CSV exported', 'success')
  }

  // Stats
  const thisWeek = records.filter(r => Date.now() - new Date(r.timestamp) < 7*24*3600*1000).length
  const cropCount = records.filter(r => r.type==='crop').length
  const diseaseCount = records.filter(r => r.type==='disease').length

  const FILTERS = [
    {id:'all',     lk:'hist.filterAll'},
    {id:'crop',    lk:'hist.filterCrop'},
    {id:'disease', lk:'hist.filterDisease'},
    {id:'yield',   lk:'hist.filterYield'},
  ]

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',flexWrap:'wrap',gap:'1rem'}}>
          <div className="au">
            <h1 style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'2rem',color:'var(--text)',letterSpacing:'-0.04em',marginBottom:'6px'}}>{t('hist.title')}</h1>
            <p style={{color:'var(--text3)',fontSize:'0.9375rem'}}>{t('hist.subtitle')}</p>
          </div>
          {records.length > 0 && (
            <div className="au d1" style={{display:'flex',gap:'8px',flexShrink:0}}>
              <button className="btn btn-ghost btn-sm" onClick={exportCSV}>
                <IcDownload size={14}/> {t('hist.export')}
              </button>
              <button className="btn btn-danger btn-sm" onClick={clearAll}>
                <IcTrash size={14}/> {t('hist.clearAll')}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats row */}
      {records.length > 0 && (
        <div className="au d1" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(130px,1fr))',gap:'10px',marginBottom:'1.75rem'}}>
          <StatCard value={records.length} label={t('hist.totalRecords')} accent="var(--green)"/>
          <StatCard value={thisWeek}        label={t('hist.thisWeek')}    accent="var(--sky)"/>
          <StatCard value={cropCount}       label={t('hist.cropRecs')}   accent="var(--green)"/>
          <StatCard value={diseaseCount}    label={t('hist.diseaseScans')} accent="#f87171"/>
        </div>
      )}

      {/* Controls */}
      <div className="au d2" style={{display:'flex',gap:'10px',marginBottom:'1.25rem',flexWrap:'wrap',alignItems:'center'}}>
        <div style={{position:'relative',flex:1,minWidth:200}}>
          <IcSearch size={15} style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--text3)',pointerEvents:'none'}}/>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder={t('market.searchPH')}
            className="input" style={{paddingLeft:'36px'}}/>
        </div>
        <div className="tabs" style={{flexShrink:0}}>
          {FILTERS.map(f=>(
            <button key={f.id} className={`tab ${filter===f.id?'active':''}`} onClick={()=>setFilter(f.id)}>
              {t(f.lk)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="card au d2" style={{padding:'4rem 2rem',textAlign:'center',borderRadius:'16px'}}>
          <div style={{width:56,height:56,borderRadius:'14px',background:'var(--surface2)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 1.25rem'}}>
            <IcHistory size={24} color="var(--text3)"/>
          </div>
          <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'1.0625rem',color:'var(--text)',marginBottom:'6px'}}>
            {records.length === 0 ? t('hist.empty') : t('hist.noFilter')}
          </p>
          <p style={{color:'var(--text3)',fontSize:'0.875rem',maxWidth:360,margin:'0 auto'}}>
            {records.length === 0 ? t('hist.emptyDesc') : ''}
          </p>
          {records.length === 0 && (
            <div style={{display:'flex',gap:'10px',justifyContent:'center',marginTop:'1.5rem',flexWrap:'wrap'}}>
              {[
                {path:'/crop-recommendation',   label:'Try Crop AI'},
                {path:'/disease-detection',     label:'Scan Disease'},
                {path:'/yield-profit',          label:'Calculate Yield'},
              ].map(a=>(
                <a key={a.path} href={a.path} className="btn btn-secondary btn-sm" style={{textDecoration:'none'}}>{a.label}</a>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="au d2 table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('hist.date')}</th>
                <th>{t('hist.type')}</th>
                <th>{t('hist.result')}</th>
                <th>{t('hist.confidence')}</th>
                <th style={{width:80}}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => {
                const cfg = TYPE_CONFIG[r.type] || TYPE_CONFIG.crop
                const isHealthy = r.type==='disease' && r.details.is_healthy
                return (
                  <tr key={r.id}>
                    <td>
                      <p style={{color:'var(--text)',fontWeight:500,fontSize:'0.875rem'}}>
                        {new Date(r.timestamp).toLocaleDateString()}
                      </p>
                      <p style={{color:'var(--text3)',fontSize:'0.75rem',marginTop:'2px'}}>
                        {new Date(r.timestamp).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}
                      </p>
                    </td>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:'7px'}}>
                        <div style={{width:28,height:28,borderRadius:'7px',background:`${cfg.accent}18`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                          <cfg.Icon size={14} color={cfg.accent}/>
                        </div>
                        <span className={`tag ${cfg.tagCls}`}>{cfg.label}</span>
                      </div>
                    </td>
                    <td>
                      <p style={{color:'var(--text)',fontWeight:600,fontSize:'0.875rem'}}>
                        {r.result}
                      </p>
                      {r.type==='disease' && (
                        <div style={{display:'flex',alignItems:'center',gap:'4px',marginTop:'3px'}}>
                          {isHealthy
                            ? <><IcCheck size={12} color="var(--green)"/><span style={{fontSize:'0.75rem',color:'var(--green)'}}>Healthy</span></>
                            : <><IcAlert size={12} color="var(--red)"/><span style={{fontSize:'0.75rem',color:'var(--red)'}}>Disease</span></>
                          }
                        </div>
                      )}
                      {r.type==='yield' && r.details.crop && (
                        <p style={{fontSize:'0.75rem',color:'var(--text3)',marginTop:'2px'}}>{r.details.crop}</p>
                      )}
                    </td>
                    <td>
                      {r.details.confidence
                        ? <span style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'0.9375rem',color:r.details.confidence>85?'var(--green)':r.details.confidence>70?'var(--gold)':'var(--red)'}}>{r.details.confidence}%</span>
                        : <span style={{color:'var(--text3)'}}>—</span>
                      }
                    </td>
                    <td>
                      <button className="btn btn-ghost btn-icon-sm" onClick={()=>deleteOne(r.id)} style={{color:'var(--text3)'}}
                        onMouseEnter={e=>e.currentTarget.style.color='var(--red)'}
                        onMouseLeave={e=>e.currentTarget.style.color='var(--text3)'}>
                        <IcTrash size={14}/>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Demo records for first-time users */}
      {records.length === 0 && (
        <div className="au d3" style={{marginTop:'1.5rem'}}>
          <div className="alert alert-info" style={{borderRadius:'12px'}}>
            <IcAlert size={16} style={{color:'var(--sky)',marginTop:'1px',flexShrink:0}}/>
            <p style={{fontSize:'0.875rem',color:'var(--text2)',lineHeight:1.5}}>
              Records are saved automatically when you use the <strong style={{color:'var(--text)'}}>Crop Recommendation</strong>, <strong style={{color:'var(--text)'}}>Disease Detection</strong>, or <strong style={{color:'var(--text)'}}>Yield Prediction</strong> features. No sign-in required — data is stored in your browser.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
