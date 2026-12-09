import {
  BarChart3,
  BookOpen,
  Car,
  Landmark,
  Shield,
  TrendingUp,
  Vote,
  Briefcase,
  Building2,
  Camera,
  Coins,
  Globe,
  GraduationCap,
  HeartPulse,
  IdCard,
  Music,
  Plane,
  Scale,
  ShieldCheck,
  Sprout,
  Store,
  Zap,
} from 'lucide-react'
import type { Sector } from './types'

export const sectors: Sector[] = [
  {
    id: 'civil', icon: IdCard,
    name: { ar: 'الحالة المدنية والهوية', fr: 'État civil et identité' },
    desc: { ar: 'وثائق الهوية والسفر — جواز السفر وبطاقة التعريف البيومترية', fr: "Documents d'identité et de voyage — passeport et carte biométrique" },
  },
  {
    id: 'tax', icon: Coins,
    name: { ar: 'الجباية والمالية', fr: 'Fiscalité et finances' },
    desc: { ar: 'التصريح الضريبي الإلكتروني وخدمات المديرية العامة للضرائب', fr: 'Télédéclaration fiscale et services de la DGI' },
  },
  {
    id: 'social', icon: ShieldCheck,
    name: { ar: 'الضمان الاجتماعي', fr: 'Sécurité sociale' },
    desc: { ar: 'التأمينات الاجتماعية للأجراء وغير الأجراء', fr: 'Assurances sociales des salariés et non-salariés' },
  },
  {
    id: 'jobs', icon: Briefcase,
    name: { ar: 'الشغل', fr: 'Emploi' },
    desc: { ar: 'عروض العمل والتسجيل ومنحة البطالة', fr: "Offres d'emploi, inscription et allocation chômage" },
  },
  {
    id: 'education', icon: BookOpen,
    name: { ar: 'التربية الوطنية', fr: 'Éducation nationale' },
    desc: { ar: 'التسجيل المدرسي والامتحانات الرسمية والبكالوريا', fr: 'Inscriptions scolaires, examens officiels et baccalauréat' },
  },
  {
    id: 'higher', icon: GraduationCap,
    name: { ar: 'التعليم العالي والبحث العلمي', fr: 'Enseignement supérieur et recherche' },
    desc: { ar: 'الخدمات الرقمية للطلبة والباحثين — التسجيلات، المنح، الإيواء والتوثيق العلمي', fr: 'Services numériques pour étudiants et chercheurs — inscriptions, bourses, hébergement et documentation' },
  },
  {
    id: 'health', icon: HeartPulse,
    name: { ar: 'الصحة', fr: 'Santé' },
    desc: { ar: 'المؤسسات الصحية العمومية والمعلومات الصحية', fr: 'Établissements de santé publics et informations sanitaires' },
  },
  {
    id: 'housing', icon: Building2,
    name: { ar: 'السكن', fr: 'Habitat' },
    desc: { ar: 'صيغ السكن والتوفير والقروض العقارية', fr: 'Formules de logement, épargne et crédit immobilier' },
  },
  {
    id: 'utilities', icon: Zap,
    name: { ar: 'الطاقة والمياه والاتصالات', fr: 'Énergie, eau et télécoms' },
    desc: { ar: 'فواتير الكهرباء والغاز والماء والإنترنت والبريد', fr: 'Factures d’électricité, gaz, eau, internet et poste' },
  },
  {
    id: 'justice', icon: Scale,
    name: { ar: 'العدالة', fr: 'Justice' },
    desc: { ar: 'الخدمات القضائية الإلكترونية وصحيفة السوابق العدلية', fr: 'Services judiciaires en ligne et casier judiciaire' },
  },
  {
    id: 'business', icon: Store,
    name: { ar: 'الأعمال والتجارة', fr: 'Entreprises et commerce' },
    desc: { ar: 'السجل التجاري وإنشاء المؤسسات ومرافقة المقاولين', fr: "Registre du commerce, création et accompagnement d'entreprises" },
  },
  {
    id: 'tourism', icon: Camera,
    name: { ar: 'السياحة والصناعات التقليدية', fr: 'Tourisme et artisanat' },
    desc: { ar: 'الوجهات السياحية والحرفيون والصناعات التقليدية', fr: 'Destinations touristiques, artisans et artisanat' },
  },
  {
    id: 'transport', icon: Plane,
    name: { ar: 'النقل والسفر', fr: 'Transport et voyage' },
    desc: { ar: 'حجز تذاكر الطيران والقطار والنقل البحري', fr: 'Réservation de billets d’avion, de train et de ferry' },
  },
  {
    id: 'agriculture', icon: Sprout,
    name: { ar: 'الفلاحة والتنمية الريفية', fr: 'Agriculture et développement rural' },
    desc: { ar: 'خدمات الفلاحين ودعم التنمية الريفية', fr: 'Services aux agriculteurs et soutien au développement rural' },
  },
  {
    id: 'culture', icon: Music,
    name: { ar: 'الثقافة والشباب والرياضة', fr: 'Culture, jeunesse et sports' },
    desc: { ar: 'الفعاليات الثقافية ومرافق الشباب والرياضة', fr: 'Événements culturels, structures de jeunesse et de sport' },
  },
  {
    id: 'foreign', icon: Globe,
    name: { ar: 'الخارجية والجالية بالخارج', fr: 'Affaires étrangères et diaspora' },
    desc: { ar: 'الخدمات القنصلية ومرافقة الجالية الوطنية والمسافرين', fr: 'Services consulaires, diaspora et protection des voyageurs' },
  },
  {
    id: 'commune', icon: Landmark,
    name: { ar: 'البلدية والجماعات المحلية', fr: 'Commune et collectivités locales' },
    desc: { ar: 'وثائق الحالة المدنية عبر الإنترنت وخدمات البلدية والشكاوى المحلية', fr: "Actes d'état civil en ligne, services communaux et réclamations locales" },
  },
  {
    id: 'industry', icon: Car,
    name: { ar: 'الصناعة والمركبات', fr: 'Industrie et véhicules' },
    desc: { ar: 'اقتناء السيارات والدراجات النارية المصنّعة محلياً، والإطارات والعجلات', fr: 'Achat de voitures et motos produites localement, pneus et jantes' },
  },
  {
    id: 'investment', icon: TrendingUp,
    name: { ar: 'الاقتصاد والاستثمار', fr: 'Économie et investissement' },
    desc: { ar: 'ترقية الاستثمار، العقار الاقتصادي، وربط المستثمرين بحاملي المشاريع', fr: 'Promotion de l’investissement, foncier économique et mise en relation des porteurs de projets' },
  },
  {
    id: 'elections', icon: Vote,
    name: { ar: 'الانتخابات', fr: 'Élections' },
    desc: { ar: 'التسجيل في القوائم الانتخابية والمعلومات المتعلقة بالعملية الانتخابية', fr: 'Inscription sur les listes électorales et informations sur les scrutins' },
  },
  {
    id: 'statistics', icon: BarChart3,
    name: { ar: 'الإحصائيات والبيانات', fr: 'Statistiques et données' },
    desc: { ar: 'المؤسسات الرسمية المنتجة للبيانات والإحصائيات الوطنية', fr: 'Institutions officielles qui produisent les données et statistiques nationales' },
  },
  {
    id: 'defense', icon: Shield,
    name: { ar: 'الدفاع الوطني', fr: 'Défense nationale' },
    desc: { ar: 'وزارة الدفاع الوطني، التسجيل المسبق للتجنيد والتوظيف، والخدمة الوطنية', fr: 'Ministère de la Défense, pré-inscription au recrutement et service national' },
  },
]

export const findSector = (id: string | undefined) => sectors.find((s) => s.id === id)
