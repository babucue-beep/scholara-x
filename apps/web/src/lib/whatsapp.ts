export function buildWhatsAppShareUrl({
  text,
  phone,
}: {
  text: string;
  phone?: string;
}): string {
  const digits = phone ? phone.replace(/[^\d]/g, "") : "";
  const encoded = encodeURIComponent(text);
  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}
