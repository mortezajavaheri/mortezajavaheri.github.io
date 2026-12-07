import type { Localized } from '@/i18n/lang'
import type { Skill, SkillChain, SkillGroup, SkillGroupId } from '@/types/content'

const rows: Array<[id: string, group: SkillGroupId, en: string, noteEn: string, noteFa: string, fa?: string]> = [
  ['csharp', 'core', 'C#', 'Primary language', 'زبان اصلی'],
  ['dotnet', 'core', '.NET', 'Runtime & base libraries', 'محیط اجرا و کتابخانه‌های پایه'],
  ['aspnet', 'core', 'ASP.NET Core', 'Web API, MVC, Razor Pages', 'Web API، MVC، Razor Pages'],
  ['sqlserver', 'core', 'SQL Server', 'Schema design, indexing, tuning', 'طراحی جدول‌ها، ایندکس و بهینه‌سازی'],
  ['tsql', 'core', 'T-SQL & LINQ', 'Procedures, views, window functions', 'پروسیجر، ویو، توابع پنجره‌ای'],

  ['rest', 'backend', 'REST APIs', 'Middleware, validation, versioning', 'میدل‌ویر، اعتبارسنجی، نسخه‌بندی'],
  ['efcore', 'backend', 'EF Core', 'ORM and bulk operations', 'ORM و عملیات انبوه'],
  ['dapper', 'backend', 'Dapper', 'Hand-written SQL, ADO.NET', 'کوئری‌نویسی مستقیم و ADO.NET'],
  ['signalr', 'backend', 'SignalR', 'Real-time features', 'ارتباط بلادرنگ'],
  ['jobs', 'backend', 'Hangfire & Quartz', 'Background and scheduled jobs', 'وظایف پس‌زمینه و زمان‌بندی‌شده'],

  ['clean', 'systems', 'Clean Architecture', 'Layered design, SOLID, DI', 'معماری لایه‌ای، SOLID، DI', 'معماری تمیز'],
  ['patterns', 'systems', 'Repository / UoW', 'Data access patterns', 'الگوهای دسترسی به داده'],
  ['authn', 'systems', 'Authentication', 'JWT, refresh tokens, cookies', 'JWT، رفرش توکن و کوکی', 'احراز هویت'],
  ['authz', 'systems', 'Authorization', 'Claims, policies, permissions', 'بر پایه Claim، Policy و مجوز', 'مدیریت دسترسی'],
  ['caching', 'systems', 'Redis & caching', 'IMemoryCache, async, thread safety', 'IMemoryCache، async، Thread Safety', 'Redis و کش'],

  ['iis', 'devops', 'IIS & Windows Server', 'Deployment and maintenance', 'استقرار و نگهداری'],
  ['azure', 'devops', 'Azure DevOps', 'Boards, Repos, Pipelines', 'Boards، Repos، Pipelines'],
  ['git', 'devops', 'Git', 'Version control and review', 'کنترل نسخه و بازبینی کد'],
  ['docker', 'devops', 'Docker Compose', 'Local and deployment setups', 'محیط توسعه و استقرار'],
  ['serilog', 'devops', 'Serilog', 'Structured logging', 'ثبت ساخت‌یافته رویدادها'],
]

export const skills: Localized<Skill[]> = {
  en: rows.map(([id, group, label, note]) => ({ id, group, label, note })),
  fa: rows.map(([id, group, label, , note, fa]) => ({ id, group, label: fa ?? label, note })),
}

export const skillGroups: Localized<SkillGroup[]> = {
  en: [
    { id: 'core', label: 'Core', description: 'Language, framework and database.' },
    { id: 'backend', label: 'Backend', description: 'APIs, data access and processing.' },
    { id: 'systems', label: 'Architecture', description: 'Design, security and performance.' },
    { id: 'devops', label: 'Tools & DevOps', description: 'Delivery and operations.' },
  ],
  fa: [
    { id: 'core', label: 'اصلی', description: 'زبان، فریم‌ورک و پایگاه داده' },
    { id: 'backend', label: 'بک‌اند', description: 'توسعه API و دسترسی به داده' },
    { id: 'systems', label: 'معماری', description: 'طراحی، امنیت و کارایی' },
    { id: 'devops', label: 'ابزار و DevOps', description: 'استقرار و نگهداری' },
  ],
}

/** Also on the resume, but not drawn on the map. */
export const supportingTools = [
  'MongoDB',
  'AutoMapper',
  'FluentValidation',
  'Swagger / OpenAPI',
  'Scalar',
  'Postman',
  'Stimulsoft',
  'FastReport',
  'QuestPDF',
  'Payment gateways',
  'SMS / OTP',
]

type Edges = SkillChain['edges']
const chains: Array<[id: string, en: [string, string], fa: [string, string], edges: Edges]> = [
  [
    'request',
    ['Request path', 'From language to database: the backbone of what I build.'],
    ['مسیر درخواست', 'از C# تا SQL Server، پایه اصلی پروژه‌ها'],
    [['csharp', 'dotnet'], ['dotnet', 'aspnet'], ['aspnet', 'rest'], ['rest', 'sqlserver']],
  ],
  [
    'data',
    ['Data access', 'EF Core and Dapper over a carefully designed SQL Server schema.'],
    ['دسترسی به داده', 'استفاده از EF Core و Dapper روی SQL Server'],
    [['sqlserver', 'tsql'], ['sqlserver', 'efcore'], ['sqlserver', 'dapper']],
  ],
  [
    'realtime',
    ['Real-time & jobs', 'Live updates and work outside the request.'],
    ['بلادرنگ و پس‌زمینه', 'ارتباط بلادرنگ و پردازش وظایف در پس‌زمینه'],
    [['aspnet', 'signalr'], ['aspnet', 'jobs']],
  ],
  [
    'architecture',
    ['Architecture', 'Layers and patterns that keep large systems understandable.'],
    ['معماری', 'لایه‌بندی و الگوها برای نگهداشت‌پذیری پروژه‌های بزرگ'],
    [['aspnet', 'clean'], ['clean', 'patterns'], ['patterns', 'efcore']],
  ],
  [
    'identity',
    ['Security', 'Who is calling and what they may do.'],
    ['امنیت', 'احراز هویت و کنترل دسترسی'],
    [['aspnet', 'authn'], ['authn', 'authz'], ['authz', 'caching']],
  ],
  [
    'delivery',
    ['Delivery', 'From commit to a running server.'],
    ['استقرار', 'از ثبت کد تا اجرا روی سرور'],
    [['git', 'azure'], ['azure', 'iis'], ['docker', 'iis'], ['serilog', 'iis']],
  ],
]

const chainsFor = (pick: 1 | 2): SkillChain[] =>
  chains.map((chain) => {
    const [label, description] = chain[pick]
    return { id: chain[0], label, description, edges: chain[3] }
  })

export const skillChains: Localized<SkillChain[]> = { en: chainsFor(1), fa: chainsFor(2) }

export const skillEdges: Edges = chains.flatMap((chain) => chain[3])
