import React,{useState,useRef,useCallback,useEffect} from 'react'
import axios from 'axios'
import {useLanguage} from '../context/LanguageContext'
import LoadingSpinner,{ButtonSpinner} from '../components/LoadingSpinner'
import {showToast} from '../components/Toast'
import {saveRecord} from './HistoryPage'
import {IcCamera,IcUpload,IcX,IcCheck,IcAlert,IcMicroscope} from '../components/Icons'
const API=import.meta.env.VITE_API_URL||'http://localhost:5000'

function CameraCapture({onCapture,t}){
  const videoRef=useRef(null),canvasRef=useRef(null),streamRef=useRef(null)
  const[active,setActive]=useState(false)
  const[facing,setFacing]=useState('environment')
  const[capturing,setCapturing]=useState(false)
  const[err,setErr]=useState(null)
  const start=async(fm=facing)=>{
    if(streamRef.current)streamRef.current.getTracks().forEach(t=>t.stop())
    setErr(null)
    try{
      const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:fm,width:{ideal:1280},height:{ideal:720}},audio:false})
      streamRef.current=s
      if(videoRef.current){videoRef.current.srcObject=s;videoRef.current.play()}
      setActive(true)
    }catch{setErr(t('disease.camErr'));showToast(t('disease.camUnavail'),'error')}
  }
  const stop=()=>{if(streamRef.current)streamRef.current.getTracks().forEach(t=>t.stop());streamRef.current=null;setActive(false)}
  useEffect(()=>()=>stop(),[])
  const flip=async()=>{const n=facing==='environment'?'user':'environment';setFacing(n);await start(n)}
  const capture=()=>{
    if(!videoRef.current||!canvasRef.current)return;setCapturing(true)
    const v=videoRef.current,c=canvasRef.current
    c.width=v.videoWidth||640;c.height=v.videoHeight||480
    c.getContext('2d').drawImage(v,0,0,c.width,c.height)
    c.toBlob(blob=>{
      if(!blob){showToast('Capture failed','error');setCapturing(false);return}
      const f=new File([blob],`cap_${Date.now()}.jpg`,{type:'image/jpeg'})
      stop();onCapture(f,URL.createObjectURL(blob));setCapturing(false)
    },'image/jpeg',0.92)
  }
  if(err) return(
    <div style={{padding:'2rem',textAlign:'center',borderRadius:'12px',background:'rgba(239,68,68,0.06)',border:'1px dashed rgba(239,68,68,0.25)'}}>
      <p style={{color:'var(--text2)',fontSize:'0.875rem',marginBottom:'1rem'}}>{err}</p>
      <button className="btn btn-secondary btn-sm" onClick={()=>start()}>{t('disease.tryAgain')}</button>
    </div>
  )
  if(!active) return(
    <div style={{padding:'2.5rem',textAlign:'center',borderRadius:'12px',background:'var(--surface)',border:'1px dashed var(--border2)'}}>
      <div style={{width:52,height:52,borderRadius:'14px',background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.18)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 1rem'}}>
        <IcCamera size={24} color="var(--green)"/>
      </div>
      <p style={{fontWeight:600,color:'var(--text)',marginBottom:'4px'}}>{t('disease.camMode')}</p>
      <p style={{fontSize:'0.8125rem',color:'var(--text3)',marginBottom:'1.25rem'}}>{t('disease.camDesc')}</p>
      <button className="btn btn-primary" onClick={()=>start()}><IcCamera size={15}/>{t('disease.openCam')}</button>
    </div>
  )
  return(
    <div style={{borderRadius:'12px',overflow:'hidden',position:'relative',background:'#000',border:'1px solid var(--border)'}}>
      <video ref={videoRef} autoPlay playsInline muted style={{width:'100%',maxHeight:300,objectFit:'cover',display:'block'}}/>
      {/* Frame overlay */}
      <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',pointerEvents:'none'}}>
        <div style={{width:160,height:160,border:'2px solid var(--green)',borderRadius:'12px',boxShadow:'0 0 0 9999px rgba(0,0,0,0.4)'}}/>
      </div>
      <p style={{position:'absolute',top:10,left:'50%',transform:'translateX(-50%)',background:'rgba(0,0,0,0.6)',color:'rgba(255,255,255,0.85)',padding:'4px 12px',borderRadius:'20px',fontSize:'0.75rem',fontWeight:500,whiteSpace:'nowrap',backdropFilter:'blur(8px)'}}>{t('disease.camHint')}</p>
      <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'12px 16px',display:'flex',alignItems:'center',justifyContent:'space-between',background:'linear-gradient(transparent,rgba(0,0,0,0.7))'}}>
        <button onClick={stop} className="btn btn-danger btn-sm" style={{borderRadius:'8px'}}>
          <IcX size={14}/> Close
        </button>
        <button onClick={capture} disabled={capturing}
          style={{width:56,height:56,borderRadius:'50%',background:'var(--green)',border:'3px solid rgba(255,255,255,0.3)',display:'flex',alignItems:'center',justifyContent:'center',cursor:capturing?'not-allowed':'pointer',transition:'all 0.2s',boxShadow:'0 0 20px rgba(34,197,94,0.5)'}}>
          {capturing?<span style={{width:18,height:18,borderRadius:'50%',border:'2px solid rgba(5,46,16,0.3)',borderTopColor:'#052e10',animation:'spin 0.7s linear infinite',display:'block'}}/>:<IcCamera size={22} color="#052e10"/>}
        </button>
        <button onClick={flip} className="btn btn-secondary btn-sm" style={{borderRadius:'8px'}}>
          Flip
        </button>
      </div>
      <canvas ref={canvasRef} style={{display:'none'}}/>
    </div>
  )
}

