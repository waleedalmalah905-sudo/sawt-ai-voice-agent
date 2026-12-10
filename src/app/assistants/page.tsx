"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bot, Plus, AudioLines, Building2, ArrowRight } from "lucide-react";

type Assistant = { name: string; businessName: string; dialect: string; personality: string; welcomeMessage: string; instructions: string };

export default function AssistantsPage() {
  const [assistant, setAssistant] = useState<Assistant | null>(null);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sawt-demo-assistant");
      if (saved) setAssistant(JSON.parse(saved) as Assistant);
    } catch { setAssistant(null); }
  }, []);

  return <main dir="rtl" className="min-h-screen bg-ink px-5 py-8 text-white md:px-9"><div className="mx-auto max-w-6xl">
    <Link href="/" className="text-sm text-slate-400 transition hover:text-white">← لوحة التحكم</Link>
    <header className="mt-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 flex items-center gap-2 text-xs text-violet-300"><AudioLines size={15}/> إدارة الموظفين</p><h1 className="text-3xl font-black md:text-4xl">موظفوك الصوتيون</h1><p className="mt-2 text-sm text-slate-400">أنشئ موظفاً تجريبياً واحفظ إعداداته على جهازك.</p></div><Link href="/assistants/new" className="flex items-center gap-2 rounded-xl bg-gradient-to-l from-violet-500 to-indigo-500 px-5 py-3 text-sm font-bold shadow-glow transition hover:brightness-110"><Plus size={17}/> موظف جديد</Link></header>
    {!assistant ? <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-white/[0.025] px-6 py-16 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/15 text-violet-200"><Bot size={26}/></div><h2 className="mt-5 text-lg font-bold">لسه ما عندك موظفين</h2><p className="mt-2 text-sm text-slate-400">أنشئ أول موظف صوتي، وحدد لهجته وطريقة رده.</p><Link href="/assistants/new" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-100"><Plus size={16}/> إنشاء أول موظف</Link></div> : <div className="mt-8 max-w-xl rounded-2xl border border-white/10 bg-white/[0.035] p-5"><div className="flex items-start justify-between gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-violet-200"><Bot size={21}/></div><span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">جاهز للتجربة</span></div><h2 className="mt-5 text-lg font-bold">{assistant.name}</h2><p className="mt-1 flex items-center gap-2 text-sm text-slate-400"><Building2 size={14}/>{assistant.businessName}</p><p className="mt-4 text-xs text-slate-500">اللهجة: {assistant.dialect === "jo" ? "أردنية" : assistant.dialect === "sa" ? "سعودية" : assistant.dialect === "eg" ? "مصرية" : "فصحى"}</p><div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4"><Link href="/call" className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-bold"><AudioLines size={16}/> جرّب المكالمة</Link><Link href="/assistants/new" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300">تعديل الإعدادات <ArrowRight size={15}/></Link><button onClick={() => { localStorage.removeItem("sawt-demo-assistant"); setAssistant(null); }} className="rounded-xl border border-rose-400/20 px-4 py-2.5 text-sm text-rose-300">حذف</button></div></div>}
    <p className="mt-8 text-xs text-slate-600">ملاحظة: إعدادات الموظف محفوظة على هذا المتصفح فقط، ولن تنتقل تلقائياً إلى جهاز آخر.</p>
  </div></main>;
}
