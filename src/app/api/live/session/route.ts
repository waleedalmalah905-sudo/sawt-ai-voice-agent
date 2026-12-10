import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { buildJordanianPrompt } from "@/lib/prompt-builder";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "أضف OPENAI_API_KEY إلى إعدادات الخادم أولاً." }, { status: 503 });
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "مصدر الطلب غير مسموح." }, { status: 403 });
  }

  try {
    const rawBody = await request.text();
    if (rawBody.length > 64 * 1024) {
      return NextResponse.json({ error: "حجم طلب الاتصال أكبر من المسموح." }, { status: 413 });
    }

    const body: unknown = JSON.parse(rawBody);
    if (!body || typeof body !== "object" || !("sdp" in body) || typeof body.sdp !== "string" || !body.sdp.trim()) {
      return NextResponse.json({ error: "بيانات الاتصال الصوتي غير مكتملة." }, { status: 400 });
    }

    const workspace = await prisma.workspace.findUnique({
      where: { slug: "demo" },
      include: { assistants: { where: { isActive: true }, take: 1 } },
    });
    const assistant = workspace?.assistants[0] ?? null;

    const instructions = buildJordanianPrompt({
      workspaceName: workspace?.name || "SAWT AI",
      assistantName: assistant?.name || "موظف صوتي",
      businessName: assistant?.businessName || workspace?.name || "المنشأة",
      dialect: assistant?.dialect || "jo",
      personality: assistant?.personality,
      welcomeMessage: assistant?.welcomeMessage,
      customInstructions: assistant?.instructions,
    });

    const upstream = await fetch("https://api.openai.com/v1/live/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        session: {
          model: process.env.OPENAI_LIVE_MODEL || "gpt-live-1.1",
          instructions,
        },
        transport: { type: "webrtc", sdp: body.sdp },
      }),
      cache: "no-store",
    });

    const result = await upstream.json().catch(() => null);
    if (!upstream.ok) {
      console.error("OpenAI Live session failed:", upstream.status, result?.error?.type || "unknown_error");
      return NextResponse.json({ error: "تعذر بدء الجلسة الصوتية. تحقق من صلاحية مفتاح OpenAI وإعدادات المشروع." }, { status: upstream.status });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Live session route failed:", error);
    return NextResponse.json({ error: "حدث خطأ أثناء تجهيز المكالمة الصوتية." }, { status: 500 });
  }
}
