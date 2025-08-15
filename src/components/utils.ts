export function parseNum(val: string): number { return parseFloat((val||'').replace(',', '.')) || 0 }

export function calcularPrecio(m2: number, estado: 'buenestado'|'malestado'|'' , diseno: 'vosotrosdiseno'|'disenopropio'|''): {precioM2:number, extraM2:number, extraDiseno:number, total:number} {
  let precioM2 = 0
  if (m2 <= 5) precioM2 = 100
  else if (m2 <= 20) precioM2 = 80
  else if (m2 <= 60) precioM2 = 60
  else precioM2 = 50
  const extraM2 = estado === 'malestado' ? 6 : 0
  const extraDiseno = diseno === 'vosotrosdiseno' ? 150 : 0
  const total = m2 * (precioM2 + extraM2) + extraDiseno
  return { precioM2, extraM2, extraDiseno, total }
}

export const fmtEUR = (n:number) => n.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + '€'
