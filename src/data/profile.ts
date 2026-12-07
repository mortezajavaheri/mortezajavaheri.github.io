import type { Localized } from '@/i18n/lang'
import type { Profile } from '@/types/content'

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
    roles: ['مهندس نرم‌افزار .NET', 'برنامه‌نویس بک‌اند'],
    headline: 'بیش از سه سال است که با C#، ASP.NET Core و SQL Server نرم‌افزارهای سازمانی و تجاری می‌سازم.',
    focus: 'توسعه بک‌اند',
    focusAreas: ['برنامه‌نویسی بک‌اند', 'سیستم‌های ERP', 'طراحی API', 'طراحی پایگاه داده', 'SQL Server', 'خودکارسازی استقرار'],
    interests: ['معماری نرم‌افزار', 'پایگاه داده', 'خودکارسازی'],
    location: 'تهران، ایران',
    bio: [
      'برنامه‌نویس .NET هستم و بیشتر روی بک‌اند کار می‌کنم. در بیش از سه سال گذشته، با C#، ASP.NET Core و SQL Server برای سازمان‌ها و کسب‌وکارها نرم‌افزار تحت وب ساخته‌ام.',
      'از اولین جلسه تحلیل نیاز تا لحظه‌ای که برنامه روی سرور بالا می‌آید همراه پروژه‌ام: طراحی فنی و پایگاه داده، پیاده‌سازی با Entity Framework Core و Dapper، اتصال به سرویس‌های دیگر، گزارش‌سازی و استقرار روی IIS.',
      'این روزها عضو تیم اصلی یک ERP هستم که حدود ۱۲۰ تا ۱۵۰ شرکت از آن استفاده می‌کنند. بک‌اند سامانه خدمات رفاهی بنیاد مستضعفان را هم بر عهده داشته‌ام و به پیشنهاد خودم سامانه‌ای برای به‌روزرسانی خودکار نرم‌افزار مشتریان ساخته‌ام.',
    ],
    education: {
      degree: 'کاردانی کامپیوتر',
      school: 'دانشگاه جامع علمی‌کاربردی',
      period: 'از ۱۴۰۴ تاکنون',
    },
  },
}
