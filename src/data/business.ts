/**
 * THE CLIENT FILE.
 *
 * Everything about this business lives here: name, colors, branches, hours,
 * services, prices, FAQs. The pages and components only read from this file,
 * so a new client = copy the project, replace this file + logo + photos.
 *
 * Every value marked `TODO` is a placeholder that must be confirmed with the
 * owner before the site goes live (see TODO-CONFIRM.md).
 */

export type Lang = 'ar' | 'en';
export type T = Record<Lang, string>;

/** 0 = Sunday … 6 = Saturday (JavaScript order). Times are 24h "HH:MM", Cairo time. */
export interface OpeningHours {
  days: number[];
  open: string;
  close: string;
}

export interface Branch {
  slug: string;
  name: T;
  area: T;
  address: T;
  /** Local format, e.g. "01012345678". Empty = not provided yet. */
  phone: string;
  /** International format without "+", e.g. "201012345678". Empty = not provided yet. */
  whatsapp: string;
  /** Google Maps link for the branch (use the Google Business Profile link once it exists). */
  mapUrl: string;
  geo?: { lat: number; lng: number };
  hours: OpeningHours[];
}

export interface ServiceItem {
  icon: string;
  title: T;
  detail?: T;
}

export interface ServiceGroup {
  icon: string;
  title: T;
  items: ServiceItem[];
}

export interface Service {
  slug: string;
  icon: string;
  title: T;
  /** One sentence for cards and meta descriptions. */
  summary: T;
  /** Pre-filled WhatsApp message when ordering this service. */
  whatsappText: T;
  groups: ServiceGroup[];
}

export interface PriceItem {
  item: T;
  unit: T;
  /** EGP. `null` shows "Ask for the price". */
  price: number | null;
  from?: boolean;
}

export interface PriceCategory {
  title: T;
  items: PriceItem[];
}

export interface GalleryItem {
  /** Import local photos from src/assets/images/gallery and put them here. */
  src?: ImageMetadata;
  alt: T;
}

// ---------------------------------------------------------------------------

const weekdaysAndSat = [6, 0, 1, 2, 3, 4]; // Saturday – Thursday
const friday = [5];

// Same hours at all three branches. A close time earlier than the open time
// means after midnight (Sat–Thu 9am to 1am, Friday 10am to midnight).
const defaultHours: OpeningHours[] = [
  { days: weekdaysAndSat, open: '09:00', close: '01:00' },
  { days: friday, open: '10:00', close: '00:00' },
];

const pin = (lat: number, lng: number) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

