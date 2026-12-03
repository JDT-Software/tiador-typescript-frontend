/** Business details used by the page, the metadata and the structured data. */
export const SITE = {
  name: "Tiador",
  url: "https://www.tiador.co.za",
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

export function whatsAppHref(localPhone: string): string {
  return `https://wa.me/${toInternational(localPhone).slice(1)}`;
}
