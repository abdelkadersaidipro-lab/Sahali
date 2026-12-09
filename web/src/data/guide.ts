import type { Localized } from './types'

/** Simplified procedure guide (brief update §5). Always confirm with the commune concerned. */
export interface Procedure {
  id: string
  title: Localized
  summary: Localized
  /** Ways to obtain the document. */
  options: { title: Localized; text: Localized; serviceId?: string }[]
  notes?: Localized[]
}

export const procedures: Procedure[] = [
  {
    id: 'birth',
    title: { ar: 'شهادة الميلاد', fr: 'Acte de naissance' },
    summary: {
      ar: 'تُستخرج عبر الإنترنت من البوابة الوطنية للخدمات الرقمية DZDS، أو مباشرة من بلدية مكان الميلاد.',
      fr: 'Se demande en ligne sur le portail national des services numériques DZDS, ou directement à la commune du lieu de naissance.',
    },
    options: [
      {
        title: { ar: 'عبر الإنترنت — منصة DZDS', fr: 'En ligne — plateforme DZDS' },
        text: {
          ar: 'أنشئ حساباً على المنصة أو سجّل الدخول، ثم اختر خدمة «شهادة الميلاد» وحدّد صلة القرابة بصاحب الوثيقة واملأ الاستمارة.',
          fr: 'Créez un compte ou connectez-vous, choisissez le service « Acte de naissance », indiquez votre lien avec le titulaire puis remplissez le formulaire.',
        },
        serviceId: 'dzds',
      },
      {
        title: { ar: 'حضورياً — البلدية', fr: 'Sur place — la commune' },
        text: {
          ar: 'توجّه إلى مصلحة الحالة المدنية في بلدية مكان الميلاد أو في الملحقات الإدارية التابعة لها.',
          fr: "Présentez-vous au service d'état civil de la commune du lieu de naissance ou de ses annexes.",
        },
      },
    ],
  },
  {
    id: 'residence',
    title: { ar: 'شهادة الإقامة', fr: 'Certificat de résidence' },
    summary: {
      ar: 'تُطلب من بلدية مكان الإقامة، أو عبر منصة DZDS بعد تسجيل الدخول.',
      fr: 'Se demande à la commune du lieu de résidence, ou sur DZDS après connexion.',
    },
    options: [
      {
        title: { ar: 'عبر الإنترنت — منصة DZDS', fr: 'En ligne — plateforme DZDS' },
        text: {
          ar: 'سجّل الدخول إلى حسابك واختر خدمة «شهادة الإقامة»، ثم تابع حالة الطلب من حسابك.',
          fr: 'Connectez-vous, choisissez « Certificat de résidence », puis suivez la demande depuis votre compte.',
        },
        serviceId: 'dzds',
      },
      {
        title: { ar: 'حضورياً — بلدية مكان الإقامة', fr: 'Sur place — commune de résidence' },
        text: {
          ar: 'قدّم الطلب لدى بلدية مكان إقامتك مع ما يثبت السكن (عقد إيجار، فاتورة، أو وثيقة ملكية).',
          fr: 'Déposez la demande à la commune de résidence avec un justificatif de domicile (bail, facture ou titre de propriété).',
        },
      },
    ],
    notes: [
      {
        ar: 'إذا كنت تقيم لدى أحد أقاربك، فستحتاج عادةً إلى شهادة إيواء من صاحب السكن.',
        fr: "Si vous êtes hébergé chez un proche, une attestation d'hébergement du propriétaire est généralement demandée.",
      },
    ],
  },
  {
    id: '12s',
    title: { ar: 'شهادة الميلاد الخاصة 12S', fr: 'Acte de naissance spécial 12S' },
    summary: {
      ar: 'للجزائريين المقيمين بالخارج: يُقدَّم الطلب عبر المنصة الإلكترونية المخصصة لوزارة الداخلية.',
      fr: "Pour les Algériens résidant à l'étranger : la demande se fait sur la plateforme en ligne dédiée du ministère de l'Intérieur.",
    },
    options: [
      {
        title: { ar: 'عبر الإنترنت — منصة طلب 12S', fr: 'En ligne — plateforme 12S' },
        text: {
          ar: 'سجّل في المنصة، ثم قدّم الطلب وتابعه. تصدر الوثيقة من بلدية الميلاد وتُرسل إلى القنصلية حيث تُسحب شخصياً.',
          fr: 'Inscrivez-vous, déposez et suivez la demande. Le document est établi par la commune de naissance puis transmis au consulat, où il est retiré en personne.',
        },
        serviceId: 'demande12s',
      },
      {
        title: { ar: 'لدى القنصلية', fr: 'Au consulat' },
        text: {
          ar: 'المولودون خارج الجزائر المسجلة ولادتهم في قنصلية يتوجهون إلى القنصلية المعنية.',
          fr: 'Les personnes nées à l’étranger dont la naissance est transcrite dans un consulat s’adressent à ce consulat.',
        },
        serviceId: 'consular',
      },
    ],
  },
]
