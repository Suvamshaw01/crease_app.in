/**
 * Central configuration for the Cricket Sportswear enquiry website.
 * The phone number is used exclusively inside the WhatsApp destination URLs
 * and is never displayed as visible text anywhere on the website.
 */
const WHATSAPP_PHONE = '918825373884';

function buildWhatsAppUrl(message) {
  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
}

export const SPORTSWEAR_CONFIG = {
  brandPlaceholder: 'CREASE',
  brandSubtitle: 'Cricket Sportswear',
  whatsapp: {
    url: buildWhatsAppUrl('HI, I NEED MORE INFO'),
    primaryCta: 'ENQUIRE ON WHATSAPP',
    claimOfferUrl: buildWhatsAppUrl(
      "Hi, I'm interested in claiming the 7% off on my first order. Please share more details.",
    ),
    chatOptionsUrl: buildWhatsAppUrl(
      "Hi, I'd like to know more about your cricket sportswear and available options.",
    ),
  },
};
