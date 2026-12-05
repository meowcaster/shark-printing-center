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

import instapayLogo from '~/assets/images/payments/instapay.png';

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
  /** Shown in the short list on the home page. */
  featured?: boolean;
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
  /** Not a branch job: requests go straight to this contact instead of the branch picker. */
  contact?: { phone: string; whatsapp: string };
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
  /** Photo file in src/assets/images/gallery (see `photo()` below). */
  src?: ImageMetadata;
  alt: T;
  /** Wide photo (2:1): spans two columns in the gallery. */
  wide?: boolean;
}

// Every photo in src/assets/images/gallery, looked up by file name.
const galleryFiles = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
});
const photo = (file: string) => galleryFiles[`/src/assets/images/gallery/${file}`]?.default;

// ---------------------------------------------------------------------------

const weekdaysAndSat = [6, 0, 1, 2, 3, 4]; // Saturday – Thursday
const friday = [5];

// Same hours at all three branches. A close time earlier than the open time
// means after midnight (Sat–Thu 9am to 1am, Friday 10am to midnight).
const defaultHours: OpeningHours[] = [
  { days: weekdaysAndSat, open: '09:00', close: '01:00' },
  { days: friday, open: '10:00', close: '00:00' },
];

/** Main contact for jobs, partnerships and website requests. */
const mainContact = { phone: '01099399929', whatsapp: '201099399929' };

const pin = (lat: number, lng: number) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

