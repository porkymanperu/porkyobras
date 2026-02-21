import { Bridge } from '@phosphor-icons/react/dist/icons/Bridge'
import { Drop } from '@phosphor-icons/react/dist/icons/Drop'
import { FirstAid } from '@phosphor-icons/react/dist/icons/FirstAid'
import { BowlFood } from '@phosphor-icons/react/dist/icons/BowlFood'
import { Motorcycle } from '@phosphor-icons/react/dist/icons/Motorcycle'
import { Buildings } from '@phosphor-icons/react/dist/icons/Buildings'
import { CurrencyCircleDollar } from '@phosphor-icons/react/dist/icons/CurrencyCircleDollar'
import { HardHat } from '@phosphor-icons/react/dist/icons/HardHat'
import { Plant } from '@phosphor-icons/react/dist/icons/Plant'
import { Rows } from '@phosphor-icons/react/dist/icons/Rows'
import type { TipoObra } from './types'

export const TIPO_OBRA_LABELS: Record<TipoObra, string> = {
  mega_obras: 'Mega Obras',
  agua_emergencia: 'Agua de Emergencia',
  hospitales_solidaridad: 'Hospitales de la Solidaridad',
  ollas_comunes: 'Apoyo a Ollas Comunes',
  motos_policia: 'Motos para la Policía',
  centro_historico: 'Recuperación Centro Histórico',
  anulacion_peajes: 'Anulación de Peajes',
  infraestructura_lima_este: 'Infraestructura Lima Este',
  infraestructura_lima_sur: 'Infraestructura Lima Sur',
  infraestructura_lima_norte: 'Infraestructura Lima Norte',
  infraestructura_lima_centro: 'Infraestructura Lima Centro',
  parque: 'Parques y Espacios Verdes',
}

export const TIPO_OBRA_ICONS: Record<TipoObra, typeof Bridge> = {
  mega_obras: Bridge,
  agua_emergencia: Drop,
  hospitales_solidaridad: FirstAid,
  ollas_comunes: BowlFood,
  motos_policia: Motorcycle,
  centro_historico: Buildings,
  anulacion_peajes: CurrencyCircleDollar,
  infraestructura_lima_este: HardHat,
  infraestructura_lima_sur: HardHat,
  infraestructura_lima_norte: HardHat,
  infraestructura_lima_centro: HardHat,
  parque: Plant,
}

export const ESTADO_LABELS: Record<string, string> = {
  adjudicado: 'Adjudicado',
  en_ejecucion: 'En Ejecución',
  ejecutado: 'Ejecutado',
}

export const ESTADO_COLORS: Record<string, string> = {
  adjudicado: 'bg-primary text-primary-foreground',
  en_ejecucion: 'bg-orange-500 text-white',
  ejecutado: 'bg-green-600 text-white',
}

export const TIPO_OBRA_COLORS: Record<TipoObra, string> = {
  mega_obras: 'oklch(0.55 0.20 280)',
  agua_emergencia: 'oklch(0.60 0.18 220)',
  hospitales_solidaridad: 'oklch(0.65 0.20 10)',
  ollas_comunes: 'oklch(0.60 0.20 45)',
  motos_policia: 'oklch(0.45 0.15 250)',
  centro_historico: 'oklch(0.50 0.18 30)',
  anulacion_peajes: 'oklch(0.55 0.20 145)',
  infraestructura_lima_este: 'oklch(0.50 0.18 320)',
  infraestructura_lima_sur: 'oklch(0.52 0.18 10)',
  infraestructura_lima_norte: 'oklch(0.52 0.18 210)',
  infraestructura_lima_centro: 'oklch(0.52 0.18 70)',
  parque: 'oklch(0.65 0.22 140)',
}

