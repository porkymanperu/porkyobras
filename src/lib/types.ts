export type TipoObra = 
  | 'mega_obras'
  | 'agua_emergencia'
  | 'hospitales_solidaridad'
  | 'ollas_comunes'
  | 'motos_policia'
  | 'centro_historico'
  | 'anulacion_peajes'
  | 'infraestructura_lima_este'
  | 'infraestructura_lima_sur'
  | 'infraestructura_lima_norte'
  | 'infraestructura_lima_centro'
  | 'parque'

export type EstadoObra = 'adjudicado' | 'en_ejecucion' | 'ejecutado'

export interface Obra {
  id: string
  nombre: string
  descripcion: string
  ubicacion_lat: number
  ubicacion_lng: number
  ubicacion_texto: string
  tipo_obra: TipoObra
  foto_actual_url: string | null
  foto_anterior_url: string | null
  fecha_foto_actual: string | null
  fecha_foto_anterior: string | null
  link_mas_info: string | null
  estado: EstadoObra
  created_at: string
  updated_at: string
}
