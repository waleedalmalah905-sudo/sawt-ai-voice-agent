import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { buildJordanianPrompt } from "@/lib/prompt-builder";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestSchema = z.object({
  sdp: z.string().min(1).max(60_000),
  assistant: z.object({
    name: z.string().trim().min(2).max(80).default("موظف صوتي"),
    businessName: z.string().trim().max(120).default("نشاطك التجاري"),
    dialect: z.enum(["jo", "sa", "eg", "msa"]).default("jo"),
    personality: z.string().trim().max(500).default("ودود، لبق، واضح، ومباشر"),
    welcomeMessage: z.string().trim().max(500).default("أهلاً وسهلاً فيك! كيف بقدر أساعدك اليوم؟"),
    instructions: z.string().trim().max(4000).default(""),
  }).optional(),
});

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "الموقع يحتاج مفتاح OpenAI. أضفه في إعدادات الاستضافة باسم OPENAI_API_KEY." }, { status: 503 });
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

    const parsed = requestSchema.safeParse(JSON.parse(rawBody));
    if (!parsed.success) {
      return NextResponse.json({ error: "بيانات الاتصال الصوتي غير مكتملة أو غير صحيحة." }, { status: 400 });
    }

    const assistant = parsed.data.assistant;
    const instructions = buildJordanianPrompt({
      workspaceName: assistant?.businessName || "SAWT AI",
      assistantName: assistant?.name || "موظف صوتي",
      businessName: assistant?.businessName || "المنشأة",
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
        transport: { type: "webrtc", sdp: parsed.data.sdp },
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
