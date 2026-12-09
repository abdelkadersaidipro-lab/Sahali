import { BookOpen, Building, FileText, GraduationCap, LayoutGrid, Search } from 'lucide-react'
import type { Service } from './types'

/**
 * National services with their official links (61 entries across 22 sectors).
 * Per the project brief, links for tourism, transport, agriculture, culture,
 * PROGRES and ONOU must be re-checked before any public demo.
 */
export const services: Service[] = [
  // الحالة المدنية والهوية
  {
    id: 'passport', online: true, sectorId: 'civil', popular: true,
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
    id: 'jibayatic', online: true, sectorId: 'tax', popular: true,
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
    id: 'cnas', online: true, sectorId: 'social',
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
    id: 'minha', online: true, sectorId: 'jobs', popular: true,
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
    id: 'bac', online: true, sectorId: 'education',
    name: { ar: 'التسجيل والبكالوريا', fr: 'Inscriptions et baccalauréat' },
    provider: { ar: 'الديوان الوطني للامتحانات والمسابقات', fr: 'Office national des examens et concours' },
    url: 'https://bac.onec.dz',
    keywords: ['بكالوريا', 'باك', 'امتحان', 'bac', 'examen'],
  },
  // التعليم العالي والبحث العلمي
  {
    id: 'progres', online: true, sectorId: 'higher', popular: true, icon: GraduationCap,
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
    id: 'onou', online: true, sectorId: 'higher', icon: Building,
    name: { ar: 'ONOU – الإيواء والنقل الجامعي', fr: 'ONOU – Hébergement et transport universitaire' },
    short: { ar: 'ONOU', fr: 'ONOU' },
    desc: { ar: 'الديوان الوطني للخدمات الجامعية — الإيواء والنقل', fr: 'Office national des œuvres universitaires — hébergement et transport' },
    provider: { ar: 'الديوان الوطني للخدمات الجامعية', fr: 'Office national des œuvres universitaires' },
    url: 'https://www.onou.dz',
    keywords: ['onou', 'إقامة', 'إيواء', 'نقل جامعي', 'hébergement'],
  },
  {
    id: 'asjp', online: true, sectorId: 'higher', icon: FileText,
    name: { ar: 'ASJP – المجلات العلمية', fr: 'ASJP – Revues scientifiques' },
    short: { ar: 'ASJP', fr: 'ASJP' },
    desc: { ar: 'البوابة الجزائرية للمجلات العلمية', fr: 'Plateforme algérienne des revues scientifiques' },
    provider: { ar: 'مركز البحث في الإعلام العلمي والتقني', fr: 'CERIST' },
    url: 'https://www.asjp.cerist.dz',
    keywords: ['asjp', 'مجلة', 'نشر', 'revue'],
  },
  {
    id: 'sndl', online: true, sectorId: 'higher', icon: Search,
    name: { ar: 'SNDL – التوثيق الإلكتروني', fr: 'SNDL – Documentation en ligne' },
    short: { ar: 'SNDL', fr: 'SNDL' },
    desc: { ar: 'النظام الوطني للتوثيق الإلكتروني', fr: 'Système national de documentation en ligne' },
    provider: { ar: 'مركز البحث في الإعلام العلمي والتقني', fr: 'CERIST' },
    url: 'https://www.sndl.cerist.dz',
    keywords: ['sndl', 'توثيق', 'documentation'],
  },
  {
    id: 'ccdz', online: true, sectorId: 'higher', icon: LayoutGrid,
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
    id: 'aadl', online: true, sectorId: 'housing',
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
    id: 'sonelgaz', online: true, sectorId: 'utilities',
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
    id: 'poste', online: true, sectorId: 'utilities',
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
    id: 'cnrc', online: true, sectorId: 'business',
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
    id: 'airalgerie', online: true, sectorId: 'transport',
    name: { ar: 'الخطوط الجوية الجزائرية', fr: 'Air Algérie' },
    provider: { ar: 'الخطوط الجوية الجزائرية', fr: 'Air Algérie' },
    url: 'https://airalgerie.dz',
    keywords: ['طيران', 'تذكرة', 'avion', 'vol', 'air algérie'],
  },
  {
    id: 'sntf', online: true, sectorId: 'transport',
    name: { ar: 'SNTF – القطار', fr: 'SNTF – Train' },
    provider: { ar: 'الشركة الوطنية للنقل بالسكك الحديدية', fr: 'Société nationale des transports ferroviaires' },
    url: 'https://www.sntf.dz',
    keywords: ['قطار', 'sntf', 'train'],
  },
  {
    id: 'entmv', online: true, sectorId: 'transport',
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
    id: 'dztravellers', online: true, sectorId: 'foreign',
    name: { ar: 'DZ Travellers – حماية المسافرين', fr: 'DZ Travellers – Protection des voyageurs' },
    provider: { ar: 'وزارة الشؤون الخارجية', fr: 'Ministère des Affaires étrangères' },
    url: 'https://www.mfa.gov.dz',
    keywords: ['سفر', 'مسافر', 'travellers', 'voyage'],
  },
  // ——— Additions to existing sectors ———
  {
    id: 'cnac', sectorId: 'jobs',
    name: { ar: 'الصندوق الوطني للتأمين عن البطالة CNAC', fr: "Caisse nationale d'assurance chômage (CNAC)" },
    provider: { ar: 'وزارة العمل والتشغيل والضمان الاجتماعي', fr: "Ministère du Travail, de l'Emploi et de la Sécurité sociale" },
    url: 'https://www.cnac.dz',
    keywords: ['cnac', 'تأمين عن البطالة', 'assurance chômage'],
  },
  {
    id: 'onefd', sectorId: 'education', online: true,
    name: { ar: 'الديوان الوطني للتعليم والتكوين عن بعد ONEFD', fr: "Office national d'enseignement et de formation à distance (ONEFD)" },
    provider: { ar: 'وزارة التربية الوطنية', fr: "Ministère de l'Éducation nationale" },
    url: 'https://www.onefd.edu.dz',
    keywords: ['onefd', 'تعليم عن بعد', 'مراسلة', 'distance'],
  },
  {
    id: 'douane', sectorId: 'tax',
    name: { ar: 'المديرية العامة للجمارك', fr: 'Direction générale des douanes' },
    provider: { ar: 'وزارة المالية', fr: 'Ministère des Finances' },
    url: 'https://www.douane.gov.dz',
    keywords: ['جمارك', 'douane', 'customs'],
  },
  {
    id: 'pasteur', sectorId: 'health',
    name: { ar: 'معهد باستور الجزائر', fr: "Institut Pasteur d'Algérie" },
    provider: { ar: 'وزارة الصحة', fr: 'Ministère de la Santé' },
    url: 'https://www.pasteur.dz',
    keywords: ['باستور', 'تلقيح', 'لقاح', 'pasteur', 'vaccin'],
  },
  {
    id: 'tassili', sectorId: 'transport', online: true,
    name: { ar: 'طيران الطاسيلي', fr: 'Tassili Airlines' },
    provider: { ar: 'طيران الطاسيلي', fr: 'Tassili Airlines' },
    url: 'https://www.tassiliairlines.dz',
    keywords: ['طاسيلي', 'طيران', 'tassili', 'vol'],
  },

  // ——— البلدية والجماعات المحلية ———
  {
    id: 'dzds', sectorId: 'commune', online: true,
    name: { ar: 'البوابة الوطنية للخدمات الرقمية DZDS', fr: 'Portail national des services numériques (DZDS)' },
    desc: { ar: 'شهادة الميلاد وشهادة الإقامة ووثائق أخرى بعد إنشاء حساب', fr: "Acte de naissance, certificat de résidence et autres documents après création d'un compte" },
    provider: { ar: 'البوابة الوطنية للخدمات الرقمية', fr: 'Portail national des services numériques' },
    url: 'https://dzds.dz',
    keywords: ['dzds', 'شهادة الميلاد', 'شهادة الاقامة', 'شهادة الإقامة', 'حالة مدنية', 'acte de naissance', 'résidence', 'état civil'],
  },
  {
    id: 'demande12s', sectorId: 'commune', online: true,
    name: { ar: 'شهادة الميلاد الخاصة 12S', fr: 'Acte de naissance spécial 12S' },
    desc: { ar: 'طلب إلكتروني للجزائريين المقيمين بالخارج', fr: "Demande en ligne pour les Algériens résidant à l'étranger" },
    provider: { ar: 'وزارة الداخلية والجماعات المحلية', fr: "Ministère de l'Intérieur et des Collectivités locales" },
    url: 'https://demande12s.interieur.gov.dz',
    keywords: ['12s', '12 s', 'شهادة الميلاد الخاصة', 'جالية', 'acte de naissance', 'étranger'],
  },
  {
    id: 'interieur-cl', sectorId: 'commune',
    name: { ar: 'وزارة الداخلية والجماعات المحلية', fr: "Ministère de l'Intérieur et des Collectivités locales" },
    desc: { ar: 'معلومات البلديات والولايات والخدمات الإدارية المحلية', fr: 'Informations sur les communes, les wilayas et les services administratifs locaux' },
    provider: { ar: 'وزارة الداخلية والجماعات المحلية', fr: "Ministère de l'Intérieur et des Collectivités locales" },
    url: 'https://www.interieur.gov.dz',
    keywords: ['بلدية', 'جماعات محلية', 'commune', 'apc', 'collectivités'],
  },

  // ——— الصناعة والمركبات ———
  {
    id: 'fiat', sectorId: 'industry', online: true,
    name: { ar: 'فيات الجزائر – التسجيل لاقتناء سيارة', fr: 'Fiat El Djazaïr – Inscription à l’achat' },
    desc: { ar: 'التسجيل المسبق المجاني عبر الموقع الرسمي فقط — احذر المنصات المزيّفة', fr: 'Pré-inscription gratuite uniquement sur le site officiel — attention aux faux sites' },
    provider: { ar: 'فيات الجزائر', fr: 'Fiat El Djazaïr' },
    url: 'https://www.fiat.dz',
    keywords: ['فيات', 'سيارة', 'سيارات', 'fiat', 'voiture', 'doblo', 'panda'],
  },
  {
    id: 'sym', sectorId: 'industry',
    name: { ar: 'الدراجات النارية SYM', fr: 'Motos SYM' },
    desc: { ar: 'اقتناء الدراجات النارية المصنّعة محلياً عبر الوكلاء المعتمدين', fr: 'Achat de motos produites localement auprès des agents agréés' },
    provider: { ar: 'العلامة SYM (تصنيع محلي)', fr: 'Marque SYM (production locale)' },
    url: null,
    keywords: ['sym', 'دراجة نارية', 'دراجات', 'سكوتر', 'moto', 'scooter'],
  },
  {
    id: 'emahata', sectorId: 'industry', online: true,
    name: { ar: 'نفطال e-Mahata – الإطارات والعجلات', fr: 'Naftal e-Mahata – Pneus et jantes' },
    desc: { ar: 'المنصة الوحيدة المعتمدة لحجز الإطارات — احذر المواقع المزيّفة', fr: 'Seule plateforme agréée pour réserver des pneus — attention aux faux sites' },
    provider: { ar: 'نفطال', fr: 'Naftal' },
    url: 'https://e-mahata.naftal.dz',
    keywords: ['نفطال', 'إطارات', 'اطارات', 'عجلات', 'pneu', 'pneus', 'naftal', 'mahata'],
  },
  {
    id: 'industrie', sectorId: 'industry',
    name: { ar: 'وزارة الصناعة', fr: "Ministère de l'Industrie" },
    provider: { ar: 'وزارة الصناعة', fr: "Ministère de l'Industrie" },
    url: 'https://www.industrie.gov.dz',
    keywords: ['صناعة', 'industrie'],
  },

  // ——— الاقتصاد والاستثمار ———
  {
    id: 'aapi', sectorId: 'investment',
    name: { ar: 'الوكالة الجزائرية لترقية الاستثمار AAPI', fr: "Agence algérienne de promotion de l'investissement (AAPI)" },
    provider: { ar: 'الوكالة الجزائرية لترقية الاستثمار', fr: "Agence algérienne de promotion de l'investissement" },
    url: 'https://aapi.dz',
    keywords: ['aapi', 'استثمار', 'مستثمر', 'investissement'],
  },
  {
    id: 'aapi-platform', sectorId: 'investment', online: true,
    name: { ar: 'المنصة الرقمية للمستثمر – العقار الاقتصادي', fr: "Plateforme numérique de l'investisseur – Foncier économique" },
    desc: { ar: 'التسجيل وطلب العقار الاقتصادي عبر منصة الوكالة', fr: 'Inscription et demande de foncier économique via la plateforme de l’AAPI' },
    provider: { ar: 'الوكالة الجزائرية لترقية الاستثمار', fr: "Agence algérienne de promotion de l'investissement" },
    url: 'https://aapi.dz',
    keywords: ['عقار اقتصادي', 'عقار', 'foncier', 'plateforme investisseur'],
  },
  {
    id: 'bourse-partenariat', sectorId: 'investment',
    name: { ar: 'بورصة الشراكة', fr: 'Bourse de partenariat' },
    desc: { ar: 'ربط المستثمرين بحاملي المشاريع عبر منصة الوكالة', fr: 'Mise en relation des investisseurs et porteurs de projets via la plateforme de l’AAPI' },
    provider: { ar: 'الوكالة الجزائرية لترقية الاستثمار', fr: "Agence algérienne de promotion de l'investissement" },
    url: 'https://aapi.dz',
    keywords: ['شراكة', 'حاملي المشاريع', 'partenariat', 'porteur de projet'],
  },

  // ——— الانتخابات ———
  {
    id: 'anie', sectorId: 'elections',
    name: { ar: 'السلطة الوطنية المستقلة للانتخابات ANIE', fr: 'Autorité nationale indépendante des élections (ANIE)' },
    provider: { ar: 'السلطة الوطنية المستقلة للانتخابات', fr: 'Autorité nationale indépendante des élections' },
    url: 'https://ina-elections.dz',
    keywords: ['انتخابات', 'انتخاب', 'anie', 'élections'],
  },
  {
    id: 'anie-services', sectorId: 'elections', online: true,
    name: { ar: 'التسجيل في القوائم الانتخابية', fr: 'Inscription sur les listes électorales' },
    desc: { ar: 'التحقق من التسجيل وطلب التسجيل أو تحيين المعلومات', fr: "Vérifier son inscription, s'inscrire ou mettre à jour ses informations" },
    provider: { ar: 'السلطة الوطنية المستقلة للانتخابات', fr: 'Autorité nationale indépendante des élections' },
    url: 'https://services.ina-elections.dz',
    keywords: ['قوائم انتخابية', 'بطاقة الناخب', 'تسجيل', 'liste électorale', 'carte électeur'],
  },

  // ——— الإحصائيات والبيانات ———
  {
    id: 'ons', sectorId: 'statistics',
    name: { ar: 'الديوان الوطني للإحصائيات ONS', fr: 'Office national des statistiques (ONS)' },
    provider: { ar: 'الديوان الوطني للإحصائيات', fr: 'Office national des statistiques' },
    url: 'https://www.ons.dz',
    keywords: ['ons', 'إحصائيات', 'احصائيات', 'statistiques'],
  },
  {
    id: 'bank-of-algeria', sectorId: 'statistics',
    name: { ar: 'بنك الجزائر', fr: "Banque d'Algérie" },
    provider: { ar: 'بنك الجزائر', fr: "Banque d'Algérie" },
    url: 'https://www.bank-of-algeria.dz',
    keywords: ['بنك الجزائر', 'سعر الصرف', 'banque', 'change'],
  },

  // ——— الدفاع الوطني ———
  {
    id: 'mdn', sectorId: 'defense',
    name: { ar: 'وزارة الدفاع الوطني', fr: 'Ministère de la Défense nationale' },
    provider: { ar: 'وزارة الدفاع الوطني', fr: 'Ministère de la Défense nationale' },
    url: 'https://www.mdn.dz',
    keywords: ['دفاع', 'جيش', 'défense', 'armée'],
  },
  {
    id: 'mdn-recruitment', sectorId: 'defense', online: true,
    name: { ar: 'التسجيل المسبق للتجنيد والتوظيف', fr: 'Pré-inscription au recrutement' },
    desc: { ar: 'يتم التسجيل حصرياً عبر الموقع الرسمي للوزارة — التسجيل المسبق لا يعني القبول النهائي', fr: "Inscription exclusivement via le site officiel du ministère — la pré-inscription ne vaut pas admission" },
    provider: { ar: 'وزارة الدفاع الوطني', fr: 'Ministère de la Défense nationale' },
    url: 'https://www.mdn.dz',
    keywords: ['تجنيد', 'توظيف', 'الجيش', 'recrutement', 'armée'],
  },
  {
    id: 'national-service', sectorId: 'defense',
    name: { ar: 'الخدمة الوطنية', fr: 'Service national' },
    desc: { ar: 'معلومات الخدمة الوطنية والتأجيل والإعفاء', fr: 'Informations sur le service national, sursis et dispense' },
    provider: { ar: 'وزارة الدفاع الوطني', fr: 'Ministère de la Défense nationale' },
    url: 'https://www.mdn.dz',
    keywords: ['خدمة وطنية', 'تأجيل', 'إعفاء', 'service national', 'sursis'],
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
