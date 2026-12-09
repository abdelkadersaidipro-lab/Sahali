import type { Lang } from '../data/types'
import { arPages, enPages, frPages } from './pages'
import { arPages2, enPages2, frPages2 } from './pages2'

const arBase = {
  'nav.home': 'الرئيسية',
  'nav.services': 'الخدمات',
  'nav.assistant': 'المساعد الذكي',
  'nav.map': 'الخريطة',
  'nav.citizen': 'جناح المواطن',
  'nav.stats': 'الإحصائيات',
  'nav.login': 'تسجيل الدخول',
  'nav.menu': 'القائمة',
  'nav.theme': 'تبديل الوضع الداكن',
  'nav.qr': 'رمز QR',
  'nav.language': 'اللغة',

  'hero.badge': 'بوابة موحدة · {sectors} قطاعاً · 58 ولاية · 4 لغات',
  'hero.title': 'كل الخدمات… بين يديك ومن منزلك',
  'hero.subtitle':
    '«سهلي» يدلّك على الرابط الرسمي لكل خدمة عمومية — وطنية ومحلية — بحسب ولايتك وبلديتك، ويتيح لك التقييم ورفع الشكاوى في مكان واحد.',
  'search.placeholder': 'ابحث عن خدمة… جواز السفر، منحة البطالة، PROGRES',
  'search.allSectors': 'كل القطاعات',
  'search.button': 'بحث',
  'search.popular': 'الأكثر بحثاً:',
  'search.results': 'نتيجة',
  'search.noResults': 'لا توجد نتائج مطابقة. جرّب كلمة أخرى بالعربية أو الفرنسية.',

  'wilaya.mine': 'ولايتي:',
  'wilaya.yours': 'ولايتك',
  'wilaya.sub': 'خدمات محلية مخصصة لولاية {name} ({code}) · منطقة {region}',
  'wilaya.note': 'نماذج عامة لجميع الولايات — ربطها بمواقع المديريات الفعلية مرحلة قادمة.',
  'wilaya.search': 'ابحث عن ولاية…',
  'region.north': 'الشمال',
  'region.highlands': 'الهضاب العليا',
  'region.south': 'الجنوب',

  'stats.sectors': 'قطاعاً رئيسياً',
  'stats.sectors.sub': 'من الحالة المدنية إلى الدفاع الوطني',
  'stats.services': 'خدمة وطنية',
  'stats.services.sub': 'بروابط رسمية',
  'stats.wilayas': 'الولايات المغطاة',
  'stats.wilayas.sub': 'من أدرار (01) إلى المنيعة (58)',
  'stats.langs': 'لغات الواجهة',
  'stats.langs.sub': 'عربية · فرنسية · إنجليزية · أمازيغية',

  'sectors.title': 'القطاعات الـ{n}',
  'sectors.sub': 'اختر قطاعاً لعرض خدماته وروابطها الرسمية',
  'sectors.all': 'كل الخدمات',

  'popular.title': 'الخدمات الأكثر طلباً',
  'popular.sub': 'روابط رسمية مباشرة — سهلي لا يجمع بياناتك',
  'badge.national': 'وطني',
  'badge.local': 'محلي',
  'link.official': 'الرابط الرسمي',

  'local.title': 'خدمات ولايتك المحلية',
  'local.sub': 'تتخصص الواجهة تلقائياً بحسب الولاية المختارة',
  'local.note': 'ملاحظة: الخدمات المحلية في النسخة الحالية نماذج عامة مطبّقة على جميع الولايات، ولا تتضمن روابط خاصة بكل ولاية.',

  'tools.title': 'أدوات المواطن',
  'tools.sub': 'كل ما تحتاجه للوصول إلى الخدمة وتقييمها',
  'tools.assistant': 'المساعد الذكي',
  'tools.assistant.desc': 'اسأل بلغتك: «كيف أستخرج جواز سفر؟» ويقترح عليك الخدمة المناسبة ورابطها الرسمي.',
  'tools.assistant.cta': 'اسأل المساعد',
  'tools.map': 'الخريطة التفاعلية',
  'tools.map.desc': '58 ولاية ملونة حسب مستوى النشاط، مع التصفية حسب المنطقة وبطاقة لكل ولاية.',
  'tools.map.cta': 'افتح الخريطة',
  'tools.citizen': 'جناح المواطن',
  'tools.citizen.desc': 'أرسل شكوى أو اقتراحاً أو قيّم خدمة بالنجوم، واحصل على رقم متابعة.',
  'tools.citizen.cta': 'قدّم شكوى',
  'tools.stats': 'الإحصائيات ولوحة القيادة',
  'tools.stats.desc': 'مؤشرات الخدمات حسب القطاع، حالة الشكاوى، الولايات الأكثر تفاعلاً ومتوسط الرضا.',
  'tools.stats.cta': 'عرض اللوحة',

  'qr.title': 'جرّب سهلي على هاتفك',
  'qr.sub': 'امسح الرمز لفتح المنصة على الهاتف — يعمل دون تثبيت ودون خادم.',
  'qr.button': 'عرض رمز QR بملء الشاشة',
  'qr.dialog': 'امسح الرمز بكاميرا هاتفك',

  'footer.tagline': 'كل الخدمات… بين يديك ومن منزلك',
  'footer.desc': 'منصة رقمية تجمع الخدمات العمومية الجزائرية الوطنية والمحلية في بوابة واحدة، مخصصة بحسب ولايتك وبلديتك.',
  'footer.platform': 'المنصة',
  'footer.sectors': 'القطاعات',
  'footer.contact': 'تواصل',
  'footer.dashboard': 'لوحة القيادة',
  'footer.feedback': 'ملاحظاتك تهمنا',
  'footer.qr': 'رمز QR للهاتف',
  'footer.faq': 'الأسئلة الشائعة',
  'footer.copy': '© 2026 سهلي DZ 213 — نموذج أولي لعرض ابتكاري، وليس منصة حكومية رسمية.',

  'dialog.close': 'إغلاق',
  'soon': 'هذه الصفحة قيد التصميم — قريباً',

  'services.allTitle': 'كل الخدمات',
  'services.allSub': 'تصفح جميع الخدمات الوطنية والمحلية حسب القطاع',
  'services.search': 'ابحث في خدمات القطاع… (AR / FR)',
  'services.searchAll': 'ابحث في كل الخدمات… (AR / FR)',
  'services.sidebar': 'القطاعات',
  'services.note': 'سهلي يوجّهك إلى المواقع الرسمية فقط ولا يجمع بياناتك. تُفتح الروابط في نافذة جديدة.',
  'services.empty': 'لا توجد خدمات مطابقة. جرّب فلتراً أو كلمة أخرى.',
  'services.localFoot': 'نموذج عام · ولاية {name}',
  'filter.all': 'الكل',
  'filter.national': 'وطني',
  'filter.local': 'محلي',

  'assistant.status': 'متصل — يقترح الخدمة المناسبة مع رابطها الرسمي',
  'assistant.reset': 'محادثة جديدة',
  'assistant.today': 'اليوم',
  'assistant.placeholder': 'اكتب سؤالك بالعربية أو الفرنسية…',
  'assistant.send': 'إرسال',
  'assistant.mic': 'إدخال صوتي',
  'assistant.micSoon': 'الإدخال الصوتي غير متاح في النموذج الأولي',
  'assistant.typing': 'المساعد يكتب…',
  'assistant.suggested': 'أسئلة مقترحة',
  'assistant.chatLang': 'لغة المحادثة',
  'assistant.chatLangNote': 'البحث يدعم الكلمات المفتاحية بالعربية والفرنسية.',
  'assistant.note': 'النموذج الأولي يعتمد على مطابقة الكلمات. النسخة الكاملة تتطلب ربطه بنموذج لغوي وقاعدة بيانات للخدمات.',
}

