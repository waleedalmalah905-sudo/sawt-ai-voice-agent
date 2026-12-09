export const VOICE_AGENT_TOOLS = [
  {
    type: "function",
    name: "get_business_info",
    description: "جلب معلومات المنشأة وساعات العمل والوصف.",
    parameters: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "get_services",
    description: "جلب قائمة الخدمات والأسعار والمدة الزمنية.",
    parameters: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "check_availability",
    description: "التحقق من توفر المواعيد في تاريخ محدد.",
    parameters: {
      type: "object",
      properties: {
        date: {
          type: "string",
          description: "التاريخ بصيغة YYYY-MM-DD",
        },
        durationMinutes: {
          type: "number",
          description: "مدة الموعد بالدقائق",
        },
      },
      required: ["date"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "create_appointment",
    description: "إنشاء موعد جديد بعد تأكيد العميل.",
    parameters: {
      type: "object",
      properties: {
        customerName: { type: "string" },
        customerPhone: { type: "string" },
        serviceId: { type: "string" },
        startAtIso: { type: "string" },
        durationMinutes: { type: "number" },
        notes: { type: "string" },
      },
      required: ["customerName", "customerPhone", "startAtIso"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "reschedule_appointment",
    description: "تعديل موعد حجز قائم إلى وقت جديد.",
    parameters: {
      type: "object",
      properties: {
        appointmentId: { type: "string" },
        newStartAtIso: { type: "string" },
        durationMinutes: { type: "number" },
      },
      required: ["appointmentId", "newStartAtIso"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "cancel_appointment",
    description: "إلغاء موعد حجز قائم.",
    parameters: {
      type: "object",
      properties: {
        appointmentId: { type: "string" },
        reason: { type: "string" },
      },
      required: ["appointmentId"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "save_customer",
    description: "حفظ أو تحديث بيانات العميل في سجل العملاء.",
    parameters: {
      type: "object",
      properties: {
        fullName: { type: "string" },
        phone: { type: "string" },
        email: { type: "string" },
        notes: { type: "string" },
      },
      required: ["fullName", "phone"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "get_customer_history",
    description: "جلب سجل العميل ومواعيده ومحادثاته السابقة.",
    parameters: {
      type: "object",
      properties: {
        phone: { type: "string" },
      },
      required: ["phone"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "escalate_to_human",
    description: "تحويل الطلب أو المحادثة إلى موظف بشري.",
    parameters: {
      type: "object",
      properties: {
        reason: { type: "string" },
        customerPhone: { type: "string" },
        summary: { type: "string" },
      },
      required: ["reason"],
      additionalProperties: false,
    },
  },
] as const;
