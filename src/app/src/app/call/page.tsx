import { VoiceOrbCall } from "@/components/voice-orb-call";

export default function CallPage() {
  return (
    <main
      dir="rtl"
      className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-4 py-12 text-white"
    >
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-bold tracking-tight">SAWT AI</h1>
        <p className="mt-2 text-sm text-zinc-400">
          تحدث مباشرة مع الموظف الصوتي باللهجة الأردنية
        </p>
      </div>

      <VoiceOrbCall assistantName="ليان" />
    </main>
  );
}
