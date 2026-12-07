import { searchServices } from './services'
import type { Localized } from './types'

/**
 * Prototype assistant: keyword matching only (brief §4). The full version needs an
 * LLM and a services database. Replies may contain `{wilaya}`, filled at render time.
 */

export interface FollowUp {
  label: Localized
  intent: string
}

interface Intent {
  id: string
  keywords: string[]
  reply: Localized
  serviceIds?: string[]
  followUps?: FollowUp[]
  /** Only matches right after this topic (contextual follow-ups). */
  context?: string
}

export interface BotAnswer {
  topic: string | null
  reply: Localized
  serviceIds: string[]
  followUps: FollowUp[]
}

const passportFollowUps: FollowUp[] = [
  { label: { ar: 'مدة الإنجاز', fr: 'Délai' }, intent: 'passport.time' },
  { label: { ar: 'أين تقع الدائرة؟', fr: 'Où est la daïra ?' }, intent: 'passport.where' },
  { label: { ar: 'الوثائق المطلوبة', fr: 'Documents requis' }, intent: 'passport.docs' },
]

const intents: Intent[] = [
  {
    id: 'greeting',
    keywords: ['مرحبا', 'السلام', 'اهلا', 'bonjour', 'salut', 'hello'],
    reply: {
      ar: 'أهلاً بك! اسألني عن أي خدمة عمومية — جواز السفر، الضرائب، منحة البطالة، السكن… وسأدلّك على رابطها الرسمي.',
      fr: 'Bienvenue ! Posez-moi une question sur un service public — passeport, impôts, allocation chômage, logement… et je vous donnerai le lien officiel.',
    },
  },
  {
    id: 'passport',
    keywords: ['جواز', 'باسبور', 'passeport', 'passport'],
    reply: {
      ar: 'جواز السفر البيومتري تابع لوزارة الداخلية والجماعات المحلية. قدّم طلبك المسبق إلكترونياً، ثم توجّه إلى مصلحة جوازات السفر في دائرتك مع الوثائق المطلوبة.',
      fr: "Le passeport biométrique relève du ministère de l'Intérieur. Faites votre pré-demande en ligne, puis présentez-vous au service des passeports de votre daïra avec les pièces requises.",
    },
    serviceIds: ['passport', 'urgent-passport'],
    followUps: passportFollowUps,
  },
  {
    id: 'passport.time',
    context: 'passport',
    keywords: ['مدة', 'متى', 'وقت', 'délai', 'combien de temps'],
    reply: {
      ar: 'تختلف مدة الإنجاز حسب الدائرة وفترة الطلب. يمكنك متابعة حالة طلبك عبر الموقع الرسمي لوزارة الداخلية.',
      fr: "Le délai varie selon la daïra et la période. Vous pouvez suivre l'état de votre demande sur le site officiel du ministère de l'Intérieur.",
    },
    serviceIds: ['passport'],
    followUps: passportFollowUps.filter((f) => f.intent !== 'passport.time'),
  },
  {
    id: 'passport.where',
    context: 'passport',
    keywords: ['عنوان', 'دائرة', 'adresse', 'daïra', 'daira'],
    reply: {
      ar: 'توجّه إلى الدائرة التابعة لبلديتك في ولاية {wilaya}. ربط عناوين الدوائر بالخريطة مرحلة تطوير قادمة.',
      fr: 'Rendez-vous à la daïra dont dépend votre commune, wilaya de {wilaya}. Les adresses des daïras seront ajoutées à la carte prochainement.',
    },
    followUps: passportFollowUps.filter((f) => f.intent !== 'passport.where'),
  },
  {
    id: 'passport.docs',
    context: 'passport',
    keywords: ['وثائق', 'اوراق', 'documents', 'pièces'],
    reply: {
      ar: 'يتضمن الملف عادةً: شهادة الميلاد، صوراً شمسية، شهادة الإقامة وبطاقة التعريف. راجع القائمة المحدّثة على الموقع الرسمي قبل التوجّه إلى الدائرة.',
      fr: "Le dossier comprend généralement : acte de naissance, photos d'identité, certificat de résidence et carte d'identité. Vérifiez la liste à jour sur le site officiel avant de vous déplacer.",
    },
    serviceIds: ['passport'],
    followUps: passportFollowUps.filter((f) => f.intent !== 'passport.docs'),
  },
  {
    id: 'idcard',
    keywords: ['بطاقه التعريف', 'بطاقه الهويه', 'identité', 'cni'],
    reply: {
      ar: 'بطاقة التعريف البيومترية تُطلب لدى بلديتك أو دائرتك، وتجد المعلومات الرسمية على موقع وزارة الداخلية.',
      fr: "La carte d'identité biométrique se demande auprès de votre commune ou daïra ; les informations officielles sont sur le site du ministère de l'Intérieur.",
    },
    serviceIds: ['idcard', 'passport'],
  },
  {
    id: 'tax',
    keywords: ['ضريب', 'ضرائب', 'جبايه', 'جباية', 'صرح', 'impôt', 'impot', 'fiscal', 'jibayatic', 'tax'],
    reply: {
      ar: 'يمكنك التصريح بضرائبك إلكترونياً عبر منصة «جباية» التابعة للمديرية العامة للضرائب، بعد إنشاء حسابك برقم التعريف الجبائي.',
      fr: 'Vous pouvez faire votre déclaration en ligne sur la plateforme « Jibayatic » de la DGI, après création de votre compte avec votre NIF.',
    },
    serviceIds: ['jibayatic', 'dgi'],
  },
  {
    id: 'unemployment',
    keywords: ['بطاله', 'بطالة', 'chômage', 'chomage', 'allocation', 'minha'],
    reply: {
      ar: 'التسجيل في منحة البطالة يتم عبر المنصة الرقمية للوكالة الوطنية للتشغيل ANEM، ثم متابعة الملف لدى الوكالة المحلية (ALEM).',
      fr: "L'inscription à l'allocation chômage se fait sur la plateforme de l'ANEM, puis le dossier est suivi par l'agence locale (ALEM).",
    },
    serviceIds: ['minha', 'anem'],
  },
  {
    id: 'casier',
    keywords: ['سوابق', 'صحيفه', 'casier', 'judiciaire'],
    reply: {
      ar: 'يمكن طلب صحيفة السوابق العدلية عبر الخدمات الإلكترونية لوزارة العدل.',
      fr: "L'extrait du casier judiciaire peut être demandé via les services en ligne du ministère de la Justice.",
    },
    serviceIds: ['justice'],
  },
  {
    id: 'aadl',
    keywords: ['عدل', 'سكن', 'aadl', 'logement'],
    reply: {
      ar: 'لمتابعة ملف عدل (الإيجاري أو البيعي) ادخل إلى فضاء المكتتب على الموقع الرسمي للوكالة. للادخار أو القرض العقاري يمكنك أيضاً الاطلاع على CNEP-Banque.',
      fr: "Pour suivre votre dossier AADL, connectez-vous à l'espace souscripteur sur le site officiel. Pour l'épargne ou le crédit immobilier, consultez aussi CNEP-Banque.",
    },
    serviceIds: ['aadl', 'cnep'],
  },
  {
    id: 'university',
    keywords: ['جامع', 'progres', 'université', 'universite', 'inscri', 'étudiant', 'etudiant', 'طالب', 'طلبه'],
    reply: {
      ar: 'التسجيلات الجامعية والمنح تتم عبر منصة PROGRES لوزارة التعليم العالي. أما الإيواء والنقل الجامعي فعبر الديوان الوطني للخدمات الجامعية ONOU.',
      fr: "Les inscriptions universitaires et les bourses passent par la plateforme PROGRES du MESRS ; l'hébergement et le transport par l'ONOU.",
    },
    serviceIds: ['progres', 'onou'],
  },
  {
    id: 'bac',
    keywords: ['بكالوريا', 'باك', 'bac', 'baccalauréat'],
    reply: {
      ar: 'التسجيل في البكالوريا والاطلاع على النتائج يتمان عبر موقع الديوان الوطني للامتحانات والمسابقات.',
      fr: "L'inscription au bac et la consultation des résultats se font sur le site de l'ONEC.",
    },
    serviceIds: ['bac', 'education'],
  },
  {
    id: 'social',
    keywords: ['ضمان', 'شفاء', 'تامين', 'cnas', 'casnos', 'chifa', 'sécurité sociale'],
    reply: {
      ar: 'الأجراء يتبعون CNAS، وغير الأجراء (التجار والمهن الحرة) يتبعون CASNOS.',
      fr: 'Les salariés relèvent de la CNAS, les non-salariés (commerçants, professions libérales) de la CASNOS.',
    },
    serviceIds: ['cnas', 'casnos'],
  },
  {
    id: 'bills',
    keywords: ['كهرباء', 'غاز', 'فاتوره', 'مياه', 'انترنت', 'électricité', 'facture', "l'eau", 'internet'],
    reply: {
      ar: 'يمكنك الاطلاع على فواتيرك ودفعها عبر المواقع الرسمية لسونلغاز والجزائرية للمياه واتصالات الجزائر.',
      fr: "Consultez et payez vos factures sur les sites officiels de Sonelgaz, de l'ADE et d'Algérie Télécom.",
    },
    serviceIds: ['sonelgaz', 'ade', 'at'],
  },
  {
    id: 'business',
    keywords: ['سجل تجاري', 'مؤسسه', 'شركه', 'مقاول', 'registre', 'entreprise', 'société'],
    reply: {
      ar: 'لإنشاء مؤسستك: السجل التجاري لدى CNRC، والمرافقة والتمويل عبر ANADE.',
      fr: "Pour créer votre entreprise : registre du commerce auprès du CNRC, accompagnement et financement via l'ANADE.",
    },
    serviceIds: ['cnrc', 'anade'],
  },
]

