import type { Localized } from '@/i18n/lang'
import type { Principle, ThinkingStage } from '@/types/content'

const stagesEn: ThinkingStage[] = [
  {
    id: 'input',
    label: 'Input',
    question: 'What problem are we actually solving?',
    detail:
      'Start from the business process, not the framework. Understand who uses it, what “correct” means to them, and what breaks if it’s wrong.',
    practices: ['Talk to the people who use it', 'Write the problem down in one paragraph', 'Find the real source of truth'],
  },
  {
    id: 'constraints',
    label: 'Constraints',
    question: 'What can’t change?',
    detail:
      'Existing data, deadlines, team size, hosting, compliance. Constraints are design input — ignoring them just moves the cost to later.',
    practices: ['List hard vs. soft constraints', 'Identify what must stay backward-compatible', 'Know the data volume'],
  },
  {
    id: 'design',
    label: 'Design',
    question: 'Where are the boundaries?',
    detail:
      'Decide module and API boundaries, data ownership, and what runs synchronously vs. in the background. Choose the simplest structure that survives the next year.',
    practices: ['Contracts before implementation', 'Explicit dependencies', 'Write down the trade-off you chose'],
  },
  {
    id: 'implementation',
    label: 'Implementation',
    question: 'Will the next developer understand this?',
    detail:
      'Readable C# over clever C#. Small, well-named units. Security and tenancy handled by default in shared infrastructure, not remembered in every endpoint.',
    practices: ['Make the wrong thing hard', 'Fail loudly at boundaries', 'Keep side effects visible'],
  },
  {
    id: 'test',
    label: 'Test',
    question: 'How do we know it’s correct?',
    detail:
      'Test business rules directly, and test the edges where systems meet — database, auth, serialization. Tests are a description of behaviour, not a coverage number.',
    practices: ['Unit tests for rules', 'Integration tests for edges', 'Reproduce bugs as tests first'],
  },
  {
    id: 'measure',
    label: 'Measure',
    question: 'Is it fast enough — and how do we know?',
    detail:
      'Performance claims need numbers: query plans, timings, logs. Optimise what is measured to be slow, not what feels slow.',
    practices: ['Read the execution plan', 'Log with structure', 'Measure before and after'],
  },
  {
    id: 'ship',
    label: 'Ship',
    question: 'Can we release it safely and undo it if needed?',
    detail:
      'Small, reversible changes. Migrations that don’t lock the business out. Shipping is part of engineering, not an afterthought.',
    practices: ['Small increments', 'Safe migrations', 'Observe after release'],
  },
]

const principlesEn: Principle[] = [
  { key: 'correctness', statement: 'Business data must be right before it is fast or pretty.' },
  { key: 'maintainability', statement: 'Code is read far more than it is written.' },
  { key: 'architecture', statement: 'Boundaries are decisions — make them on purpose.' },
  { key: 'performance', statement: 'Measured, not assumed.' },
  { key: 'security', statement: 'Authorization is a default, not a feature.' },
  { key: 'boundaries', statement: 'Each module owns its data and its rules.' },
  { key: 'constraints', statement: 'Real-world limits shape good design.' },
]

const stagesFa: ThinkingStage[] = [
  { id: 'input', label: 'تحلیل', question: 'مسئله اصلی چیست؟', detail: 'پیش از انتخاب فناوری، فرایند کسب‌وکار را می‌شناسم: کاربران چه کسانی هستند، خروجی درست چیست و خطا چه پیامدی دارد.', practices: ['گفت‌وگو با کاربران سامانه', 'مستندسازی دقیق مسئله', 'شناسایی مرجع اصلی داده‌ها'] },
  { id: 'constraints', label: 'محدودیت‌ها', question: 'چه مواردی قابل تغییر نیستند؟', detail: 'داده‌های موجود، زمان‌بندی، ظرفیت تیم، زیرساخت و الزامات، همگی از ورودی‌های طراحی هستند.', practices: ['تفکیک الزامات از ترجیحات', 'حفظ سازگاری با نسخه‌های پیشین', 'برآورد حجم داده'] },
  { id: 'design', label: 'طراحی', question: 'مرز هر بخش کجاست؟', detail: 'مرز ماژول‌ها و APIها، مالکیت داده‌ها و پردازش‌های پس‌زمینه را مشخص می‌کنم و ساده‌ترین ساختار پایدار را برمی‌گزینم.', practices: ['تعریف قرارداد پیش از پیاده‌سازی', 'وابستگی‌های شفاف', 'ثبت دلیل تصمیم‌ها'] },
  { id: 'implementation', label: 'پیاده‌سازی', question: 'آیا این کد برای دیگران قابل فهم است؟', detail: 'خوانایی کد در اولویت است: اجزای کوچک با نام‌های گویا، و امنیتی که به‌صورت پیش‌فرض در زیرساخت اعمال می‌شود.', practices: ['پیشگیری از خطا در طراحی', 'اعلام صریح خطاها', 'پرهیز از اثرات جانبی پنهان'] },
  { id: 'test', label: 'آزمون', question: 'چگونه از درستی عملکرد مطمئن شویم؟', detail: 'قوانین کسب‌وکار و نقاط اتصال سامانه، مانند پایگاه داده و احراز هویت، آزموده می‌شوند.', practices: ['آزمون واحد برای قوانین', 'آزمون یکپارچگی برای اتصال‌ها', 'بازتولید خطا پیش از رفع آن'] },
  { id: 'measure', label: 'سنجش', question: 'کارایی سامانه کافی است؟', detail: 'بهینه‌سازی بر پایه اندازه‌گیری انجام می‌شود، نه حدس: Execution Plan، زمان پاسخ و گزارش رویدادها.', practices: ['بررسی Execution Plan', 'ثبت ساخت‌یافته رویدادها', 'مقایسه نتایج قبل و بعد'] },
  { id: 'ship', label: 'انتشار', question: 'آیا امکان بازگشت وجود دارد؟', detail: 'تغییرات را کوچک و برگشت‌پذیر منتشر می‌کنم تا کار کاربران دچار وقفه نشود.', practices: ['انتشار مرحله‌ای', 'تغییر ایمن پایگاه داده', 'پایش پس از انتشار'] },
]

const principlesFa: Principle[] = [
  { key: 'correctness', statement: 'درستی داده بر سرعت و ظاهر مقدم است.' },
  { key: 'maintainability', statement: 'کد بیش از آنکه نوشته شود، خوانده می‌شود.' },
  { key: 'architecture', statement: 'مرزبندی بخش‌ها باید آگاهانه باشد.' },
  { key: 'performance', statement: 'بهینه‌سازی پس از اندازه‌گیری.' },
  { key: 'security', statement: 'کنترل دسترسی از ابتدا در طراحی لحاظ می‌شود.' },
  { key: 'boundaries', statement: 'هر ماژول مسئول داده و قوانین خود است.' },
  { key: 'constraints', statement: 'طراحی خوب، محدودیت‌های واقعی را در نظر می‌گیرد.' },
]

export const thinkingStages: Localized<ThinkingStage[]> = { en: stagesEn, fa: stagesFa }
export const principles: Localized<Principle[]> = { en: principlesEn, fa: principlesFa }
