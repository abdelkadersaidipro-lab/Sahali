import type { Localized } from './types'

/** Emergency and green numbers (tap to call on a phone). */
export interface EmergencyNumber {
  id: string
  number: string
  name: Localized
  desc: Localized
  tone: 'red' | 'blue' | 'green' | 'gold'
}

export const emergencyNumbers: EmergencyNumber[] = [
  {
    id: 'police', number: '17', tone: 'blue',
    name: { ar: 'الشرطة – النجدة', fr: 'Police – Police secours' },
    desc: { ar: 'اعتداء، سرقة، خطر داخل المدن', fr: 'Agression, vol, danger en ville' },
  },
  {
    id: 'police-green', number: '1548', tone: 'blue',
    name: { ar: 'الرقم الأخضر للشرطة الوطنية', fr: 'Numéro vert de la Sûreté nationale' },
    desc: { ar: 'التبليغ والاستعلام لدى الشرطة', fr: 'Signalements et renseignements auprès de la police' },
  },
  {
    id: 'gendarmerie', number: '1055', tone: 'green',
    name: { ar: 'الدرك الوطني', fr: 'Gendarmerie nationale' },
    desc: { ar: 'الطرقات وخارج المدن', fr: 'Routes et zones hors agglomération' },
  },
  {
    id: 'civil-protection', number: '14', tone: 'red',
    name: { ar: 'الحماية المدنية', fr: 'Protection civile' },
    desc: { ar: 'حريق، إسعاف، حوادث وكوارث', fr: 'Incendie, secours, accidents et catastrophes' },
  },
  {
    id: 'missing-children', number: '104', tone: 'gold',
    name: { ar: 'الخط الأخضر للتبليغ عن اختفاء الأطفال', fr: "Ligne verte – disparition d'enfants" },
    desc: { ar: 'التبليغ الفوري عن طفل مفقود', fr: "Signaler immédiatement la disparition d'un enfant" },
  },
  {
    id: 'nada', number: '3033', tone: 'gold',
    name: { ar: 'شبكة ندى لحماية الطفولة', fr: "Réseau Nada – protection de l'enfance" },
    desc: { ar: 'الإبلاغ عن العنف أو الإهمال ضد الأطفال', fr: "Signaler une violence ou négligence envers un enfant" },
  },
]

export interface Hospital {
  id: string
  name: Localized
  wilaya: number
  /** Search text for Google Maps. */
  query: string
  tag?: Localized
}

export const hospitals: Hospital[] = [
  { id: 'mustapha', wilaya: 16, query: 'CHU Mustapha Pacha Alger', name: { ar: 'مستشفى مصطفى باشا الجامعي', fr: 'CHU Mustapha Pacha' } },
  { id: 'beni-messous', wilaya: 16, query: 'CHU Beni Messous Alger', name: { ar: 'المستشفى الجامعي بني مسوس', fr: 'CHU Beni Messous' } },
  { id: 'bab-el-oued', wilaya: 16, query: 'CHU Bab El Oued Alger', name: { ar: 'المستشفى الجامعي باب الوادي', fr: 'CHU Bab El Oued' } },
  { id: 'nafissa-hamoud', wilaya: 16, query: 'CHU Nafissa Hamoud Hussein Dey Alger', name: { ar: 'المستشفى الجامعي نفيسة حمود', fr: 'CHU Nafissa Hamoud (ex-Parnet)' } },
  {
    id: 'cpmc', wilaya: 16, query: 'Centre Pierre et Marie Curie Alger', name: { ar: 'مركز بيار وماري كوري لمكافحة السرطان', fr: 'Centre Pierre et Marie Curie (CPMC)' },
    tag: { ar: 'مكافحة السرطان', fr: 'Cancérologie' },
  },
  {
    id: 'zeralda', wilaya: 16, query: 'Centre des grands brûlés Zeralda', name: { ar: 'مستشفى الحروق بزرالدة', fr: 'Centre des brûlés de Zeralda' },
    tag: { ar: 'الحروق', fr: 'Brûlés' },
  },
  { id: 'oran', wilaya: 31, query: 'CHU Oran', name: { ar: 'المستشفى الجامعي وهران', fr: "CHU d'Oran" } },
  { id: 'constantine', wilaya: 25, query: 'CHU Constantine', name: { ar: 'المستشفى الجامعي قسنطينة', fr: 'CHU de Constantine' } },
  { id: 'annaba', wilaya: 23, query: 'CHU Annaba', name: { ar: 'المستشفى الجامعي عنابة', fr: "CHU d'Annaba" } },
  { id: 'blida', wilaya: 9, query: 'CHU Blida', name: { ar: 'المستشفى الجامعي البليدة', fr: 'CHU de Blida' } },
  { id: 'tizi-ouzou', wilaya: 15, query: 'CHU Tizi Ouzou', name: { ar: 'المستشفى الجامعي تيزي وزو', fr: 'CHU de Tizi Ouzou' } },
  { id: 'setif', wilaya: 19, query: 'CHU Sétif', name: { ar: 'المستشفى الجامعي سطيف', fr: 'CHU de Sétif' } },
  { id: 'batna', wilaya: 5, query: 'CHU Batna', name: { ar: 'المستشفى الجامعي باتنة', fr: 'CHU de Batna' } },
  { id: 'tlemcen', wilaya: 13, query: 'CHU Tlemcen', name: { ar: 'المستشفى الجامعي تلمسان', fr: 'CHU de Tlemcen' } },
  { id: 'sidi-bel-abbes', wilaya: 22, query: 'CHU Sidi Bel Abbès', name: { ar: 'المستشفى الجامعي سيدي بلعباس', fr: 'CHU de Sidi Bel Abbès' } },
  { id: 'bejaia', wilaya: 6, query: 'CHU Béjaïa', name: { ar: 'المستشفى الجامعي بجاية', fr: 'CHU de Béjaïa' } },
]

export const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

/* ------------------------------ Incident reports ------------------------------ */

export type IncidentType = 'traffic' | 'fire' | 'natural' | 'other'
export type AuthorityId = 'civil-protection' | 'police' | 'gendarmerie' | 'local'

/** Which bodies would typically handle a report of this type (most relevant first). */
export const incidentAuthorities: Record<IncidentType, AuthorityId[]> = {
  traffic: ['civil-protection', 'gendarmerie', 'police'],
  fire: ['civil-protection', 'police'],
  natural: ['civil-protection', 'local', 'gendarmerie'],
  other: ['police', 'gendarmerie', 'local'],
}

export const authorityNumber: Partial<Record<AuthorityId, string>> = {
  'civil-protection': '14',
  police: '17',
  gendarmerie: '1055',
}

export interface IncidentReport {
  id: string
  type: IncidentType
  wilaya: number
  commune: string
  place: string
  description: string
  injuries: boolean
  createdAt: string
}

const INCIDENTS_KEY = 'sahli.incidents'

export function loadIncidents(): IncidentReport[] {
  try {
    return JSON.parse(localStorage.getItem(INCIDENTS_KEY) ?? '[]') as IncidentReport[]
  } catch {
    return []
  }
}

export function saveIncident(report: IncidentReport) {
  try {
    localStorage.setItem(INCIDENTS_KEY, JSON.stringify([report, ...loadIncidents()].slice(0, 50)))
  } catch {
    // Storage blocked: the reference number is still shown for this session.
  }
}

/** "BL-16-26-4821" — same shape as citizen tracking numbers, BL = بلاغ. */
export function newIncidentId(wilaya: number, now = new Date()) {
  return `BL-${String(wilaya).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}-${Math.floor(1000 + Math.random() * 9000)}`
}