type BaseKey = keyof typeof arBase

const frBase: Record<BaseKey, string> = {
  'nav.home': 'Accueil',
  'nav.services': 'Services',
  'nav.assistant': 'Assistant',
  'nav.map': 'Carte',
  'nav.citizen': 'Espace citoyen',
  'nav.stats': 'Statistiques',
  'nav.login': 'Se connecter',
  'nav.menu': 'Menu',
  'nav.theme': 'Basculer le mode sombre',
  'nav.qr': 'Code QR',
  'nav.language': 'Langue',

  'hero.badge': 'Portail unifié · {sectors} secteurs · 58 wilayas · 4 langues',
  'hero.title': 'Tous les services… entre vos mains',
  'hero.subtitle':
    '« Sahli » vous oriente vers le lien officiel de chaque service public — national et local — selon votre wilaya et votre commune, et vous permet d’évaluer et de réclamer au même endroit.',
  'search.placeholder': 'Rechercher un service… passeport, allocation chômage, PROGRES',
  'search.allSectors': 'Tous les secteurs',
  'search.button': 'Rechercher',
  'search.popular': 'Les plus recherchés :',
  'search.results': 'résultat(s)',
  'search.noResults': 'Aucun résultat. Essayez un autre mot en arabe ou en français.',

  'wilaya.mine': 'Ma wilaya :',
  'wilaya.yours': 'Votre wilaya',
  'wilaya.sub': 'Services locaux adaptés à la wilaya de {name} ({code}) · région {region}',
  'wilaya.note': 'Modèles génériques pour toutes les wilayas — liens vers les directions réelles : prochaine étape.',
  'wilaya.search': 'Rechercher une wilaya…',
  'region.north': 'Nord',
  'region.highlands': 'Hauts-Plateaux',
  'region.south': 'Sud',

  'stats.sectors': 'secteurs principaux',
  'stats.sectors.sub': "De l'état civil à la défense nationale",
  'stats.services': 'services nationaux',
  'stats.services.sub': 'Avec liens officiels',
  'stats.wilayas': 'wilayas couvertes',
  'stats.wilayas.sub': "D'Adrar (01) à El Meniaa (58)",
  'stats.langs': "langues d'interface",
  'stats.langs.sub': 'Arabe · Français · Anglais · Tamazight',

  'sectors.title': 'Les {n} secteurs',
  'sectors.sub': 'Choisissez un secteur pour voir ses services et liens officiels',
  'sectors.all': 'Tous les services',

  'popular.title': 'Services les plus demandés',
  'popular.sub': 'Liens officiels directs — Sahli ne collecte pas vos données',
  'badge.national': 'National',
  'badge.local': 'Local',
  'link.official': 'Lien officiel',

  'local.title': 'Services locaux de votre wilaya',
  'local.sub': "L'interface s'adapte automatiquement à la wilaya choisie",
  'local.note': 'Remarque : dans cette version, les services locaux sont des modèles génériques communs à toutes les wilayas, sans liens spécifiques.',

  'tools.title': 'Outils du citoyen',
  'tools.sub': 'Tout pour accéder au service et l’évaluer',
  'tools.assistant': 'Assistant intelligent',
  'tools.assistant.desc': 'Demandez dans votre langue : « Comment obtenir un passeport ? » — il propose le bon service et son lien officiel.',
  'tools.assistant.cta': "Demander à l'assistant",
  'tools.map': 'Carte interactive',
  'tools.map.desc': '58 wilayas colorées selon le niveau d’activité, filtrage par région et fiche par wilaya.',
  'tools.map.cta': 'Ouvrir la carte',
  'tools.citizen': 'Espace citoyen',
  'tools.citizen.desc': 'Envoyez une réclamation, une suggestion ou notez un service, et obtenez un numéro de suivi.',
  'tools.citizen.cta': 'Déposer une réclamation',
  'tools.stats': 'Statistiques et tableau de bord',
  'tools.stats.desc': 'Indicateurs par secteur, état des réclamations, wilayas les plus actives et satisfaction moyenne.',
  'tools.stats.cta': 'Voir le tableau',

  'qr.title': 'Essayez Sahli sur votre téléphone',
  'qr.sub': 'Scannez le code pour ouvrir la plateforme sur mobile — sans installation ni serveur.',
  'qr.button': 'Afficher le QR en plein écran',
  'qr.dialog': 'Scannez avec l’appareil photo',

  'footer.tagline': 'Tous les services… entre vos mains',
  'footer.desc': 'Plateforme numérique réunissant les services publics algériens, nationaux et locaux, dans un portail unique adapté à votre wilaya.',
  'footer.platform': 'Plateforme',
  'footer.sectors': 'Secteurs',
  'footer.contact': 'Contact',
  'footer.dashboard': 'Tableau de bord',
  'footer.feedback': 'Vos remarques',
  'footer.qr': 'QR pour mobile',
  'footer.faq': 'FAQ',
  'footer.copy': '© 2026 Sahli DZ 213 — prototype de démonstration, pas une plateforme gouvernementale officielle.',

  'dialog.close': 'Fermer',
  'soon': 'Cette page est en cours de conception — bientôt',

  'services.allTitle': 'Tous les services',
  'services.allSub': 'Parcourez tous les services nationaux et locaux par secteur',
  'services.search': 'Rechercher dans ce secteur… (AR / FR)',
  'services.searchAll': 'Rechercher un service… (AR / FR)',
  'services.sidebar': 'Secteurs',
  'services.note': 'Sahli vous oriente uniquement vers les sites officiels et ne collecte pas vos données. Les liens s’ouvrent dans un nouvel onglet.',
  'services.empty': 'Aucun service ne correspond. Essayez un autre filtre ou mot.',
  'services.localFoot': 'Modèle générique · wilaya de {name}',
  'filter.all': 'Tous',
  'filter.national': 'National',
  'filter.local': 'Local',

  'assistant.status': 'En ligne — propose le bon service avec son lien officiel',
  'assistant.reset': 'Nouvelle conversation',
  'assistant.today': "Aujourd'hui",
  'assistant.placeholder': 'Posez votre question en arabe ou en français…',
  'assistant.send': 'Envoyer',
  'assistant.mic': 'Saisie vocale',
  'assistant.micSoon': "La saisie vocale n'est pas disponible dans le prototype",
  'assistant.typing': "L'assistant écrit…",
  'assistant.suggested': 'Questions suggérées',
  'assistant.chatLang': 'Langue de la conversation',
  'assistant.chatLangNote': 'La recherche accepte des mots-clés en arabe et en français.',
  'assistant.note': "Le prototype repose sur la correspondance de mots-clés. La version complète nécessite un modèle de langage et une base de données des services.",
}

