import React from 'react'

export function Card({children}:{children:React.ReactNode}){
  return <div className="tw-bg-white tw-rounded-2xl tw-shadow tw-p-4 tw-border tw-border-slate-200">{children}</div>
}

export function StepTitle({n, children}:{n:number, children:React.ReactNode}){
  return <h3 className="tw-text-lg tw-font-semibold tw-mb-3">{n} – {children}</h3>
}

export function RadioCard({name, value, checked, onChange, imgSrc, label}:{name:string, value:string, checked:boolean, onChange: (v:string)=>void, imgSrc:string, label:string}){
  return (
    <label className={`tw-flex tw-items-center tw-gap-3 tw-p-2 tw-rounded-xl tw-border ${checked?'tw-border-indigo-500 tw-ring-1 tw-ring-indigo-200':'tw-border-slate-200'} tw-cursor-pointer tw-transition`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={()=>onChange(value)} className="tw-sr-only" />
      <img src={imgSrc} alt={label} className="tw-w-24 tw-h-16 tw-object-cover tw-rounded-lg"/>
      <span className="tw-text-sm tw-font-medium">{label}</span>
    </label>
  )
}

export function NumberField({label, value, onChange}:{label:string,value:string,onChange:(v:string)=>void}){
  return (
    <label className="tw-flex tw-flex-col tw-gap-1">
      <span className="tw-text-sm tw-text-slate-700">{label}</span>
      <input inputMode="decimal" className="tw-border tw-border-slate-300 tw-rounded-xl tw-px-3 tw-py-2 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-indigo-300" value={value} onChange={e=>onChange(e.target.value)} />
    </label>
  )
}

export function Button({children, onClick, type='button', disabled=false}:{children:React.ReactNode, onClick?:()=>void, type?:'button'|'submit', disabled?:boolean}){
  return <button type={type} onClick={onClick} disabled={disabled} className="tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-xl tw-px-4 tw-py-2 tw-border tw-border-transparent tw-bg-indigo-600 tw-text-white hover:tw-bg-indigo-700 disabled:tw-opacity-50 disabled:tw-cursor-not-allowed tw-transition">{children}</button>
}