export const business = {
  name: { ar: 'مركز شارك', en: 'Shark Printing Center' } as T,
  /** Longer name used in page titles and search results. */
  fullName: { ar: 'مركز شارك للطباعة', en: 'Shark Printing Center' } as T,
  city: { ar: 'بورفؤاد، بورسعيد', en: 'Port Fouad, Port Said' } as T,
  /** Short place name added to every page title. */
  town: { ar: 'بورفؤاد', en: 'Port Fouad' } as T,

  /**
   * The words people type into Google when they want to print, in both languages.
   * Used in the home page title and description, and in the data Google reads about the business.
   */
  seo: {
    homeTitle: {
      ar: 'مطبعة ومكتبة تصوير مستندات في بورفؤاد وبورسعيد',
      en: 'Print & Copy Shop in Port Fouad, Port Said',
    } as T,
    homeDescription: {
      ar: 'مطبعة ومكتبة في بورفؤاد وبورسعيد: طباعة وتصوير مستندات، بانرات وفينيل، كروت شخصية ودعوات، كتابة وترجمة، وخدمات حكومية أونلاين. ٣ فروع وتوصيل للبيت.',
      en: 'Print and copy shop in Port Fouad, Port Said: printing, photocopies, banners, business cards, invitations, typing and translation. 3 branches, home delivery.',
    } as T,
    /** Other names people use for the shop (the old Google listing was "مكتبة شارك"). */
    alternateNames: ['مكتبة شارك', 'مركز شارك', 'مطبعة شارك', 'Shark Center', 'Shark Print Center'],
    keywords: {
      ar: ['مطبعة', 'طباعة', 'مكتبة', 'تصوير مستندات', 'طباعة ملونة', 'بانرات', 'فينيل', 'فليكس', 'رول أب', 'كروت شخصية', 'دعوات أفراح', 'أختام', 'دروع', 'شهادات تقدير', 'تغليف', 'كتابة وتنسيق', 'ترجمة', 'سيرة ذاتية', 'خدمات حكومية أونلاين', 'بورفؤاد', 'بورسعيد'],
      en: ['print shop', 'printing', 'copy shop', 'photocopying', 'colour printing', 'banners', 'vinyl', 'flex', 'roll-up', 'business cards', 'wedding invitations', 'rubber stamps', 'plaques', 'certificates', 'binding', 'typing and formatting', 'translation', 'CV', 'online government services', 'Port Fouad', 'Port Said'],
    } as { ar: string[]; en: string[] },
  },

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

  /** Accepted payment methods (shown in the footer, prices page and FAQ). */
  payments: [
    { icon: 'tabler:cash', label: { ar: 'كاش', en: 'Cash' } },
    { icon: 'tabler:building-bank', label: { ar: 'إنستاباي', en: 'InstaPay' }, logo: instapayLogo },
    { icon: 'tabler:device-mobile', label: { ar: 'فودافون كاش', en: 'Vodafone Cash' } },
  ] as { icon: string; label: T; logo?: ImageMetadata }[],

  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61584844321927',
  },

  delivery: {
    area: { ar: 'داخل بورفؤاد وبورسعيد', en: 'in Port Fouad and Port Said' } as T, // TODO: confirm delivery area
  },

  /** "Work with us" form: where applications go. */
  careers: {
    // Main contact for jobs (confirmed 2026-12-02)
    ...mainContact,
    email: 'markzshark381@gmail.com',
    roles: [
      { ar: 'مصمم جرافيك', en: 'Graphic designer' },
      { ar: 'فني طباعة (بانرات وفينيل وبرنت كات)', en: 'Print technician (banners, vinyl, print & cut)' },
      { ar: 'كتابة على الكمبيوتر وتنسيق كتب', en: 'Typist and book formatter' },
      { ar: 'مترجم', en: 'Translator' },
      { ar: 'خدمة عملاء / كاشير', en: 'Customer service / cashier' },
      { ar: 'مندوب توصيل', en: 'Delivery rider' },
      { ar: 'وظيفة أخرى', en: 'Something else' },
    ] as T[],
  },

  /** "Partner with us" form: print shops and companies that want to work with the owner. */
  partnerships: {
    // Main contact for partnerships (confirmed 2026-12-02)
    ...mainContact,
    email: 'markzshark381@gmail.com',
    types: [
      { ar: 'تنفيذ أعمال طباعة لصالحكم (بانرات، فينيل، برنت كات)', en: 'We print for you (banners, vinyl, print & cut)' },
      { ar: 'طباعة بالجملة وكميات كبيرة', en: 'Bulk and large-quantity printing' },
      { ar: 'كتابة وتنسيق وترجمة لعملائكم', en: 'Typing, formatting and translation for your clients' },
      { ar: 'توريد خامات أو أجهزة', en: 'Supplying materials or machines' },
      { ar: 'تعاون آخر', en: 'Another kind of partnership' },
    ] as T[],
  },

  hero: {
    title: { ar: 'اطبع أي شيء، ونوصله إلى باب بيتك.', en: 'Print anything. We bring it to your door.' } as T,
    lead: {
      ar: 'طباعة وبانرات وكروت شخصية، كتابة الكتب وتنسيقها والترجمة، ومساعدة في الضرائب والخدمات الحكومية. ثلاثة فروع في بورفؤاد.',
      en: 'Printing, banners and business cards, book typing, formatting and translation, and help with taxes and government services. Three branches in Port Fouad.',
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

  // Confirmed with the owner 2026-12-02 (translation languages still to confirm)
  services: [
    {
      slug: 'printing',
      icon: 'tabler:printer',
      title: { ar: 'الطباعة', en: 'Printing' },
      summary: {
        ar: 'من ورقة واحدة لآلاف النسخ: مستندات، كروت شخصية، بانرات فليكس وفينيل، برنت كات، ودعوات.',
        en: 'From one page to thousands of copies: documents, business cards, flex and vinyl banners, print & cut, and invitations.',
      },
      whatsappText: { ar: 'السلام عليكم، أريد طباعة: ', en: 'Hello, I would like to print: ' },
      groups: [
        {
          icon: 'tabler:flag',
          title: { ar: 'بانرات ولافتات', en: 'Banners and signs' },
          items: [
            {
              icon: 'tabler:flag',
              title: { ar: 'بانر فليكس', en: 'Flex banners' },
              detail: { ar: 'لافتات المحلات والإعلانات بأي مقاس', en: 'Shop signs and ads in any size' },
              featured: true,
            },
            {
              icon: 'tabler:color-swatch',
              title: { ar: 'طباعة فينيل', en: 'Vinyl printing' },
              detail: { ar: 'للواجهات والزجاج والسيارات', en: 'For shop fronts, glass and cars' },
              featured: true,
            },
            {
              icon: 'tabler:scissors',
              title: { ar: 'برنت كات', en: 'Print & cut' },
              detail: { ar: 'طباعة وقص الستيكرات والفينيل على الشكل', en: 'Stickers and vinyl printed and cut to shape' },
              featured: true,
            },
            { icon: 'tabler:artboard', title: { ar: 'رول أب', en: 'Roll-up stands' } },
          ],
        },
        {
          icon: 'tabler:building-store',
          title: { ar: 'للشركات والمحلات', en: 'For businesses and shops' },
          items: [
            { icon: 'tabler:id', title: { ar: 'كروت شخصية', en: 'Business cards' }, featured: true },
            { icon: 'tabler:file-description', title: { ar: 'فلايرات وبروشورات', en: 'Flyers and brochures' } },
            { icon: 'tabler:sticker', title: { ar: 'ستيكرات وليبل', en: 'Stickers and labels' } },
            { icon: 'tabler:tools-kitchen-2', title: { ar: 'منيوهات المطاعم', en: 'Restaurant menus' } },
            { icon: 'tabler:receipt', title: { ar: 'دفاتر فواتير وإيصالات', en: 'Invoice and receipt books' } },
          ],
        },
        {
          icon: 'tabler:school',
          title: { ar: 'للطلاب', en: 'For students' },
          items: [
            {
              icon: 'tabler:file-text',
              title: { ar: 'الأبحاث والمذكرات والملازم', en: 'Research papers, notes and handouts' },
              featured: true,
            },
            { icon: 'tabler:copy', title: { ar: 'تصوير المستندات', en: 'Photocopying' } },
            { icon: 'tabler:notebook', title: { ar: 'تجليد سلك وحراري', en: 'Spiral and thermal binding' } },
            { icon: 'tabler:layers-intersect', title: { ar: 'تغليف (سلوفان)', en: 'Lamination' } },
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
            {
              icon: 'tabler:device-mobile',
              title: { ar: 'طباعة من الموبايل أو واتساب', en: 'Print straight from your phone or WhatsApp' },
            },
          ],
        },
      ],
    },
    {
      slug: 'writing',
      icon: 'tabler:writing',
      title: { ar: 'الكتابة والترجمة', en: 'Writing and translation' },
      summary: {
        ar: 'نكتب الكتب وننسقها لعملاء من مصر والدول العربية، ونترجم مستنداتك، ونكتب لك الطلبات والخطابات والسيرة الذاتية.',
        en: 'We type and format books for clients in Egypt and across the Arab world, translate your documents, and write letters, requests and CVs.',
      },
      whatsappText: { ar: 'السلام عليكم، أحتاج مساعدة في: ', en: 'Hello, I need help with: ' },
      groups: [
        {
          icon: 'tabler:books',
          title: { ar: 'الكتب والترجمة', en: 'Books and translation' },
          items: [
            {
              icon: 'tabler:book',
              title: { ar: 'كتابة الكتب على الكمبيوتر', en: 'Typing books' },
              detail: { ar: 'لمؤلفين من مصر والدول العربية', en: 'For authors in Egypt and the Arab world' },
              featured: true,
            },
            {
              icon: 'tabler:typography',
              title: { ar: 'تنسيق الكتب', en: 'Book formatting and layout' },
              detail: { ar: 'جاهزة للطباعة أو للنشر', en: 'Ready to print or publish' },
              featured: true,
            },
            { icon: 'tabler:language', title: { ar: 'الترجمة', en: 'Translation' }, featured: true },
          ],
        },
        {
          icon: 'tabler:writing',
          title: { ar: 'نكتب لك', en: 'We write for you' },
          items: [
            {
              icon: 'tabler:mail',
              title: { ar: 'الطلبات والخطابات الرسمية', en: 'Official requests and letters' },
              featured: true,
            },
            { icon: 'tabler:message-report', title: { ar: 'الشكاوى والتظلمات', en: 'Complaints and appeals' } },
            { icon: 'tabler:user-circle', title: { ar: 'السيرة الذاتية (CV)', en: 'CVs' }, featured: true },
            {
              icon: 'tabler:keyboard',
              title: { ar: 'كتابة وتنسيق أي مستند على الكمبيوتر', en: 'Typing and formatting any document' },
            },
          ],
        },
      ],
    },
    {
      slug: 'government',
      icon: 'tabler:building-bank',
      title: { ar: 'خدمات حكومية وإلكترونية', en: 'Government and online services' },
      summary: {
        ar: 'الضرائب العامة والعقارية، السجل التجاري وكعب العمل، التقديم أونلاين وللمدارس، ووثيقة التعارف، مع طباعة كل الأوراق.',
        en: 'General and property taxes, commercial register and work record, online and school applications, and the acquaintance document, with every paper printed.',
      },
      whatsappText: { ar: 'السلام عليكم، أحتاج مساعدة في: ', en: 'Hello, I need help with: ' },
      groups: [
        {
          icon: 'tabler:receipt-tax',
          title: { ar: 'الضرائب', en: 'Taxes' },
          items: [
            {
              icon: 'tabler:receipt-tax',
              title: { ar: 'الضرائب العامة', en: 'General taxes' },
              detail: { ar: 'الإقرارات والخدمات الضريبية الإلكترونية', en: 'Tax returns and online tax services' },
              featured: true,
            },
            {
              icon: 'tabler:home-dollar',
              title: { ar: 'الضرائب العقارية', en: 'Property tax' },
              detail: { ar: 'إقرارات ومتابعة الضريبة العقارية', en: 'Property tax returns and follow-up' },
              featured: true,
            },
          ],
        },
        {
          icon: 'tabler:file-certificate',
          title: { ar: 'استخراج الأوراق', en: 'Getting official papers' },
          items: [
            {
              icon: 'tabler:license',
              title: { ar: 'استخراج السجل التجاري', en: 'Commercial register extract' },
              featured: true,
            },
            { icon: 'tabler:briefcase', title: { ar: 'استخراج كعب العمل', en: 'Work record (كعب عمل)' }, featured: true },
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
        {
          icon: 'tabler:world-www',
          title: { ar: 'التقديم أونلاين', en: 'Online applications' },
          items: [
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
              featured: true,
            },
          ],
        },
      ],
    },
    {
      slug: 'websites',
      icon: 'tabler:world',
      title: { ar: 'تصميم المواقع الإلكترونية', en: 'Websites for businesses' },
      summary: {
        ar: 'نعمل لمحلك أو شركتك موقع احترافي زي ده: بالعربي والإنجليزي، يظهر على جوجل، وفيه أزرار واتساب وخريطة لفروعك.',
        en: 'We build a professional website for your shop or company, like this one: Arabic and English, found on Google, with WhatsApp buttons and a map of your branches.',
      },
      whatsappText: { ar: 'السلام عليكم، أريد عمل موقع إلكتروني لـ: ', en: 'Hello, I would like a website for: ' },
      contact: mainContact,
      groups: [
        {
          icon: 'tabler:world',
          title: { ar: 'ماذا تحصل عليه', en: 'What you get' },
          items: [
            {
              icon: 'tabler:device-laptop',
              title: { ar: 'موقع احترافي بالعربي والإنجليزي', en: 'A professional Arabic and English website' },
              detail: { ar: 'يفتح بسرعة على الموبايل والكمبيوتر', en: 'Fast on phones and computers' },
              featured: true,
            },
            {
              icon: 'tabler:brand-whatsapp',
              title: { ar: 'أزرار واتساب واتصال', en: 'WhatsApp and call buttons' },
              detail: { ar: 'العميل يكلمك بضغطة واحدة', en: 'Customers reach you in one tap' },
              featured: true,
            },
            {
              icon: 'tabler:map-pin',
              title: { ar: 'خريطة لفروعك', en: 'A map of your branches' },
              detail: { ar: 'بموقع كل فرع ومواعيده', en: 'With each branch location and hours' },
              featured: true,
            },
            {
              icon: 'tabler:brand-google',
              title: { ar: 'الظهور على جوجل وخرائط جوجل', en: 'Showing up on Google and Google Maps' },
              detail: { ar: 'نجهّز لك صفحة نشاطك على جوجل', en: 'We set up your Google business profile' },
              featured: true,
            },
            {
              icon: 'tabler:chart-bar',
              title: { ar: 'إحصائيات الزوار', en: 'Visitor statistics' },
              detail: { ar: 'تعرف كام واحد دخل وكام واحد كلمك', en: 'See how many people visited and contacted you' },
              featured: true,
            },
            {
              icon: 'tabler:file-description',
              title: { ar: 'استمارات توظيف وطلبات', en: 'Job and request forms' },
              detail: { ar: 'توصلك على واتساب أو الإيميل', en: 'Delivered to your WhatsApp or email' },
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
        { item: { ar: 'بانر فليكس', en: 'Flex banner' }, unit: { ar: 'للمتر المربع', en: 'per m²' }, price: null, from: true },
        { item: { ar: 'فينيل', en: 'Vinyl' }, unit: { ar: 'للمتر المربع', en: 'per m²' }, price: null, from: true },
        { item: { ar: 'برنت كات', en: 'Print & cut' }, unit: { ar: 'للمتر المربع', en: 'per m²' }, price: null, from: true },
      ],
    },
    {
      title: { ar: 'الكتابة والترجمة', en: 'Writing and translation' },
      items: [
        { item: { ar: 'كتابة طلب أو خطاب رسمي', en: 'Official letter or request' }, unit: { ar: 'للطلب', en: 'each' }, price: null },
        { item: { ar: 'سيرة ذاتية (CV)', en: 'CV' }, unit: { ar: 'للسيرة', en: 'each' }, price: null, from: true },
        { item: { ar: 'كتابة كتاب على الكمبيوتر', en: 'Book typing' }, unit: { ar: 'للصفحة', en: 'per page' }, price: null, from: true },
        { item: { ar: 'ترجمة', en: 'Translation' }, unit: { ar: 'للصفحة', en: 'per page' }, price: null, from: true },
      ],
    },
    {
      title: { ar: 'المواقع الإلكترونية', en: 'Websites' },
      items: [
        {
          item: { ar: 'موقع لمحل أو شركة', en: 'Website for a shop or company' },
          unit: { ar: 'للموقع', en: 'per site' },
          price: null,
          from: true,
        },
      ],
    },
  ] as PriceCategory[],

  // Work samples from the Shark Facebook page (2026-12-03). First 6 show on the home page.
  gallery: [
    { src: photo('business-cards.jpg'), alt: { ar: 'كروت شخصية لأصحاب الأعمال', en: 'Business cards' } },
    { src: photo('banners-rollups-vinyl.jpg'), alt: { ar: 'بانرات ورول أب وفينيل', en: 'Banners, roll-ups and vinyl' } },
    { src: photo('wedding-invitations.jpg'), alt: { ar: 'دعوات أفراح', en: 'Wedding invitations' } },
    { src: photo('trophies.jpg'), alt: { ar: 'دروع تذكارية', en: 'Commemorative plaques' } },
    { src: photo('menus.jpg'), alt: { ar: 'منيوهات المطاعم والكافيهات', en: 'Restaurant and café menus' } },
    { src: photo('stamps.jpg'), alt: { ar: 'أختام للمكاتب والشركات', en: 'Rubber stamps' } },
    { src: photo('shark-banner.jpg'), alt: { ar: 'بانر مركز شارك', en: 'Shark shop banner' }, wide: true },
    { src: photo('logos.jpg'), alt: { ar: 'تصميم لوجوهات', en: 'Logo design' } },
    { src: photo('certificates.jpg'), alt: { ar: 'شهادات تقدير', en: 'Certificates' } },
    { src: photo('sebou-cards.jpg'), alt: { ar: 'كروت السبوع', en: 'Sebou (new baby) cards' } },
    { src: photo('book-covers.jpg'), alt: { ar: 'أغلفة الكتب والملازم', en: 'Book and handout covers' } },
    { src: photo('name-stickers.jpg'), alt: { ar: 'استيكرات بأسم الطفل', en: "Children's name stickers" } },
    { src: photo('prescriptions.jpg'), alt: { ar: 'روشتات طبية للعيادات', en: 'Prescription pads for clinics' } },
    { src: photo('letterheads.jpg'), alt: { ar: 'ليتر هيد للشركات', en: 'Company letterheads' } },
    { src: photo('cvs.jpg'), alt: { ar: 'سيرة ذاتية (CV) عربي وإنجليزي', en: 'CVs in Arabic and English' } },
    { src: photo('binding.jpg'), alt: { ar: 'التغليف بأنواعه', en: 'All kinds of binding' } },
    { src: photo('id-photos.jpg'), alt: { ar: 'صور شخصية 4×6', en: '4×6 ID photos' } },
    { src: photo('school-activities.jpg'), alt: { ar: 'الأنشطة المدرسية', en: 'School activity displays' } },
    { src: photo('school-boards.jpg'), alt: { ar: 'اللوحات المدرسية', en: 'School boards' } },
  ] as GalleryItem[],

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
        ar: 'كاش في الفرع أو عند الاستلام، أو تحويل على إنستاباي أو فودافون كاش. اطلب بيانات التحويل على واتساب.',
        en: 'Cash at the branch or on delivery, or a transfer by InstaPay or Vodafone Cash. Ask for the transfer details on WhatsApp.',
      },
    },
    {
      q: { ar: 'هل تعملون مواقع إلكترونية للمحلات والشركات؟', en: 'Do you build websites for shops and companies?' },
      a: {
        ar: 'نعم. نعمل موقع زي الموقع ده بالظبط لأي محل أو شركة: بالعربي والإنجليزي، مع واتساب وخريطة وإحصائيات الزوار. كلمنا على واتساب ونبعتلك التفاصيل.',
        en: 'Yes. We build a site just like this one for any shop or company: Arabic and English, with WhatsApp, a map and visitor statistics. Message us on WhatsApp for details.',
      },
    },
    {
      q: { ar: 'هل يمكن التعامل معكم من خارج مصر؟', en: 'Can I work with you from outside Egypt?' },
      a: {
        ar: 'نعم. أرسل الكتاب أو المستند على واتساب أو البريد الإلكتروني من أي دولة عربية، ونرسله لك جاهزًا إلكترونيًا بعد الكتابة أو التنسيق أو الترجمة.',
        en: 'Yes. Send your book or document on WhatsApp or by email from any Arab country, and we send it back ready after typing, formatting or translation.',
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
