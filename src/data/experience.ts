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
          title: 'ERP in production',
          detail:
            'Core-team backend work on an ERP built from scratch: finance, accounting, inventory, treasury, sales and payroll across 12+ modules, used by approximately 120–150 client companies.',
        },
        {
          title: 'Design at scale',
          detail:
            'Database design in a SQL Server schema of approximately 700 tables, plus requirements analysis, architecture decisions and technical planning.',
        },
        {
          title: 'Welfare services platform, backend owner',
          detail:
            'Database, business logic and REST APIs for Bonyad Mostazafan: accommodation, appointments, insurance, vehicle services, credit purchases and surveys, with per-center data isolation and SignalR.',
        },
        {
          title: 'Release automation, own initiative',
          detail:
            'A support panel and a Windows Service agent that replaced manual client updates, with reviewed schema changes, automatic backups and rollback. Used by the 8-person support team.',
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
      title: 'توسعه‌دهنده .NET',
      domain: 'بهینه‌سازان اطلاعات پویا',
      location: 'تهران',
      period: 'مرداد ۱۴۰۴ تاکنون',
      summary:
        'عضو تیم اصلی توسعه یک سامانه ERP سازمانی که از ابتدا طراحی و به بهره‌برداری رسیده است. مسئولیت بک‌اند سامانه خدمات رفاهی بنیاد مستضعفان را نیز بر عهده داشته‌ام.',
      responsibilities: [
        'توسعه بک‌اند و پیاده‌سازی فرایندهای پیچیده کسب‌وکار در سامانه ERP',
        'مشارکت در تحلیل نیازمندی‌ها، طراحی پایگاه داده، تصمیم‌گیری‌های معماری و برنامه‌ریزی فنی',
        'هماهنگی بخشی از وظایف توسعه و مشارکت در استقرار و نگهداری سامانه روی IIS',
        'تحلیل، طراحی پایگاه داده و توسعه APIهای سامانه خدمات رفاهی',
      ],
      systems: ['سامانه ERP سازمانی', 'سامانه مدیریت انتشار و استقرار', 'خدمات رفاهی بنیاد مستضعفان'],
      highlights: [
        {
          title: 'سامانه ERP در مقیاس عملیاتی',
          detail:
            'شامل مالی، حسابداری، انبار، خزانه‌داری، فروش و حقوق و دستمزد در بیش از ۱۲ ماژول، با حدود ۱۲۰ تا ۱۵۰ شرکت استفاده‌کننده.',
        },
        {
          title: 'طراحی در پایگاه داده بزرگ',
          detail: 'طراحی در پایگاه داده SQL Server با حدود ۷۰۰ جدول، همراه با تحلیل نیازمندی‌ها و مشارکت در تصمیم‌های معماری.',
        },
        {
          title: 'مسئول بک‌اند سامانه خدمات رفاهی',
          detail:
            'پیاده‌سازی ماژول‌های اقامت، نوبت‌دهی، بیمه، خدمات خودرو، خرید اعتباری و نظرسنجی، با تفکیک اطلاعات هر مرکز و قابلیت‌های بلادرنگ بر پایه SignalR.',
        },
        {
          title: 'خودکارسازی به‌روزرسانی مشتریان',
          detail:
            'طرحی به پیشنهاد خودم و با تأیید مدیرعامل که جایگزین به‌روزرسانی دستی شد؛ همراه با بازبینی تغییرات پایگاه داده، پشتیبان‌گیری خودکار و امکان بازگشت. تیم هشت‌نفره پشتیبانی از آن استفاده می‌کند.',
        },
      ],
    },
    {
      ...kara,
      title: 'توسعه‌دهنده وب',
      domain: 'برنامه‌نویسان فناوری کارا',
      location: 'تهران',
      period: 'اردیبهشت ۱۴۰۳ تا تیر ۱۴۰۴',
      summary: 'توسعه بک‌اند و رابط کاربری سامانه‌های رفاهی، فروشگاهی و آموزشی، پس از گذراندن سه ماه کارآموزی.',
      responsibilities: [
        'تحلیل، طراحی پایگاه داده و توسعه سامانه رفاهی کارکنان شرکت ملی نفتکش ایران',
        'توسعه فروشگاه اینترنتی کاج آبی (LoopTell) و پنل مدیریت آن',
        'مشارکت در بازنویسی سامانه تاپ‌لرن (toplearn.com) با هدف بهبود کارایی و افزودن امکانات جدید',
        'پشتیبانی وب‌سایت‌های appleid24.ir، barnamenevisan.info و barnamenevisan.co با SQL Server و MongoDB',
      ],
      systems: ['سامانه رفاهی نفتکش', 'فروشگاه LoopTell', 'تاپ‌لرن'],
      highlights: [
        {
          title: 'رزرو اقامتگاه با قواعد سازمانی',
          detail: 'اعمال سقف رزرو بر اساس رده شغلی، کاربر، تعداد دفعات و محل اقامت، به همراه ماژول رزرو غذای کارکنان.',
        },
        {
          title: 'فروش خرده و عمده',
          detail: 'قیمت‌گذاری مجزا، تنوع محصول، صدور پیش‌فاکتور، باشگاه مشتریان، تخفیف و پرداخت آنلاین و آفلاین.',
        },
      ],
    },
    {
      ...freelance,
      title: 'توسعه‌دهنده فول‌استک .NET (پروژه‌ای)',
      domain: 'فیزیوتراپی اکسین',
      location: 'تهران',
      period: 'اردیبهشت ۱۴۰۲ تا فروردین ۱۴۰۳',
      summary: 'بازطراحی و توسعه کامل وب‌سایت کلینیک فیزیوتراپی اکسین (oxinphysio.com) با ASP.NET Core و Razor.',
      responsibilities: ['نوبت‌دهی آنلاین با امکان انتخاب درمانگر', 'نمایش سابقه نوبت‌های بیمار', 'فرم‌های نظرسنجی بیماران'],
      systems: ['وب‌سایت و نوبت‌دهی کلینیک'],
      highlights: [],
    },
  ],
}
