import { WHATSAPP_NUMBER } from '../config';

/**
 * Builds a pre-filled WhatsApp enquiry URL for Build It Robotics.
 */
export function buildWhatsAppLink({
  name = '',
  phone = '',
  email = '',
  items = [],
  message = '',
  customText = '',
} = {}) {
  let text = customText;

  if (!text) {
    const cleanItems = Array.isArray(items) ? items : [];
    const kitBlock =
      cleanItems.length <= 1
        ? `Kit: ${cleanItems[0]?.name || 'STEM DIY Kit'} × ${cleanItems[0]?.quantity || 1}`
        : `Kits:\n${cleanItems
            .map((item) => `• ${item.name} × ${item.quantity}`)
            .join('\n')}`;

    text = [
      'Hello Build It Robotics! 👋',
      "I'd like to reserve a build.",
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim() || '-'}`,
      kitBlock,
      `Message: ${message.trim() || '-'}`,
    ].join('\n');
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * Opens a WhatsApp URL safely in a new tab, falling back to same-tab
 * navigation if the browser blocks the popup.
 */
export function openWhatsAppUrl(url) {
  const popup = window.open(url, '_blank', 'noopener,noreferrer');
  if (!popup) {
    window.location.href = url;
  }
}
