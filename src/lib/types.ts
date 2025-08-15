export type TipoFachada = 'interior' | 'exterior' | 'grandesdimensiones'
export type TipoMural = 'naturaleza' | 'realismo' | 'graffiti' | 'ilustracion'
export type EstadoPared = 'buenestado' | 'malestado'
export type Diseno = 'vosotrosdiseno' | 'disenopropio'

export interface PresuForm {
  tipo: TipoFachada | ''
  mural: TipoMural | ''
  alto: string
  ancho: string
  estado: EstadoPared | ''
  diseno: Diseno | ''
  nombre: string
  email: string
  telefono: string
  ciudad: string
  legales: boolean
}
