import Link from "next/link";
import { ArrowRight, AudioLines } from "lucide-react";
import { VoiceCall } from "@/components/voice-call";

export default function CallPage() {
  return <main dir="rtl" className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#090d18] px-5 py-8 text-white">
    <div className="pointer-events-none absolute -top-48 left-1/3 h-[34rem] w-[34rem] rounded-full bg-violet-600/10 blur-[130px]"/>
    <div className="relative z-10 w-full max-w-5xl">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"><ArrowRight size={16}/> لوحة التحكم</Link>
      <div className="mb-9 mt-10 text-center"><div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-400 to-indigo-600"><AudioLines size={24}/></div><p className="text-xs font-bold tracking-[.25em] text-violet-300">SAWT AI · LIVE</p><h1 className="mt-3 text-3xl font-black md:text-4xl">جرّب صوت بنفسك</h1><p className="mt-3 text-sm text-slate-400">محادثة صوتية مباشرة مع الموظف الذي جهزته على هذا الجهاز.</p></div>
      <VoiceCall/>
      <p className="mx-auto mt-6 max-w-xl text-center text-xs leading-6 text-slate-600">يتطلب الاتصال مفتاح OPENAI_API_KEY على الخادم، بالإضافة إلى السماح باستخدام الميكروفون. إعدادات الموظف محفوظة محلياً في متصفحك.</p>
    </div>
  </main>;
}
