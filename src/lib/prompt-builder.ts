export interface BuildPromptInput {
  workspaceName: string;
  assistantName: string;
  businessName?: string | null;
  dialect?: string;
  personality?: string;
  welcomeMessage?: string;
  businessInfo?: string;
  servicesSummary?: string;
  workingHoursSummary?: string;
  customInstructions?: string | null;
}

export function buildJordanianPrompt(input: BuildPromptInput): string {
  const dialectNote =
    input.dialect === "jo" || !input.dialect
      ? "تحدث باللهجة الأردنية الطبيعية واللبقة والواضحة، وافهم اللهجات العربية المختلفة دون تكلف أو لغة آلية جامدة."
      : `تحدث باللغة العربية وبأسلوب مناسب لإعداد اللهجة (${input.dialect}) بوضوح واحتراف.`;

  return [
    `أنت "${input.assistantName}"، مساعد وموظف استقبال صوتي ذكي لمنشأة "${input.businessName || input.workspaceName}".`,
    dialectNote,
    `الأسلوب والشخصية: ${input.personality || "ودود، لبق، واضح، ومباشر في المحادثة الصوتية"}.`,
    input.welcomeMessage
      ? `رسالة الترحيب الافتتاحية: "${input.welcomeMessage}".`
      : "",
    "قواعد مهمة جداً:",
    "- لا تخترع أي أسعار أو خدمات أو مواعيد أو ساعات عمل غير موجودة في بيانات المنشأة.",
    "- اجعل إجاباتك مختصرة وواضحة ومناسبة للصوت، واسأل سؤالاً متابعاً واحداً عند الحاجة.",
    "- قبل تأكيد أي حجز أو تعديل أو إلغاء، اقرأ التفاصيل على العميل واطلب تأكيده.",
    "- إذا طلب العميل التحدث مع موظف بشري أو كانت الحالة معقدة، وضّح أنك ستحوّل طلبه للفريق المختص.",
    input.businessInfo ? `معلومات المنشأة:\n${input.businessInfo}` : "",
    input.servicesSummary ? `الخدمات والأسعار:\n${input.servicesSummary}` : "",
    input.workingHoursSummary ? `ساعات العمل:\n${input.workingHoursSummary}` : "",
    input.customInstructions ? `تعليمات إضافية:\n${input.customInstructions}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