const enBase: Record<BaseKey, string> = {
  'nav.home': 'Home',
  'nav.services': 'Services',
  'nav.assistant': 'Assistant',
  'nav.map': 'Map',
  'nav.citizen': 'Citizen space',
  'nav.stats': 'Statistics',
  'nav.login': 'Sign in',
  'nav.menu': 'Menu',
  'nav.theme': 'Toggle dark mode',
  'nav.qr': 'QR code',
  'nav.language': 'Language',

  'hero.badge': 'One portal · {sectors} sectors · 58 wilayas · 4 languages',
  'hero.title': 'All services… at your fingertips',
  'hero.subtitle':
    '“Sahli” points you to the official link of every public service — national and local — for your wilaya and commune, and lets you rate services and file complaints in one place.',
  'search.placeholder': 'Search a service… passport, unemployment allowance, PROGRES',
  'search.allSectors': 'All sectors',
  'search.button': 'Search',
  'search.popular': 'Most searched:',
  'search.results': 'result(s)',
  'search.noResults': 'No matching results. Try another word in Arabic or French.',

  'wilaya.mine': 'My wilaya:',
  'wilaya.yours': 'Your wilaya',
  'wilaya.sub': 'Local services tailored to the wilaya of {name} ({code}) · {region} region',
  'wilaya.note': 'Generic templates for all wilayas — linking to the real directorates is a next step.',
  'wilaya.search': 'Search a wilaya…',
  'region.north': 'North',
  'region.highlands': 'High Plateaus',
  'region.south': 'South',

  'stats.sectors': 'main sectors',
  'stats.sectors.sub': 'From civil status to national defence',
  'stats.services': 'national services',
  'stats.services.sub': 'With official links',
  'stats.wilayas': 'wilayas covered',
  'stats.wilayas.sub': 'From Adrar (01) to El Meniaa (58)',
  'stats.langs': 'interface languages',
  'stats.langs.sub': 'Arabic · French · English · Tamazight',

  'sectors.title': 'The {n} sectors',
  'sectors.sub': 'Pick a sector to see its services and official links',
  'sectors.all': 'All services',

  'popular.title': 'Most requested services',
  'popular.sub': 'Direct official links — Sahli does not collect your data',
  'badge.national': 'National',
  'badge.local': 'Local',
  'link.official': 'Official link',

  'local.title': 'Your wilaya’s local services',
  'local.sub': 'The interface adapts automatically to the selected wilaya',
  'local.note': 'Note: in this version, local services are generic templates applied to all wilayas, without wilaya-specific links.',

  'tools.title': 'Citizen tools',
  'tools.sub': 'Everything you need to reach a service and rate it',
  'tools.assistant': 'Smart assistant',
  'tools.assistant.desc': 'Ask in your language: “How do I get a passport?” — it suggests the right service and its official link.',
  'tools.assistant.cta': 'Ask the assistant',
  'tools.map': 'Interactive map',
  'tools.map.desc': '58 wilayas coloured by activity level, with region filters and a card for each wilaya.',
  'tools.map.cta': 'Open the map',
  'tools.citizen': 'Citizen space',
  'tools.citizen.desc': 'Send a complaint or suggestion, or rate a service with stars, and get a tracking number.',
  'tools.citizen.cta': 'File a complaint',
  'tools.stats': 'Statistics & dashboard',
  'tools.stats.desc': 'Service indicators by sector, complaint status, most active wilayas and average satisfaction.',
  'tools.stats.cta': 'View dashboard',

  'qr.title': 'Try Sahli on your phone',
  'qr.sub': 'Scan the code to open the platform on mobile — no install, no server.',
  'qr.button': 'Show QR full screen',
  'qr.dialog': 'Scan with your phone camera',

  'footer.tagline': 'All services… at your fingertips',
  'footer.desc': 'A digital platform bringing Algerian public services, national and local, into one portal tailored to your wilaya.',
  'footer.platform': 'Platform',
  'footer.sectors': 'Sectors',
  'footer.contact': 'Contact',
  'footer.dashboard': 'Dashboard',
  'footer.feedback': 'Your feedback',
  'footer.qr': 'QR for mobile',
  'footer.faq': 'FAQ',
  'footer.copy': '© 2026 Sahli DZ 213 — an innovation demo prototype, not an official government platform.',

  'dialog.close': 'Close',
  'soon': 'This page is still being designed — coming soon',

  'services.allTitle': 'All services',
  'services.allSub': 'Browse every national and local service by sector',
  'services.search': 'Search this sector… (AR / FR)',
  'services.searchAll': 'Search all services… (AR / FR)',
  'services.sidebar': 'Sectors',
  'services.note': 'Sahli only points you to official websites and does not collect your data. Links open in a new tab.',
  'services.empty': 'No matching services. Try another filter or word.',
  'services.localFoot': 'Generic template · wilaya of {name}',
  'filter.all': 'All',
  'filter.national': 'National',
  'filter.local': 'Local',

  'assistant.status': 'Online — suggests the right service with its official link',
  'assistant.reset': 'New conversation',
  'assistant.today': 'Today',
  'assistant.placeholder': 'Ask in Arabic or French…',
  'assistant.send': 'Send',
  'assistant.mic': 'Voice input',
  'assistant.micSoon': 'Voice input is not available in the prototype',
  'assistant.typing': 'The assistant is typing…',
  'assistant.suggested': 'Suggested questions',
  'assistant.chatLang': 'Conversation language',
  'assistant.chatLangNote': 'Search accepts keywords in Arabic and French.',
  'assistant.note': 'The prototype relies on keyword matching. The full version needs a language model and a services database.',
}

