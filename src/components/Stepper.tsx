import React from 'react'
export function Stepper({step}:{step:number}){
  return (
    <div className="tw-flex tw-gap-2 tw-mb-4" aria-label="Progreso">
      {[1,2,3,4,5,6,7].map(n=>
        <div key={n} className={`tw-h-2 tw-flex-1 tw-rounded-full ${n<=step?'tw-bg-indigo-500':'tw-bg-slate-200'}`}></div>
      )}
    </div>
  )
}
