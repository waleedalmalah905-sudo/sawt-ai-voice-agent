import Link from "next/link";
import { ArrowRight, AudioLines, Bot, Building2, MessageCircle, Sparkles } from "lucide-react";

export default function NewAssistantPage() {
  return (
    <main className="min-h-screen bg-[#090d18] px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowRight size={16} /> العودة للوحة التحكم</Link>
        <div className="mb-8 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/20 text-violet-200"><Bot size={24}/></div><div><p className="text-xs text-violet-300">إعداد الموظف الصوتي</p><h1 className="text-3xl font-black">موظفك الأول يبدأ هنا</h1></div></div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 md:p-8">
          <div className="mb-6 flex items-center gap-2"><Sparkles size={17} className="text-violet-300"/><h2 className="font-bold">معلومات أساسية</h2></div>
          <p className="mb-6 text-sm leading-7 text-slate-400">هذه شاشة تأسيسية للتصميم. نموذج الحفظ وربط قاعدة البيانات سيُفعّلان في المرحلة التالية.</p>
          <div className="space-y-5">
            <label className="block"><span className="mb-2 block text-sm text-slate-300">اسم الموظف الصوتي</span><input disabled placeholder="مثلاً: ليان - خدمة العملاء" className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none placeholder:text-slate-600 disabled:opacity-70"/></label>
            <label className="block"><span className="mb-2 block text-sm text-slate-300">اسم النشاط التجاري</span><div className="relative"><Building2 size={17} className="absolute right-4 top-3.5 text-slate-500"/><input disabled placeholder="اسم شركتك أو عيادتك" className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-4 pr-11 text-sm outline-none placeholder:text-slate-600 disabled:opacity-70"/></div></label>
            <label className="block"><span className="mb-2 block text-sm text-slate-300">طريقة الحديث</span><div className="relative"><MessageCircle size={17} className="absolute right-4 top-3.5 text-slate-500"/><input disabled value="عربي واضح مع فهم اللهجة الأردنية" readOnly className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-4 pr-11 text-sm text-slate-300"/></div></label>
            <button disabled className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-violet-500/40 px-5 py-3 text-sm font-bold text-white/60"><AudioLines size={17}/> سيتم تفعيل الإنشاء بعد ربط قاعدة البيانات</button>
          </div>
        </div>
      </div>
    </main>
  );
}