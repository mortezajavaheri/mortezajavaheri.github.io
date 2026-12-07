import type { Localized } from '@/i18n/lang'
import type { ArchitectureLayer, LayerKind, Project } from '@/types/content'

const layer = (id: string, kind: LayerKind, label: string, detail: string): ArchitectureLayer => ({ id, kind, label, detail })
const site = (host: string) => ({ repo: null, demo: `https://${host}` })
const noLinks = { repo: null, demo: null }

const tech = {
  erp: ['C#', 'ASP.NET Core', 'SQL Server', 'Layered Architecture', 'IIS'],
  release: ['C#', '.NET', 'Windows Service', 'MSI', 'SQL Server', 'Git'],
  bonyad: ['C#', 'ASP.NET Core', 'RESTful APIs', 'SQL Server', 'SignalR', 'React (client)'],
  nitc: ['C#', 'ASP.NET Core', 'Razor', 'SQL Server'],
  looptell: ['C#', 'ASP.NET Core', 'Razor', 'Payment gateways'],
  oxin: ['C#', 'ASP.NET Core', 'Razor'],
}

export const projects: Localized<Project[]> = {
  en: [
    {
      id: 'erp',
      name: 'Enterprise ERP',
      category: 'Business Systems',
      summary: 'ERP built from scratch and taken to production.',
      description:
        'An ERP covering Finance, Accounting, Inventory, Treasury, Sales and Payroll: 12+ modules, approximately 700 tables, used by approximately 120–150 client companies. I work on it as part of the core team.',
      architecture: [
        layer('client', 'client', 'Web UI', 'Business users across client companies'),
        layer('app', 'app', 'Application', 'Backend functionality and business workflows'),
        layer('domain', 'domain', 'Modules', '12+ modules: finance, inventory, sales, payroll …'),
        layer('db', 'data', 'SQL Server', 'Large schema, approx. 700 tables'),
        layer('host', 'infra', 'IIS', 'Deployment and maintenance'),
      ],
      technologies: tech.erp,
      features: ['Complex business workflows', 'Database design in a large schema', 'Architecture decisions and technical planning', 'Deployment and maintenance on IIS'],
      links: noLinks,
    },
    {
      id: 'release',
      name: 'Release & Deployment Platform',
      category: 'Deployment Automation',
      summary: 'Replaced manual per-client updates.',
      description:
        'My own initiative, approved by the CEO: a central support panel and an agent on every client server that replaced manual updates. The 8-person support team uses it for all internet-connected clients.',
      architecture: [
        layer('panel', 'client', 'Support panel', 'Central panel used by the support team'),
        layer('releases', 'app', 'Releases', 'Numbered releases, Git-versioned schema snapshots'),
        layer('agent', 'edge', 'Agent', 'Polling Windows Service (MSI) on each client server'),
        layer('safety', 'infra', 'Update run', 'Maintenance page, backup, transaction, rollback'),
        layer('db', 'data', 'Client database', 'SQL Server on the client side'),
      ],
      technologies: tech.release,
      features: ['PR-style review of schema changes', 'Automatic pre-update backups', 'Transactional schema changes with rollback', 'Maintenance page during deployment'],
      links: noLinks,
    },
    {
      id: 'bonyad',
      name: 'Bonyad Mostazafan Welfare',
      category: 'Welfare Services',
      summary: 'Backend of a welfare services platform.',
      description:
        'I owned backend development: requirements analysis, SQL Server database design, business logic and the RESTful APIs consumed by a React front end built by another developer.',
      architecture: [
        layer('client', 'client', 'React client', 'Built by another developer'),
        layer('api', 'edge', 'REST API', 'ASP.NET Core'),
        layer('auth', 'app', 'Access control', 'Users, roles, permissions per center'),
        layer('domain', 'domain', 'Modules', 'Accommodation, appointments, insurance …'),
        layer('rt', 'infra', 'Real-time', 'SignalR'),
        layer('db', 'data', 'SQL Server', 'Data isolated per organizational center'),
      ],
      technologies: tech.bonyad,
      features: ['Accommodation, reservations and appointments', 'Insurance, vehicle services and credit purchases', 'Surveys', 'Role-based access with per-center data isolation'],
      links: site('my.bonyadmostazafan.ir'),
    },
    {
      id: 'nitc',
      name: 'NITC Staff Welfare',
      category: 'Booking',
      summary: 'National Iranian Tanker Company staff welfare system.',
      description: 'I took part in requirements analysis, designed the database, developed the backend and built the Razor UI.',
      architecture: [
        layer('client', 'client', 'Razor UI', 'Staff-facing screens'),
        layer('app', 'app', 'ASP.NET Core', 'Booking and meal reservation'),
        layer('rules', 'domain', 'Booking rules', 'Limits by grade, user, count and residence'),
        layer('db', 'data', 'SQL Server', 'Reservations and staff data'),
      ],
      technologies: tech.nitc,
      features: ['Accommodation booking', 'Reservation limits by employee grade and user', 'Limits by booking count and residence', 'Staff meal reservation'],
      links: site('welfare.frpms.com'),
    },
    {
      id: 'looptell',
      name: 'LoopTell E-commerce',
      category: 'E-commerce',
      summary: 'Kaj Abi / LoopTell store and admin panel.',
      description: 'Developed backend and Razor front-end features, including the admin panel, as part of the Kara team.',
      architecture: [
        layer('client', 'client', 'Store & admin', 'Razor front end'),
        layer('app', 'app', 'ASP.NET Core', 'Orders and pro-forma invoices'),
        layer('domain', 'domain', 'Commerce rules', 'Pricing, variants, discounts, loyalty'),
        layer('pay', 'external', 'Payments', 'Online and offline'),
      ],
      technologies: tech.looptell,
      features: ['Retail and wholesale pricing', 'Product variants', 'Pro-forma invoices', 'Loyalty club and discounts'],
      links: site('looptell.com'),
    },
    {
      id: 'oxin',
      name: 'Oxin Physiotherapy',
      category: 'Healthcare',
      summary: 'Clinic website with online booking.',
      description: 'Rebuilt the clinic website with ASP.NET Core and Razor, covering both backend and front end.',
      architecture: [
        layer('client', 'client', 'Website', 'Razor front end'),
        layer('app', 'app', 'ASP.NET Core', 'Booking and surveys'),
        layer('domain', 'domain', 'Appointments', 'Therapists, bookings, history'),
      ],
      technologies: tech.oxin,
      features: ['Online appointment booking', 'Therapist selection', 'Booking history', 'Patient surveys'],
      links: site('oxinphysio.com'),
    },
  ],
  fa: [
    {
      id: 'erp',
      name: 'ERP سازمانی',
      category: 'سامانه سازمانی',
      summary: 'سامانه ERP در حال بهره‌برداری.',
      description:
        'سامانه یکپارچه مالی، حسابداری، انبار، خزانه‌داری، فروش و حقوق و دستمزد با بیش از ۱۲ ماژول و حدود ۷۰۰ جدول، که حدود ۱۲۰ تا ۱۵۰ شرکت از آن استفاده می‌کنند. در تیم اصلی توسعه آن حضور دارم.',
      architecture: [
        layer('client', 'client', 'رابط وب', 'کارکنان شرکت‌های مشتری'),
        layer('app', 'app', 'لایه برنامه', 'منطق بک‌اند و گردش‌کارها'),
        layer('domain', 'domain', 'ماژول‌ها', 'مالی، انبار، فروش، حقوق و …'),
        layer('db', 'data', 'SQL Server', 'حدود ۷۰۰ جدول'),
        layer('host', 'infra', 'IIS', 'استقرار و نگهداری'),
      ],
      technologies: tech.erp,
      features: ['پیاده‌سازی فرایندهای پیچیده', 'طراحی در پایگاه داده بزرگ', 'مشارکت در تصمیم‌های معماری', 'استقرار و نگهداری روی IIS'],
      links: noLinks,
    },
    {
      id: 'release',
      name: 'سامانه انتشار و استقرار',
      category: 'خودکارسازی استقرار',
      summary: 'جایگزین به‌روزرسانی دستی مشتریان.',
      description:
        'سامانه‌ای که به پیشنهاد خودم و با تأیید مدیرعامل طراحی و پیاده‌سازی کردم و جایگزین به‌روزرسانی دستی نرم‌افزار مشتریان شد. تیم هشت‌نفره پشتیبانی برای تمام مشتریان متصل به اینترنت از آن استفاده می‌کند.',
      architecture: [
        layer('panel', 'client', 'پنل پشتیبانی', 'مدیریت مرکزی همه مشتریان'),
        layer('releases', 'app', 'نسخه‌ها', 'انتشار شماره‌دار و ساختار پایگاه داده در Git'),
        layer('agent', 'edge', 'عامل سمت مشتری', 'سرویس ویندوز برای دریافت نسخه‌های جدید'),
        layer('safety', 'infra', 'به‌روزرسانی', 'پشتیبان‌گیری، اعمال تغییرات، بازگشت در صورت خطا'),
        layer('db', 'data', 'پایگاه داده مشتری', 'SQL Server روی سرور مشتری'),
      ],
      technologies: tech.release,
      features: ['بازبینی تغییرات پیش از انتشار', 'پشتیبان‌گیری خودکار', 'بازگشت تغییرات در صورت خطا', 'صفحه اطلاع‌رسانی هنگام به‌روزرسانی'],
      links: noLinks,
    },
    {
      id: 'bonyad',
      name: 'رفاهی بنیاد مستضعفان',
      category: 'خدمات رفاهی',
      summary: 'بک‌اند سامانه خدمات رفاهی.',
      description:
        'مسئولیت توسعه بک‌اند را بر عهده داشتم: تحلیل نیازمندی‌ها، طراحی پایگاه داده، منطق کسب‌وکار و APIهای مورد استفاده رابط کاربری React که توسط همکار دیگری توسعه یافته است.',
      architecture: [
        layer('client', 'client', 'رابط React', 'توسعه توسط همکار دیگر'),
        layer('api', 'edge', 'REST API', 'ASP.NET Core'),
        layer('auth', 'app', 'دسترسی‌ها', 'کاربر، نقش و مجوز در هر مرکز'),
        layer('domain', 'domain', 'ماژول‌ها', 'اقامت، نوبت‌دهی، بیمه و …'),
        layer('rt', 'infra', 'ارتباط بلادرنگ', 'SignalR'),
        layer('db', 'data', 'SQL Server', 'اطلاعات هر مرکز جدا از بقیه'),
      ],
      technologies: tech.bonyad,
      features: ['رزرو اقامتگاه و نوبت‌دهی', 'بیمه، خدمات خودرو و خرید اعتباری', 'نظرسنجی', 'دسترسی نقش‌محور و تفکیک اطلاعات مراکز'],
      links: site('my.bonyadmostazafan.ir'),
    },
    {
      id: 'nitc',
      name: 'رفاهی شرکت ملی نفتکش',
      category: 'سامانه رزرو',
      summary: 'سامانه رفاهی کارکنان شرکت ملی نفتکش ایران.',
      description:
        'سامانه رزرو اقامتگاه و غذای کارکنان. در تحلیل نیازمندی‌ها مشارکت داشتم، پایگاه داده را طراحی کردم و بک‌اند و رابط کاربری را توسعه دادم.',
      architecture: [
        layer('client', 'client', 'صفحات Razor', 'پنل کارکنان'),
        layer('app', 'app', 'ASP.NET Core', 'رزرو اقامت و غذا'),
        layer('rules', 'domain', 'قوانین رزرو', 'سقف بر اساس رده، فرد، تعداد و محل اقامت'),
        layer('db', 'data', 'SQL Server', 'رزروها و اطلاعات کارکنان'),
      ],
      technologies: tech.nitc,
      features: ['رزرو اقامتگاه', 'سقف رزرو بر اساس رده شغلی و فرد', 'محدودیت تعداد و محل اقامت', 'رزرو غذا'],
      links: site('welfare.frpms.com'),
    },
    {
      id: 'looptell',
      name: 'فروشگاه LoopTell',
      category: 'فروشگاه اینترنتی',
      summary: 'فروشگاه کاج آبی و پنل مدیریت آن.',
      description:
        'توسعه امکانات بک‌اند و رابط کاربری فروشگاه و پنل مدیریت آن، در کنار تیم کارا.',
      architecture: [
        layer('client', 'client', 'فروشگاه و پنل', 'صفحات Razor'),
        layer('app', 'app', 'ASP.NET Core', 'سفارش و پیش‌فاکتور'),
        layer('domain', 'domain', 'قوانین فروش', 'قیمت، تنوع، تخفیف و امتیاز مشتری'),
        layer('pay', 'external', 'پرداخت', 'آنلاین و آفلاین'),
      ],
      technologies: tech.looptell,
      features: ['قیمت خرده و عمده', 'تنوع کالا', 'پیش‌فاکتور', 'باشگاه مشتریان و تخفیف'],
      links: site('looptell.com'),
    },
    {
      id: 'oxin',
      name: 'فیزیوتراپی اکسین',
      category: 'درمان',
      summary: 'سایت کلینیک با نوبت‌گیری آنلاین.',
      description:
        'بازطراحی و توسعه کامل وب‌سایت کلینیک با ASP.NET Core و Razor، به همراه امکان نوبت‌گیری آنلاین.',
      architecture: [
        layer('client', 'client', 'وب‌سایت', 'صفحات Razor'),
        layer('app', 'app', 'ASP.NET Core', 'نوبت‌دهی و نظرسنجی'),
        layer('domain', 'domain', 'نوبت‌ها', 'درمانگرها، رزرو و سابقه'),
      ],
      technologies: tech.oxin,
      features: ['نوبت‌گیری آنلاین', 'انتخاب درمانگر', 'سابقه نوبت‌ها', 'نظرسنجی از مراجعان'],
      links: site('oxinphysio.com'),
    },
  ],
}
