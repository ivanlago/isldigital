export function getWhatsAppNumber() {
  const number = process.env.ISL_WHATSAPP_NUMBER;
  return number && /^[1-9]\d{9,14}$/.test(number) ? number : undefined;
}
