export function buildWhatsAppUrl(
  internationalNumber: string,
  productName?: string,
  customMessage?: string
): string {
  const cleanDigits = internationalNumber.replace(/[^\d]/g, "");
  let text =
    customMessage ||
    "Hello Mithuru Engineers, I am interested in your machinery. Could you please provide more details and pricing?";

  if (productName && !customMessage) {
    text = `Hello Mithuru Engineers, I am interested in your ${productName}. Could you please provide more details and a quotation?`;
  }

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`;
}

export function buildTelHref(phoneNumber: string): string {
  const cleaned = phoneNumber.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}
