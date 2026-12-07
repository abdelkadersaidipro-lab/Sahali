import { BookOpen, Building, FileText, GraduationCap, LayoutGrid, Search } from 'lucide-react'
import type { Service } from './types'

/**
 * 39 national services with their official links (mock dataset).
 * Per the project brief, links for tourism, transport, agriculture, culture,
 * PROGRES and ONOU must be re-checked before any public demo.
 */
export const services: Service[] = [
  // الحالة المدنية والهوية
  {
    id: 'passport', sectorId: 'civil', popular: true,
    name: { ar: 'جواز السفر البيومتري', fr: 'Passeport biométrique' },
    provider: { ar: 'وزارة الداخلية والجماعات المحلية', fr: "Ministère de l'Intérieur et des Collectivités locales" },
    url: 'https://passeport.interieur.gov.dz',
    keywords: ['جواز', 'سفر', 'passeport', 'passport'],
  },
  {
    id: 'idcard', sectorId: 'civil',
    name: { ar: 'بطاقة التعريف البيومترية', fr: "Carte d'identité biométrique" },
    provider: { ar: 'وزارة الداخلية والجماعات المحلية', fr: "Ministère de l'Intérieur et des Collectivités locales" },
    url: 'https://www.interieur.gov.dz',
    keywords: ['بطاقة', 'تعريف', 'هوية', 'identité', 'cni'],
  },
  // الجباية والمالية
  {
    id: 'jibayatic', sectorId: 'tax', popular: true,
    name: { ar: 'جباية – التصريح الإلكتروني', fr: 'Jibayatic – Télédéclaration' },
    provider: { ar: 'المديرية العامة للضرائب', fr: 'Direction générale des impôts' },
    url: 'https://jibayatic.mfdgi.gov.dz',
    keywords: ['ضرائب', 'جباية', 'تصريح', 'impôts', 'fiscal', 'jibayatic'],
  },
  {
    id: 'dgi', sectorId: 'tax',
    name: { ar: 'المديرية العامة للضرائب', fr: 'Direction générale des impôts (DGI)' },
    provider: { ar: 'وزارة المالية', fr: 'Ministère des Finances' },
    url: 'https://www.mfdgi.gov.dz',
    keywords: ['ضرائب', 'dgi', 'impôts'],
  },
  // الضمان الاجتماعي
  {
    id: 'cnas', sectorId: 'social',
    name: { ar: 'CNAS – التأمينات الاجتماعية للأجراء', fr: 'CNAS – Assurances sociales des salariés' },
    provider: { ar: 'الصندوق الوطني للتأمينات الاجتماعية', fr: "Caisse nationale des assurances sociales" },
    url: 'https://www.cnas.dz',
    keywords: ['cnas', 'ضمان', 'تأمين', 'شفاء', 'chifa', 'sécurité sociale'],
  },
  {
    id: 'casnos', sectorId: 'social',
    name: { ar: 'CASNOS – لغير الأجراء', fr: 'CASNOS – Non-salariés' },
    provider: { ar: 'الصندوق الوطني للضمان الاجتماعي لغير الأجراء', fr: 'Caisse nationale de sécurité sociale des non-salariés' },
    url: 'https://www.casnos.com.dz',
    keywords: ['casnos', 'ضمان', 'non-salariés'],
  },
  // الشغل
  {
    id: 'anem', sectorId: 'jobs',
    name: { ar: 'الوكالة الوطنية للتشغيل ANEM', fr: "Agence nationale de l'emploi (ANEM)" },
    provider: { ar: 'وزارة العمل والتشغيل والضمان الاجتماعي', fr: "Ministère du Travail, de l'Emploi et de la Sécurité sociale" },
    url: 'https://www.anem.dz',
    keywords: ['عمل', 'شغل', 'توظيف', 'anem', 'emploi'],
  },
  {
    id: 'minha', sectorId: 'jobs', popular: true,
    name: { ar: 'منحة البطالة', fr: 'Allocation chômage' },
    provider: { ar: 'الوكالة الوطنية للتشغيل ANEM', fr: "Agence nationale de l'emploi (ANEM)" },
    url: 'https://minha.anem.dz',
    keywords: ['منحة', 'بطالة', 'allocation', 'chômage', 'minha'],
  },
  // التربية الوطنية
  {
    id: 'education', sectorId: 'education',
    name: { ar: 'وزارة التربية الوطنية', fr: "Ministère de l'Éducation nationale" },
    provider: { ar: 'وزارة التربية الوطنية', fr: "Ministère de l'Éducation nationale" },
    url: 'https://www.education.gov.dz',
    keywords: ['تربية', 'مدرسة', 'éducation', 'école'],
  },
  {
    id: 'bac', sectorId: 'education',
    name: { ar: 'التسجيل والبكالوريا', fr: 'Inscriptions et baccalauréat' },
    provider: { ar: 'الديوان الوطني للامتحانات والمسابقات', fr: 'Office national des examens et concours' },
    url: 'https://bac.onec.dz',
    keywords: ['بكالوريا', 'باك', 'امتحان', 'bac', 'examen'],
  },
  // التعليم العالي والبحث العلمي
  {
    id: 'progres', sectorId: 'higher', popular: true, icon: GraduationCap,
    name: { ar: 'التسجيلات والمنح – PROGRES', fr: 'Inscriptions et bourses – PROGRES' },
    short: { ar: 'PROGRES', fr: 'PROGRES' },
    desc: { ar: 'التسجيلات والمنح والإقامة الجامعية', fr: 'Inscriptions, bourses et résidence universitaire' },
    provider: { ar: 'وزارة التعليم العالي والبحث العلمي', fr: "Ministère de l'Enseignement supérieur et de la Recherche scientifique" },
    url: 'https://progres.mesrs.dz',
    keywords: ['progres', 'جامعة', 'تسجيل', 'منحة', 'université', 'bourse'],
  },
  {
    id: 'mesrs', sectorId: 'higher', icon: BookOpen,
    name: { ar: 'دليل منصات وزارة التعليم العالي', fr: 'Annuaire des plateformes du MESRS' },
    short: { ar: 'دليل المنصات الرقمية', fr: 'Annuaire des plateformes' },
    provider: { ar: 'وزارة التعليم العالي والبحث العلمي', fr: "Ministère de l'Enseignement supérieur et de la Recherche scientifique" },
    url: 'https://www.mesrs.dz',
    keywords: ['تعليم عالي', 'دليل', 'منصات', 'mesrs', 'plateformes'],
  },
  {
    id: 'onou', sectorId: 'higher', icon: Building,
    name: { ar: 'ONOU – الإيواء والنقل الجامعي', fr: 'ONOU – Hébergement et transport universitaire' },
    short: { ar: 'ONOU', fr: 'ONOU' },
    desc: { ar: 'الديوان الوطني للخدمات الجامعية — الإيواء والنقل', fr: 'Office national des œuvres universitaires — hébergement et transport' },
    provider: { ar: 'الديوان الوطني للخدمات الجامعية', fr: 'Office national des œuvres universitaires' },
    url: 'https://www.onou.dz',
    keywords: ['onou', 'إقامة', 'إيواء', 'نقل جامعي', 'hébergement'],
  },
  {
    id: 'asjp', sectorId: 'higher', icon: FileText,
    name: { ar: 'ASJP – المجلات العلمية', fr: 'ASJP – Revues scientifiques' },
    short: { ar: 'ASJP', fr: 'ASJP' },
    desc: { ar: 'البوابة الجزائرية للمجلات العلمية', fr: 'Plateforme algérienne des revues scientifiques' },
    provider: { ar: 'مركز البحث في الإعلام العلمي والتقني', fr: 'CERIST' },
    url: 'https://www.asjp.cerist.dz',
    keywords: ['asjp', 'مجلة', 'نشر', 'revue'],
  },
  {
    id: 'sndl', sectorId: 'higher', icon: Search,
    name: { ar: 'SNDL – التوثيق الإلكتروني', fr: 'SNDL – Documentation en ligne' },
    short: { ar: 'SNDL', fr: 'SNDL' },
    desc: { ar: 'النظام الوطني للتوثيق الإلكتروني', fr: 'Système national de documentation en ligne' },
    provider: { ar: 'مركز البحث في الإعلام العلمي والتقني', fr: 'CERIST' },
    url: 'https://www.sndl.cerist.dz',
    keywords: ['sndl', 'توثيق', 'documentation'],
  },
  {
    id: 'ccdz', sectorId: 'higher', icon: LayoutGrid,
    name: { ar: 'CCDZ – الفهرس الجماعي', fr: 'CCDZ – Catalogue collectif' },
    short: { ar: 'CCDZ', fr: 'CCDZ' },
    desc: { ar: 'الفهرس الجماعي الجزائري', fr: 'Catalogue collectif algérien' },
    provider: { ar: 'مركز البحث في الإعلام العلمي والتقني', fr: 'CERIST' },
    url: 'https://www.ccdz.cerist.dz',
    keywords: ['ccdz', 'فهرس', 'مكتبة', 'catalogue'],
  },
  // الصحة
  {
    id: 'health', sectorId: 'health',
    name: { ar: 'وزارة الصحة', fr: 'Ministère de la Santé' },
    provider: { ar: 'وزارة الصحة', fr: 'Ministère de la Santé' },
    url: 'https://www.sante.gov.dz',
    keywords: ['صحة', 'مستشفى', 'santé', 'hôpital'],
  },
  // السكن
  {
    id: 'aadl', sectorId: 'housing',
    name: { ar: 'عدل – الإيجاري والبيعي', fr: 'AADL – Location-vente' },
    provider: { ar: 'الوكالة الوطنية لتحسين السكن وتطويره', fr: "Agence nationale de l'amélioration et du développement du logement" },
    url: 'https://www.aadl.com.dz',
    keywords: ['عدل', 'سكن', 'aadl', 'logement'],
  },
  {
    id: 'cnep', sectorId: 'housing',
    name: { ar: 'CNEP-Banque – التوفير والقرض', fr: 'CNEP-Banque – Épargne et crédit' },
    provider: { ar: 'الصندوق الوطني للتوفير والاحتياط', fr: "Caisse nationale d'épargne et de prévoyance" },
    url: 'https://www.cnepbanque.dz',
    keywords: ['cnep', 'قرض', 'توفير', 'crédit', 'épargne'],
  },
  // الطاقة والمياه والاتصالات
  {
    id: 'sonelgaz', sectorId: 'utilities',
    name: { ar: 'سونلغاز', fr: 'Sonelgaz' },
    provider: { ar: 'مجمع سونلغاز', fr: 'Groupe Sonelgaz' },
    url: 'https://www.sonelgaz.dz',
    keywords: ['سونلغاز', 'كهرباء', 'غاز', 'فاتورة', 'électricité', 'sonelgaz'],
  },
  {
    id: 'ade', sectorId: 'utilities',
    name: { ar: 'الجزائرية للمياه', fr: 'Algérienne des Eaux (ADE)' },
    provider: { ar: 'الجزائرية للمياه', fr: 'Algérienne des Eaux' },
    url: 'https://www.ade.dz',
    keywords: ['ماء', 'مياه', 'eau', 'ade'],
  },
  {
    id: 'at', sectorId: 'utilities',
    name: { ar: 'اتصالات الجزائر', fr: 'Algérie Télécom' },
    provider: { ar: 'اتصالات الجزائر', fr: 'Algérie Télécom' },
    url: 'https://www.algerietelecom.dz',
    keywords: ['انترنت', 'هاتف', 'اتصالات', 'internet', 'télécom'],
  },
  {
    id: 'poste', sectorId: 'utilities',
    name: { ar: 'بريد الجزائر', fr: 'Algérie Poste' },
    provider: { ar: 'بريد الجزائر', fr: 'Algérie Poste' },
    url: 'https://www.poste.dz',
    keywords: ['بريد', 'ccp', 'بريدي موب', 'poste'],
  },
  // العدالة
  {
    id: 'justice', sectorId: 'justice',
    name: { ar: 'صحيفة السوابق العدلية', fr: 'Extrait du casier judiciaire' },
    provider: { ar: 'وزارة العدل', fr: 'Ministère de la Justice' },
    url: 'https://www.mjustice.dz',
    keywords: ['سوابق', 'صحيفة', 'عدالة', 'casier', 'justice'],
  },
  // الأعمال والتجارة
  {
    id: 'cnrc', sectorId: 'business',
    name: { ar: 'المركز الوطني للسجل التجاري', fr: 'Centre national du registre du commerce' },
    provider: { ar: 'وزارة التجارة', fr: 'Ministère du Commerce' },
    url: 'https://www.cnrc.dz',
    keywords: ['سجل تجاري', 'cnrc', 'registre'],
  },
  {
    id: 'anade', sectorId: 'business',
    name: { ar: 'ANADE – إنشاء المؤسسات', fr: "ANADE – Création d'entreprise" },
    provider: { ar: 'الوكالة الوطنية لدعم وتنمية المقاولاتية', fr: "Agence nationale d'appui et de développement de l'entrepreneuriat" },
    url: 'https://www.anade.dz',
    keywords: ['anade', 'مؤسسة', 'مقاولاتية', 'entreprise'],
  },
  {
    id: 'commerce', sectorId: 'business',
    name: { ar: 'وزارة التجارة', fr: 'Ministère du Commerce' },
    provider: { ar: 'وزارة التجارة', fr: 'Ministère du Commerce' },
    url: 'https://www.commerce.gov.dz',
    keywords: ['تجارة', 'commerce'],
  },
  // السياحة والصناعات التقليدية
  {
    id: 'mta', sectorId: 'tourism',
    name: { ar: 'وزارة السياحة والصناعات التقليدية', fr: "Ministère du Tourisme et de l'Artisanat" },
    provider: { ar: 'وزارة السياحة والصناعات التقليدية', fr: "Ministère du Tourisme et de l'Artisanat" },
    url: 'https://www.mta.gov.dz',
    keywords: ['سياحة', 'حرف', 'tourisme', 'artisanat'],
  },
  {
    id: 'ont', sectorId: 'tourism',
    name: { ar: 'الديوان الوطني للسياحة', fr: 'Office national du tourisme' },
    provider: { ar: 'الديوان الوطني للسياحة', fr: 'Office national du tourisme' },
    url: 'https://www.ont.dz',
    keywords: ['سياحة', 'ont', 'tourisme'],
  },
  // النقل والسفر
  {
    id: 'airalgerie', sectorId: 'transport',
    name: { ar: 'الخطوط الجوية الجزائرية', fr: 'Air Algérie' },
    provider: { ar: 'الخطوط الجوية الجزائرية', fr: 'Air Algérie' },
    url: 'https://airalgerie.dz',
    keywords: ['طيران', 'تذكرة', 'avion', 'vol', 'air algérie'],
  },
  {
    id: 'sntf', sectorId: 'transport',
    name: { ar: 'SNTF – القطار', fr: 'SNTF – Train' },
    provider: { ar: 'الشركة الوطنية للنقل بالسكك الحديدية', fr: 'Société nationale des transports ferroviaires' },
    url: 'https://www.sntf.dz',
    keywords: ['قطار', 'sntf', 'train'],
  },
  {
    id: 'entmv', sectorId: 'transport',
    name: { ar: 'ENTMV – النقل البحري', fr: 'ENTMV – Transport maritime' },
    provider: { ar: 'المؤسسة الوطنية للنقل البحري للمسافرين', fr: 'Entreprise nationale de transport maritime de voyageurs' },
    url: 'https://www.algerieferries.dz',
    keywords: ['باخرة', 'بحري', 'ferry', 'entmv'],
  },
  // الفلاحة
  {
    id: 'madr', sectorId: 'agriculture',
    name: { ar: 'وزارة الفلاحة والتنمية الريفية', fr: "Ministère de l'Agriculture et du Développement rural" },
    provider: { ar: 'وزارة الفلاحة والتنمية الريفية', fr: "Ministère de l'Agriculture et du Développement rural" },
    url: 'https://madr.gov.dz',
    keywords: ['فلاحة', 'فلاح', 'agriculture'],
  },
  // الثقافة والشباب والرياضة
  {
    id: 'culture', sectorId: 'culture',
    name: { ar: 'وزارة الثقافة والفنون', fr: 'Ministère de la Culture et des Arts' },
    provider: { ar: 'وزارة الثقافة والفنون', fr: 'Ministère de la Culture et des Arts' },
    url: 'https://www.m-culture.gov.dz',
    keywords: ['ثقافة', 'فنون', 'culture'],
  },
  {
    id: 'mjs', sectorId: 'culture',
    name: { ar: 'وزارة الشباب والرياضة', fr: 'Ministère de la Jeunesse et des Sports' },
    provider: { ar: 'وزارة الشباب والرياضة', fr: 'Ministère de la Jeunesse et des Sports' },
    url: 'https://www.mjs.gov.dz',
    keywords: ['شباب', 'رياضة', 'sport', 'jeunesse'],
  },
  // الخارجية والجالية
  {
    id: 'mfa', sectorId: 'foreign',
    name: { ar: 'وزارة الشؤون الخارجية والجالية الوطنية بالخارج', fr: 'Ministère des Affaires étrangères et de la Communauté nationale à l’étranger' },
    provider: { ar: 'وزارة الشؤون الخارجية', fr: 'Ministère des Affaires étrangères' },
    url: 'https://www.mfa.gov.dz',
    keywords: ['خارجية', 'جالية', 'étrangères', 'diaspora'],
  },
  {
    id: 'consular', sectorId: 'foreign',
    name: { ar: 'الخدمات القنصلية والتسجيل القنصلي', fr: 'Services consulaires et immatriculation' },
    provider: { ar: 'وزارة الشؤون الخارجية', fr: 'Ministère des Affaires étrangères' },
    url: 'https://www.mfa.gov.dz',
    keywords: ['قنصلية', 'تسجيل قنصلي', 'consulat'],
  },
  {
    id: 'urgent-passport', sectorId: 'foreign',
    name: { ar: 'جواز السفر الاستعجالي', fr: "Passeport d'urgence" },
    desc: { ar: 'الخدمات القنصلية — وزارة الشؤون الخارجية', fr: 'Services consulaires — Ministère des Affaires étrangères' },
    provider: { ar: 'وزارة الشؤون الخارجية', fr: 'Ministère des Affaires étrangères' },
    url: 'https://www.mfa.gov.dz',
    keywords: ['جواز', 'استعجالي', 'passeport', 'urgence'],
  },
  {
    id: 'dztravellers', sectorId: 'foreign',
    name: { ar: 'DZ Travellers – حماية المسافرين', fr: 'DZ Travellers – Protection des voyageurs' },
    provider: { ar: 'وزارة الشؤون الخارجية', fr: 'Ministère des Affaires étrangères' },
    url: 'https://www.mfa.gov.dz',
    keywords: ['سفر', 'مسافر', 'travellers', 'voyage'],
  },
]

export const servicesBySector = (sectorId: string) => services.filter((s) => s.sectorId === sectorId)

/** Matches Arabic/French keywords, names and providers; optional sector filter. */
export function searchServices(query: string, sectorId: string | null) {
  const q = query.trim().toLowerCase()
  return services.filter((s) => {
    if (sectorId && s.sectorId !== sectorId) return false
    if (!q) return true
    const haystack = [
      s.name.ar, s.name.fr, s.provider.ar, s.provider.fr,
      s.desc?.ar ?? '', s.desc?.fr ?? '', ...s.keywords,
    ].join(' ').toLowerCase()
    return q.split(/[\s،,]+/).filter(Boolean).every((part) => haystack.includes(part))
  })
}
