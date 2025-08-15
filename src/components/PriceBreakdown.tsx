import React from 'react'
import { fmtEUR } from './utils'

export default function PriceBreakdown({ m2, precioM2, extraM2, extraDiseno, total }:{ m2:number, precioM2:number, extraM2:number, extraDiseno:number, total:number }){
  return (
    <div className="tw-text-sm tw-leading-6">
      <table className="tw-w-full tw-text-left tw-border-collapse">
        <thead>
          <tr className="tw-text-slate-600">
            <th className="tw-p-2">Concepto</th>
            <th className="tw-p-2 tw-text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr className="tw-border-t tw-border-slate-200">
            <td className="tw-p-2"><strong>Pintura mural</strong><br/>Metros cuadrados: {m2.toLocaleString('es-ES', {maximumFractionDigits:2})} m²</td>
            <td className="tw-p-2 tw-text-right">{fmtEUR(precioM2*m2)}</td>
          </tr>
          <tr className="tw-border-t tw-border-slate-200">
            <td className="tw-p-2">Estado de la pared</td>
            <td className="tw-p-2 tw-text-right">{fmtEUR(extraM2*m2)}</td>
          </tr>
          <tr className="tw-border-t tw-border-slate-200">
            <td className="tw-p-2">¿Queréis que hagamos el diseño?</td>
            <td className="tw-p-2 tw-text-right">{fmtEUR(extraDiseno)}</td>
          </tr>
          <tr className="tw-border-t tw-border-slate-300 tw-font-semibold">
            <td className="tw-p-2">TOTAL</td>
            <td className="tw-p-2 tw-text-right">{fmtEUR(total)}</td>
          </tr>
        </tbody>
      </table>
      <div className="tw-text-xs tw-text-slate-600 tw-mt-2">
        * En el precio no se incluye el 10% de IVA reducido.<br/>
        * El presupuesto mostrado es una <strong>estimación</strong>. Puede variar tras revisión (estado real de la pared, complejidad del diseño, localización, plataformas elevadoras, etc.).
      </div>
      <div className="tw-mt-4 tw-text-xs tw-text-slate-700 tw-space-y-2">
        <p><strong>¿Qué incluye el presupuesto básico?</strong></p>
        <ol className="tw-list-decimal tw-ml-5 tw-space-y-1">
          <li><strong>Diseño digital</strong>: si elegiste “quiero que hagáis el diseño”, realizamos un montaje digital a medida sobre tu espacio.</li>
          <li><strong>Materiales</strong>: pintura, sprays y desechables están incluidos.</li>
          <li><strong>Desplazamientos</strong>: en general incluidos. Intentamos asignar al mejor artista de tu localidad o nos desplazamos nosotros.</li>
        </ol>
        <p>✔ La oferta incluye: puntos anteriores y la ejecución en el plazo acordado.<br/>✘ No incluye: posibles costes de andamios o elevación, si fueran necesarios.</p>
      </div>
    </div>
  )
}
