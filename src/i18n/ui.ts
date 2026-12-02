/**
 * Template-level interface text and language helpers.
 * These strings are the same for every client; business-specific text lives in
 * src/data/business.ts.
 */
import type { Lang, T } from '~/data/business';

export type { Lang, T };

export const LANGS: Lang[] = ['ar', 'en'];

export const DIR: Record<Lang, 'rtl' | 'ltr'> = { ar: 'rtl', en: 'ltr' };
export const LOCALE: Record<Lang, string> = { ar: 'ar-EG', en: 'en-GB' };
export const OG_LOCALE: Record<Lang, string> = { ar: 'ar_EG', en: 'en_GB' };

/** Route param for [...lang] pages: Arabic lives at the root, English under /en. */
export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: 'en' } }];
export const toLang = (param?: string): Lang => (param === 'en' ? 'en' : 'ar');

/** Pick the right language from a bilingual value. */
export const tr = (value: T, lang: Lang) => value[lang];

/** Site base path ('' at a domain root, '/repo-name' on GitHub Pages). */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');
const withBase = (p: string) => (BASE ? (p === '/' ? BASE : BASE + p) : p);

/** Build a link for the given language: href('/prices', 'en') -> '/en/prices'. */
export const href = (path: string, lang: Lang) => {
  const clean = path === '/' ? '' : path;
  return withBase(lang === 'ar' ? clean || '/' : `/en${clean}`);
};

/** The same page in the other language. */
export const switchLangPath = (pathname: string, to: Lang) => {
  const noBase = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
  const page = noBase.replace(/^\/en(?=\/|$)/, '').replace(/\/$/, '') || '/';
  return href(page, to);
};

