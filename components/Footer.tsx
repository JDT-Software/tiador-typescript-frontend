import Link from "next/link";
import { CONTACTS, NAV_LINKS, SITE, formatPhone, quoteMailtoHref, telHref } from "@/lib/site";

/** Ink field: hairline link columns and a closing bar. */
export function Footer() {
  return (
    <footer className="site-footer field-ink">
      <div className="container">
        <div className="site-footer__cols rule-top">
          <nav aria-label="Footer">
            <h2 className="label site-footer__heading">Explore</h2>
            <ul className="index-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label site-footer__heading">Talk to us</h2>
            <ul className="index-list">
              {CONTACTS.map((person) => (
                <li key={person.phone}>
                  <a href={telHref(person.phone)}>
                    Call {person.firstName}: {formatPhone(person.phone)}
                  </a>
                </li>
              ))}
              <li>
                <a href={quoteMailtoHref()}>Email {SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom rule-top">
          <p className="label">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="label">Borehole drilling, surveys and water systems</p>
        </div>
      </div>
    </footer>
  );
}
