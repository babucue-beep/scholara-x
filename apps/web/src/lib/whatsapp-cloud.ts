export interface WhatsAppTemplatePayload {
  to: string;
  templateName: string;
  params?: string[];
}

export async function sendWhatsAppTemplate({
  to,
  templateName,
  params = [],
}: WhatsAppTemplatePayload): Promise<{ sent: boolean; reason?: string }> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN ?? "";
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID ?? "";
  const apiVersion = process.env.WHATSAPP_API_VERSION ?? "v21.0";

  if (!token || !phoneNumberId || !to) {
    return { sent: false, reason: "not_configured" };
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: to.replace(/[^\d]/g, ""),
          type: "template",
          template: {
            name: templateName,
            language: { code: "en" },
            components:
              params.length > 0
                ? [
                    {
                      type: "body",
                      parameters: params.map((p) => ({ type: "text", text: p })),
                    },
                  ]
                : undefined,
          },
        }),
      }
    );

    if (!res.ok) {
      return { sent: false, reason: `http_${res.status}` };
    }
    return { sent: true };
  } catch {
    return { sent: false, reason: "network_error" };
  }
}
