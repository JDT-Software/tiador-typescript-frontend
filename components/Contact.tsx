import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { CONTACTS, SITE, formatPhone, quoteMailtoHref, quoteMessage, telHref, whatsAppHref } from "@/lib/site";

/** The page's one amber brand block (.ux-profile.md): the closing call to action. */
export function Contact() {
  return (
    <section id="contact" className="contact field-amber" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="display contact__title rule-top" data-lines>
          <span className="row">Ask for</span>
          <span className="row">a quote</span>
        </h2>

        <div className="contact__grid">
          {CONTACTS.map((person) => (
            <div key={person.phone} className="contact__col rule-top">
              <p className="label">Phone</p>
              <p className="contact__name">{person.name}</p>
              <p className="contact__detail">{formatPhone(person.phone)}</p>
              <div className="contact__actions">
                <a href={telHref(person.phone)} className="btn btn-ink">
                  Call {person.firstName}
                </a>
                <a
                  href={whatsAppHref(person.phone, quoteMessage(person.firstName))}
                  className="btn btn-ink-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsappLogo size={16} weight="bold" aria-hidden="true" />
                  <span className="icon-label">Message {person.firstName} on WhatsApp</span>
                </a>
              </div>
            </div>
          ))}

          <div className="contact__col rule-top">
            <p className="label">Hours</p>
            <p className="contact__detail">Monday to Friday, 08:00 to 17:00</p>
            <p className="label contact__sublabel">Where</p>
            <p className="contact__detail">{SITE.location}</p>
            <p className="label contact__sublabel">Email</p>
            <a href={quoteMailtoHref()} className="contact__link">
              <span className="icon-label">Email {SITE.email}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
