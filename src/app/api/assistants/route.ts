import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const createAssistantSchema = z.object({
  name: z.string().trim().min(2, "اسم الموظف يجب أن يكون حرفين على الأقل").max(80),
  businessName: z.string().trim().min(2, "اسم النشاط التجاري مطلوب").max(120),
  dialect: z.enum(["jo", "sa", "eg", "msa"]).default("jo"),
  personality: z.string().trim().max(500).optional().default("ودود، لبق، واضح، ومباشر"),
  welcomeMessage: z.string().trim().max(500).optional().default("أهلاً وسهلاً فيك! كيف بقدر أساعدك اليوم؟"),
  instructions: z.string().trim().max(4000).optional().default(""),
});

async function getWorkspace() {
  return prisma.workspace.upsert({
    where: { slug: "demo" },
    update: {},
    create: { name: "مساحة العمل التجريبية", slug: "demo" },
  });
}

export async function GET() {
  try {
    const workspace = await getWorkspace();
    const assistants = await prisma.assistant.findMany({
      where: { workspaceId: workspace.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true, name: true, businessName: true, language: true,
        dialect: true, instructions: true, isActive: true, createdAt: true,
      },
    });
    return NextResponse.json({ assistants });
  } catch (error) {
    console.error("List assistants failed:", error);
    return NextResponse.json({ error: "تعذر الاتصال بقاعدة البيانات. تأكد من إعداد DATABASE_URL وتشغيل الترحيلات." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = createAssistantSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "البيانات المدخلة غير صحيحة" }, { status: 400 });
    }

    const workspace = await getWorkspace();
    const assistant = await prisma.$transaction(async (tx) => {
      await tx.assistant.updateMany({ where: { workspaceId: workspace.id }, data: { isActive: false } });
      return tx.assistant.create({
      data: {
        workspaceId: workspace.id,
        isActive: true,
        name: parsed.data.name,
        businessName: parsed.data.businessName,
        language: "ar",
        dialect: parsed.data.dialect,
        instructions: [
          "الشخصية: " + parsed.data.personality,
          "رسالة الترحيب: " + parsed.data.welcomeMessage,
          parsed.data.instructions,
        ].filter(Boolean).join("\n\n"),
      },
      select: { id: true, name: true, businessName: true, dialect: true, isActive: true, createdAt: true },
      });
    });
    return NextResponse.json({ assistant }, { status: 201 });
  } catch (error) {
    console.error("Create assistant failed:", error);
    return NextResponse.json({ error: "تعذر إنشاء الموظف. تأكد من اتصال قاعدة البيانات ثم حاول مرة أخرى." }, { status: 503 });
  }
}
