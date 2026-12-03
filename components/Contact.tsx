import { EnvelopeSimple, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { CONTACTS, SITE, formatPhone, telHref, whatsAppHref } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head">
          <p className="section-eyebrow">Contact</p>
          <h2 id="contact-title" className="section-title">
            Ask for a quote
          </h2>
          <p className="section-lead">Call or WhatsApp us directly. We work Monday to Friday, 08:00 to 17:00.</p>
        </div>

        <ul className="contact-grid" data-reveal-group>
          {CONTACTS.map((person) => (
            <li key={person.phone} className="contact-card" data-reveal-item>
              <span className="contact-card__label">
                <Phone size={16} weight="bold" aria-hidden="true" />
                Phone
              </span>
              <span className="contact-card__name">{person.name}</span>
              <span className="contact-card__detail">{formatPhone(person.phone)}</span>
              <div className="contact-card__actions">
                <a href={telHref(person.phone)} className="btn btn-primary">
                  Call {person.firstName}
                </a>
                <a href={whatsAppHref(person.phone)} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                  <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                  Message on WhatsApp
                </a>
              </div>
            </li>
          ))}

          <li className="contact-card" data-reveal-item>
            <span className="contact-card__label">
              <EnvelopeSimple size={16} weight="bold" aria-hidden="true" />
              Email
            </span>
            <span className="contact-card__detail">{SITE.email}</span>
            <span className="contact-card__label" style={{ marginTop: 14 }}>
              <MapPin size={16} weight="bold" aria-hidden="true" />
              Location
            </span>
            <span className="contact-card__detail">{SITE.location}</span>
            <div className="contact-card__actions">
              <a href={`mailto:${SITE.email}`} className="btn btn-ghost">
                Email us
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
