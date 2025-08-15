import React, { useRef, useState, useEffect } from 'react'
import { Button } from './Ui'

export default function UploadAndMockup({ onImages }:{ onImages:(data:{wallUrl:string, muralUrl?:string})=>void }){
  const [wallUrl, setWallUrl] = useState<string>('')
  const [muralUrl, setMuralUrl] = useState<string>('')
  const [prompt, setPrompt] = useState('Graffiti urbano colorido con temática naturaleza')
  const [loading, setLoading] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(()=>{ onImages({ wallUrl, muralUrl }) }, [wallUrl, muralUrl])

  function onUpload(e: React.ChangeEvent<HTMLInputElement>){
    const f = e.target.files?.[0]; if(!f) return
    const url = URL.createObjectURL(f)
    setWallUrl(url)
  }

  async function generate(){
    if(!wallUrl) return
    setLoading(true)
    try{
      const res = await fetch('/api/mockup', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ prompt })})
      if(!res.ok) throw new Error('IA error')
      const data = await res.json()
      setMuralUrl(data.imageUrl)
    }catch(err){
      alert('No se pudo generar la imagen de ejemplo. Revisa la clave/servicio de IA en el servidor.')
    }finally{ setLoading(false) }
  }

  // Controles simples de overlay (pos/escala/rotación)
  const [tx,setTx] = useState(0), [ty,setTy] = useState(0), [scale,setScale] = useState(1), [rot,setRot] = useState(0), [opacity,setOpacity] = useState(0.85)

  useEffect(()=>{
    const el = overlayRef.current
    if(!el) return
    el.style.transform = `translate(${tx}px, ${ty}px) scale(${scale}) rotate(${rot}deg)`
    el.style.opacity = String(opacity)
  }, [tx,ty,scale,rot,opacity])

  return (
    <div className="tw-flex tw-flex-col tw-gap-3">
      <div className="tw-flex tw-flex-wrap tw-gap-3 tw-items-end">
        <label className="tw-flex tw-flex-col tw-gap-1">
          <span className="tw-text-sm tw-text-slate-700">Sube una foto de tu pared</span>
          <input type="file" accept="image/*" onChange={onUpload} />
        </label>
        <label className="tw-flex-1 tw-flex tw-flex-col tw-gap-1">
          <span className="tw-text-sm tw-text-slate-700">Describe el mural (prompt)</span>
          <input className="tw-border tw-border-slate-300 tw-rounded-xl tw-px-3 tw-py-2" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Ej: mural realista con flores y aves..."/>
        </label>
        <Button onClick={generate} disabled={!wallUrl || loading}>{loading?'Generando…':'Generar fotomontaje (IA)'}</Button>
      </div>

      <div className="tw-rounded-2xl tw-overflow-hidden tw-border tw-border-slate-200 tw-relative tw-bg-slate-50 tw-min-h-[280px]">
        {wallUrl ? (
          <div className="tw-relative">
            <img ref={imgRef} src={wallUrl} alt="Pared" className="tw-w-full tw-h-auto tw-block"/>
            {muralUrl && (
              <div ref={overlayRef} className="tw-absolute tw-top-1/2 tw-left-1/2 tw-origin-center" style={{mixBlendMode:'multiply'}}>
                <img src={muralUrl} alt="Mockup mural" className="tw-max-w-[60vw] tw-pointer-events-none" />
              </div>
            )}
          </div>
        ) : (
          <div className="tw-p-6 tw-text-slate-500">Sube una foto de tu pared para previsualizar el mural con IA.</div>
        )}
      </div>

      {muralUrl && (
        <div className="tw-grid tw-grid-cols-2 md:tw-grid-cols-5 tw-gap-3">
          <label className="tw-text-sm">X
            <input type="range" min="-400" max="400" value={tx} onChange={e=>setTx(parseInt(e.target.value))} className="tw-w-full"/>
          </label>
          <label className="tw-text-sm">Y
            <input type="range" min="-400" max="400" value={ty} onChange={e=>setTy(parseInt(e.target.value))} className="tw-w-full"/>
          </label>
          <label className="tw-text-sm">Escala
            <input type="range" min="0.2" max="3" step="0.01" value={scale} onChange={e=>setScale(parseFloat(e.target.value))} className="tw-w-full"/>
          </label>
          <label className="tw-text-sm">Rotación
            <input type="range" min="-45" max="45" step="1" value={rot} onChange={e=>setRot(parseInt(e.target.value))} className="tw-w-full"/>
          </label>
          <label className="tw-text-sm">Opacidad
            <input type="range" min="0.1" max="1" step="0.01" value={opacity} onChange={e=>setOpacity(parseFloat(e.target.value))} className="tw-w-full"/>
          </label>
        </div>
      )}
    </div>
  )
}