const FALLBACK: Localized = {
  ar: 'لم أجد خدمة مطابقة بعد. جرّب كلمات مثل: جواز السفر، الضرائب، منحة البطالة، عدل، PROGRES.',
  fr: "Je n'ai pas trouvé de service correspondant. Essayez : passeport, impôts, allocation chômage, AADL, PROGRES.",
}

const CLOSEST: Localized = {
  ar: 'إليك أقرب الخدمات لسؤالك:',
  fr: 'Voici les services les plus proches de votre question :',
}

export const GREETING: Localized = {
  ar: 'مرحباً! أنا مساعد «سهلي». اسألني عن أي خدمة عمومية وسأدلّك على رابطها الرسمي.',
  fr: "Bonjour ! Je suis l'assistant « Sahli ». Posez-moi une question sur un service public et je vous indiquerai son lien officiel.",
}

/** Lowercase, drop Arabic diacritics/tatweel, unify alef/ta-marbuta/alef-maqsura forms. */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
}

const toAnswer = (intent: Intent): BotAnswer => ({
  topic: intent.context ?? intent.id,
  reply: intent.reply,
  serviceIds: intent.serviceIds ?? [],
  followUps: intent.followUps ?? [],
})

export function answerFollowUp(intentId: string): BotAnswer {
  const intent = intents.find((i) => i.id === intentId)
  return intent ? toAnswer(intent) : { topic: null, reply: FALLBACK, serviceIds: [], followUps: [] }
}

