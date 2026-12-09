import { prisma } from "@/lib/prisma";

export interface ToolExecutionContext {
  workspaceId: string;
  callId?: string | null;
}

export async function executeVoiceTool(
  toolName: string,
  rawArgs: Record<string, unknown>,
  ctx: ToolExecutionContext
): Promise<Record<string, unknown>> {
  const workspace = await prisma.workspace.findUnique({
    where: { id: ctx.workspaceId },
    include: {
      assistants: { where: { isActive: true }, take: 1 },
    },
  });

  if (!workspace) {
    return { ok: false, error: "Workspace not found" };
  }

  switch (toolName) {
    case "get_business_info": {
      const activeAssistant = workspace.assistants[0] ?? null;
      return {
        ok: true,
        workspaceName: workspace.name,
        slug: workspace.slug,
        businessName: activeAssistant?.businessName || workspace.name,
        dialect: activeAssistant?.dialect || "jo",
      };
    }

    case "get_services": {
      return {
        ok: true,
        message:
          "لا توجد قائمة خدمات مستقلة في قاعدة البيانات بعد؛ استخدم التعليمات المعتمدة للمنشأة ولا تخترع أسعاراً.",
      };
    }

    case "save_customer": {
      const fullName =
        typeof rawArgs.fullName === "string" && rawArgs.fullName.trim()
          ? rawArgs.fullName.trim()
          : "عميل";
      const phone =
        typeof rawArgs.phone === "string" && rawArgs.phone.trim()
          ? rawArgs.phone.trim()
          : null;

      if (!phone) {
        return { ok: false, error: "رقم الهاتف مطلوب لحفظ بيانات العميل" };
      }

      const existing = await prisma.customer.findFirst({
        where: {
          workspaceId: ctx.workspaceId,
          phone,
        },
      });

      const customer = existing
        ? await prisma.customer.update({
            where: { id: existing.id },
            data: {
              name: fullName,
              notes:
                typeof rawArgs.notes === "string"
                  ? rawArgs.notes
                  : existing.notes,
            },
          })
        : await prisma.customer.create({
            data: {
              workspaceId: ctx.workspaceId,
              name: fullName,
              phone,
              notes:
                typeof rawArgs.notes === "string" ? rawArgs.notes : null,
            },
          });

      if (ctx.callId) {
        await prisma.call.update({
          where: { id: ctx.callId },
          data: { customerId: customer.id },
        }).catch(() => null);
      }

      return {
        ok: true,
        customerId: customer.id,
        name: customer.name,
        phone: customer.phone,
      };
    }

    case "get_customer_history": {
      const phone =
        typeof rawArgs.phone === "string" ? rawArgs.phone.trim() : "";
      if (!phone) {
        return { ok: false, error: "يرجى تزويدي برقم الهاتف للبحث" };
      }

      const customer = await prisma.customer.findFirst({
        where: {
          workspaceId: ctx.workspaceId,
          phone,
        },
        include: {
          calls: {
            orderBy: { startedAt: "desc" },
            take: 5,
          },
        },
      });

      if (!customer) {
        return { ok: true, found: false, message: "لا يوجد سجل سابق لهذا الرقم" };
      }

      return {
        ok: true,
        found: true,
        customer: {
          id: customer.id,
          name: customer.name,
          phone: customer.phone,
          notes: customer.notes,
        },
        recentCallsCount: customer.calls.length,
      };
    }

    case "check_availability":
    case "create_appointment":
    case "reschedule_appointment":
    case "cancel_appointment": {
      return {
        ok: false,
        requiresSchemaModel: "Appointment",
        message:
          "إدارة المواعيد تتطلب إضافة جدول Appointment في schema.prisma أو تأكيد الموعد يدوياً مع الفريق.",
      };
    }

    case "escalate_to_human": {
      const reason =
        typeof rawArgs.reason === "string" && rawArgs.reason.trim()
          ? rawArgs.reason.trim()
          : "طلب تحويل إلى موظف بشري";

      if (ctx.callId) {
        await prisma.call.update({
          where: { id: ctx.callId },
          data: {
            status: "escalated",
            summary: reason,
          },
        }).catch(() => null);
      }

      return {
        ok: true,
        escalated: true,
        reason,
      };
    }

    default:
      return { ok: false, error: `Unknown tool: ${toolName}` };
  }
}
