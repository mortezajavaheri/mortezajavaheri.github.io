import type { Localized } from '@/i18n/lang'
import type { Profile } from '@/types/content'

/** The downloadable CV in `public/`. Replace the file to update it. */
export const RESUME_FILE = 'Morteza-Javaheri-Resume.pdf'

/** Where the email links point. The contact form delivers to the inbox of its access key. */
export const CONTACT_EMAIL = 'thisisjavaheri@gmail.com'

const shared = {
  handle: 'morteza',
  stack: ['C#', '.NET', 'SQL Server'],
  email: CONTACT_EMAIL,
  timeZone: 'Asia/Tehran',
  utcOffset: 'UTC+03:30',
}

export const profile: Localized<Profile> = {
  en: {
    ...shared,
    name: 'Morteza Javaheri',
    firstName: 'Morteza',
    lastName: 'Javaheri',
    roles: ['.NET Software Engineer', 'Backend Developer'],
    headline: '3+ years building enterprise and commercial web applications with C#, ASP.NET Core and SQL Server.',
    focus: 'Backend Development',
    focusAreas: ['Backend development', 'Enterprise ERP', 'RESTful APIs', 'Database design', 'SQL Server', 'Deployment automation'],
    interests: ['Architecture', 'Databases', 'Automation'],
    location: 'Tehran, Iran',
    bio: [
      'I’m a .NET software engineer focused on backend development, with 3+ years of experience building enterprise and commercial web applications with C#, ASP.NET Core and Microsoft SQL Server.',
      'I cover the full engineering process: requirements analysis, technical and database design, backend implementation with Entity Framework Core and Dapper, integrations, reporting and deployment on IIS.',
      'I’m currently on the core team of an ERP platform used by approximately 120–150 client companies. I also owned the backend of the Bonyad Mostazafan welfare services platform and initiated an in-house deployment automation platform.',
    ],
    education: {
      degree: 'Associate Degree in Computer Science',
      school: 'University of Applied Science and Technology (UAST)',
      period: '2025 – Present',
    },
  },
  fa: {
    ...shared,
    name: 'مرتضی جواهری',
    firstName: 'مرتضی',
    lastName: 'جواهری',
    roles: ['مهندس نرم‌افزار .NET', 'توسعه‌دهنده بک‌اند'],
    headline: 'بیش از سه سال سابقه در توسعه نرم‌افزارهای سازمانی و تجاری تحت وب با C#، ASP.NET\u00a0Core و SQL\u00a0Server',
    focus: 'توسعه بک‌اند',
    focusAreas: ['توسعه بک‌اند', 'سامانه‌های ERP', 'طراحی RESTful API', 'طراحی پایگاه داده', 'SQL Server', 'خودکارسازی استقرار'],
    interests: ['معماری نرم‌افزار', 'پایگاه داده', 'خودکارسازی'],
    location: 'تهران، ایران',
    bio: [
      'مهندس نرم‌افزار .NET با تمرکز بر توسعه بک‌اند هستم و بیش از سه سال در ساخت نرم‌افزارهای سازمانی و تجاری تحت وب با C#، ASP.NET Core و Microsoft SQL Server سابقه دارم.',
      'در تمام مراحل تولید نرم‌افزار مشارکت می‌کنم: تحلیل نیازمندی‌ها، طراحی فنی و پایگاه داده، پیاده‌سازی با Entity Framework Core و Dapper، یکپارچه‌سازی با سرویس‌ها، گزارش‌سازی و استقرار روی IIS.',
      'در حال حاضر عضو تیم اصلی توسعه یک سامانه ERP هستم که حدود ۱۲۰ تا ۱۵۰ شرکت از آن استفاده می‌کنند. پیش‌تر مسئولیت بک‌اند سامانه خدمات رفاهی بنیاد مستضعفان را بر عهده داشته‌ام و سامانه‌ای داخلی برای خودکارسازی استقرار راه‌اندازی کرده‌ام.',
    ],
    education: {
      degree: 'کاردانی کامپیوتر',
      school: 'دانشگاه جامع علمی‌کاربردی',
      period: 'از ۱۴۰۴ تاکنون',
    },
  },
}
