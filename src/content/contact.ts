export function getWhatsAppNumber() {
  const number = process.env.ISL_WHATSAPP_NUMBER;
  return number && /^[1-9]\d{9,14}$/.test(number) ? number : undefined;
}
export function getContactEmail() {
  const email = process.env.ISL_CONTACT_EMAIL?.trim();
  return email && /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i.test(email) ? email : "contato@isl.digital";
}