const strings = {
  nav: {
    home: { ar: 'الرئيسية', en: 'Home' },
    services: { ar: 'الخدمات', en: 'Services' },
    prices: { ar: 'الأسعار', en: 'Prices' },
    gallery: { ar: 'أعمالنا', en: 'Our work' },
    branches: { ar: 'الفروع', en: 'Branches' },
    menu: { ar: 'القائمة', en: 'Menu' },
    close: { ar: 'إغلاق', en: 'Close' },
    otherLang: { ar: 'English', en: 'العربية' },
    skip: { ar: 'تخطَّ إلى المحتوى', en: 'Skip to content' },
  },
  cta: {
    whatsapp: { ar: 'أرسل ملفك على واتساب', en: 'Send your file on WhatsApp' },
    whatsappShort: { ar: 'واتساب', en: 'WhatsApp' },
    call: { ar: 'اتصل بأقرب فرع', en: 'Call the nearest branch' },
    callShort: { ar: 'اتصال', en: 'Call' },
    directions: { ar: 'الاتجاهات', en: 'Directions' },
    directionsShort: { ar: 'الموقع', en: 'Map' },
    orderService: { ar: 'اطلب على واتساب', en: 'Order on WhatsApp' },
    allServices: { ar: 'كل الخدمات', en: 'All services' },
    seeDetails: { ar: 'التفاصيل', en: 'Details' },
    fullPrices: { ar: 'قائمة الأسعار كاملة', en: 'Full price list' },
    moreWork: { ar: 'شاهد المزيد من أعمالنا', en: 'See more of our work' },
    branchPage: { ar: 'صفحة الفرع', en: 'Branch page' },
    askPrice: { ar: 'اسأل عن السعر', en: 'Ask for the price' },
  },
  picker: {
    title: {
      whatsapp: { ar: 'راسل أقرب فرع على واتساب', en: 'Message a branch on WhatsApp' },
      call: { ar: 'اتصل بأقرب فرع', en: 'Call a branch' },
      map: { ar: 'الطريق إلى أقرب فرع', en: 'Directions to a branch' },
    },
    defaultText: {
      ar: 'السلام عليكم، أريد الاستفسار عن طلب.',
      en: 'Hello, I have a question about an order.',
    },
    missing: { ar: 'الرقم غير متاح بعد', en: 'Number not added yet' },
    locate: { ar: 'اعرض الأقرب لي', en: 'Show the nearest to me' },
    locating: { ar: 'نحدد موقعك…', en: 'Finding your location…' },
    privacy: {
      ar: 'موقعك يبقى على جهازك ويُستخدم فقط لترتيب الفروع حسب المسافة.',
      en: 'Your location stays on your device and is only used to sort branches by distance.',
    },
    denied: {
      ar: 'لم نتمكن من معرفة موقعك. اختر الفرع بنفسك.',
      en: 'We could not get your location. Choose a branch yourself.',
    },
    nearest: { ar: 'الأقرب إليك', en: 'Nearest to you' },
    nearestOpen: { ar: 'أقرب فرع مفتوح', en: 'Nearest open branch' },
    km: { ar: 'كم', en: 'km' },
    m: { ar: 'متر', en: 'm' },
  },
  hero: {
    branches: { ar: 'ثلاثة فروع في بورفؤاد', en: 'Three branches in Port Fouad' },
    delivery: { ar: 'توصيل لباب البيت', en: 'Delivery to your door' },
    same: { ar: 'المستندات في نفس اليوم', en: 'Documents ready the same day' },
  },
  sections: {
    services: { ar: 'ماذا نقدّم', en: 'What we do' },
    steps: { ar: 'اطلب من بيتك في ثلاث خطوات', en: 'Order from home in three steps' },
    branches: { ar: 'فروعنا', en: 'Our branches' },
    prices: { ar: 'أسعار تبدأ من', en: 'Prices' },
    pricesLead: {
      ar: 'الأسعار تقريبية وتتغير حسب الكمية ونوع الورق. اسألنا على واتساب لسعر طلبك بالضبط.',
      en: 'Prices depend on quantity and paper. Ask us on WhatsApp for the exact price of your order.',
    },
    gallery: { ar: 'من أعمالنا', en: 'Some of our work' },
    faq: { ar: 'أسئلة متكررة', en: 'Common questions' },
    closing: { ar: 'عندك شيء تطبعه؟', en: 'Got something to print?' },
    closingLead: {
      ar: 'أرسل الملف الآن على واتساب، ونرد عليك بالسعر والميعاد.',
      en: 'Send the file on WhatsApp now and we reply with the price and time.',
    },
  },
  steps: [
    {
      title: { ar: 'أرسل الملف أو الطلب', en: 'Send your file or request' },
      text: {
        ar: 'على واتساب لأقرب فرع: PDF أو Word أو صورة.',
        en: 'On WhatsApp to your nearest branch: PDF, Word or a photo.',
      },
    },
    {
      title: { ar: 'نؤكد السعر والميعاد', en: 'We confirm price and time' },
      text: { ar: 'نرد عليك بالتكلفة ووقت التسليم قبل أن نبدأ.', en: 'You get the cost and ready time before we start.' },
    },
    {
      title: { ar: 'استلم طلبك', en: 'Get your order' },
      text: {
        ar: 'من الفرع، أو نوصله لك حتى باب البيت.',
        en: 'Pick it up at the branch, or we deliver it to your door.',
      },
    },
  ],
  hours: {
    title: { ar: 'مواعيد العمل', en: 'Opening hours' },
    openNow: { ar: 'مفتوح الآن', en: 'Open now' },
    closedNow: { ar: 'مغلق الآن', en: 'Closed now' },
    to: { ar: 'إلى', en: 'to' },
  },
  branch: {
    address: { ar: 'العنوان', en: 'Address' },
    phone: { ar: 'الهاتف', en: 'Phone' },
    map: { ar: 'الخريطة', en: 'Map' },
  },
  prices: {
    from: { ar: 'يبدأ من', en: 'from' },
    currency: { ar: 'ج.م', en: 'EGP' },
    item: { ar: 'الخدمة', en: 'Item' },
    unit: { ar: 'الوحدة', en: 'Unit' },
    price: { ar: 'السعر', en: 'Price' },
  },
  gallery: {
    placeholder: { ar: 'صورة قريبًا', en: 'Photo coming soon' },
    lead: {
      ar: 'نماذج حقيقية من شغلنا في الفروع.',
      en: 'Real jobs from our branches.',
    },
  },
  footer: {
    rights: { ar: 'جميع الحقوق محفوظة', en: 'All rights reserved' },
    follow: { ar: 'تابعنا على فيسبوك', en: 'Follow us on Facebook' },
    email: { ar: 'البريد الإلكتروني', en: 'Email' },
    pages: { ar: 'الصفحات', en: 'Pages' },
  },
  notFound: {
    title: { ar: 'هذه الصفحة غير موجودة', en: 'This page does not exist' },
    text: { ar: 'ربما تغيّر الرابط. ارجع للرئيسية أو كلمنا على واتساب.', en: 'The link may have changed. Go back home or message us on WhatsApp.' },
    home: { ar: 'العودة للرئيسية', en: 'Back to home' },
  },
} satisfies Record<string, unknown>;

export const ui = strings;

/** Arabic-Indic digits for Arabic pages, western digits for English. */
export const num = (n: number | string, lang: Lang) =>
  lang === 'ar' ? String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]) : String(n);
