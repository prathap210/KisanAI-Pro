import React from 'react'
const I = ({ d, size=16, color='currentColor', ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d={d}/>
  </svg>
)
export const IcHome       = p => <I {...p} d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
export const IcLeaf       = p => <I {...p} d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
export const IcMicroscope = p => <I {...p} d="M6 4h10M6 4l-1 8m11-8l1 8M5 12h14M9 12v4m6-4v4M7 20h10M12 16v4"/>
export const IcBarChart   = p => <I {...p} d="M18 20V10M12 20V4M6 20v-6"/>
export const IcCloud      = p => <I {...p} d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
export const IcDollar     = p => <I {...p} d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
export const IcGov        = p => <I {...p} d="M3 9h18M3 15h18M12 3L3 9v12h18V9L12 3z"/>
export const IcTool       = p => <I {...p} d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
export const IcHistory    = p => <I {...p} d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M12 7v5l4 2"/>
export const IcChat       = p => <I {...p} d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
export const IcX          = p => <I {...p} d="M18 6 6 18M6 6l12 12"/>
export const IcSend       = p => <I {...p} d="m22 2-7 20-4-9-9-4 20-7z"/>
export const IcSearch     = p => <I {...p} d="m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"/>
export const IcChevron    = p => <I {...p} d="m6 9 6 6 6-6"/>
export const IcPlus       = p => <I {...p} d="M12 5v14M5 12h14"/>
export const IcTrash      = p => <I {...p} d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
export const IcDownload   = p => <I {...p} d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5M12 15V3"/>
export const IcCheck      = p => <I {...p} d="m20 6-11 11-5-5"/>
export const IcAlert      = p => <I {...p} d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"/>
export const IcArrow      = p => <I {...p} d="M5 12h14M12 5l7 7-7 7"/>
export const IcGlobe      = p => <I {...p} d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 0c-2.7 0-5 4.5-5 10s2.3 10 5 10 5-4.5 5-10-2.3-10-5-10zM2 12h20"/>
export const IcCamera     = p => (
  <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke={p.color||'currentColor'} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4" fill="none" stroke={p.color||'currentColor'} strokeWidth="1.75"/>
  </svg>
)
export const IcUpload     = p => <I {...p} d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m14-7-5-5-5 5M12 3v12"/>
export const IcFlip       = p => <I {...p} d="M1 4v6h6M23 20v-6h-6"/>
