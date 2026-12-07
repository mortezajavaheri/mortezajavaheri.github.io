import type { Localized } from '@/i18n/lang'
import type { Experience } from '@/types/content'

type Shared = Pick<Experience, 'id' | 'serviceName' | 'status' | 'technologies'>

const behin: Shared = {
  id: 'behin',
  serviceName: 'svc.erp-backend',
  status: 'running',
  technologies: ['C#', 'ASP.NET Core', 'SQL Server', 'RESTful APIs', 'SignalR', 'Windows Service', 'MSI', 'Git', 'IIS'],
}
const kara: Shared = {
  id: 'kara',
  serviceName: 'svc.web-development',
  status: 'archived',
  technologies: ['C#', 'ASP.NET Core', 'Razor', 'SQL Server', 'MongoDB'],
}
const freelance: Shared = {
  id: 'freelance',
  serviceName: 'svc.freelance',
  status: 'archived',
  technologies: ['C#', 'ASP.NET Core', 'Razor'],
}

export const experience: Localized<Experience[]> = {
  en: [
    {
      ...behin,
      title: '.NET Developer',
      domain: 'Behineh Sazan Etelaat Pouya',
      location: 'Tehran',
      period: 'Aug 2025 – Present',
      summary:
        'Core team of an ERP built from scratch and taken to production, covering Finance, Accounting, Inventory, Treasury, Sales and Payroll (layered architecture, 12+ modules, approx. 700 tables, approx. 120–150 client companies).',
      responsibilities: [
        'Engineered backend functionality and complex business workflows for the ERP',
        'Contributed to requirements analysis, database design in a large SQL Server schema, architecture decisions and technical planning',
        'Coordinated selected development tasks and participated in IIS deployment and maintenance',
        'Owned backend development of the Bonyad Mostazafan welfare services platform',
      ],
      systems: ['Enterprise ERP', 'Release Management & Deployment Platform', 'Bonyad Mostazafan Welfare Services'],
      highlights: [
        {
          title: 'Release management platform (own initiative, CEO-approved)',
          detail:
            'Designed and built a system that replaced manual per-client updates: a central support panel plus a polling Windows Service agent on each client server, used by the 8-person support team for all internet-connected clients.',
        },
        {
          title: 'Safe database releases',
          detail:
            'Git-versioned schema snapshots with PR-style review and numbered releases; automatic pre-update backups, transactional schema changes with rollback, and a maintenance page during deployment.',
        },
        {
          title: 'Per-center access and data isolation',
          detail:
            'User, role and permission management with separate access levels and isolated data for each organizational center, plus real-time features with SignalR.',
        },
      ],
    },
    {
      ...kara,
      title: 'Web Developer',
      domain: 'Barnamenevisan Fanavari Kara',
      location: 'Tehran',
      period: 'May 2024 – Jul 2025',
      summary: 'Backend and Razor front-end development on welfare, e-commerce and education platforms, after a 3-month internship.',
      responsibilities: [
        'NITC staff welfare system: requirements analysis, database design, backend and Razor UI',
        'Kaj Abi / LoopTell e-commerce platform: backend and front-end features, including the admin panel',
        'Contributed to the TopLearn platform rewrite (toplearn.com) for performance and new features',
        'Maintained appleid24.ir, barnamenevisan.info and barnamenevisan.co with SQL Server and MongoDB',
      ],
      systems: ['NITC Staff Welfare', 'LoopTell E-commerce', 'TopLearn'],
      highlights: [
        {
          title: 'Rule-based accommodation booking',
          detail: 'Reservation limits by employee grade, individual user, booking count and residence, plus a staff meal-reservation module.',
        },
        {
          title: 'Retail and wholesale commerce',
          detail: 'Two pricing models, product variants, pro-forma invoices, a loyalty club, discounts and online/offline payment.',
        },
      ],
    },
    {
      ...freelance,
      title: 'Freelance Full-Stack .NET Developer',
      domain: 'Oxin Physiotherapy',
      location: 'Tehran',
      period: 'May 2023 – Apr 2024',
      summary: 'Rebuilt the Oxin Physiotherapy clinic website (oxinphysio.com) with ASP.NET Core and Razor, backend and front end.',
      responsibilities: ['Online appointment booking with therapist selection', 'Booking history for patients', 'Patient surveys'],
      systems: ['Clinic website & booking'],
      highlights: [],
    },
  ],
  fa: [
    {
      ...behin,
      title: 'برنامه‌نویس .NET',
      domain: 'بهینه‌سازان اطلاعات پویا',
      location: 'تهران',
      period: 'مرداد ۱۴۰۴ تاکنون',
      summary:
        'عضو تیم اصلی ERP شرکت هستم؛ نرم‌افزاری که از صفر ساختیم و امروز حدود ۱۲۰ تا ۱۵۰ شرکت با آن کار می‌کنند. مالی، حسابداری، انبار، خزانه‌داری، فروش و حقوق و دستمزد را پوشش می‌دهد و با معماری لایه‌ای، بیش از ۱۲ ماژول و حدود ۷۰۰ جدول دارد.',
      responsibilities: [
        'پیاده‌سازی بخش‌های بک‌اند و فرایندهای پیچیده مالی و اداری',
        'مشارکت در تحلیل نیازها، طراحی پایگاه داده، تصمیم‌گیری درباره معماری و برنامه‌ریزی فنی',
        'هماهنگ کردن بخشی از کارهای تیم و کمک به استقرار و نگهداری برنامه روی IIS',
        'توسعه بک‌اند سامانه خدمات رفاهی بنیاد مستضعفان',
      ],
      systems: ['ERP سازمانی', 'سامانه انتشار و به‌روزرسانی', 'خدمات رفاهی بنیاد مستضعفان'],
      highlights: [
        {
          title: 'پایان دادن به به‌روزرسانی دستی',
          detail:
            'پیشنهادش را خودم دادم و با تأیید مدیرعامل آن را طراحی کردم و ساختم: یک پنل مرکزی برای پشتیبانی و یک سرویس ویندوزی روی سرور هر مشتری. حالا تیم هشت‌نفره پشتیبانی همه مشتریانِ متصل به اینترنت را از همین‌جا به‌روز می‌کند.',
        },
        {
          title: 'تغییر پایگاه داده بدون دلهره',
          detail:
            'ساختار پایگاه داده در Git نگهداری می‌شود، هر تغییر پیش از انتشار بازبینی می‌شود و نسخه‌ها شماره دارند. قبل از هر به‌روزرسانی خودکار پشتیبان گرفته می‌شود و اگر خطایی رخ دهد، تغییرات برمی‌گردد.',
        },
        {
          title: 'هر مرکز، داده‌های خودش',
          detail: 'در سامانه رفاهی، مدیریت کاربران، نقش‌ها و دسترسی‌ها را طوری طراحی کردم که هر مرکز سازمانی فقط اطلاعات خودش را ببیند. بخش‌های لحظه‌ای را هم با SignalR پیاده کردم.',
        },
      ],
    },
    {
      ...kara,
      title: 'برنامه‌نویس وب',
      domain: 'برنامه‌نویسان فناوری کارا',
      location: 'تهران',
      period: 'اردیبهشت ۱۴۰۳ تا تیر ۱۴۰۴',
      summary: 'بعد از سه ماه کارآموزی، روی سامانه‌های رفاهی، فروشگاهی و آموزشی کار کردم؛ هم بک‌اند و هم صفحات Razor.',
      responsibilities: [
        'سامانه رفاهی کارکنان شرکت ملی نفتکش: تحلیل نیازها، طراحی پایگاه داده، بک‌اند و رابط کاربری',
        'فروشگاه اینترنتی کاج آبی (LoopTell): توسعه امکانات سایت و پنل مدیریت',
        'همکاری در بازنویسی تاپ‌لرن (toplearn.com) برای سرعت بیشتر و امکانات تازه',
        'نگهداری سایت‌های appleid24.ir، barnamenevisan.info و barnamenevisan.co با SQL Server و MongoDB',
      ],
      systems: ['رفاهی نفتکش', 'فروشگاه LoopTell', 'تاپ‌لرن'],
      highlights: [
        {
          title: 'رزرو اقامتگاه با قوانین دقیق',
          detail: 'سقف رزرو بر اساس رده شغلی، خود کارمند، تعداد دفعات و محل اقامت تعیین می‌شود. رزرو غذای کارکنان را هم اضافه کردیم.',
        },
        {
          title: 'فروش تکی و عمده در یک فروشگاه',
          detail: 'قیمت‌گذاری جدا برای خرده و عمده، تنوع کالا، پیش‌فاکتور، باشگاه مشتریان، تخفیف و پرداخت آنلاین و آفلاین.',
        },
      ],
    },
    {
      ...freelance,
      title: 'برنامه‌نویس فول‌استک .NET (آزادکار)',
      domain: 'فیزیوتراپی اکسین',
      location: 'تهران',
      period: 'اردیبهشت ۱۴۰۲ تا فروردین ۱۴۰۳',
      summary: 'وب‌سایت کلینیک فیزیوتراپی اکسین (oxinphysio.com) را با ASP.NET Core و Razor از نو ساختم؛ هم ظاهر و هم پشت صحنه.',
      responsibilities: ['نوبت‌گیری آنلاین با امکان انتخاب درمانگر', 'سابقه نوبت‌ها برای هر بیمار', 'نظرسنجی از مراجعان'],
      systems: ['سایت و نوبت‌دهی کلینیک'],
      highlights: [],
    },
  ],
}
