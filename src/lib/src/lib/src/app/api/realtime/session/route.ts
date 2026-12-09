import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { buildJordanianPrompt } from "@/lib/prompt-builder";
import { VOICE_AGENT_TOOLS } from "@/lib/voice-tools";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "مفتاح OPENAI_API_KEY غير مضبوط على الخادم" },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const workspaceSlug =
      typeof body.workspaceSlug === "string" && body.workspaceSlug.trim()
        ? body.workspaceSlug.trim()
        : null;

    const workspace = workspaceSlug
      ? await prisma.workspace.findUnique({
          where: { slug: workspaceSlug },
          include: { assistants: { where: { isActive: true }, take: 1 } },
        })
      : await prisma.workspace.findFirst({
          include: { assistants: { where: { isActive: true }, take: 1 } },
        });

    const assistant = workspace?.assistants?.[0] ?? null;

    const instructions = buildJordanianPrompt({
      workspaceName: workspace?.name || "SAWT AI",
      assistantName: assistant?.name || "ليان",
      businessName: assistant?.businessName || workspace?.name || "منشأتنا",
      dialect: assistant?.dialect || "jo",
      welcomeMessage:
        "أهلاً وسهلاً فيك! كيف بقدر أساعدك اليوم؟",
      customInstructions: assistant?.instructions || null,
    });

    const model =
      process.env.OPENAI_REALTIME_MODEL || "gpt-realtime";

    const response = await fetch("https://api.openai.com/v1/realtime/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        voice: "marin",
        instructions,
        tools: VOICE_AGENT_TOOLS,
        tool_choice: "auto",
        input_audio_transcription: {
          model: "gpt-4o-mini-transcribe",
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "فشل إنشاء جلسة الصوت المباشرة", details: data },
        { status: response.status }
      );
    }

    return NextResponse.json({
      clientSecret: data.client_secret?.value ?? null,
      sessionId: data.id ?? null,
      model,
    });
  } catch (error) {
    console.error("Realtime session error:", error);
    return NextResponse.json(
      { error: "حدث خطأ غير متوقع أثناء تجهيز جلسة الصوت" },
      { status: 500 }
    );
  }
}
