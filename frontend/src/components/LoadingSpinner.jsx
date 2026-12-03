import React from 'react'
export default function LoadingSpinner({ message }) {
  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'3rem 1rem',gap:'1rem'}} className="ai">
      <div style={{position:'relative',width:48,height:48}}>
        <div style={{position:'absolute',inset:0,borderRadius:'50%',border:'2px solid rgba(34,197,94,0.15)'}}/>
        <div style={{position:'absolute',inset:0,borderRadius:'50%',border:'2px solid transparent',borderTopColor:'var(--green)',animation:'spin 0.8s linear infinite'}}/>
      </div>
      {message && <p style={{color:'var(--text2)',fontSize:'0.875rem',fontWeight:500}}>{message}</p>}
    </div>
  )
}
export function ButtonSpinner() {
  return <span style={{display:'inline-block',width:14,height:14,borderRadius:'50%',border:'2px solid rgba(255,255,255,0.25)',borderTopColor:'currentColor',animation:'spin 0.7s linear infinite',flexShrink:0}}/>
}
