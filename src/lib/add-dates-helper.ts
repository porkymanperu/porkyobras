import { OBRAS_SEED } from './seed-data'
import type { Obra } from './types'

export function addDatesToObras(): Obra[] {
  return OBRAS_SEED.map((obra, index) => {
    const baseDate = new Date(obra.created_at)
    const daysAfterCreation = Math.floor(Math.random() * 60) + 10
    const daysBetweenPhotos = Math.floor(Math.random() * 30) + 20
    
    const fecha_anterior = new Date(baseDate)
    fecha_anterior.setDate(fecha_anterior.getDate() + daysBetweenPhotos)
    
    const fecha_actual = new Date(baseDate)
    fecha_actual.setDate(fecha_actual.getDate() + daysAfterCreation)
    
    return {
      ...obra,
      fecha_foto_anterior: obra.foto_anterior_url ? fecha_anterior.toISOString().split('T')[0] : null,
      fecha_foto_actual: obra.foto_actual_url ? fecha_actual.toISOString().split('T')[0] : null,
    } as Obra
  })
}
