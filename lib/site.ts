/** Business details used by the page, the metadata and the structured data. */
export const SITE = {
  name: "Tiador",
  url: "https://tiador.co.za", // primary domain; GitHub Pages redirects www here
  email: "tiador126@gmail.com",
  location: "Mokopane, Limpopo, South Africa",
  geo: { latitude: -24.192, longitude: 29.0072 },
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
} as const;

export type Contact = { name: string; firstName: string; phone: string };

export const CONTACTS: Contact[] = [
  { name: "Kobus du Toit", firstName: "Kobus", phone: "0824335183" },
  { name: "Michael du Toit", firstName: "Michael", phone: "0725417230" },
];

/** "0824335183" -> "+27824335183" */
export function toInternational(localPhone: string): string {
  return `+27${localPhone.replace(/\D/g, "").replace(/^0/, "")}`;
}

/** "0824335183" -> "082 433 5183" */
export function formatPhone(localPhone: string): string {
  const digits = localPhone.replace(/\D/g, "");
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

export function telHref(localPhone: string): string {
  return `tel:${toInternational(localPhone)}`;
}

/**
 * WhatsApp link. With `message`, the chat opens with that text already in
 * the compose box (editable, nothing is sent until the visitor taps send).
 */
export function whatsAppHref(localPhone: string, message?: string): string {
  const base = `https://wa.me/${toInternational(localPhone).slice(1)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Starter text so nobody lands in an empty chat or email. */
export function quoteMessage(firstName?: string): string {
  return `Hi${firstName ? ` ${firstName}` : ""}, I found Tiador's website and I'd like a quote. My area is: `;
}

/** mailto link with the subject and the same starter text filled in. */
export function quoteMailtoHref(): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(quoteMessage())}`;
}

/** Shared by the header and the footer. */
export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
] as const;