export default function DiseaseDetectionPage(){
  const{t}=useLanguage()
  const[mode,setMode]=useState('camera')
  const[file,setFile]=useState(null)
  const[preview,setPreview]=useState(null)
  const[loading,setLoading]=useState(false)
  const[result,setResult]=useState(null)
  const[dragging,setDragging]=useState(false)
  const inputRef=useRef()
  const reset=()=>{setFile(null);setPreview(null);setResult(null)}
  const handleFile=f=>{
    if(!f)return
    if(!['image/jpeg','image/jpg','image/png','image/webp'].includes(f.type)){showToast('Use JPG or PNG','error');return}
    if(f.size>10*1024*1024){showToast('Max 10MB','error');return}
    setFile(f);setPreview(URL.createObjectURL(f));setResult(null)
  }
  const onDrop=useCallback(e=>{e.preventDefault();setDragging(false);handleFile(e.dataTransfer.files[0])},[])
  const analyze=async()=>{
    if(!file)return;setLoading(true);setResult(null)
    try{
      const fd=new FormData();fd.append('image',file)
      const r=await axios.post(`${API}/api/predict_disease`,fd,{headers:{'Content-Type':'multipart/form-data'}})
      setResult(r.data)
      saveRecord('disease',r.data.disease_name?.replace(/_/g,' ')||'Unknown',{confidence:r.data.confidence,is_healthy:r.data.is_healthy,severity:r.data.severity})
      showToast(r.data.is_healthy?'Plant looks healthy!':r.data.disease_name,r.data.is_healthy?'success':'warning')
    }catch(err){showToast(err.response?.data?.error||t('common.error'),'error')}
    finally{setLoading(false)}
  }

  const sev={None:'var(--green)',Moderate:'var(--gold)',High:'var(--red)'}
  return(
    <div className="page">
      <div className="page-header au">
        <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'8px'}}>
          <div style={{width:40,height:40,borderRadius:'10px',background:'rgba(248,113,113,0.1)',border:'1px solid rgba(248,113,113,0.2)',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <IcMicroscope size={20} color="#f87171"/>
          </div>
          <h1 style={{fontFamily:'var(--font)',fontWeight:800,fontSize:'1.75rem',color:'var(--text)',letterSpacing:'-0.03em'}}>{t('disease.title')}</h1>
        </div>
        <p style={{color:'var(--text3)',fontSize:'0.9375rem',marginTop:'4px'}}>{t('disease.subtitle')}</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.25rem',alignItems:'start'}}>
        {/* Left */}
        <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
          {/* Mode selector */}
          <div className="card au d1" style={{padding:'12px',borderRadius:'12px'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'6px'}}>
              {[{id:'camera',lk:'disease.camMode',Icon:IcCamera},{id:'upload',lk:'disease.upMode',Icon:IcUpload}].map(m=>(
                <button key={m.id} onClick={()=>{setMode(m.id);reset()}}
                  style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',padding:'10px',borderRadius:'8px',border:'none',cursor:'pointer',fontFamily:'var(--font)',fontWeight:600,fontSize:'0.875rem',transition:'all 0.15s',
                    background:mode===m.id?'rgba(34,197,94,0.1)':'transparent',
                    color:mode===m.id?'var(--green)':'var(--text3)',
                    outline:mode===m.id?'1px solid rgba(34,197,94,0.3)':'none'}}>
                  <m.Icon size={15}/>{t(m.lk)}
                </button>
              ))}
            </div>
          </div>

          {/* Camera or upload */}
          {!preview&&mode==='camera'&&<div className="au d1"><CameraCapture onCapture={(f,u)=>{setFile(f);setPreview(u)}} t={t}/></div>}
          {!preview&&mode==='upload'&&(
            <div className="au d1"
              onDrop={onDrop} onDragOver={e=>{e.preventDefault();setDragging(true)}} onDragLeave={()=>setDragging(false)}
              onClick={()=>inputRef.current?.click()}
              style={{padding:'2.5rem',textAlign:'center',borderRadius:'12px',cursor:'pointer',transition:'all 0.15s',
                background:dragging?'rgba(34,197,94,0.05)':'var(--surface)',
                border:`1.5px dashed ${dragging?'var(--green)':'var(--border2)'}`}}>
              <div style={{width:48,height:48,borderRadius:'12px',background:'var(--surface2)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 12px'}}><IcUpload size={22} color="var(--text3)"/></div>
              <p style={{fontWeight:600,color:'var(--text)',marginBottom:'4px'}}>{t('disease.upload')}</p>
              <p style={{fontSize:'0.8125rem',color:'var(--text3)'}}>{t('disease.uploadDesc')}</p>
            </div>
          )}
          <input ref={inputRef} type="file" accept="image/*" style={{display:'none'}} onChange={e=>handleFile(e.target.files[0])}/>

          {preview&&(
            <div className="au" style={{borderRadius:'12px',overflow:'hidden',position:'relative',border:'1px solid var(--border)'}}>
              <img src={preview} alt="Preview" style={{width:'100%',maxHeight:260,objectFit:'contain',display:'block',background:'rgba(0,0,0,0.4)'}}/>
              <button onClick={reset} style={{position:'absolute',top:8,right:8,width:28,height:28,borderRadius:'8px',background:'rgba(0,0,0,0.6)',border:'none',color:'#fff',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(8px)'}}>
                <IcX size={13}/>
              </button>
              <span style={{position:'absolute',top:8,left:8,padding:'3px 10px',borderRadius:'6px',background:'rgba(0,0,0,0.6)',fontSize:'0.75rem',fontWeight:500,color:'rgba(255,255,255,0.8)',backdropFilter:'blur(8px)'}}>
                {mode==='camera'?t('disease.camSrc'):t('disease.upSrc')}
              </span>
            </div>
          )}

          {preview&&!loading&&!result&&(
            <button onClick={analyze} className="btn btn-primary btn-full" style={{height:44}}>
              <IcMicroscope size={15}/>{t('disease.analyze')}
            </button>
          )}
          {result&&(
            <button onClick={reset} className="btn btn-secondary btn-full" style={{height:44}}>
              {mode==='camera'?t('disease.newCam'):t('disease.newImg')}
            </button>
          )}

          {/* Tips */}
          <div className="card" style={{padding:'1rem 1.25rem',borderRadius:'12px'}}>
            <p style={{fontWeight:600,color:'var(--text)',fontSize:'0.8125rem',marginBottom:'8px'}}>{t('disease.tips')}</p>
            <div style={{display:'flex',flexDirection:'column',gap:'5px'}}>
              {[t('disease.tip1'),t('disease.tip2'),t('disease.tip3'),t('disease.tip4')].map((tip,i)=>(
                <p key={i} style={{fontSize:'0.8125rem',color:'var(--text3)',lineHeight:1.5}}>{tip}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Right - result */}
        <div className="au d2">
          {loading&&<div className="card" style={{borderRadius:'16px'}}><LoadingSpinner message={t('disease.analyzing')}/></div>}
          {!loading&&!result&&(
            <div className="card" style={{padding:'3rem 2rem',borderRadius:'16px',textAlign:'center',border:`1px dashed ${result?'rgba(34,197,94,0.2)':'var(--border)'}`}}>
              <div style={{width:52,height:52,borderRadius:'14px',background:'var(--surface2)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 1rem'}}><IcMicroscope size={24} color="var(--text3)"/></div>
              <p style={{fontWeight:600,color:'var(--text2)',marginBottom:'4px'}}>{!preview?t('disease.emptyT'):t('disease.readyT')}</p>
              <p style={{fontSize:'0.875rem',color:'var(--text3)'}}>{!preview?t('disease.emptyD'):t('disease.readyD')}</p>
            </div>
          )}
          {!loading&&result&&(
            <div className="card asi" style={{padding:'1.75rem',borderRadius:'16px',border:`1px solid ${result.is_healthy?'rgba(34,197,94,0.25)':'rgba(248,113,113,0.25)'}`}}>
              <div style={{display:'flex',alignItems:'center',gap:'12px',paddingBottom:'1.25rem',borderBottom:'1px solid var(--border)',marginBottom:'1.25rem'}}>
                <div style={{width:44,height:44,borderRadius:'12px',background:result.is_healthy?'rgba(34,197,94,0.1)':'rgba(248,113,113,0.1)',border:`1px solid ${result.is_healthy?'rgba(34,197,94,0.2)':'rgba(248,113,113,0.2)'}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  {result.is_healthy?<IcCheck size={22} color="var(--green)"/>:<IcAlert size={22} color="#f87171"/>}
                </div>
                <div>
                  <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'1rem',color:'var(--text)',letterSpacing:'-0.02em'}}>{result.is_healthy?t('disease.healthy'):result.disease_name?.replace(/_/g,' ')}</p>
                  <p style={{fontSize:'0.75rem',color:'var(--text3)',marginTop:'2px'}}>{t('disease.result')}</p>
                </div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'8px',marginBottom:'1.25rem'}}>
                {[
                  {l:t('disease.plant'),      v:result.plant,        c:'var(--text)'},
                  {l:t('disease.confidence'), v:`${result.confidence}%`, c:result.confidence>85?'var(--green)':'var(--gold)'},
                  {l:t('disease.severity'),   v:result.severity,     c:sev[result.severity]||'var(--text)'},
                ].map(b=>(
                  <div key={b.l} style={{padding:'10px',borderRadius:'8px',background:'var(--surface)',border:'1px solid var(--border)',textAlign:'center'}}>
                    <p style={{fontFamily:'var(--font)',fontWeight:700,fontSize:'0.875rem',color:b.c,lineHeight:1}}>{b.v}</p>
                    <p style={{fontSize:'0.7rem',color:'var(--text3)',marginTop:'3px'}}>{b.l}</p>
                  </div>
                ))}
              </div>
              {!result.is_healthy&&(
                <div style={{padding:'14px',borderRadius:'10px',background:'rgba(234,179,8,0.06)',border:'1px solid rgba(234,179,8,0.18)'}}>
                  <p style={{fontWeight:700,fontSize:'0.8125rem',color:'var(--gold)',marginBottom:'6px'}}>{t('disease.remedy')}</p>
                  <p style={{fontSize:'0.875rem',color:'var(--text2)',lineHeight:1.6}}>{result.remedy}</p>
                </div>
              )}
              {result.is_healthy&&(
                <div style={{padding:'12px 14px',borderRadius:'10px',background:'rgba(34,197,94,0.06)',border:'1px solid rgba(34,197,94,0.18)'}}>
                  <div style={{display:'flex',gap:'8px',alignItems:'flex-start'}}>
                    <IcCheck size={15} color="var(--green)" style={{marginTop:'1px',flexShrink:0}}/>
                    <p style={{fontSize:'0.875rem',color:'var(--text2)',lineHeight:1.55}}>{t('disease.healthyMsg')}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
