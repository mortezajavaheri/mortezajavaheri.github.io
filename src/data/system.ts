import type { Localized } from '@/i18n/lang'
import type { Accent, SystemEdge, SystemNode } from '@/types/content'

const rows: Array<[id: string, accent: Accent, label: string, en: [string, string], fa: [string, string], labelFa?: string]> = [
  ['csharp', 'blue', 'C#', ['Primary language', 'Where everything starts: C#, LINQ and async all the way down.'], ['زبان اصلی', 'C#، LINQ و برنامه‌نویسی ناهمگام.']],
  ['dotnet', 'blue', '.NET', ['Runtime', 'Dependency injection, background services, configuration and logging.'], ['محیط اجرا', 'تزریق وابستگی، سرویس‌های پس‌زمینه، تنظیمات و لاگ.']],
  ['aspnet', 'blue', 'ASP.NET Core', ['Backend framework', 'Web API, MVC, Razor Pages, middleware and filters.'], ['فریم‌ورک بک‌اند', 'Web API، MVC، Razor Pages، میدل‌ویر و فیلترها.']],
  ['sql', 'green', 'SQL Server', ['Primary data store', 'Schema design, indexing, stored procedures and query optimization.'], ['پایگاه داده اصلی', 'طراحی ساختار، ایندکس‌گذاری، Stored Procedure و بهینه‌سازی کوئری.']],
  ['data', 'green', 'EF Core', ['Data access', 'Entity Framework Core, Dapper, ADO.NET and bulk operations.'], ['دسترسی به داده', 'Entity Framework Core، Dapper، ADO.NET و عملیات انبوه.']],
  ['signalr', 'amber', 'SignalR', ['Real-time channel', 'Real-time features pushed from server to clients.'], ['ارتباط بلادرنگ', 'ارسال لحظه‌ای اطلاعات از سرور به کاربر.']],
  ['devops', 'violet', 'DevOps', ['Delivery', 'IIS, Windows Server, Azure DevOps, Git, Docker Compose and release automation.'], ['استقرار', 'IIS، Windows Server، Azure DevOps، Git، Docker Compose و خودکارسازی انتشار.']],
  ['architecture', 'blue', 'Architecture', ['How it fits together', 'Clean and layered architecture, SOLID, Repository / Unit of Work.'], ['ساختار نرم‌افزار', 'معماری تمیز و لایه‌ای، SOLID و Repository / Unit of Work.'], 'معماری'],
]

export const systemNodes: Localized<SystemNode[]> = {
  en: rows.map(([id, accent, label, [role, description]]) => ({ id, accent, label, role, description })),
  fa: rows.map(([id, accent, label, , [role, description], labelFa]) => ({ id, accent, label: labelFa ?? label, role, description })),
}

/** Node-to-node links (every node is also linked to the core). */
export const systemEdges: SystemEdge[] = [
  ['csharp', 'dotnet'],
  ['dotnet', 'aspnet'],
  ['aspnet', 'data'],
  ['data', 'sql'],
  ['aspnet', 'signalr'],
  ['aspnet', 'architecture'],
  ['architecture', 'devops'],
  ['devops', 'aspnet'],
]
