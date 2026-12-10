import Link from "next/link";
import { Bot, Plus, AudioLines, Building2, CalendarClock } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AssistantsPage() {
  let assistants: Awaited<ReturnType<typeof prisma.assistant.findMany>> = [];
  let databaseError = false;
  try {
    const workspace = await prisma.workspace.upsert({ where: { slug: "demo" }, update: {}, create: { name: "مساحة العمل التجريبية", slug: "demo" } });
    assistants = await prisma.assistant.findMany({ where: { workspaceId: workspace.id }, orderBy: { createdAt: "desc" } });
  } catch (error) { console.error("Assistants page database error:", error); databaseError = true; }

  return <main dir="rtl" className="min-h-screen bg-ink px-5 py-8 text-white md:px-9"><div className="mx-auto max-w-6xl">
    <Link href="/" className="text-sm text-slate-400 transition hover:text-white">← لوحة التحكم</Link>
    <header className="mt-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 flex items-center gap-2 text-xs text-violet-300"><AudioLines size={15}/> إدارة الموظفين</p><h1 className="text-3xl font-black md:text-4xl">موظفوك الصوتيون</h1><p className="mt-2 text-sm text-slate-400">أنشئ موظفين افتراضيين وتابع إعداداتهم من مكان واحد.</p></div><Link href="/assistants/new" className="flex items-center gap-2 rounded-xl bg-gradient-to-l from-violet-500 to-indigo-500 px-5 py-3 text-sm font-bold shadow-glow transition hover:brightness-110"><Plus size={17}/> موظف جديد</Link></header>
    {databaseError ? <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-6"><h2 className="font-bold text-amber-200">قاعدة البيانات غير متصلة</h2><p className="mt-2 text-sm leading-6 text-slate-400">تأكد من إعداد DATABASE_URL وتشغيل أمر prisma migrate قبل إنشاء الموظفين.</p></div> : assistants.length === 0 ? <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-white/[0.025] px-6 py-16 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/15 text-violet-200"><Bot size={26}/></div><h2 className="mt-5 text-lg font-bold">لسه ما عندك موظفين</h2><p className="mt-2 text-sm text-slate-400">أنشئ أول موظف صوتي وابدأ بتجهيز طريقة رده على العملاء.</p><Link href="/assistants/new" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-100"><Plus size={16}/> إنشاء أول موظف</Link></div> : <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{assistants.map((assistant) => <article key={assistant.id} className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:border-violet-300/20"><div className="flex items-start justify-between gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-violet-200"><Bot size={21}/></div><span className={assistant.isActive ? "rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300" : "rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-400"}>{assistant.isActive ? "مفعّل" : "غير مفعّل"}</span></div><h2 className="mt-5 text-lg font-bold">{assistant.name}</h2><p className="mt-1 flex items-center gap-2 text-sm text-slate-400"><Building2 size={14}/>{assistant.businessName || "نشاط تجاري"}</p><div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-slate-500"><span>اللهجة: {assistant.dialect === "jo" ? "أردنية" : assistant.dialect === "sa" ? "سعودية" : assistant.dialect === "eg" ? "مصرية" : "فصحى"}</span><span className="flex items-center gap-1"><CalendarClock size={13}/>{new Intl.DateTimeFormat("ar-JO", { dateStyle: "medium" }).format(assistant.createdAt)}</span></div></article>)}</div>}
  </div></main>;
}