const ar = { ...arBase, ...arPages, ...arPages2 }
export type StringKey = keyof typeof ar
const fr: Record<StringKey, string> = { ...frBase, ...frPages, ...frPages2 }
const en: Record<StringKey, string> = { ...enBase, ...enPages, ...enPages2 }

/** Tamazight is a draft (brief §5): core buttons and slogan only, French fallback elsewhere. */
const ber: Partial<Record<StringKey, string>> = {
  'nav.home': 'Asebter agejdan',
  'nav.services': 'Imeẓla',
  'nav.login': 'Kcem',
  'nav.language': 'Tutlayt',
  'hero.title': 'Akk imeẓla… gar ifassen-ik',
  'footer.tagline': 'Akk imeẓla… gar ifassen-ik',
  'search.button': 'Nadi',
  'dialog.close': 'Mdel',
}

export const dictionaries: Record<Lang, Partial<Record<StringKey, string>>> = { ar, fr, en, ber }

export function translate(lang: Lang, key: StringKey, vars?: Record<string, string>) {
  let text = dictionaries[lang][key] ?? fr[key] ?? ar[key]
  if (vars) for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v)
  return text
}

/** "خدمة واحدة / خدمتان / 3 خدمات / 11 خدمة" in Arabic, simple plural otherwise. */
export function serviceCount(lang: Lang, n: number) {
  if (lang === 'ar') {
    if (n === 1) return 'خدمة واحدة'
    if (n === 2) return 'خدمتان'
    if (n <= 10) return `${n} خدمات`
    return `${n} خدمة`
  }
  return n === 1 ? '1 service' : `${n} services`
}

const locales: Record<Lang, string> = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-GB', ber: 'fr-FR' }

/** Thousands grouped with a dot (9.179) as in the design; English uses commas. */
export function formatNumber(lang: Lang, n: number, digits = 0) {
  // Decimals keep a dot (4.8) as in the design; only thousands are grouped.
  if (digits > 0) return n.toFixed(digits)
  return Math.round(n).toLocaleString(lang === 'en' ? 'en-US' : 'de-DE')
}

export function formatDate(lang: Lang, iso: string | Date, withTime = false) {
  const d = typeof iso === 'string' ? new Date(iso) : iso
  const date = new Intl.DateTimeFormat(locales[lang] + '-u-nu-latn', { day: '2-digit', month: 'long', year: 'numeric' }).format(d)
  if (!withTime) return date
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' }).format(d)
  return `${date} — ${time}`
}

/** Month names January → December. */
export function monthNames(lang: Lang) {
  const fmt = new Intl.DateTimeFormat(locales[lang] + '-u-nu-latn', { month: lang === 'ar' ? 'long' : 'short' })
  return Array.from({ length: 12 }, (_, i) => fmt.format(new Date(2026, i, 15)))
}

export const percentSign = (lang: Lang) => (lang === 'ar' ? '٪' : '%')