export function answer(question: string, lastTopic: string | null): BotAnswer {
  const q = normalize(question)
  let best: Intent | null = null
  let bestScore = 0
  for (const intent of intents) {
    if (intent.context && intent.context !== lastTopic) continue
    const score = intent.keywords.filter((k) => q.includes(normalize(k))).length
    // Contextual follow-ups win ties so "الوثائق" after a passport question stays on topic.
    if (score > bestScore || (score === bestScore && score > 0 && intent.context)) {
      best = intent
      bestScore = score
    }
  }
  if (best) return toAnswer(best)

  // Fallback: rank catalogue services — whole-phrase match first, then by matched words.
  const phrase = question.replace(/[؟?!.]+/g, ' ').trim()
  const words = phrase.split(/[\s،,]+/).filter((w) => w.length >= 4)
  const scores = new Map<string, number>()
  const add = (id: string, n: number) => scores.set(id, (scores.get(id) ?? 0) + n)
  for (const s of searchServices(phrase, null)) add(s.id, 10)
  for (const w of words) for (const s of searchServices(w, null)) add(s.id, 1)
  const ranked = [...scores.entries()].sort((a, b) => b[1] - a[1])
  const top = ranked[0]?.[1] ?? 0
  const ids = ranked
    .filter(([, score]) => score >= top / 2)
    .slice(0, 3)
    .map(([id]) => id)
  return ids.length
    ? { topic: null, reply: CLOSEST, serviceIds: ids, followUps: [] }
    : { topic: null, reply: FALLBACK, serviceIds: [], followUps: [] }
}