export const business = {
  name: { ar: 'مركز شارك', en: 'Shark Printing Center' } as T,
  /** Longer name used in page titles and search results. */
  fullName: { ar: 'مركز شارك للطباعة', en: 'Shark Printing Center' } as T,
  city: { ar: 'بورفؤاد، بورسعيد', en: 'Port Fouad, Port Said' } as T,

  /** Brand colors, taken from the logo (CMYK ink drops + cyan "SHARK"). */
  colors: {
    brand: '#1C9AD6', // logo cyan: big text, marks, accents (3:1 on white)
    primary: '#0B6FA4', // deeper cyan for buttons and links (5.5:1 on white)
    primaryDark: '#085680', // hover / pressed
    surface: '#F1F5F8', // alternate section background ("paper")
  },

  /** Set to an imported image once the logo file is in src/assets/images/. */
  logo: undefined as ImageMetadata | undefined,

  email: 'markzshark381@gmail.com',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61584844321927',
  },

  delivery: {
    area: { ar: 'داخل بورفؤاد وبورسعيد', en: 'in Port Fouad and Port Said' } as T, // TODO: confirm delivery area
  },

  hero: {
    title: { ar: 'اطبع أي شيء، ونوصله إلى باب بيتك.', en: 'Print anything. We bring it to your door.' } as T,
    lead: {
      ar: 'طباعة للطلاب والشركات والمناسبات، وكتابة الطلبات والمستندات، ومساعدة في الخدمات الحكومية. ثلاثة فروع في بورفؤاد.',
      en: 'Printing for students, businesses and events, help writing letters and documents, and help with government services. Three branches in Port Fouad.',
    } as T,
  },

  branches: [
    {
      slug: 'shaarawy',
      name: { ar: 'فرع الشعراوي', en: 'El Shaarawy branch' },
      area: { ar: 'الشعراوي', en: 'El Shaarawy' },
      address: {
        ar: 'خلف الثلاث مدارس، بجوار محمصة اللؤلؤة، الشعراوي، بورفؤاد',
        en: 'Behind the three schools, next to Al-Lulua roastery, El Shaarawy, Port Fouad',
      },
      phone: '01010162020',
      whatsapp: '201010162020',
      mapUrl: pin(31.240510940551758, 32.32099914550781),
      geo: { lat: 31.240510940551758, lng: 32.32099914550781 },
      hours: defaultHours,
    },
    {
      slug: 'mohamed-ali',
      name: { ar: 'فرع محمد علي', en: 'Mohamed Ali branch' },
      area: { ar: 'أبراج محمد علي', en: 'Mohamed Ali Towers' },
      address: {
        ar: 'أبراج محمد علي، أمام صيدلية د. فاطمة، بورفؤاد',
        en: 'Mohamed Ali Towers, opposite Dr. Fatma pharmacy, Port Fouad',
      },
      phone: '01125325308',
      whatsapp: '201125325308',
      mapUrl: pin(31.233430862426758, 32.318172454833984),
      geo: { lat: 31.233430862426758, lng: 32.318172454833984 },
      hours: defaultHours,
    },
    {
      slug: 'fayrouz',
      name: { ar: 'فرع الفيروز', en: 'El Fayrouz branch' },
      area: { ar: 'مساكن الفيروز', en: 'El Fayrouz housing' },
      address: {
        ar: 'مساكن الفيروز، أمام مدرسة الإسكان الاجتماعي، بورفؤاد',
        en: 'El Fayrouz housing, opposite the social housing school, Port Fouad',
      },
      // TODO: confirm which number takes calls and which takes WhatsApp
      phone: '01557389929',
      whatsapp: '201031933455',
      mapUrl: pin(31.21480369567871, 32.31719970703125),
      geo: { lat: 31.21480369567871, lng: 32.31719970703125 },
      hours: defaultHours,
    },
  ] as Branch[],

  // TODO: confirm each service with the owner
  services: [
    {
      slug: 'printing',
      icon: 'tabler:printer',
      title: { ar: 'الطباعة', en: 'Printing' },
      summary: {
        ar: 'من ورقة واحدة لآلاف النسخ: مستندات، كروت، بنرات، ودعوات.',
        en: 'From one page to thousands of copies: documents, cards, banners and invitations.',
      },
      whatsappText: { ar: 'السلام عليكم، أريد طباعة: ', en: 'Hello, I would like to print: ' },
      groups: [
        {
          icon: 'tabler:school',
          title: { ar: 'للطلاب', en: 'For students' },
          items: [
            { icon: 'tabler:file-text', title: { ar: 'الأبحاث والمذكرات والملازم', en: 'Research papers, notes and handouts' } },
            { icon: 'tabler:copy', title: { ar: 'تصوير المستندات', en: 'Photocopying' } },
            { icon: 'tabler:notebook', title: { ar: 'تجليد سلك وحراري', en: 'Spiral and thermal binding' } },
            { icon: 'tabler:layers-intersect', title: { ar: 'تغليف (سلوفان)', en: 'Lamination' } },
          ],
        },
        {
          icon: 'tabler:building-store',
          title: { ar: 'للشركات والمحلات', en: 'For businesses and shops' },
          items: [
            { icon: 'tabler:id', title: { ar: 'كروت شخصية', en: 'Business cards' } },
            { icon: 'tabler:file-description', title: { ar: 'فلايرات وبروشورات', en: 'Flyers and brochures' } },
            { icon: 'tabler:flag', title: { ar: 'بنرات ورول أب', en: 'Banners and roll-ups' } },
            { icon: 'tabler:sticker', title: { ar: 'ستيكرات وليبل', en: 'Stickers and labels' } },
            { icon: 'tabler:tools-kitchen-2', title: { ar: 'منيوهات المطاعم', en: 'Restaurant menus' } },
            { icon: 'tabler:receipt', title: { ar: 'دفاتر فواتير وإيصالات', en: 'Invoice and receipt books' } },
          ],
        },
        {
          icon: 'tabler:confetti',
          title: { ar: 'للمناسبات', en: 'For events' },
          items: [
            { icon: 'tabler:heart', title: { ar: 'كروت أفراح ودعوات', en: 'Wedding cards and invitations' } },
            { icon: 'tabler:certificate', title: { ar: 'شهادات تقدير', en: 'Certificates' } },
            { icon: 'tabler:photo', title: { ar: 'طباعة صور وبوسترات', en: 'Photos and posters' } },
          ],
        },
        {
          icon: 'tabler:files',
          title: { ar: 'مستندات يومية', en: 'Everyday documents' },
          items: [
            { icon: 'tabler:printer', title: { ar: 'طباعة ألوان وأبيض وأسود', en: 'Color and black-and-white printing' } },
            { icon: 'tabler:scan', title: { ar: 'سكانر وتحويل الورق إلى PDF', en: 'Scanning to PDF' } },
            { icon: 'tabler:device-mobile', title: { ar: 'طباعة من الموبايل أو واتساب', en: 'Print straight from your phone or WhatsApp' } },
          ],
        },
      ],
    },
    {
      slug: 'writing',
      icon: 'tabler:writing',
      title: { ar: 'خدمة الكتابة', en: 'Writing service' },
      summary: {
        ar: 'نكتب لك الطلب أو الخطاب أو السيرة الذاتية بصياغة سليمة، ونطبعه جاهزًا.',
        en: 'We write your letter, request or CV in clear, correct language and print it ready to hand in.',
      },
      whatsappText: { ar: 'السلام عليكم، أحتاج مساعدة في كتابة: ', en: 'Hello, I need help writing: ' },
      groups: [
        {
          icon: 'tabler:writing',
          title: { ar: 'نكتب لك', en: 'We write' },
          items: [
            { icon: 'tabler:mail', title: { ar: 'الطلبات والخطابات الرسمية', en: 'Official requests and letters' } },
            { icon: 'tabler:message-report', title: { ar: 'الشكاوى والتظلمات', en: 'Complaints and appeals' } },
            { icon: 'tabler:user-circle', title: { ar: 'السيرة الذاتية (CV)', en: 'CVs' } },
            { icon: 'tabler:keyboard', title: { ar: 'كتابة وتنسيق أي مستند على الكمبيوتر', en: 'Typing and formatting any document' } },
          ],
        },
      ],
    },
    {
      slug: 'government',
      icon: 'tabler:building-bank',
      title: { ar: 'خدمات حكومية وإلكترونية', en: 'Government and online services' },
      summary: {
        ar: 'نساعدك في الضرائب، والتقديم الإلكتروني والتقديم للمدارس، ووثيقة التعارف، ونطبع لك كل الأوراق.',
        en: 'Help with taxes, online government and school applications, and the Suez Canal acquaintance document, with all papers printed.',
      },
      whatsappText: { ar: 'السلام عليكم، أحتاج مساعدة في: ', en: 'Hello, I need help with: ' },
      groups: [
        {
          icon: 'tabler:building-bank',
          title: { ar: 'نساعدك في', en: 'We help with' },
          items: [
            {
              icon: 'tabler:receipt-tax',
              title: { ar: 'الضرائب', en: 'Taxes' },
              detail: { ar: 'الإقرارات والخدمات الضريبية الإلكترونية', en: 'Online tax returns and tax services' },
            },
            {
              icon: 'tabler:world-www',
              title: { ar: 'الخدمات الحكومية أونلاين', en: 'Online government services' },
              detail: { ar: 'التقديم والتسجيل على المواقع الحكومية', en: 'Applying and registering on government websites' },
            },
            {
              icon: 'tabler:school',
              title: { ar: 'التقديم للمدارس', en: 'School applications' },
              detail: {
                ar: 'مدرسة فاروق الباز، مدرسة WE للتكنولوجيا التطبيقية، والمدارس العسكرية',
                en: 'Farouk El-Baz school, WE applied technology school and military schools',
              },
            },
            {
              icon: 'tabler:anchor',
              title: { ar: 'وثيقة التعارف', en: 'Acquaintance document (وثيقة تعارف)' },
              detail: { ar: 'لتصاريح هيئة قناة السويس', en: 'For Suez Canal Authority permits' },
            },
            {
              icon: 'tabler:file-certificate',
              title: { ar: 'الأوراق والنماذج المطلوبة', en: 'Required forms and papers' },
              detail: { ar: 'طباعة وتصوير وتجهيز الملف كاملًا', en: 'Printed, copied and put together for you' },
            },
          ],
        },
      ],
    },
  ] as Service[],

  // TODO: real prices (null = "Ask for the price")
  prices: [
    {
      title: { ar: 'تصوير وطباعة', en: 'Copies and printing' },
      items: [
        { item: { ar: 'أبيض وأسود A4', en: 'Black and white A4' }, unit: { ar: 'للورقة', en: 'per page' }, price: null },
        { item: { ar: 'ألوان A4', en: 'Color A4' }, unit: { ar: 'للورقة', en: 'per page' }, price: null },
        { item: { ar: 'تجليد سلك', en: 'Spiral binding' }, unit: { ar: 'للنسخة', en: 'per copy' }, price: null },
      ],
    },
    {
      title: { ar: 'للشركات والمحلات', en: 'For businesses' },
      items: [
        { item: { ar: 'كروت شخصية', en: 'Business cards' }, unit: { ar: '١٠٠ كارت', en: '100 cards' }, price: null, from: true },
        { item: { ar: 'فلاير A5', en: 'A5 flyer' }, unit: { ar: '١٠٠٠ نسخة', en: '1,000 copies' }, price: null, from: true },
        { item: { ar: 'بنر', en: 'Banner' }, unit: { ar: 'للمتر المربع', en: 'per m²' }, price: null, from: true },
      ],
    },
    {
      title: { ar: 'الكتابة والخدمات', en: 'Writing and services' },
      items: [
        { item: { ar: 'كتابة طلب أو خطاب رسمي', en: 'Official letter or request' }, unit: { ar: 'للطلب', en: 'each' }, price: null },
        { item: { ar: 'سيرة ذاتية (CV)', en: 'CV' }, unit: { ar: 'للسيرة', en: 'each' }, price: null, from: true },
      ],
    },
  ] as PriceCategory[],

  // TODO: add real photos (see src/assets/images/gallery/README.md)
  gallery: [] as GalleryItem[],

  // TODO: confirm answers with the owner
  faqs: [
    {
      q: { ar: 'كيف أرسل الملف للطباعة؟', en: 'How do I send my file?' },
      a: {
        ar: 'أرسله على واتساب لأقرب فرع: PDF أو Word أو صورة واضحة. لو الملف كبير أرسل رابط Google Drive.',
        en: 'Send it on WhatsApp to your nearest branch as a PDF, Word file or clear photo. For large files, send a Google Drive link.',
      },
    },
    {
      q: { ar: 'هل يوجد توصيل؟', en: 'Do you deliver?' },
      a: {
        ar: 'نعم، نوصل الطلبات داخل بورفؤاد وبورسعيد. نخبرك برسوم التوصيل قبل تأكيد الطلب.',
        en: 'Yes, in Port Fouad and Port Said. We tell you the delivery fee before you confirm the order.',
      },
    },
    {
      q: { ar: 'متى يكون طلبي جاهزًا؟', en: 'When will my order be ready?' },
      a: {
        ar: 'المستندات والتصوير غالبًا في نفس اليوم. الكروت والبنرات والكميات الكبيرة نحدد ميعادها معك عند الطلب.',
        en: 'Documents and copies are usually ready the same day. For cards, banners and large quantities we agree on a time when you order.',
      },
    },
    {
      q: { ar: 'كيف أدفع؟', en: 'How do I pay?' },
      a: {
        ar: 'نقدًا في الفرع أو عند الاستلام.',
        en: 'In cash at the branch or on delivery.',
      },
    },
    {
      q: { ar: 'هل تساعدون في التقديم على الخدمات الحكومية أونلاين؟', en: 'Can you help me apply for government services online?' },
      a: {
        ar: 'نعم. أحضر أوراقك أو أرسلها على واتساب، ونساعدك في التقديم ونطبع لك ما تحتاجه.',
        en: 'Yes. Bring your papers or send them on WhatsApp, and we help you apply and print what you need.',
      },
    },
  ] as { q: T; a: T }[],
};

export type Business = typeof business;
