import { BUSINESS } from '../data/business';

export interface WeddingEnquiryPayload {
  name: string;
  whatsappNumber: string;
  weddingDate: string;
  cityVenue: string;
  collection?: string;
  ceremonyType?: string;
  message?: string;
}

export interface MerchandiseOrderPayload {
  productName: string;
  customization: string;
  quantity: number;
  notes?: string;
}

export function buildWhatsAppUrl(text: string): string {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${BUSINESS.contact.whatsappDigits}?text=${encoded}`;
}

export function buildWeddingEnquiryUrl(payload: WeddingEnquiryPayload): string {
  const lines = [
    `Namaste Khushi Digital Studio!`,
    `I would like to enquire about wedding photography/videography.`,
    ``,
    `• Name: ${payload.name}`,
    `• WhatsApp: ${payload.whatsappNumber}`,
    `• Wedding / Event Date: ${payload.weddingDate}`,
    `• City / Venue: ${payload.cityVenue}`,
  ];
  if (payload.ceremonyType) {
    lines.push(`• Ceremony / Service: ${payload.ceremonyType}`);
  }
  if (payload.collection) {
    lines.push(`• Interested Collection: ${payload.collection}`);
  }
  if (payload.message?.trim()) {
    lines.push(`• Message: ${payload.message.trim()}`);
  }
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildQuickAvailabilityUrl(
  ceremonyType: string,
  weddingDate: string,
  cityVenue: string,
): string {
  const lines = [
    `Namaste Khushi Digital Studio!`,
    `I'd like to check availability for:`,
    `• Event / Service: ${ceremonyType || 'Wedding Photography'}`,
    `• Date: ${weddingDate || 'To be decided'}`,
    `• City / Venue: ${cityVenue || 'Panipat / Nearby'}`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildMerchandiseOrderUrl(payload: MerchandiseOrderPayload): string {
  const lines = [
    `Namaste Khushi Digital Print Shop!`,
    `I would like to place a merchandise enquiry:`,
    ``,
    `• Product: ${payload.productName}`,
    `• Customisation: ${payload.customization}`,
    `• Quantity: ${payload.quantity}`,
  ];
  if (payload.notes?.trim()) {
    lines.push(`• Notes: ${payload.notes.trim()}`);
  }
  lines.push(``, `Please share final pricing and print turnaround details.`);
  return buildWhatsAppUrl(lines.join('\n'));
}
