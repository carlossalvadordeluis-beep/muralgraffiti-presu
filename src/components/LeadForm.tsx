import React, { useState } from 'react'
import { Button } from './Ui'

export default function LeadForm({ data, onDone }:{ data:any, onDone:()=>void }){
  const [sending, setSending] = useState(false)
  const [ok, setOk] = useState(false)

  async function submit(){
    setSending(true)
    try{
      const wpApi = process.env.NEXT_PUBLIC_WP_API_BASE || ''
      const res = await fetch(wpApi + '/wp-json/mural-presu/v1/lead', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) })
      if(!res.ok) throw new Error('Error guardando lead')
      setOk(true); onDone()
    }catch(e){
      alert('No se pudo enviar el lead. Revisa la URL de WordPress en el .env y CORS.');
    }finally{ setSending(false) }
  }

  return (
    <div className="tw-flex tw-items-center tw-gap-3">
      <Button onClick={submit} disabled={sending||ok}>{sending?'Enviando…': ok?'Enviado ✓':'Solicitar presupuesto'}</Button>
      <span className="tw-text-xs tw-text-slate-600">Al enviar aceptas nuestra <a href="https://muralgraffiti.es/politica-de-cookies/" target="_blank" className="tw-underline">Política de Privacidad</a>.</span>
    </div>
  )
}
