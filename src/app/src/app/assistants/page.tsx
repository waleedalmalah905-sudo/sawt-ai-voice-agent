import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AssistantsPage() {
  const assistants = await prisma.assistant.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      workspace: {
        select: { name: true, slug: true },
      },
    },
  });

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-zinc-950 px-6 py-10 text-white"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <h1 className="text-2xl font-bold">الموظفون الصوتيون</h1>
            <p className="mt-1 text-sm text-zinc-400">
              إدارة المساعدين الصوتيين المرتبطين بمنشآتك في SAWT AI
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold hover:bg-white/10"
            >
              لوحة التحكم
            </Link>
            <Link
              href="/call"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
            >
              اختبار مكالمة صوتية
            </Link>
          </div>
        </div>

        {assistants.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-8 text-center">
            <p className="text-sm text-zinc-300">
              لا يوجد موظفون صوتيون مسجلون في قاعدة البيانات حالياً.
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              بعد ربط قاعدة البيانات ورفع schema.prisma، يمكنك إضافة سجل Assistant لربطه بمساحة العمل.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {assistants.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold">{item.name}</h2>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      item.isActive
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    {item.isActive ? "مفعّل" : "غير مفعّل"}
                  </span>
                </div>

                <p className="mt-1 text-xs text-zinc-400">
                  المنشأة: {item.businessName || item.workspace.name} ({item.workspace.slug})
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  اللغة واللهجة: {item.language} / {item.dialect}
                </p>
                {item.instructions && (
                  <p className="mt-3 line-clamp-3 rounded-xl bg-black/40 p-3 text-xs text-zinc-300">
                    {item.instructions}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
