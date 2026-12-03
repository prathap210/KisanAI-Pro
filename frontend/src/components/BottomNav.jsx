import React from 'react'
import {Link,useLocation} from 'react-router-dom'
import {useLanguage} from '../context/LanguageContext'
import {IcHome,IcLeaf,IcMicroscope,IcCloud,IcDollar} from './Icons'
const TABS=[
  {path:'/',icon:IcHome,lk:'nav.home'},
  {path:'/crop-recommendation',icon:IcLeaf,lk:'nav.cropRec'},
  {path:'/disease-detection',icon:IcMicroscope,lk:'nav.diseaseDetect'},
  {path:'/weather',icon:IcCloud,lk:'nav.weather'},
  {path:'/market',icon:IcDollar,lk:'nav.market'},
]
export default function BottomNav(){
  const loc=useLocation()
  const{t}=useLanguage()
  return(
    <nav className="bnav">
      {TABS.map(({path,icon:Icon,lk})=>(
        <Link key={path} to={path} className={`bni ${loc.pathname===path?'active':''}`}>
          <Icon size={20}/>
          <span>{t(lk)}</span>
        </Link>
      ))}
    </nav>
  )
}
