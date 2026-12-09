import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CallsPage() {
  const calls = await prisma.call.findMany({
    orderBy: { startedAt: "desc" },
    take: 25,
    include: {
      customer: {
        select: { name: true, phone: true },
      },
      workspace: {
        select: { name: true },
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
            <h1 className="text-2xl font-bold">المكالمات</h1>
            <p className="mt-1 text-sm text-zinc-400">
              سجل المكالمات الصوتية وحالاتها المرتبطة بالعملاء والمنشآت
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
              مكالمة جديدة
            </Link>
          </div>
        </div>

        {calls.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-8 text-center">
            <p className="text-sm text-zinc-300">
              لا توجد مكالمات مسجلة في قاعدة البيانات حتى الآن.
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              ستظهر المكالمات هنا بعد ربط قاعدة البيانات وبدء جلسات الصوت.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {calls.map((call) => (
              <div
                key={call.id}
                className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-bold">
                    {call.customer?.name || "متصل غير مسجل"}{" "}
                    <span className="text-xs font-normal text-zinc-400">
                      {call.customer?.phone ? `(${call.customer.phone})` : ""}
                    </span>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                    {call.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  المنشأة: {call.workspace.name}
                </p>
                {call.summary && (
                  <p className="mt-2 text-xs text-zinc-200">{call.summary}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