export const TIPO_OBRA_ICONS_SVG: Record<TipoObra, string> = {
  mega_obras: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M232,160h-8V152a8,8,0,0,0-8-8H192V104a8,8,0,0,0-8-8H168V56a8,8,0,0,0-8-8H96a8,8,0,0,0-8,8V96H64a8,8,0,0,0-8,8v40H32a8,8,0,0,0-8,8v8H16a8,8,0,0,0,0,16h8v16a8,8,0,0,0,16,0V176H64v16a8,8,0,0,0,16,0V176h32v16a8,8,0,0,0,16,0V176h32v16a8,8,0,0,0,16,0V176h32v16a8,8,0,0,0,16,0V176h8a8,8,0,0,0,0-16ZM72,112H88v48H72Zm32-48h48V160H104Zm88,96H168V152h24Zm0,0"></path></svg>',
  agua_emergencia: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z"></path></svg>',
  hospitales_solidaridad: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M216,88H168V40a16,16,0,0,0-16-16H104A16,16,0,0,0,88,40V88H40a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16H88v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V168h48a16,16,0,0,0,16-16V104A16,16,0,0,0,216,88Zm0,64H160a8,8,0,0,0-8,8v56H104V160a8,8,0,0,0-8-8H40V104H96a8,8,0,0,0,8-8V40h48V96a8,8,0,0,0,8,8h56Z"></path></svg>',
  ollas_comunes: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M224,104h-8.37a88,88,0,0,0-175.26,0H32a8,8,0,0,0-8,8,104.35,104.35,0,0,0,56,92.28V208a16,16,0,0,0,16,16h64a16,16,0,0,0,16-16v-3.72A104.35,104.35,0,0,0,232,112,8,8,0,0,0,224,104Zm-24.46,0H148.12a71.84,71.84,0,0,1,41.42-53.1A72.16,72.16,0,0,1,199.54,104ZM171.87,36.2a4,4,0,0,1,.81,6.36,88,88,0,0,0-21.17,29.5,4,4,0,0,1-3.5,2.08,3.87,3.87,0,0,1-1.91-.5,4,4,0,0,1-1.58-5.41,95.87,95.87,0,0,1,23-32.22A4,4,0,0,1,171.87,36.2Zm-52.94,0a4,4,0,0,1,4.36.19,95.87,95.87,0,0,1,23,32.22,4,4,0,0,1-1.58,5.41,3.87,3.87,0,0,1-1.91.5,4,4,0,0,1-3.5-2.08,88,88,0,0,0-21.17-29.5A4,4,0,0,1,118.93,36.2ZM66.46,50.9A71.84,71.84,0,0,1,107.88,104H56.46A72.16,72.16,0,0,1,66.46,50.9ZM160,208H96v-8h64Zm-8-24H104a88.29,88.29,0,0,1-53.57-77.76q.06-1.12.15-2.24H205.42q.09,1.12.15,2.24A88.29,88.29,0,0,1,152,184Z"></path></svg>',
  motos_policia: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M216,120a41,41,0,0,0-6.6.55l-5.82-15.14A55.64,55.64,0,0,1,216,104a8,8,0,0,0,0-16H196.88L183.47,53.13A8,8,0,0,0,176,48H144a8,8,0,0,0,0,16h26.51l9.23,24H152c-18.5,0-33.5,4.31-43.37,12.46a16,16,0,0,1-16.76,2.07C81.29,97.72,31.13,77.33,26.71,75.6L21,73.36A17.74,17.74,0,0,0,16,72a8,8,0,0,0-2.87,15.46h0c.46.18,47.19,18.3,72.13,29.63A32.15,32.15,0,0,0,118.33,121c5.88-4.57,15.47-7,28.67-7h28.31L158.42,152H136a32,32,0,0,0-31,40H89a32,32,0,1,0,0,16h50a32,32,0,0,0,62-8,31.78,31.78,0,0,0-5.53-17.82L213.2,137.4A40,40,0,1,0,216,120ZM56,200a16,16,0,1,1,16-16A16,16,0,0,1,56,200Zm120,0a16,16,0,1,1,16-16A16,16,0,0,1,176,200Zm23.35-64L181.06,168H159l18.29-32ZM216,184a24,24,0,1,1,24-24A24,24,0,0,1,216,184Z"></path></svg>',
  centro_historico: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M240,208H224V96a16,16,0,0,0-16-16H164.94L139.31,55.31A16,16,0,0,0,128,50.69h0a16,16,0,0,0-11.31,4.62L91.06,80H48A16,16,0,0,0,32,96V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H184V160a8,8,0,0,0-8-8H136a8,8,0,0,0-8,8v48H48V96H92.69a16,16,0,0,0,11.31-4.69L128,67.31l24,24A16,16,0,0,0,163.31,96H208Zm-40,112H144V168h24ZM80,112v16a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm96-56v16a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Z"></path></svg>',
  anulacion_peajes: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.62,87.62,0,0,1-6.4,32.94l-44.7-27.49a8,8,0,0,0-5.9-1.33V80a8,8,0,0,0-16,0v58.4a8,8,0,0,0,4.2,7l43.35,26.65a87.62,87.62,0,0,1-135,11.67L91.83,97.62A64,64,0,0,1,192,112,8,8,0,0,0,200,99.6a80,80,0,0,0-128,84l-25.9,63.58A88,88,0,0,1,216,128Zm-127.4,61.51a8,8,0,0,0-2.11,3.76L74.74,225.92A88.26,88.26,0,0,1,60.08,222l25.5-62.62a64.07,64.07,0,0,0,3,26.13ZM88.81,198.48A48,48,0,1,1,144,112a8,8,0,0,0,0-16,64,64,0,0,0-62,80.35L56.7,226.88A87.85,87.85,0,0,1,40,128,88,88,0,0,1,192,99.6V80A104.11,104.11,0,0,0,88.81,198.48Z"></path></svg>',
  infraestructura_lima_este: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M224,152v56a8,8,0,0,1-16,0V152a8,8,0,0,1,16,0Zm-72,8a8,8,0,0,0-8,8v40a8,8,0,0,0,16,0V168A8,8,0,0,0,152,160Zm-48,16a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V184A8,8,0,0,0,104,176ZM56,192a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-8A8,8,0,0,0,56,192ZM233.35,82.36a16,16,0,0,1-19.71,11L80,58.72a15.88,15.88,0,0,1-11-19.71L74,23.92A16,16,0,0,1,93.72,13l133.68,34.6a15.88,15.88,0,0,1,11,19.71ZM224,123.1,80.66,89.17l-4.14,14.61L88,107.63V208a8,8,0,0,0,16,0V127.57l34,8.78v2.55a8,8,0,0,0,8,8h32a8,8,0,0,0,8-8V144l38,9.84Z"></path></svg>',
  infraestructura_lima_sur: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M224,152v56a8,8,0,0,1-16,0V152a8,8,0,0,1,16,0Zm-72,8a8,8,0,0,0-8,8v40a8,8,0,0,0,16,0V168A8,8,0,0,0,152,160Zm-48,16a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V184A8,8,0,0,0,104,176ZM56,192a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-8A8,8,0,0,0,56,192ZM233.35,82.36a16,16,0,0,1-19.71,11L80,58.72a15.88,15.88,0,0,1-11-19.71L74,23.92A16,16,0,0,1,93.72,13l133.68,34.6a15.88,15.88,0,0,1,11,19.71ZM224,123.1,80.66,89.17l-4.14,14.61L88,107.63V208a8,8,0,0,0,16,0V127.57l34,8.78v2.55a8,8,0,0,0,8,8h32a8,8,0,0,0,8-8V144l38,9.84Z"></path></svg>',
  infraestructura_lima_norte: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M224,152v56a8,8,0,0,1-16,0V152a8,8,0,0,1,16,0Zm-72,8a8,8,0,0,0-8,8v40a8,8,0,0,0,16,0V168A8,8,0,0,0,152,160Zm-48,16a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V184A8,8,0,0,0,104,176ZM56,192a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-8A8,8,0,0,0,56,192ZM233.35,82.36a16,16,0,0,1-19.71,11L80,58.72a15.88,15.88,0,0,1-11-19.71L74,23.92A16,16,0,0,1,93.72,13l133.68,34.6a15.88,15.88,0,0,1,11,19.71ZM224,123.1,80.66,89.17l-4.14,14.61L88,107.63V208a8,8,0,0,0,16,0V127.57l34,8.78v2.55a8,8,0,0,0,8,8h32a8,8,0,0,0,8-8V144l38,9.84Z"></path></svg>',
  infraestructura_lima_centro: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M224,152v56a8,8,0,0,1-16,0V152a8,8,0,0,1,16,0Zm-72,8a8,8,0,0,0-8,8v40a8,8,0,0,0,16,0V168A8,8,0,0,0,152,160Zm-48,16a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V184A8,8,0,0,0,104,176ZM56,192a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-8A8,8,0,0,0,56,192ZM233.35,82.36a16,16,0,0,1-19.71,11L80,58.72a15.88,15.88,0,0,1-11-19.71L74,23.92A16,16,0,0,1,93.72,13l133.68,34.6a15.88,15.88,0,0,1,11,19.71ZM224,123.1,80.66,89.17l-4.14,14.61L88,107.63V208a8,8,0,0,0,16,0V127.57l34,8.78v2.55a8,8,0,0,0,8,8h32a8,8,0,0,0,8-8V144l38,9.84Z"></path></svg>',
  parque: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 256 256"><path d="M104,80a28,28,0,1,0-28-28A28,28,0,0,0,104,80Zm0-48a20,20,0,1,1-20,20A20,20,0,0,1,104,32Zm96,64a28,28,0,1,0-28-28A28,28,0,0,0,200,96Zm0-48a20,20,0,1,1-20,20A20,20,0,0,1,200,48ZM160,228a8,8,0,0,1-8,8H104a8,8,0,0,1,0-16h48A8,8,0,0,1,160,228Zm40,0a8,8,0,0,1-8,8H176a8,8,0,0,1,0-16h16A8,8,0,0,1,200,228ZM96,228a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H88A8,8,0,0,1,96,228Zm8-88a8,8,0,0,1-8-8V120a8,8,0,0,1,16,0v12A8,8,0,0,1,104,140Zm96,0a8,8,0,0,1-8-8V120a8,8,0,0,1,16,0v12A8,8,0,0,1,200,140Zm-96,64v-32a8,8,0,0,1,16,0v32a8,8,0,0,1-16,0Zm96,0v-32a8,8,0,0,1,16,0v32a8,8,0,0,1-16,0Z"></path></svg>',
  }

export const TIPO_OBRA_STATS: Record<TipoObra | 'todas', string> = {
  todas: '+200 obras públicas',
  mega_obras: '+10 mega Proyectos',
  agua_emergencia: '600,000 beneficiados',
  hospitales_solidaridad: '+60 hospitales',
  ollas_comunes: '250 ollas comunes',
  motos_policia: '4,000 motos',
  centro_historico: '120 edificios restaurados',
  anulacion_peajes: '15 peajes eliminados',
  infraestructura_lima_este: 'Infraestructura Lima Este',
  infraestructura_lima_sur: 'Infraestructura Lima Sur',
  infraestructura_lima_norte: 'Infraestructura Lima Norte',
  infraestructura_lima_centro: 'Infraestructura Lima Centro',
  parque: 'Parques y Espacios Verdes',
}


  
