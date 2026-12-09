import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
    take: 40,
    include: {
      workspace: {
        select: { name: true },
      },
      _count: {
        select: { calls: true },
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
            <h1 className="text-2xl font-bold">العملاء</h1>
            <p className="mt-1 text-sm text-zinc-400">
              سجل العملاء الذين تواصلوا مع الموظف الصوتي وحُفظت بياناتهم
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

        {customers.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-8 text-center">
            <p className="text-sm text-zinc-300">
              لا يوجد عملاء مسجلون في قاعدة البيانات حالياً.
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              سيتم حفظ العملاء هنا تلقائياً عند استدعاء أداة save_customer أثناء المكالمات.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {customers.map((customer) => (
              <div
                key={customer.id}
                className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold">{customer.name}</h2>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                    {customer._count.calls} مكالمات
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-300">
                  الهاتف: {customer.phone || "غير متوفر"}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  المنشأة: {customer.workspace.name}
                </p>
                {customer.notes && (
                  <p className="mt-3 rounded-xl bg-black/40 p-3 text-xs text-zinc-200">
                    {customer.notes}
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
