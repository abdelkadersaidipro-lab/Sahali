import { BookOpen, Briefcase, Building2, Camera, HeartPulse, IdCard, Landmark, Plane, Sprout } from 'lucide-react'
import type { LocalService } from './types'

/** Generic local templates applied to every wilaya (no per-wilaya links yet). */
export const localServices: LocalService[] = [
  {
    id: 'apc', sectorId: 'civil', icon: Landmark,
    name: { ar: 'البلدية (APC)', fr: 'Commune (APC)' },
    desc: { ar: 'شهادات الميلاد والإقامة والزواج', fr: 'Actes de naissance, résidence et mariage' },
  },
  {
    id: 'daira', sectorId: 'civil', icon: IdCard,
    name: { ar: 'الدائرة', fr: 'Daïra' },
    desc: { ar: 'جوازات السفر والتصديقات', fr: 'Passeports et légalisations' },
  },
  {
    id: 'alem', sectorId: 'jobs', icon: Briefcase,
    name: { ar: 'وكالة التشغيل المحلية (ALEM)', fr: "Agence locale de l'emploi (ALEM)" },
    desc: { ar: 'عروض العمل والتسجيل', fr: "Offres d'emploi et inscription" },
  },
  {
    id: 'dsp', sectorId: 'health', icon: HeartPulse,
    name: { ar: 'مديرية الصحة والسكان', fr: 'Direction de la santé et de la population' },
    desc: { ar: 'المؤسسات الصحية والمواعيد', fr: 'Établissements de santé et rendez-vous' },
  },
  {
    id: 'de', sectorId: 'education', icon: BookOpen,
    name: { ar: 'مديرية التربية', fr: "Direction de l'éducation" },
    desc: { ar: 'التسجيل المدرسي والامتحانات', fr: 'Inscriptions scolaires et examens' },
  },
  {
    id: 'dlep', sectorId: 'housing', icon: Building2,
    name: { ar: 'مديرية السكن والتجهيزات العمومية', fr: "Direction du logement et des équipements publics" },
    desc: { ar: 'ملفات السكن والمتابعة', fr: 'Dossiers de logement et suivi' },
  },
  {
    id: 'tourism', sectorId: 'tourism', icon: Camera,
    name: { ar: 'مديرية السياحة والصناعات التقليدية', fr: "Direction du tourisme et de l'artisanat" },
    desc: { ar: 'الحرفيون والمرافق السياحية', fr: 'Artisans et structures touristiques' },
  },
  {
    id: 'dsa', sectorId: 'agriculture', icon: Sprout,
    name: { ar: 'مديرية المصالح الفلاحية (DSA)', fr: 'Direction des services agricoles (DSA)' },
    desc: { ar: 'بطاقة الفلاح والدعم', fr: "Carte d'agriculteur et soutien" },
  },
  {
    id: 'dt', sectorId: 'transport', icon: Plane,
    name: { ar: 'مديرية النقل', fr: 'Direction des transports' },
    desc: { ar: 'رخص السياقة والنقل', fr: 'Permis de conduire et transport' },
  },
]

/** The hero "ولايتك" card shows these four, in this order. */
export const heroLocalIds = ['apc', 'daira', 'alem', 'dsp']
