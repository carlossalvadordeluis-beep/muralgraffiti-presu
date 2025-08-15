import React, { useMemo, useState } from 'react'
import { Card, StepTitle, RadioCard, NumberField, Button } from './Ui'
import { Stepper } from './Stepper'
import UploadAndMockup from './UploadAndMockup'
import PriceBreakdown from './PriceBreakdown'
import { parseNum, calcularPrecio } from './utils'

export default function PresupuestoApp(){
  const [step, setStep] = useState(1)
  const [tipo, setTipo] = useState('')
  const [mural, setMural] = useState('')
  const [alto, setAlto] = useState('')
  const [ancho, setAncho] = useState('')
  const [estado, setEstado] = useState('')
  const [diseno, setDiseno] = useState('vosotrosdiseno')
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [ciudad, setCiudad] = useState('')
  const [legales, setLegales] = useState(false)
  const [images, setImages] = useState<{wallUrl:string, muralUrl?:string}>({ wallUrl:'' })

  const m2 = useMemo(()=> parseNum(alto) * parseNum(ancho), [alto, ancho])
  const { precioM2, extraM2, extraDiseno, total } = useMemo(()=> calcularPrecio(m2, estado as any, diseno as any), [m2, estado, diseno])

  function next(){ setStep(s=> Math.min(7, s+1)) }
  function back(){ setStep(s=> Math.max(1, s-1)) }

  function canNext(){
    if(step===1) return !!tipo
    if(step===2) return !!mural
    if(step===3) return m2>0
    if(step===4) return !!estado
    if(step===5) return !!diseno
    if(step===6) return !!images.wallUrl
    if(step===7) return !!(nombre&&email&&legales)
    return true
  }

  const leadPayload = {
    tipo, mural, alto, ancho, estado, diseno, nombre, email, telefono, ciudad, metros: m2, precio: total,
    wallImage: images.wallUrl, mockupImage: images.muralUrl || ''
  }

  return (
    <div className="tw-max-w-4xl tw-mx-auto tw-space-y-4 tw-p-3">
      <Stepper step={step} />
      {step===1 && (
        <Card>
          <StepTitle n={1}>Tipo de fachada que quieres pintar</StepTitle>
          <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-3">
            <RadioCard name="tipo" value="interior" checked={tipo==='interior'} onChange={setTipo} imgSrc="/ui/interior.jpg.webp" label="Interior"/>
            <RadioCard name="tipo" value="exterior" checked={tipo==='exterior'} onChange={setTipo} imgSrc="/ui/exterior.jpg.webp" label="Exterior"/>
            <RadioCard name="tipo" value="grandesdimensiones" checked={tipo==='grandesdimensiones'} onChange={setTipo} imgSrc="/ui/grandesdimensiones.jpg.webp" label="Grandes dimensiones"/>
          </div>
          <div className="tw-flex tw-justify-between tw-mt-4">
            <span></span><Button onClick={next} disabled={!canNext()}>Siguiente</Button>
          </div>
        </Card>
      )}

      {step===2 && (
        <Card>
          <StepTitle n={2}>¿Qué tipo de mural te gustaría?</StepTitle>
          <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-4 tw-gap-3">
            <RadioCard name="mural" value="naturaleza" checked={mural==='naturaleza'} onChange={setMural} imgSrc="/ui/naturaleza.jpg.webp" label="Naturaleza"/>
            <RadioCard name="mural" value="realismo" checked={mural==='realismo'} onChange={setMural} imgSrc="/ui/realismo.jpg.webp" label="Realismo"/>
            <RadioCard name="mural" value="graffiti" checked={mural==='graffiti'} onChange={setMural} imgSrc="/ui/graffiti.jpg.webp" label="Graffiti"/>
            <RadioCard name="mural" value="ilustracion" checked={mural==='ilustracion'} onChange={setMural} imgSrc="/ui/ilustracion.jpg" label="Ilustración"/>
          </div>
          <div className="tw-flex tw-justify-between tw-mt-4">
            <Button onClick={back}>Atrás</Button>
            <Button onClick={next} disabled={!canNext()}>Siguiente</Button>
          </div>
        </Card>
      )}

      {step===3 && (
        <Card>
          <StepTitle n={3}>Dimensiones aproximadas (Alto x Ancho en metros)</StepTitle>
          <div className="tw-flex tw-items-end tw-gap-4">
            <NumberField label="Alto" value={alto} onChange={setAlto} />
            <NumberField label="Ancho" value={ancho} onChange={setAncho} />
            <img src="/ui/altoporancho.jpg.webp" alt="Alto x Ancho" className="tw-w-16 tw-h-auto tw-rounded-lg"/>
            <div className="tw-text-sm tw-text-slate-600">m²: <strong>{m2.toLocaleString('es-ES', {maximumFractionDigits:2})}</strong></div>
          </div>
          <div className="tw-flex tw-justify-between tw-mt-4">
            <Button onClick={back}>Atrás</Button>
            <Button onClick={next} disabled={!canNext()}>Siguiente</Button>
          </div>
        </Card>
      )}

      {step===4 && (
        <Card>
          <StepTitle n={4}>¿En qué estado se encuentra la pared?</StepTitle>
          <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-3">
            <RadioCard name="estado" value="buenestado" checked={estado==='buenestado'} onChange={setEstado} imgSrc="/ui/buenestado.jpg.webp" label="Buen estado"/>
            <RadioCard name="estado" value="malestado" checked={estado==='malestado'} onChange={setEstado} imgSrc="/ui/malestado.jpg.webp" label="Mal estado"/>
          </div>
          <div className="tw-flex tw-justify-between tw-mt-4">
            <Button onClick={back}>Atrás</Button>
            <Button onClick={next} disabled={!canNext()}>Siguiente</Button>
          </div>
        </Card>
      )}

      {step===5 && (
        <Card>
          <StepTitle n={5}>¿Quién hace el diseño?</StepTitle>
          <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-3">
            <RadioCard name="diseno" value="vosotrosdiseno" checked={diseno==='vosotrosdiseno'} onChange={setDiseno} imgSrc="/ui/realismo.jpg.webp" label="Quiero que lo hagáis a medida"/>
            <RadioCard name="diseno" value="disenopropio" checked={diseno==='disenopropio'} onChange={setDiseno} imgSrc="/ui/graffiti.jpg.webp" label="Tengo una idea propia"/>
          </div>
          <div className="tw-flex tw-justify-between tw-mt-4">
            <Button onClick={back}>Atrás</Button>
            <Button onClick={next} disabled={!canNext()}>Siguiente</Button>
          </div>
        </Card>
      )}

      {step===6 && (
        <Card>
          <StepTitle n={6}>IA: sube tu pared y genera un ejemplo</StepTitle>
          <UploadAndMockup onImages={setImages} />
          <div className="tw-flex tw-justify-between tw-mt-4">
            <Button onClick={back}>Atrás</Button>
            <Button onClick={next} disabled={!canNext()}>Siguiente</Button>
          </div>
        </Card>
      )}

      {step===7 && (
        <Card>
          <StepTitle n={7}>Resultado y contacto</StepTitle>
          <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-4">
            <div>
              <PriceBreakdown m2={m2} precioM2={precioM2} extraM2={extraM2} extraDiseno={extraDiseno} total={total} />
            </div>
            <div className="tw-space-y-3">
              <div className="tw-grid tw-grid-cols-2 tw-gap-3">
                <label className="tw-text-sm">Nombre*
                  <input className="tw-border tw-border-slate-300 tw-rounded-xl tw-px-3 tw-py-2 tw-w-full" value={nombre} onChange={e=>setNombre(e.target.value)} />
                </label>
                <label className="tw-text-sm">Email*
                  <input type="email" className="tw-border tw-border-slate-300 tw-rounded-xl tw-px-3 tw-py-2 tw-w-full" value={email} onChange={e=>setEmail(e.target.value)} />
                </label>
                <label className="tw-text-sm">Teléfono
                  <input className="tw-border tw-border-slate-300 tw-rounded-xl tw-px-3 tw-py-2 tw-w-full" value={telefono} onChange={e=>setTelefono(e.target.value)} />
                </label>
                <label className="tw-text-sm">Ciudad
                  <input className="tw-border tw-border-slate-300 tw-rounded-xl tw-px-3 tw-py-2 tw-w-full" value={ciudad} onChange={e=>setCiudad(e.target.value)} />
                </label>
              </div>
              <label className="tw-flex tw-items-center tw-gap-2 tw-text-sm">
                <input type="checkbox" checked={legales} onChange={e=>setLegales(e.target.checked)} /> Acepto la <a href="https://muralgraffiti.es/politica-de-cookies/" target="_blank" className="tw-underline">Política de Privacidad</a>.
              </label>
              <div className="tw-pt-2">
                <button onClick={async()=>{
                  const wpApi = process.env.NEXT_PUBLIC_WP_API_BASE || ''
                  const res = await fetch(wpApi + '/wp-json/mural-presu/v1/lead', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({
                    tipo, mural, alto, ancho, estado, diseno, nombre, email, telefono, ciudad, metros: m2, precio: total, wallImage: images.wallUrl, mockupImage: images.muralUrl || ''
                  })})
                  if(res.ok){ alert('¡Gracias! Te contactaremos en breve.'); }
                  else{ alert('No se pudo enviar. Revisa configuración del plugin en WordPress y CORS.'); }
                }} disabled={!nombre||!email||!legales} className="tw-inline-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-xl tw-px-4 tw-py-2 tw-border tw-border-transparent tw-bg-indigo-600 tw-text-white hover:tw-bg-indigo-700 disabled:tw-opacity-50 disabled:tw-cursor-not-allowed tw-transition">Solicitar presupuesto</button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
