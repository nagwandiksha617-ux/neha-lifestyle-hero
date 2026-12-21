// Owner-confirmed business WhatsApp number (country code + number, digits only).
export const WHATSAPP_NUMBER = "919664366547";

export const enquiryMessage = (productName: string) =>
  `Hi, I am interested in ${productName}. Please share more details, availability and ordering information.`;

// WhatsApp click-to-chat link with the product enquiry pre-filled.
export const enquiryUrl = (productName: string, number: string = WHATSAPP_NUMBER) =>
  `https://wa.me/${number}?text=${encodeURIComponent(enquiryMessage(productName))}`;

// WhatsApp click-to-chat link to the business number with any pre-filled text.
export const whatsappUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
