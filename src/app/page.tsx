import {
  Activity, AudioLines, Bot, CalendarDays, ChevronLeft, CircleHelp,
  Headphones, LayoutDashboard, MessageSquareText, Mic2, Plus, Settings2,
  ShieldCheck, Sparkles, Users, Zap
} from "lucide-react";

const metrics = [
  { label: "المكالمات اليوم", value: "—", note: "بانتظار ربط البيانات", icon: Headphones },
  { label: "المواعيد المحجوزة", value: "—", note: "ستظهر بعد التفعيل", icon: CalendarDays },
  { label: "معدل الرد", value: "—", note: "لا توجد بيانات بعد", icon: Activity },
  { label: "الموظفون الصوتيون", value: "٠", note: "ابدأ بإنشاء موظفك الأول", icon: Bot }
];

const navigation = [
  { label: "لوحة التحكم", icon: LayoutDashboard, active: true, href: "/" },
  { label: "الموظفون الصوتيون", icon: Bot, href: "/assistants" },
  { label: "اختبار مكالمة", icon: Headphones, href: "/call" },
  { label: "المواعيد", icon: CalendarDays },
  { label: "العملاء", icon: Users },
  { label: "المحادثات", icon: MessageSquareText }
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-ink">
      <div className="grid-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-48 left-1/3 h-[34rem] w-[34rem] rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="relative mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-64 shrink-0 border-l border-white/[0.07] bg-[#0b1020]/80 p-5 lg:flex lg:flex-col">
          <div className="mb-10 flex items-center gap-3 px-2 pt-2">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-400 to-indigo-600 shadow-glow"><AudioLines size={23} /></div>
            <div><div className="text-xl font-black tracking-wide">SAWT<span className="text-violet-300">.</span></div><div className="text-[10px] tracking-[.24em] text-slate-500">VOICE INTELLIGENCE</div></div>
          </div>
          <a href="/call" className="mb-4 block rounded-xl bg-emerald-500 px-3 py-2 text-center text-xs font-bold text-zinc-950 transition hover:bg-emerald-400">
  اختبار مكالمة صوتية
</a>
          <p className="mb-3 px-3 text-[10px] font-bold tracking-[.2em] text-slate-600">القائمة الرئيسية</p>
          <nav className="space-y-1">
            {navigation.map(({ label, icon: Icon, active, href }) => href ? (
              <a key={label} href={href} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${active ? "bg-violet-500/15 text-white ring-1 ring-violet-400/20" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
                <Icon size={18} /><span>{label}</span>{active && <span className="mr-auto h-1.5 w-1.5 rounded-full bg-violet-300" />}
              </a>
            ) : (
              <div key={label} aria-disabled="true" className="flex cursor-not-allowed items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600">
                <Icon size={18} /><span>{label}</span><span className="mr-auto text-[9px]">قريباً</span>
              </div>
            ))}
          </nav>
          <p className="mb-3 mt-9 px-3 text-[10px] font-bold tracking-[.2em] text-slate-600">الإعدادات</p>
          <a href="#" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-white/5"><Settings2 size={18} /> إعدادات الحساب</a>
          <div className="glass mt-auto rounded-2xl p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold"><Sparkles size={16} className="text-violet-300" /> ابدأ رحلتك</div>
            <p className="mb-4 text-xs leading-6 text-slate-400">أنشئ أول موظف صوتي وجهّزه للرد على عملائك.</p>
            <a href="/assistants/new" className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-bold text-slate-900 transition hover:bg-violet-100">إنشاء موظف <Plus size={15} /></a>
          </div>
        </aside>

        <section className="min-w-0 flex-1 px-5 py-6 md:px-9 md:py-8">
          <header className="mb-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 lg:hidden"><div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500"><AudioLines size={21} /></div><b className="text-lg">SAWT.</b></div>
            <div className="hidden lg:block"><p className="mb-1 text-xs text-slate-500">مساحة عملك</p><h1 className="text-2xl font-bold">أهلاً بك في صوت 👋</h1></div>
            <div className="mr-auto flex items-center gap-3 lg:mr-0">
              <button aria-label="المساعدة" className="rounded-xl border border-white/10 p-2.5 text-slate-400 hover:bg-white/5"><CircleHelp size={18} /></button>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"><div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-600 text-xs font-bold">س</div><div className="hidden sm:block"><p className="text-xs font-semibold">مساحة العمل</p><p className="text-[10px] text-slate-500">إعداد أولي</p></div><ChevronLeft size={14} className="text-slate-500" /></div>
            </div>
          </header>

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><div className="mb-2 flex items-center gap-2 text-xs text-violet-300"><span className="h-1.5 w-1.5 rounded-full bg-violet-300" /> نظرة عامة</div><h2 className="text-3xl font-black tracking-tight md:text-4xl">مركز عملياتك <span className="text-slate-500">الصوتية.</span></h2><p className="mt-3 text-sm text-slate-400">كل مكالمة، وكل عميل، وكل موعد... في مكان واحد.</p></div>
            <a href="/assistants/new" className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-violet-500 to-indigo-500 px-5 py-3 text-sm font-bold shadow-glow transition hover:brightness-110"><Plus size={17} /> إنشاء موظف صوتي</a>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(({ label, value, note, icon: Icon }) => (
              <div key={label} className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:border-violet-300/20">
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-xl bg-white/[0.06] text-violet-300"><Icon size={19} /></div>
                <p className="text-xs text-slate-400">{label}</p><div className="mt-2 text-3xl font-black tracking-tight">{value}</div><p className="mt-2 text-[10px] text-slate-500">{note}</p>
              </div>
            ))}
          </div>

          <div className="mb-8 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
            <div className="glass rounded-2xl p-6">
              <div className="mb-6 flex items-center justify-between"><div><h3 className="font-bold">ابدأ من هنا</h3><p className="mt-1 text-xs text-slate-500">ثلاث خطوات لتجهيز موظفك الصوتي</p></div><Sparkles className="text-violet-300" size={20} /></div>
              <div className="space-y-4">
                {["أضف اسم نشاطك التجاري ومعلوماته", "أنشئ موظفك وحدد أسلوب حديثه", "اربط مزود الصوت ورقم الهاتف"].map((step, i) => (
                  <div key={step} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"><span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-500/15 text-xs font-bold text-violet-200">{i + 1}</span><span className="text-sm text-slate-300">{step}</span><span className="mr-auto text-[10px] text-slate-600">{i === 0 ? "الخطوة الأولى" : "لاحقاً"}</span></div>
                ))}
              </div>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="mb-5 flex items-center justify-between"><div><h3 className="font-bold">حالة المنصة</h3><p className="mt-1 text-xs text-slate-500">حالة الإعداد التقني</p></div><ShieldCheck className="text-emerald-300" size={20} /></div>
              <div className="mb-5 rounded-xl border border-amber-400/15 bg-amber-400/[0.05] p-4"><div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-200"><span className="h-2 w-2 rounded-full bg-amber-300" /> بانتظار الإعداد</div><p className="text-xs leading-6 text-slate-400">هذه نسخة تجريبية تعمل بإعدادات محفوظة في المتصفح. يلزم مفتاح OpenAI لتجربة المحادثة الصوتية.</p></div>
              <div className="space-y-4 text-xs"><div className="flex justify-between"><span className="text-slate-400">واجهة المنصة</span><span className="text-emerald-300">مضافة للمستودع</span></div><div className="flex justify-between"><span className="text-slate-400">قاعدة البيانات</span><span className="text-emerald-300">غير مطلوبة للتجربة</span></div><div className="flex justify-between"><span className="text-slate-400">محرك الصوت</span><span className="text-amber-300">غير موصول</span></div></div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <div className="mb-3 flex items-center gap-2"><Mic2 size={18} className="text-violet-300" /><h3 className="font-bold">صوت يفهم لغتك</h3></div>
            <p className="max-w-2xl text-sm leading-7 text-slate-400">موظف صوتي يتحدث مع عملائك بشكل طبيعي، يفهم اللهجات العربية، يجيب عن الأسئلة، ويساعد في إدارة الحجوزات — مع إبقاء بيانات كل نشاط تجاري ضمن مساحة عمله.</p>
            <div className="mt-5 flex flex-wrap gap-2">{["اللهجة الأردنية", "حجوزات ومواعيد", "إدارة العملاء", "تحويل لموظف"].map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] text-slate-400">{tag}</span>)}</div>
          </div>
          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-600"><span>© 2026 SAWT AI</span><span>صُمّم للمحادثات التي تصنع الفرق.</span></footer>
        </section>
      </div>
    </main>
  );
}
