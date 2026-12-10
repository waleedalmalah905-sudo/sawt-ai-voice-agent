"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, AudioLines, Bot, Building2, CheckCircle2, LoaderCircle, MessageCircle, Sparkles } from "lucide-react";

type FormState = { name: string; businessName: string; dialect: string; personality: string; welcomeMessage: string; instructions: string };
const initialForm: FormState = { name: "", businessName: "", dialect: "jo", personality: "ودود، لبق، واضح، ومباشر", welcomeMessage: "أهلاً وسهلاً فيك! كيف بقدر أساعدك اليوم؟", instructions: "" };
const inputClass = "w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10";

export default function NewAssistantPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);
  function update<K extends keyof FormState>(key: K, value: FormState[K]) { setForm((current) => ({ ...current, [key]: value })); }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await fetch("/api/assistants", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "تعذر حفظ الموظف الصوتي");
      setCreated(true);
      window.setTimeout(() => window.location.assign("/assistants"), 900);
    } catch (err) { setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع"); }
    finally { setLoading(false); }
  }

  return <main className="min-h-screen bg-[#090d18] px-5 py-10 text-white"><div className="mx-auto max-w-3xl">
    <Link href="/assistants" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"><ArrowRight size={16}/> العودة للموظفين الصوتيين</Link>
    <div className="mb-8 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/20 text-violet-200"><Bot size={24}/></div><div><p className="text-xs text-violet-300">إعداد الموظف الصوتي</p><h1 className="text-3xl font-black">خلّيه يحكي عنك.</h1><p className="mt-1 text-sm text-slate-400">جهّز موظفك الأول خلال أقل من دقيقة.</p></div></div>
    <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.035] p-6 md:p-8">
      <section className="space-y-5"><div className="mb-2 flex items-center gap-2"><Building2 size={17} className="text-violet-300"/><h2 className="font-bold">معلومات النشاط</h2></div>
        <label className="block"><span className="mb-2 block text-sm text-slate-300">اسم الموظف الصوتي *</span><input required minLength={2} maxLength={80} value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="مثلاً: ليان - خدمة العملاء" className={inputClass}/></label>
        <label className="block"><span className="mb-2 block text-sm text-slate-300">اسم الشركة أو العيادة *</span><input required minLength={2} maxLength={120} value={form.businessName} onChange={(e) => update("businessName", e.target.value)} placeholder="اسم نشاطك التجاري" className={inputClass}/></label>
      </section>
      <section className="space-y-5 border-t border-white/[0.07] pt-6"><div className="mb-2 flex items-center gap-2"><MessageCircle size={17} className="text-violet-300"/><h2 className="font-bold">صوت وشخصية الموظف</h2></div>
        <label className="block"><span className="mb-2 block text-sm text-slate-300">اللهجة</span><select value={form.dialect} onChange={(e) => update("dialect", e.target.value)} className={inputClass}><option value="jo">الأردنية</option><option value="sa">السعودية</option><option value="eg">المصرية</option><option value="msa">العربية الفصحى المبسطة</option></select></label>
        <label className="block"><span className="mb-2 block text-sm text-slate-300">أسلوب الحديث</span><input maxLength={500} value={form.personality} onChange={(e) => update("personality", e.target.value)} className={inputClass}/></label>
        <label className="block"><span className="mb-2 block text-sm text-slate-300">رسالة الترحيب</span><textarea rows={2} maxLength={500} value={form.welcomeMessage} onChange={(e) => update("welcomeMessage", e.target.value)} className={inputClass}/></label>
        <label className="block"><span className="mb-2 block text-sm text-slate-300">معلومات وتعليمات إضافية <span className="text-slate-500">(اختياري)</span></span><textarea rows={4} maxLength={4000} value={form.instructions} onChange={(e) => update("instructions", e.target.value)} placeholder="اكتب الخدمات، أوقات الدوام، الأسعار، أو أي تعليمات لازم يعرفها الموظف..." className={inputClass}/><span className="mt-2 block text-xs text-slate-500">لا تضف معلومات غير مؤكدة؛ الموظف سيعتمد على ما تكتبه هنا.</span></label>
      </section>
      {error && <div role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">{error}</div>}
      {created && <div className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-200"><CheckCircle2 size={17}/> تم إنشاء الموظف بنجاح. بنحوّلك للقائمة...</div>}
      <button disabled={loading || created} type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-violet-500 to-indigo-500 px-5 py-3.5 text-sm font-bold shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">{loading ? <LoaderCircle size={17} className="animate-spin"/> : <AudioLines size={17}/>} {loading ? "جاري الحفظ..." : "إنشاء الموظف الصوتي"} <Sparkles size={15}/></button>
    </form>
  </div></main>;
}
