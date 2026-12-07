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
  { id: 'input', label: 'شناخت', question: 'دقیقاً قرار است چه مشکلی را حل کنیم؟', detail: 'اول کار آدم‌ها را می‌فهمم، بعد سراغ فریم‌ورک می‌روم: چه کسی از این بخش استفاده می‌کند، «درست» از نگاه او یعنی چه و اگر اشتباه کار کند چه اتفاقی می‌افتد.', practices: ['گفت‌وگو با کسانی که با برنامه کار می‌کنند', 'نوشتن مسئله در چند خط', 'پیدا کردن مرجع اصلی داده‌ها'] },
  { id: 'constraints', label: 'محدودیت‌ها', question: 'چه چیزهایی را نمی‌شود تغییر داد؟', detail: 'داده‌های موجود، زمان تحویل، تعداد نفرات، سرور و الزامات قانونی. طراحی باید با این‌ها کنار بیاید؛ نادیده گرفتنشان فقط هزینه را به بعد می‌اندازد.', practices: ['جدا کردن بایدها از ترجیح‌ها', 'حفظ سازگاری با نسخه‌های قبل', 'دانستن حجم واقعی داده'] },
  { id: 'design', label: 'طراحی', question: 'هر بخش تا کجا مسئول است؟', detail: 'مشخص می‌کنم ماژول‌ها و APIها چه مرزی دارند، هر داده مال کدام بخش است و چه کاری باید در پس‌زمینه انجام شود. ساده‌ترین ساختاری را انتخاب می‌کنم که سال بعد هم جواب بدهد.', practices: ['اول توافق روی قرارداد API', 'وابستگی‌های روشن', 'نوشتن دلیل هر تصمیم'] },
  { id: 'implementation', label: 'پیاده‌سازی', question: 'نفر بعدی از این کد سر درمی‌آورد؟', detail: 'کد ساده و خوانا را به کد زیرکانه ترجیح می‌دهم. تکه‌های کوچک با اسم‌های گویا، و امنیتی که در زیرساخت رعایت شده تا کسی مجبور نباشد هر بار یادش بماند.', practices: ['اشتباه کردن را سخت کنیم', 'خطاها واضح و زود دیده شوند', 'اثر جانبی پنهان نداشته باشیم'] },
  { id: 'test', label: 'آزمایش', question: 'از کجا مطمئن شویم درست کار می‌کند؟', detail: 'قوانین کسب‌وکار را مستقیم آزمایش می‌کنم و به محل اتصال بخش‌ها حساسم: پایگاه داده، ورود کاربران و تبادل داده.', practices: ['تست واحد برای قوانین', 'تست یکپارچگی برای اتصال‌ها', 'هر باگ، اول یک تست'] },
  { id: 'measure', label: 'اندازه‌گیری', question: 'سرعتش کافی است؟ از کجا بدانیم؟', detail: 'درباره سرعت حدس نمی‌زنم؛ Execution Plan، زمان پاسخ و لاگ‌ها را نگاه می‌کنم و همان جایی را بهبود می‌دهم که واقعاً کند است.', practices: ['بررسی Execution Plan', 'لاگ منظم و قابل جست‌وجو', 'مقایسه قبل و بعد'] },
  { id: 'ship', label: 'انتشار', question: 'اگر مشکلی پیش آمد، می‌توانیم برگردیم؟', detail: 'تغییرها را کوچک و برگشت‌پذیر منتشر می‌کنم تا کار مشتری متوقف نشود. تحویل درست هم جزئی از برنامه‌نویسی است.', practices: ['انتشار در گام‌های کوچک', 'تغییر امن پایگاه داده', 'زیر نظر گرفتن پس از انتشار'] },
]

const principlesFa: Principle[] = [
  { key: 'correctness', statement: 'عدد غلط، هر چقدر هم سریع نمایش داده شود، به درد نمی‌خورد.' },
  { key: 'maintainability', statement: 'کد را یک بار می‌نویسیم و بارها می‌خوانیم.' },
  { key: 'architecture', statement: 'مرز بین بخش‌ها باید آگاهانه کشیده شود.' },
  { key: 'performance', statement: 'اول اندازه بگیر، بعد بهینه کن.' },
  { key: 'security', statement: 'کنترل دسترسی از روز اول هست، نه آخر کار.' },
  { key: 'boundaries', statement: 'هر ماژول صاحب داده و قوانین خودش است.' },
  { key: 'constraints', statement: 'طراحی خوب از دل محدودیت‌های واقعی بیرون می‌آید.' },
]

export const thinkingStages: Localized<ThinkingStage[]> = { en: stagesEn, fa: stagesFa }
export const principles: Localized<Principle[]> = { en: principlesEn, fa: principlesFa }
