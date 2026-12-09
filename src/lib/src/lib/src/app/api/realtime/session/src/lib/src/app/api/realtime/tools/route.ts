import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { executeVoiceTool } from "@/lib/tool-executor";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "صيغة الطلب غير صالحة" },
        { status: 400 }
      );
    }

    const toolName =
      typeof body.toolName === "string" ? body.toolName.trim() : "";
    if (!toolName) {
      return NextResponse.json(
        { error: "اسم الأداة toolName مطلوب" },
        { status: 400 }
      );
    }

    const args =
      body.args && typeof body.args === "object"
        ? (body.args as Record<string, unknown>)
        : {};

    let workspaceId =
      typeof body.workspaceId === "string" && body.workspaceId.trim()
        ? body.workspaceId.trim()
        : null;

    if (!workspaceId && typeof body.workspaceSlug === "string" && body.workspaceSlug.trim()) {
      const ws = await prisma.workspace.findUnique({
        where: { slug: body.workspaceSlug.trim() },
        select: { id: true },
      });
      workspaceId = ws?.id ?? null;
    }

    if (!workspaceId) {
      const firstWs = await prisma.workspace.findFirst({
        select: { id: true },
      });
      workspaceId = firstWs?.id ?? null;
    }

    if (!workspaceId) {
      return NextResponse.json(
        { error: "لا توجد مساحة عمل Workspace مفعّلة في قاعدة البيانات" },
        { status: 404 }
      );
    }

    const callId =
      typeof body.callId === "string" && body.callId.trim()
        ? body.callId.trim()
        : null;

    const result = await executeVoiceTool(toolName, args, {
      workspaceId,
      callId,
    });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("Realtime tool execution error:", error);
    return NextResponse.json(
      { error: "حدث خطأ أثناء تنفيذ الأداة على الخادم" },
      { status: 500 }
    );
  }
}
